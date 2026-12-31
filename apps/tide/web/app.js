(()=>{var L1=Object.defineProperty;var D1=(n,e,t)=>e in n?L1(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var mt=(n,e,t)=>D1(n,typeof e!="symbol"?e+"":e,t);var lp=0,Gh=1,up=2;var Wh=1,hp=2,Ri=3,Ki=0,En=1,bt=2,ns=0,rr=1,is=2,Xh=3,qh=4,fp=5,As=100,dp=101,pp=102,mp=103,gp=104,xp=200,vp=201,yp=202,_p=203,qc=204,Yc=205,bp=206,Mp=207,Sp=208,wp=209,Tp=210,Ep=211,Ap=212,Cp=213,Rp=214,gl=0,xl=1,vl=2,or=3,yl=4,_l=5,bl=6,Ml=7,Yh=0,Pp=1,Ip=2,ss=0,Lp=1,Dp=2,Up=3,Np=4,kp=5,Fp=6,Op=7;var Zh=300,fr=301,dr=302,Sl=303,wl=304,Ua=306,Zc=1e3,Es=1001,Jc=1002,Nn=1003,Bp=1004;var Na=1005;var xi=1006,Tl=1007;var Is=1008;var Pi=1009,Jh=1010,$h=1011,uo=1012,El=1013,Ls=1014,_i=1015,ho=1016,Al=1017,Cl=1018,fo=1020,jh=35902,Kh=35899,Qh=1021,ef=1022,ii=1023,to=1026,po=1027,Rl=1028,Pl=1029,tf=1030,Il=1031;var Ll=1033,ka=33776,Fa=33777,Oa=33778,Ba=33779,Dl=35840,Ul=35841,Nl=35842,kl=35843,Fl=36196,Ol=37492,Bl=37496,zl=37808,Vl=37809,Hl=37810,Gl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,Zl=37816,Jl=37817,$l=37818,jl=37819,Kl=37820,Ql=37821,eu=36492,tu=36494,nu=36495,iu=36283,su=36284,ru=36285,ou=36286;var ha=2300,$c=2301,Wc=2302,Dh=2400,Uh=2401,Nh=2402;var zp=3200,Vp=3201;var Hp=0,Gp=1,rs="",qn="srgb",ar="srgb-linear",fa="linear",gt="srgb";var sr=7680;var kh=519,Wp=512,Xp=513,qp=514,nf=515,Yp=516,Zp=517,Jp=518,$p=519,Fh=35044,pr=35048;var sf="300 es",gi=2e3,da=2001;var Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Od=1234567,la=Math.PI/180,no=180/Math.PI;function mo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function rf(n,e){return(n%e+e)%e}function U1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function N1(n,e,t){return n!==e?(t-n)/(e-n):0}function ua(n,e,t){return(1-t)*n+t*e}function k1(n,e,t,i){return ua(n,e,1-Math.exp(-t*i))}function F1(n,e=1){return e-Math.abs(rf(n,e*2)-e)}function O1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function B1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function z1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function V1(n,e){return n+Math.random()*(e-n)}function H1(n){return n*(.5-Math.random())}function G1(n){n!==void 0&&(Od=n);let e=Od+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function W1(n){return n*la}function X1(n){return n*no}function q1(n){return(n&n-1)===0&&n!==0}function Y1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Z1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function J1(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Sn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ds={DEG2RAD:la,RAD2DEG:no,generateUUID:mo,clamp:et,euclideanModulo:rf,mapLinear:U1,inverseLerp:N1,lerp:ua,damp:k1,pingpong:F1,smoothstep:O1,smootherstep:B1,randInt:z1,randFloat:V1,randFloatSpread:H1,seededRandom:G1,degToRad:W1,radToDeg:X1,isPowerOfTwo:q1,ceilPowerOfTwo:Y1,floorPowerOfTwo:Z1,setQuaternionFromProperEuler:J1,normalize:Sn,denormalize:Qr},We=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},es=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=y;return}if(h!==y||c!==d||l!==p||u!==g){let m=1-a,f=c*d+l*p+u*g+h*y,w=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let _=Math.sqrt(v),S=Math.atan2(_,f*w);m=Math.sin(m*S)/_,a=Math.sin(a*S)/_}let x=a*w;if(c=c*m+d*x,l=l*m+p*x,u=u*m+g*x,h=h*m+y*x,m===1-a){let _=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=_,l*=_,u*=_,h*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-a*p,e[t+2]=l*g+u*p+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new W,Bd=new es,Ye=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],y=s[0],m=s[3],f=s[6],w=s[1],v=s[4],x=s[7],_=s[2],S=s[5],E=s[8];return r[0]=o*y+a*w+c*_,r[3]=o*m+a*v+c*S,r[6]=o*f+a*x+c*E,r[1]=l*y+u*w+h*_,r[4]=l*m+u*v+h*S,r[7]=l*f+u*x+h*E,r[2]=d*y+p*w+g*_,r[5]=d*m+p*v+g*S,r[8]=d*f+p*x+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,p=l*r-o*c,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*l-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=d*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=p*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lh.makeScale(e,t)),this}rotate(e){return this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lh=new Ye;function of(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function io(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jp(){let n=io("canvas");return n.style.display="block",n}var zd={};function so(n){n in zd||(zd[n]=!0,console.warn(n))}function Kp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Vd=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hd=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $1(){let n={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===gt&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===gt&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?fa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ar]:{primaries:e,whitePoint:i,transfer:fa,toXYZ:Vd,fromXYZ:Hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:e,whitePoint:i,transfer:gt,toXYZ:Vd,fromXYZ:Hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),n}var at=$1();function ji(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function eo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Br,jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Br===void 0&&(Br=io("canvas")),Br.width=e.width,Br.height=e.height;let s=Br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ji(t[i]/255)*255):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},j1=0,ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=mo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uh(s[o].image)):r.push(uh(s[o]))}else r=uh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function uh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var K1=0,hh=new W,xn=class n extends Qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Es,s=Es,r=xi,o=Is,a=ii,c=Pi,l=n.DEFAULT_ANISOTROPY,u=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=mo(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zc:e.x=e.x-Math.floor(e.x);break;case Es:e.x=e.x<0?0:1;break;case Jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zc:e.y=e.y-Math.floor(e.y);break;case Es:e.y=e.y<0?0:1;break;case Jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Zh;xn.DEFAULT_ANISOTROPY=1;var ct=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],y=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(p+1)/2,_=(f+1)/2,S=(u+d)/4,E=(h+y)/4,C=(g+m)/4;return v>x&&v>_?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=E/i):x>_?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=S/s,r=C/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=E/r,s=C/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(h-y)/w,this.z=(d-u)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends Qi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new xn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends Kc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},pa=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qc=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_c.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_c.copy(i.boundingBox)),_c.applyMatrix4(e.matrixWorld),this.union(_c)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),bc.subVectors(this.max,na),zr.subVectors(e.a,na),Vr.subVectors(e.b,na),Hr.subVectors(e.c,na),ys.subVectors(Vr,zr),_s.subVectors(Hr,Vr),er.subVectors(zr,Hr);let t=[0,-ys.z,ys.y,0,-_s.z,_s.y,0,-er.z,er.y,ys.z,0,-ys.x,_s.z,0,-_s.x,er.z,0,-er.x,-ys.y,ys.x,0,-_s.y,_s.x,0,-er.y,er.x,0];return!fh(t,zr,Vr,Hr,bc)||(t=[1,0,0,0,1,0,0,0,1],!fh(t,zr,Vr,Hr,bc))?!1:(Mc.crossVectors(ys,_s),t=[Mc.x,Mc.y,Mc.z],fh(t,zr,Vr,Hr,bc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},qi=[new W,new W,new W,new W,new W,new W,new W,new W],di=new W,_c=new Ai,zr=new W,Vr=new W,Hr=new W,ys=new W,_s=new W,er=new W,na=new W,bc=new W,Mc=new W,tr=new W;function fh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){tr.fromArray(n,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),c=e.dot(tr),l=t.dot(tr),u=i.dot(tr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Q1=new Ai,ia=new W,dh=new W,vi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Q1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ia,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(dh)),this.expandByPoint(ia.copy(e.center).sub(dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Yi=new W,ph=new W,Sc=new W,bs=new W,mh=new W,wc=new W,gh=new W,ma=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ph.copy(e).add(t).multiplyScalar(.5),Sc.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(ph);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Sc),a=bs.dot(this.direction),c=-bs.dot(Sc),l=bs.lengthSq(),u=Math.abs(1-o*o),h,d,p,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ph).addScaledVector(Sc,d),p}intersectSphere(e,t){Yi.subVectors(e.center,this.origin);let i=Yi.dot(this.direction),s=Yi.dot(Yi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,i,s,r){mh.subVectors(t,e),wc.subVectors(i,e),gh.crossVectors(mh,wc);let o=this.direction.dot(gh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bs.subVectors(this.origin,e);let c=a*this.direction.dot(wc.crossVectors(bs,wc));if(c<0)return null;let l=a*this.direction.dot(mh.cross(bs));if(l<0||c+l>o)return null;let u=-a*bs.dot(gh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,d,p,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,d,p,g,y,m)}set(e,t,i,s,r,o,a,c,l,u,h,d,p,g,y,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Gr.setFromMatrixColumn(e,0).length(),r=1/Gr.setFromMatrixColumn(e,1).length(),o=1/Gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,g=l*u,y=l*h;t[0]=d+y*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,g=l*u,y=l*h;t[0]=d-y*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,p=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+y,t[1]=c*h,t[5]=y*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=y-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*c,p=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ex,e,tx)}lookAt(e,t,i){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Ms.crossVectors(i,Wn),Ms.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Ms.crossVectors(i,Wn)),Ms.normalize(),Tc.crossVectors(Wn,Ms),s[0]=Ms.x,s[4]=Tc.x,s[8]=Wn.x,s[1]=Ms.y,s[5]=Tc.y,s[9]=Wn.y,s[2]=Ms.z,s[6]=Tc.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],y=i[6],m=i[10],f=i[14],w=i[3],v=i[7],x=i[11],_=i[15],S=s[0],E=s[4],C=s[8],b=s[12],M=s[1],P=s[5],T=s[9],A=s[13],L=s[2],U=s[6],k=s[10],D=s[14],O=s[3],H=s[7],G=s[11],J=s[15];return r[0]=o*S+a*M+c*L+l*O,r[4]=o*E+a*P+c*U+l*H,r[8]=o*C+a*T+c*k+l*G,r[12]=o*b+a*A+c*D+l*J,r[1]=u*S+h*M+d*L+p*O,r[5]=u*E+h*P+d*U+p*H,r[9]=u*C+h*T+d*k+p*G,r[13]=u*b+h*A+d*D+p*J,r[2]=g*S+y*M+m*L+f*O,r[6]=g*E+y*P+m*U+f*H,r[10]=g*C+y*T+m*k+f*G,r[14]=g*b+y*A+m*D+f*J,r[3]=w*S+v*M+x*L+_*O,r[7]=w*E+v*P+x*U+_*H,r[11]=w*C+v*T+x*k+_*G,r[15]=w*b+v*A+x*D+_*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],y=e[7],m=e[11],f=e[15];return g*(+r*c*h-s*l*h-r*a*d+i*l*d+s*a*p-i*c*p)+y*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*u-r*c*u)+m*(+t*l*h-t*a*p-r*o*h+i*o*p+r*a*u-i*l*u)+f*(-s*a*u-t*c*h+t*a*d+s*o*h-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],y=e[13],m=e[14],f=e[15],w=h*m*l-y*d*l+y*c*p-a*m*p-h*c*f+a*d*f,v=g*d*l-u*m*l-g*c*p+o*m*p+u*c*f-o*d*f,x=u*y*l-g*h*l+g*a*p-o*y*p-u*a*f+o*h*f,_=g*h*c-u*y*c-g*a*d+o*y*d+u*a*m-o*h*m,S=t*w+i*v+s*x+r*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=w*E,e[1]=(y*d*r-h*m*r-y*s*p+i*m*p+h*s*f-i*d*f)*E,e[2]=(a*m*r-y*c*r+y*s*l-i*m*l-a*s*f+i*c*f)*E,e[3]=(h*c*r-a*d*r-h*s*l+i*d*l+a*s*p-i*c*p)*E,e[4]=v*E,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*f-t*c*f)*E,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*p+t*c*p)*E,e[8]=x*E,e[9]=(g*h*r-u*y*r-g*i*p+t*y*p+u*i*f-t*h*f)*E,e[10]=(o*y*r-g*a*r+g*i*l-t*y*l-o*i*f+t*a*f)*E,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*p-t*a*p)*E,e[12]=_*E,e[13]=(u*y*s-g*h*s+g*i*d-t*y*d-u*i*m+t*h*m)*E,e[14]=(g*a*s-o*y*s-g*i*c+t*y*c+o*i*m-t*a*m)*E,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*d+t*a*d)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,p=r*u,g=r*h,y=o*u,m=o*h,f=a*h,w=c*l,v=c*u,x=c*h,_=i.x,S=i.y,E=i.z;return s[0]=(1-(y+f))*_,s[1]=(p+x)*_,s[2]=(g-v)*_,s[3]=0,s[4]=(p-x)*S,s[5]=(1-(d+f))*S,s[6]=(m+w)*S,s[7]=0,s[8]=(g+v)*E,s[9]=(m-w)*E,s[10]=(1-(d+y))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Gr.set(s[0],s[1],s[2]).length(),o=Gr.set(s[4],s[5],s[6]).length(),a=Gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pi.copy(this);let l=1/r,u=1/o,h=1/a;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=u,pi.elements[5]*=u,pi.elements[6]*=u,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,t.setFromRotationMatrix(pi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=gi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===gi)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===da)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=gi,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===gi)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===da)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Gr=new W,pi=new dt,ex=new W(0,0,0),tx=new W(1,1,1),Ms=new W,Tc=new W,Wn=new W,Gd=new dt,Wd=new es,Ci=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nx=0,Xd=new W,Wr=new es,Zi=new dt,Ec=new W,sa=new W,ix=new W,sx=new es,qd=new W(1,0,0),Yd=new W(0,1,0),Zd=new W(0,0,1),Jd={type:"added"},rx={type:"removed"},Xr={type:"childadded",child:null},xh={type:"childremoved",child:null},Yn=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new Ci,i=new es,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ye}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(qd,e)}rotateY(e){return this.rotateOnAxis(Yd,e)}rotateZ(e){return this.rotateOnAxis(Zd,e)}translateOnAxis(e,t){return Xd.copy(e).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qd,e)}translateY(e){return this.translateOnAxis(Yd,e)}translateZ(e){return this.translateOnAxis(Zd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ec.copy(e):Ec.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(sa,Ec,this.up):Zi.lookAt(Ec,sa,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(Zi),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jd),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rx),xh.child=e,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jd),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,ix),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,sx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Yn.DEFAULT_UP=new W(0,1,0);Yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new W,Ji=new W,vh=new W,$i=new W,qr=new W,Yr=new W,$d=new W,yh=new W,_h=new W,bh=new W,Mh=new ct,Sh=new ct,wh=new ct,Ts=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){mi.subVectors(s,t),Ji.subVectors(i,t),vh.subVectors(e,t);let o=mi.dot(mi),a=mi.dot(Ji),c=mi.dot(vh),l=Ji.dot(Ji),u=Ji.dot(vh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$i.x),c.addScaledVector(o,$i.y),c.addScaledVector(a,$i.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Mh.setScalar(0),Sh.setScalar(0),wh.setScalar(0),Mh.fromBufferAttribute(e,t),Sh.fromBufferAttribute(e,i),wh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Mh,r.x),o.addScaledVector(Sh,r.y),o.addScaledVector(wh,r.z),o}static isFrontFacing(e,t,i,s){return mi.subVectors(i,t),Ji.subVectors(e,t),mi.cross(Ji).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),mi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,i),Yr.subVectors(r,i),yh.subVectors(e,i);let c=qr.dot(yh),l=Yr.dot(yh);if(c<=0&&l<=0)return t.copy(i);_h.subVectors(e,s);let u=qr.dot(_h),h=Yr.dot(_h);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(qr,o);bh.subVectors(e,r);let p=qr.dot(bh),g=Yr.dot(bh);if(g>=0&&p<=g)return t.copy(r);let y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Yr,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return $d.subVectors(r,s),a=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector($d,a);let f=1/(m+y+d);return o=y*f,a=d*f,t.copy(i).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},Ac={h:0,s:0,l:0};function Th(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=rf(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Th(o,r,e+1/3),this.g=Th(o,r,e),this.b=Th(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=qn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qn){let i=Qp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return at.workingToColorSpace(pn.copy(this),e),Math.round(et(pn.r*255,0,255))*65536+Math.round(et(pn.g*255,0,255))*256+Math.round(et(pn.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(pn.copy(this),t);let i=pn.r,s=pn.g,r=pn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=qn){at.workingToColorSpace(pn.copy(this),e);let t=pn.r,i=pn.g,s=pn.b;return e!==qn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(Ac);let i=ua(Ss.h,Ac.h,t),s=ua(Ss.s,Ac.s,t),r=ua(Ss.l,Ac.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new nt;nt.NAMES=Qp;var ox=0,Cs=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=mo(),this.name="",this.type="Material",this.blending=rr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qc,this.blendDst=Yc,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==qc&&(i.blendSrc=this.blendSrc),this.blendDst!==Yc&&(i.blendDst=this.blendDst),this.blendEquation!==As&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},cr=class extends Cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Zt=new W,Cc=new We,ax=0,jt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ax++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fh,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix3(e),this.setXY(t,Cc.x,Cc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Sn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),s=Sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Sn(t,this.array),i=Sn(i,this.array),s=Sn(s,this.array),r=Sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fh&&(e.usage=this.usage),e}};var xa=class extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var va=class extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rt=class extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},cx=0,ti=new dt,Eh=new Yn,Zr=new W,Xn=new Ai,ra=new Ai,sn=new W,Pt=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(of(e)?va:xa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,i){return ti.makeTranslation(e,t,i),this.applyMatrix4(ti),this}scale(e,t,i){return ti.makeScale(e,t,i),this.applyMatrix4(ti),this}lookAt(e){return Eh.lookAt(e),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Xn.min,ra.min),Xn.expandByPoint(sn),sn.addVectors(Xn.max,ra.max),Xn.expandByPoint(sn)):(Xn.expandByPoint(ra.min),Xn.expandByPoint(ra.max))}Xn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)sn.fromBufferAttribute(a,l),c&&(Zr.fromBufferAttribute(e,l),sn.add(Zr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new W,c[C]=new W;let l=new W,u=new W,h=new W,d=new We,p=new We,g=new We,y=new W,m=new W;function f(C,b,M){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,M),d.fromBufferAttribute(r,C),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),p.sub(d),g.sub(d);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(P),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(P),a[C].add(y),a[b].add(y),a[M].add(y),c[C].add(m),c[b].add(m),c[M].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,b=w.length;C<b;++C){let M=w[C],P=M.start,T=M.count;for(let A=P,L=P+T;A<L;A+=3)f(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let v=new W,x=new W,_=new W,S=new W;function E(C){_.fromBufferAttribute(s,C),S.copy(_);let b=a[C];v.copy(b),v.sub(_.multiplyScalar(_.dot(b))).normalize(),x.crossVectors(S,b);let P=x.dot(c[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,b=w.length;C<b;++C){let M=w[C],P=M.start,T=M.count;for(let A=P,L=P+T;A<L;A+=3)E(e.getX(A+0)),E(e.getX(A+1)),E(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,u=new W,h=new W;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new jt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jd=new dt,nr=new ma,Rc=new vi,Kd=new W,Pc=new W,Ic=new W,Lc=new W,Ah=new W,Dc=new W,Qd=new W,Uc=new W,it=class extends Yn{constructor(e=new Pt,t=new cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Dc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Ah.fromBufferAttribute(h,e),o?Dc.addScaledVector(Ah,u):Dc.addScaledVector(Ah.sub(t),u))}t.add(Dc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rc.copy(i.boundingSphere),Rc.applyMatrix4(r),nr.copy(e.ray).recast(e.near),!(Rc.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Rc,Kd)===null||nr.origin.distanceToSquared(Kd)>(e.far-e.near)**2))&&(jd.copy(r).invert(),nr.copy(e.ray).applyMatrix4(jd),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=w,_=v;x<_;x+=3){let S=a.getX(x),E=a.getX(x+1),C=a.getX(x+2);s=Nc(this,f,e,i,l,u,h,S,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let w=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=Nc(this,o,e,i,l,u,h,w,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),v=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=w,_=v;x<_;x+=3){let S=x,E=x+1,C=x+2;s=Nc(this,f,e,i,l,u,h,S,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let w=m,v=m+1,x=m+2;s=Nc(this,o,e,i,l,u,h,w,v,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function lx(n,e,t,i,s,r,o,a){let c;if(e.side===En?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Ki,a),c===null)return null;Uc.copy(a),Uc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Uc);return l<t.near||l>t.far?null:{distance:l,point:Uc.clone(),object:n}}function Nc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Pc),n.getVertexPosition(c,Ic),n.getVertexPosition(l,Lc);let u=lx(n,e,t,i,Pc,Ic,Lc,Qd);if(u){let h=new W;Ts.getBarycoord(Qd,Pc,Ic,Lc,h),s&&(u.uv=Ts.getInterpolatedAttribute(s,a,c,l,h,new We)),r&&(u.uv1=Ts.getInterpolatedAttribute(r,a,c,l,h,new We)),o&&(u.normal=Ts.getInterpolatedAttribute(o,a,c,l,h,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new W,materialIndex:0};Ts.getNormal(Pc,Ic,Lc,d.normal),u.face=d,u.barycoord=h}return u}var oo=class n extends Pt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(h,2));function g(y,m,f,w,v,x,_,S,E,C,b){let M=x/E,P=_/C,T=x/2,A=_/2,L=S/2,U=E+1,k=C+1,D=0,O=0,H=new W;for(let G=0;G<k;G++){let J=G*P-A;for(let ne=0;ne<U;ne++){let oe=ne*M-T;H[y]=oe*w,H[m]=J*v,H[f]=L,l.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[f]=S>0?1:-1,u.push(H.x,H.y,H.z),h.push(ne/E),h.push(1-G/C),D+=1}}for(let G=0;G<C;G++)for(let J=0;J<E;J++){let ne=d+J+U*G,oe=d+J+U*(G+1),ue=d+(J+1)+U*(G+1),Z=d+(J+1)+U*G;c.push(ne,oe,Z),c.push(oe,ue,Z),O+=6}a.addGroup(p,O,b),p+=O,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function mr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function vn(n){let e={};for(let t=0;t<n.length;t++){let i=mr(n[t]);for(let s in i)e[s]=i[s]}return e}function ux(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function af(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var em={clone:mr,merge:vn},hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hx,this.fragmentShader=fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=ux(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},lr=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ws=new W,ep=new We,tp=new We,mn=class extends lr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,ep,tp),t.subVectors(tp,ep)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(la*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jr=-90,$r=1,el=class extends Yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Jr,$r,e,t);s.layers=this.layers,this.add(s);let r=new mn(Jr,$r,e,t);r.layers=this.layers,this.add(r);let o=new mn(Jr,$r,e,t);o.layers=this.layers,this.add(o);let a=new mn(Jr,$r,e,t);a.layers=this.layers,this.add(a);let c=new mn(Jr,$r,e,t);c.layers=this.layers,this.add(c);let l=new mn(Jr,$r,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ya=class extends xn{constructor(e=[],t=fr,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ya(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oo(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:ns});r.uniforms.tEquirect.value=t;let o=new it(s,r),a=t.minFilter;return t.minFilter===Is&&(t.minFilter=xi),new el(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},gn=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dx={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),f=this._getHandJoint(l,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var wn=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var nl=class extends xn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Nn,u=Nn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kn=class extends jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jr=new dt,np=new dt,kc=[],ip=new Ai,px=new dt,oa=new it,aa=new vi,ts=class extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new kn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,px)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jr),ip.copy(e.boundingBox).applyMatrix4(jr),this.boundingBox.union(ip)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jr),aa.copy(e.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(i),e.ray.intersectsSphere(aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),np.multiplyMatrices(i,jr),oa.matrixWorld=np,oa.raycast(e,kc);for(let o=0,a=kc.length;o<a;o++){let c=kc[o];c.instanceId=r,c.object=this,t.push(c)}kc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new nl(new Float32Array(s*this.count),s,this.count,Rl,_i));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ch=new W,mx=new W,gx=new Ye,Ei=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ch.subVectors(i,t).cross(mx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ch),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gx.getNormalMatrix(e),s=this.coplanarPoint(Ch).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new vi,xx=new We(.5,.5),Fc=new W,_a=class{constructor(e=new Ei,t=new Ei,i=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],y=r[9],m=r[10],f=r[11],w=r[12],v=r[13],x=r[14],_=r[15];if(s[0].setComponents(l-o,p-u,f-g,_-w).normalize(),s[1].setComponents(l+o,p+u,f+g,_+w).normalize(),s[2].setComponents(l+a,p+h,f+y,_+v).normalize(),s[3].setComponents(l-a,p-h,f-y,_-v).normalize(),i)s[4].setComponents(c,d,m,x).normalize(),s[5].setComponents(l-c,p-d,f-m,_-x).normalize();else if(s[4].setComponents(l-c,p-d,f-m,_-x).normalize(),t===gi)s[5].setComponents(l+c,p+d,f+m,_+x).normalize();else if(t===da)s[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=xx.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Fc.x=s.normal.x>0?e.max.x:e.min.x,Fc.y=s.normal.y>0?e.max.y:e.min.y,Fc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var il=class extends Cs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sp=new dt,Oh=new ma,Oc=new vi,Bc=new W,yi=class extends Yn{constructor(e=new Pt,t=new il){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oc.copy(i.boundingSphere),Oc.applyMatrix4(s),Oc.radius+=r,e.ray.intersectsSphere(Oc)===!1)return;sp.copy(s).invert(),Oh.copy(e.ray).applyMatrix4(sp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,y=p;g<y;g++){let m=l.getX(g);Bc.fromBufferAttribute(h,m),rp(Bc,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,y=p;g<y;g++)Bc.fromBufferAttribute(h,g),rp(Bc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function rp(n,e,t,i,s,r,o){let a=Oh.distanceSqToPoint(n);if(a<t){let c=new W;Oh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ba=class extends xn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ma=class extends xn{constructor(e,t,i=Ls,s,r,o,a=Nn,c=Nn,l,u=to,h=1){if(u!==to&&u!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sa=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var wa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new We:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new W,s=[],r=[],o=[],a=new W,c=new dt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(et(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(et(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function cf(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var zc=new W,Rh=new cf,Ph=new cf,Ih=new cf,Ta=class extends wa{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new W){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(zc.subVectors(s[0],s[1]).add(s[0]),l=zc);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(zc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=zc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Rh.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,y,m),Ph.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,y,m),Ih.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(Rh.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Ph.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Ih.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(Rh.calc(c),Ph.calc(c),Ih.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vx(n,e){let t=1-n;return t*t*e}function yx(n,e){return 2*(1-n)*n*e}function _x(n,e){return n*n*e}function Lh(n,e,t,i){return vx(n,e)+yx(n,t)+_x(n,i)}var Ea=class extends wa{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Lh(e,s.x,r.x,o.x),Lh(e,s.y,r.y,o.y),Lh(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};function bx(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=tm(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Ex(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let p=n[d],g=n[d+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Aa(r,o,t,a,c,l,0),o}function tm(n,e,t,i,s){let r;if(s===Fx(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=op(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=op(o/i|0,n[o],n[o+1],r);return r&&co(r,r.next)&&(Ra(r),r=r.next),r}function ur(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(co(t,t.next)||Ot(t.prev,t,t.next)===0)){if(Ra(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Aa(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Ix(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Sx(n,i,s,r):Mx(n)){e.push(c.i,n.i,l.i),Ra(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=wx(ur(n),e),Aa(n,e,t,i,s,r,2)):o===2&&Tx(n,e,t,i,s,r):Aa(ur(n),e,t,i,s,r,1);break}}}function Mx(n){let e=n.prev,t=n,i=n.next;if(Ot(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&ca(s,a,r,c,o,l,g.x,g.y)&&Ot(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Sx(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ot(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,c,l),g=Math.min(u,h,d),y=Math.max(a,c,l),m=Math.max(u,h,d),f=Bh(p,g,e,t,i),w=Bh(y,m,e,t,i),v=n.prevZ,x=n.nextZ;for(;v&&v.z>=f&&x&&x.z<=w;){if(v.x>=p&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ca(a,u,c,h,l,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ca(a,u,c,h,l,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=y&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&ca(a,u,c,h,l,d,v.x,v.y)&&Ot(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=w;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ca(a,u,c,h,l,d,x.x,x.y)&&Ot(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function wx(n,e){let t=n;do{let i=t.prev,s=t.next.next;!co(i,s)&&im(i,t,t.next,s)&&Ca(i,s)&&Ca(s,i)&&(e.push(i.i,t.i,s.i),Ra(t),Ra(t.next),t=n=s),t=t.next}while(t!==n);return ur(t)}function Tx(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ux(o,a)){let c=sm(o,a);o=ur(o,o.next),c=ur(c,c.next),Aa(o,e,t,i,s,r,0),Aa(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ex(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=tm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Dx(l))}s.sort(Ax);for(let r=0;r<s.length;r++)t=Cx(s[r],t);return t}function Ax(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Cx(n,e){let t=Rx(n,e);if(!t)return e;let i=sm(t,n);return ur(i,i.next),ur(t,t.next)}function Rx(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(co(n,t))return t;do{if(co(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&nm(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Ca(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Px(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Px(n,e){return Ot(n.prev,n,e.prev)<0&&Ot(e.next,n,n.next)<0}function Ix(n,e,t,i){let s=n;do s.z===0&&(s.z=Bh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Lx(s)}function Lx(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Bh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Dx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function nm(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function ca(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&nm(n,e,t,i,s,r,o,a)}function Ux(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Nx(n,e)&&(Ca(n,e)&&Ca(e,n)&&kx(n,e)&&(Ot(n.prev,n,e.prev)||Ot(n,e.prev,e))||co(n,e)&&Ot(n.prev,n,n.next)>0&&Ot(e.prev,e,e.next)>0)}function Ot(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function co(n,e){return n.x===e.x&&n.y===e.y}function im(n,e,t,i){let s=Hc(Ot(n,e,t)),r=Hc(Ot(n,e,i)),o=Hc(Ot(t,i,n)),a=Hc(Ot(t,i,e));return!!(s!==r&&o!==a||s===0&&Vc(n,t,e)||r===0&&Vc(n,i,e)||o===0&&Vc(t,n,i)||a===0&&Vc(t,e,i))}function Vc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Hc(n){return n>0?1:n<0?-1:0}function Nx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&im(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ca(n,e){return Ot(n.prev,n,n.next)<0?Ot(n,e,n.next)>=0&&Ot(n,n.prev,e)>=0:Ot(n,e,n.prev)<0||Ot(n,n.next,e)<0}function kx(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sm(n,e){let t=zh(n.i,n.x,n.y),i=zh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function op(n,e,t,i){let s=zh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ra(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fx(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Vh=class{static triangulate(e,t,i=2){return bx(e,t,i)}},Pa=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];ap(e),cp(i,e);let o=e.length;t.forEach(ap);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,cp(i,t[c]);let a=Vh.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ap(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function cp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Tn=class n extends Pt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,p=[],g=[],y=[],m=[];for(let f=0;f<u;f++){let w=f*d-o;for(let v=0;v<l;v++){let x=v*h-r;g.push(x,-w,0),y.push(0,0,1),m.push(v/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let v=w+l*f,x=w+l*(f+1),_=w+1+l*(f+1),S=w+1+l*f;p.push(v,x,S),p.push(x,_,S)}this.setIndex(p),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var sl=class extends Cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends Cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ox(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var hr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ol=class extends hr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:r=e,a=2*t-i;break;case Nh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Uh:o=e,c=2*i-t;break;case Nh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,f=-d*m+2*d*y-d*g,w=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*g+1,v=(-1-p)*m+(1.5+p)*y+.5*g,x=p*m-p*y;for(let _=0;_!==a;++_)r[_]=f*o[u+_]+w*o[l+_]+v*o[c+_]+x*o[h+_];return r}},al=class extends hr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},cl=class extends hr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gc(t,this.TimeBufferType),this.values=Gc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gc(e.times,Array),values:Gc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ha:t=this.InterpolantFactoryMethodDiscrete;break;case $c:t=this.InterpolantFactoryMethodLinear;break;case Wc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Ox(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=$c;var Rs=class extends Zn{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=ha;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};ll.prototype.ValueTypeName="color";var ul=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};ul.prototype.ValueTypeName="number";var hl=class extends hr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)es.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ia=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Zn{constructor(e,t,i){super(e,t,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=ha;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};fl.prototype.ValueTypeName="vector";var Xc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},dl=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rm=new dl,lo=class{constructor(e){this.manager=e!==void 0?e:rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};lo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=new WeakMap,pl=class extends lo{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Xc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Kr.get(o);h===void 0&&(h=[],Kr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=io("img");function c(){u(),t&&t(this);let h=Kr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}Kr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Xc.remove(`image:${e}`);let d=Kr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(h)}Kr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Xc.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var La=class extends lo{constructor(e){super(e)}load(e,t,i,s){let r=new xn,o=new pl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var ni=class extends lr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Da=class extends Pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ml=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var lf="\\[\\]\\.:\\/",Bx=new RegExp("["+lf+"]","g"),uf="[^"+lf+"]",zx="[^"+lf.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",uf),Hx=/(WCOD+)?/.source.replace("WCOD",zx),Gx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uf),Wx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uf),Xx=new RegExp("^"+Vx+Hx+Gx+Wx+"$"),qx=["material","materials","bones","map"],Hh=class{constructor(e,t,i){let s=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bx,"")}static parseTrackName(e){let t=Xx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);qx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Hh;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M3=new Float32Array(1);function hf(n,e,t,i){let s=Yx(i);switch(t){case Qh:return n*e;case Rl:return n*e/s.components*s.byteLength;case Pl:return n*e/s.components*s.byteLength;case tf:return n*e*2/s.components*s.byteLength;case Il:return n*e*2/s.components*s.byteLength;case ef:return n*e*3/s.components*s.byteLength;case ii:return n*e*4/s.components*s.byteLength;case Ll:return n*e*4/s.components*s.byteLength;case ka:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:case kl:return Math.max(n,16)*Math.max(e,8)/4;case Dl:case Nl:return Math.max(n,8)*Math.max(e,8)/2;case Fl:case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case eu:case tu:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case iu:case su:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ru:case ou:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yx(n){switch(n){case Pi:case Jh:return{byteLength:1,components:1};case uo:case $h:case ho:return{byteLength:2,components:1};case Al:case Cl:return{byteLength:2,components:4};case Ls:case El:case _i:return{byteLength:4,components:1};case jh:case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Rm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Jx(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],y=h[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let y=h[p];n.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var $x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jx=`#ifdef USE_ALPHAHASH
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
#endif`,Kx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nv=`#ifdef USE_AOMAP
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
#endif`,iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sv=`#ifdef USE_BATCHING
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
#endif`,rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ov=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lv=`#ifdef USE_IRIDESCENCE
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
#endif`,uv=`#ifdef USE_BUMPMAP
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
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yv=`#define PI 3.141592653589793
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
} // validated`,_v=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bv=`vec3 transformedNormal = objectNormal;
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
#endif`,Mv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ev="gl_FragColor = linearToOutputTexel( gl_FragColor );",Av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fv=`#ifdef USE_GRADIENTMAP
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
}`,Ov=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vv=`uniform bool receiveShadow;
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
#endif`,Hv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yv=`PhysicalMaterial material;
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
#endif`,Zv=`struct PhysicalMaterial {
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
}`,Jv=`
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
#endif`,$v=`#if defined( RE_IndirectDiffuse )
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
#endif`,jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ry=`#if defined( USE_POINTS_UV )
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
#endif`,oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ly=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`#ifdef USE_MORPHTARGETS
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
#endif`,fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vy=`#ifdef USE_NORMALMAP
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
#endif`,yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,by=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,My=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ey=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ay=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Py=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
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
}`,Ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,By=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gy=`#ifdef USE_TRANSMISSION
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
#endif`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$y=`uniform sampler2D t2D;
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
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
}`,n_=`#if DEPTH_PACKING == 3200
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
}`,i_=`#define DISTANCE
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
}`,s_=`#define DISTANCE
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
}`,r_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`uniform float scale;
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
}`,c_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,u_=`uniform vec3 diffuse;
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
}`,h_=`#define LAMBERT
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
}`,f_=`#define LAMBERT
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
}`,d_=`#define MATCAP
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
}`,p_=`#define MATCAP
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
}`,m_=`#define NORMAL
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
}`,g_=`#define NORMAL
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
}`,x_=`#define PHONG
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
}`,v_=`#define PHONG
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
}`,y_=`#define STANDARD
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
}`,__=`#define STANDARD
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
}`,b_=`#define TOON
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
}`,M_=`#define TOON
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
}`,S_=`uniform float size;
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,E_=`uniform vec3 color;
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
}`,A_=`uniform float rotation;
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
}`,C_=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:$x,alphahash_pars_fragment:jx,alphamap_fragment:Kx,alphamap_pars_fragment:Qx,alphatest_fragment:ev,alphatest_pars_fragment:tv,aomap_fragment:nv,aomap_pars_fragment:iv,batching_pars_vertex:sv,batching_vertex:rv,begin_vertex:ov,beginnormal_vertex:av,bsdfs:cv,iridescence_fragment:lv,bumpmap_pars_fragment:uv,clipping_planes_fragment:hv,clipping_planes_pars_fragment:fv,clipping_planes_pars_vertex:dv,clipping_planes_vertex:pv,color_fragment:mv,color_pars_fragment:gv,color_pars_vertex:xv,color_vertex:vv,common:yv,cube_uv_reflection_fragment:_v,defaultnormal_vertex:bv,displacementmap_pars_vertex:Mv,displacementmap_vertex:Sv,emissivemap_fragment:wv,emissivemap_pars_fragment:Tv,colorspace_fragment:Ev,colorspace_pars_fragment:Av,envmap_fragment:Cv,envmap_common_pars_fragment:Rv,envmap_pars_fragment:Pv,envmap_pars_vertex:Iv,envmap_physical_pars_fragment:Hv,envmap_vertex:Lv,fog_vertex:Dv,fog_pars_vertex:Uv,fog_fragment:Nv,fog_pars_fragment:kv,gradientmap_pars_fragment:Fv,lightmap_pars_fragment:Ov,lights_lambert_fragment:Bv,lights_lambert_pars_fragment:zv,lights_pars_begin:Vv,lights_toon_fragment:Gv,lights_toon_pars_fragment:Wv,lights_phong_fragment:Xv,lights_phong_pars_fragment:qv,lights_physical_fragment:Yv,lights_physical_pars_fragment:Zv,lights_fragment_begin:Jv,lights_fragment_maps:$v,lights_fragment_end:jv,logdepthbuf_fragment:Kv,logdepthbuf_pars_fragment:Qv,logdepthbuf_pars_vertex:ey,logdepthbuf_vertex:ty,map_fragment:ny,map_pars_fragment:iy,map_particle_fragment:sy,map_particle_pars_fragment:ry,metalnessmap_fragment:oy,metalnessmap_pars_fragment:ay,morphinstance_vertex:cy,morphcolor_vertex:ly,morphnormal_vertex:uy,morphtarget_pars_vertex:hy,morphtarget_vertex:fy,normal_fragment_begin:dy,normal_fragment_maps:py,normal_pars_fragment:my,normal_pars_vertex:gy,normal_vertex:xy,normalmap_pars_fragment:vy,clearcoat_normal_fragment_begin:yy,clearcoat_normal_fragment_maps:_y,clearcoat_pars_fragment:by,iridescence_pars_fragment:My,opaque_fragment:Sy,packing:wy,premultiplied_alpha_fragment:Ty,project_vertex:Ey,dithering_fragment:Ay,dithering_pars_fragment:Cy,roughnessmap_fragment:Ry,roughnessmap_pars_fragment:Py,shadowmap_pars_fragment:Iy,shadowmap_pars_vertex:Ly,shadowmap_vertex:Dy,shadowmask_pars_fragment:Uy,skinbase_vertex:Ny,skinning_pars_vertex:ky,skinning_vertex:Fy,skinnormal_vertex:Oy,specularmap_fragment:By,specularmap_pars_fragment:zy,tonemapping_fragment:Vy,tonemapping_pars_fragment:Hy,transmission_fragment:Gy,transmission_pars_fragment:Wy,uv_pars_fragment:Xy,uv_pars_vertex:qy,uv_vertex:Yy,worldpos_vertex:Zy,background_vert:Jy,background_frag:$y,backgroundCube_vert:jy,backgroundCube_frag:Ky,cube_vert:Qy,cube_frag:e_,depth_vert:t_,depth_frag:n_,distanceRGBA_vert:i_,distanceRGBA_frag:s_,equirect_vert:r_,equirect_frag:o_,linedashed_vert:a_,linedashed_frag:c_,meshbasic_vert:l_,meshbasic_frag:u_,meshlambert_vert:h_,meshlambert_frag:f_,meshmatcap_vert:d_,meshmatcap_frag:p_,meshnormal_vert:m_,meshnormal_frag:g_,meshphong_vert:x_,meshphong_frag:v_,meshphysical_vert:y_,meshphysical_frag:__,meshtoon_vert:b_,meshtoon_frag:M_,points_vert:S_,points_frag:w_,shadow_vert:T_,shadow_frag:E_,sprite_vert:A_,sprite_frag:C_},be={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Ii={basic:{uniforms:vn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:vn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new nt(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:vn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:vn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:vn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new nt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:vn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:vn([be.points,be.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:vn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:vn([be.common,be.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:vn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:vn([be.sprite,be.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:vn([be.common,be.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:vn([be.lights,be.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Ii.physical={uniforms:vn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var au={r:0,b:0,g:0},gr=new Ci,R_=new dt;function P_(n,e,t,i,s,r,o){let a=new nt(0),c=r===!0?0:1,l,u,h=null,d=0,p=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function y(v){let x=!1,_=g(v);_===null?f(a,c):_&&_.isColor&&(f(_,1),x=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,x){let _=g(x);_&&(_.isCubeTexture||_.mapping===Ua)?(u===void 0&&(u=new it(new oo(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:mr(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),gr.copy(x.backgroundRotation),gr.x*=-1,gr.y*=-1,gr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(gr.y*=-1,gr.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(R_.makeRotationFromEuler(gr)),u.material.toneMapped=at.getTransfer(_.colorSpace)!==gt,(h!==_||d!==_.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,p=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new it(new Tn(2,2),new $e({name:"BackgroundMaterial",uniforms:mr(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=at.getTransfer(_.colorSpace)!==gt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,x){v.getRGB(au,af(n)),i.buffers.color.setClear(au.r,au.g,au.b,x,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(a,c)},render:y,addToRenderList:m,dispose:w}}function I_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,P,T,A,L){let U=!1,k=h(A,T,P);r!==k&&(r=k,l(r.object)),U=p(M,A,T,L),U&&g(M,A,T,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(M,P,T,A),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,P,T){let A=T.wireframe===!0,L=i[M.id];L===void 0&&(L={},i[M.id]=L);let U=L[P.id];U===void 0&&(U={},L[P.id]=U);let k=U[A];return k===void 0&&(k=d(c()),U[A]=k),k}function d(M){let P=[],T=[],A=[];for(let L=0;L<t;L++)P[L]=0,T[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:T,attributeDivisors:A,object:M,attributes:{},index:null}}function p(M,P,T,A){let L=r.attributes,U=P.attributes,k=0,D=T.getAttributes();for(let O in D)if(D[O].location>=0){let G=L[O],J=U[O];if(J===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),G===void 0||G.attribute!==J||J&&G.data!==J.data)return!0;k++}return r.attributesNum!==k||r.index!==A}function g(M,P,T,A){let L={},U=P.attributes,k=0,D=T.getAttributes();for(let O in D)if(D[O].location>=0){let G=U[O];G===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(G=M.instanceColor));let J={};J.attribute=G,G&&G.data&&(J.data=G.data),L[O]=J,k++}r.attributes=L,r.attributesNum=k,r.index=A}function y(){let M=r.newAttributes;for(let P=0,T=M.length;P<T;P++)M[P]=0}function m(M){f(M,0)}function f(M,P){let T=r.newAttributes,A=r.enabledAttributes,L=r.attributeDivisors;T[M]=1,A[M]===0&&(n.enableVertexAttribArray(M),A[M]=1),L[M]!==P&&(n.vertexAttribDivisor(M,P),L[M]=P)}function w(){let M=r.newAttributes,P=r.enabledAttributes;for(let T=0,A=P.length;T<A;T++)P[T]!==M[T]&&(n.disableVertexAttribArray(T),P[T]=0)}function v(M,P,T,A,L,U,k){k===!0?n.vertexAttribIPointer(M,P,T,L,U):n.vertexAttribPointer(M,P,T,A,L,U)}function x(M,P,T,A){y();let L=A.attributes,U=T.getAttributes(),k=P.defaultAttributeValues;for(let D in U){let O=U[D];if(O.location>=0){let H=L[D];if(H===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),H!==void 0){let G=H.normalized,J=H.itemSize,ne=e.get(H);if(ne===void 0)continue;let oe=ne.buffer,ue=ne.type,Z=ne.bytesPerElement,B=ue===n.INT||ue===n.UNSIGNED_INT||H.gpuType===El;if(H.isInterleavedBufferAttribute){let z=H.data,K=z.stride,re=H.offset;if(z.isInstancedInterleavedBuffer){for(let se=0;se<O.locationSize;se++)f(O.location+se,z.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let se=0;se<O.locationSize;se++)m(O.location+se);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let se=0;se<O.locationSize;se++)v(O.location+se,J/O.locationSize,ue,G,K*Z,(re+J/O.locationSize*se)*Z,B)}else{if(H.isInstancedBufferAttribute){for(let z=0;z<O.locationSize;z++)f(O.location+z,H.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let z=0;z<O.locationSize;z++)m(O.location+z);n.bindBuffer(n.ARRAY_BUFFER,oe);for(let z=0;z<O.locationSize;z++)v(O.location+z,J/O.locationSize,ue,G,J*Z,J/O.locationSize*z*Z,B)}}else if(k!==void 0){let G=k[D];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(O.location,G);break;case 3:n.vertexAttrib3fv(O.location,G);break;case 4:n.vertexAttrib4fv(O.location,G);break;default:n.vertexAttrib1fv(O.location,G)}}}}w()}function _(){C();for(let M in i){let P=i[M];for(let T in P){let A=P[T];for(let L in A)u(A[L].object),delete A[L];delete P[T]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let T in P){let A=P[T];for(let L in A)u(A[L].object),delete A[L];delete P[T]}delete i[M.id]}function E(M){for(let P in i){let T=i[P];if(T[M.id]===void 0)continue;let A=T[M.id];for(let L in A)u(A[L].object),delete A[L];delete T[M.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:_,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function L_(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function c(l,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*d[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function D_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==ii&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===ho&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Pi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==_i&&!C)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:_,maxSamples:S}}function U_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Ei,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let w=r?0:i,v=w*4,x=f.clippingState||null;c.value=x,x=u(g,d,v,p);for(let _=0;_!==v;++_)x[_]=t[_];f.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let f=p+y*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,x=p;v!==y;++v,x+=4)o.copy(h[v]).applyMatrix4(w,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function N_(n){let e=new WeakMap;function t(o,a){return a===Sl?o.mapping=fr:a===wl&&(o.mapping=dr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Sl||a===wl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new tl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var xo=4,om=[.125,.215,.35,.446,.526,.582],yr=20,ff=new ni,am=new nt,df=null,pf=0,mf=0,gf=!1,vr=(1+Math.sqrt(5))/2,go=1/vr,cm=[new W(-vr,go,0),new W(vr,go,0),new W(-go,0,vr),new W(go,0,vr),new W(0,vr,-go),new W(0,vr,go),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],k_=new W,uu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=k_}=r;df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=um(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(df,pf,mf),this._renderer.xr.enabled=gf,e.scissorTest=!1,cu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fr||e.mapping===dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:ho,format:ii,colorSpace:ar,depthBuffer:!1},s=lm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lm(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=F_(r)),this._blurMaterial=O_(r,e,t)}return s}_compileMaterial(e){let t=new it(this._lodPlanes[0],e);this._renderer.compile(t,ff)}_sceneToCubeUV(e,t,i,s,r){let c=new mn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(am),h.toneMapping=ss,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let y=new cr({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),m=new it(new oo,y),f=!1,w=e.background;w?w.isColor&&(y.color.copy(w),e.background=null,f=!0):(y.color.copy(am),f=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let _=this._cubeSize;cu(s,x*_,v>2?_:0,_,_),h.setRenderTarget(s),f&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===fr||e.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=um());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new it(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;cu(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,ff)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=cm[(s-r-1)%cm.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new it(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*yr-1),y=r/g,m=isFinite(r)?1+Math.floor(u*y):yr;m>yr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yr}`);let f=[],w=0;for(let E=0;E<yr;++E){let C=E/y,b=Math.exp(-C*C/2);f.push(b),E===0?w+=b:E<m&&(w+=2*b)}for(let E=0;E<f.length;E++)f[E]=f[E]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let x=this._sizeLods[s],_=3*x*(s>v-xo?s-v+xo:0),S=4*(this._cubeSize-x);cu(t,_,S,3*x,2*x),c.setRenderTarget(t),c.render(h,ff)}};function F_(n){let e=[],t=[],i=[],s=n,r=n-xo+1+om.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-xo?c=om[o-n+xo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,y=3,m=2,f=1,w=new Float32Array(y*g*p),v=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let S=0;S<p;S++){let E=S%3*2/3-1,C=S>2?0:-1,b=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];w.set(b,y*g*S),v.set(d,m*g*S);let M=[S,S,S,S,S,S];x.set(M,f*g*S)}let _=new Pt;_.setAttribute("position",new jt(w,y)),_.setAttribute("uv",new jt(v,m)),_.setAttribute("faceIndex",new jt(x,f)),e.push(_),s>xo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function lm(n,e,t){let i=new rn(n,e,t);return i.texture.mapping=Ua,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cu(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function O_(n,e,t){let i=new Float32Array(yr),s=new W(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:yr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ef(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function um(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ef(),fragmentShader:`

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
		`,blending:ns,depthTest:!1,depthWrite:!1})}function hm(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ns,depthTest:!1,depthWrite:!1})}function Ef(){return`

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
	`}function B_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Sl||c===wl,u=c===fr||c===dr;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new uu(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new uu(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function z_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&so("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function V_(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(h){let d=[],p=h.index,g=h.attributes.position,y=0;if(p!==null){let w=p.array;y=p.version;for(let v=0,x=w.length;v<x;v+=3){let _=w[v+0],S=w[v+1],E=w[v+2];d.push(_,S,S,E,E,_)}}else if(g!==void 0){let w=g.array;y=g.version;for(let v=0,x=w.length/3-1;v<x;v+=3){let _=v+0,S=v+1,E=v+2;d.push(_,S,S,E,E,_)}}else return;let m=new(of(d)?va:xa)(d,1);m.version=y;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function H_(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*o),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],y[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,y,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*y[w];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function G_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function W_(n,e,t){let i=new WeakMap,s=new ct;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let x=a.attributes.position.count*v,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*_*4*h),E=new pa(S,x,_,h);E.type=_i,E.needsUpdate=!0;let C=v*4;for(let M=0;M<h;M++){let P=m[M],T=f[M],A=w[M],L=x*_*4*M;for(let U=0;U<P.count;U++){let k=U*C;p===!0&&(s.fromBufferAttribute(P,U),S[L+k+0]=s.x,S[L+k+1]=s.y,S[L+k+2]=s.z,S[L+k+3]=0),g===!0&&(s.fromBufferAttribute(T,U),S[L+k+4]=s.x,S[L+k+5]=s.y,S[L+k+6]=s.z,S[L+k+7]=0),y===!0&&(s.fromBufferAttribute(A,U),S[L+k+8]=s.x,S[L+k+9]=s.y,S[L+k+10]=s.z,S[L+k+11]=A.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new We(x,_)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function X_(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Pm=new xn,fm=new Ma(1,1),Im=new pa,Lm=new Qc,Dm=new ya,dm=[],pm=[],mm=new Float32Array(16),gm=new Float32Array(9),xm=new Float32Array(4);function yo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=dm[s];if(r===void 0&&(r=new Float32Array(s),dm[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fu(n,e){let t=pm[e];t===void 0&&(t=new Int32Array(e),pm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function q_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function Z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function J_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function $_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;xm.set(i),n.uniformMatrix2fv(this.addr,!1,xm),Qt(t,i)}}function j_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;gm.set(i),n.uniformMatrix3fv(this.addr,!1,gm),Qt(t,i)}}function K_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;mm.set(i),n.uniformMatrix4fv(this.addr,!1,mm),Qt(t,i)}}function Q_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function ib(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function rb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function ob(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function ab(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(fm.compareFunction=nf,r=fm):r=Pm,t.setTexture2D(e||r,s)}function cb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Lm,s)}function lb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Dm,s)}function ub(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Im,s)}function hb(n){switch(n){case 5126:return q_;case 35664:return Y_;case 35665:return Z_;case 35666:return J_;case 35674:return $_;case 35675:return j_;case 35676:return K_;case 5124:case 35670:return Q_;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return sb;case 36295:return rb;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return cb;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return ub}}function fb(n,e){n.uniform1fv(this.addr,e)}function db(n,e){let t=yo(e,this.size,2);n.uniform2fv(this.addr,t)}function pb(n,e){let t=yo(e,this.size,3);n.uniform3fv(this.addr,t)}function mb(n,e){let t=yo(e,this.size,4);n.uniform4fv(this.addr,t)}function gb(n,e){let t=yo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xb(n,e){let t=yo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function vb(n,e){let t=yo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yb(n,e){n.uniform1iv(this.addr,e)}function _b(n,e){n.uniform2iv(this.addr,e)}function bb(n,e){n.uniform3iv(this.addr,e)}function Mb(n,e){n.uniform4iv(this.addr,e)}function Sb(n,e){n.uniform1uiv(this.addr,e)}function wb(n,e){n.uniform2uiv(this.addr,e)}function Tb(n,e){n.uniform3uiv(this.addr,e)}function Eb(n,e){n.uniform4uiv(this.addr,e)}function Ab(n,e,t){let i=this.cache,s=e.length,r=fu(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Pm,r[o])}function Cb(n,e,t){let i=this.cache,s=e.length,r=fu(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Lm,r[o])}function Rb(n,e,t){let i=this.cache,s=e.length,r=fu(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Dm,r[o])}function Pb(n,e,t){let i=this.cache,s=e.length,r=fu(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Im,r[o])}function Ib(n){switch(n){case 5126:return fb;case 35664:return db;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return xb;case 35676:return vb;case 5124:case 35670:return yb;case 35667:case 35671:return _b;case 35668:case 35672:return bb;case 35669:case 35673:return Mb;case 5125:return Sb;case 36294:return wb;case 36295:return Tb;case 36296:return Eb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ab;case 35679:case 36299:case 36307:return Cb;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Pb}}var vf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hb(t.type)}},yf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ib(t.type)}},_f=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},xf=/(\w+)(\])?(\[|\.)?/g;function vm(n,e){n.seq.push(e),n.map[e.id]=e}function Lb(n,e,t){let i=n.name,s=i.length;for(xf.lastIndex=0;;){let r=xf.exec(i),o=xf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){vm(t,l===void 0?new vf(a,n,e):new yf(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new _f(a),vm(t,h)),t=h}}}var vo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Lb(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function ym(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Db=37297,Ub=0;function Nb(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var _m=new Ye;function kb(n){at._getMatrix(_m,at.workingColorSpace,n);let e=`mat3( ${_m.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case fa:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function bm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Nb(n.getShaderSource(e),a)}else return r}function Fb(n,e){let t=kb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ob(n,e){let t;switch(e){case Lp:t="Linear";break;case Dp:t="Reinhard";break;case Up:t="Cineon";break;case Np:t="ACESFilmic";break;case Fp:t="AgX";break;case Op:t="Neutral";break;case kp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lu=new W;function Bb(){at.getLuminanceCoefficients(lu);let n=lu.x.toFixed(4),e=lu.y.toFixed(4),t=lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(za).join(`
`)}function Vb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Hb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function za(n){return n!==""}function Mm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function bf(n){return n.replace(Gb,Xb)}var Wb=new Map;function Xb(n,e){let t=je[e];if(t===void 0){let i=Wb.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return bf(t)}var qb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wm(n){return n.replace(qb,Yb)}function Yb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Zb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Wh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===hp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function Jb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fr:case dr:e="ENVMAP_TYPE_CUBE";break;case Ua:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $b(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===dr&&(e="ENVMAP_MODE_REFRACTION"),e}function jb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yh:e="ENVMAP_BLENDING_MULTIPLY";break;case Pp:e="ENVMAP_BLENDING_MIX";break;case Ip:e="ENVMAP_BLENDING_ADD";break}return e}function Kb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Qb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Zb(t),l=Jb(t),u=$b(t),h=jb(t),d=Kb(t),p=zb(t),g=Vb(r),y=s.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(za).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(za).join(`
`),f.length>0&&(f+=`
`)):(m=[Tm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(za).join(`
`),f=[Tm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ss?"#define TONE_MAPPING":"",t.toneMapping!==ss?je.tonemapping_pars_fragment:"",t.toneMapping!==ss?Ob("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Fb("linearToOutputTexel",t.outputColorSpace),Bb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(za).join(`
`)),o=bf(o),o=Mm(o,t),o=Sm(o,t),a=bf(a),a=Mm(a,t),a=Sm(a,t),o=wm(o),a=wm(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=w+m+o,x=w+f+a,_=ym(s,s.VERTEX_SHADER,v),S=ym(s,s.FRAGMENT_SHADER,x);s.attachShader(y,_),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function E(P){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(y)||"",A=s.getShaderInfoLog(_)||"",L=s.getShaderInfoLog(S)||"",U=T.trim(),k=A.trim(),D=L.trim(),O=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,_,S);else{let G=bm(s,_,"vertex"),J=bm(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+G+`
`+J)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||D==="")&&(H=!1);H&&(P.diagnostics={runnable:O,programLog:U,vertexShader:{log:k,prefix:m},fragmentShader:{log:D,prefix:f}})}s.deleteShader(_),s.deleteShader(S),C=new vo(s,y),b=Hb(s,y)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(y,Db)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ub++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=_,this.fragmentShader=S,this}var e2=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sf(e),t.set(e,i)),i}},Sf=class{constructor(e){this.id=e2++,this.code=e,this.usedTimes=0}};function t2(n,e,t,i,s,r,o){let a=new ga,c=new Mf,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,M,P,T,A){let L=T.fog,U=A.geometry,k=b.isMeshStandardMaterial?T.environment:null,D=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),O=D&&D.mapping===Ua?D.image.height:null,H=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let G=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,J=G!==void 0?G.length:0,ne=0;U.morphAttributes.position!==void 0&&(ne=1),U.morphAttributes.normal!==void 0&&(ne=2),U.morphAttributes.color!==void 0&&(ne=3);let oe,ue,Z,B;if(H){let ft=Ii[H];oe=ft.vertexShader,ue=ft.fragmentShader}else oe=b.vertexShader,ue=b.fragmentShader,c.update(b),Z=c.getVertexShaderID(b),B=c.getFragmentShaderID(b);let z=n.getRenderTarget(),K=n.state.buffers.depth.getReversed(),re=A.isInstancedMesh===!0,se=A.isBatchedMesh===!0,ee=!!b.map,Ne=!!b.matcap,F=!!D,ke=!!b.aoMap,we=!!b.lightMap,xe=!!b.bumpMap,he=!!b.normalMap,Xe=!!b.displacementMap,Q=!!b.emissiveMap,ve=!!b.metalnessMap,Fe=!!b.roughnessMap,Le=b.anisotropy>0,N=b.clearcoat>0,R=b.dispersion>0,X=b.iridescence>0,ie=b.sheen>0,ce=b.transmission>0,te=Le&&!!b.anisotropyMap,De=N&&!!b.clearcoatMap,ge=N&&!!b.clearcoatNormalMap,Ce=N&&!!b.clearcoatRoughnessMap,Ie=X&&!!b.iridescenceMap,de=X&&!!b.iridescenceThicknessMap,_e=ie&&!!b.sheenColorMap,Be=ie&&!!b.sheenRoughnessMap,Ue=!!b.specularMap,Me=!!b.specularColorMap,Je=!!b.specularIntensityMap,V=ce&&!!b.transmissionMap,me=ce&&!!b.thicknessMap,ye=!!b.gradientMap,Ae=!!b.alphaMap,fe=b.alphaTest>0,ae=!!b.alphaHash,Pe=!!b.extensions,qe=ss;b.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(qe=n.toneMapping);let Tt={shaderID:H,shaderType:b.type,shaderName:b.name,vertexShader:oe,fragmentShader:ue,defines:b.defines,customVertexShaderID:Z,customFragmentShaderID:B,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:se,batchingColor:se&&A._colorsTexture!==null,instancing:re,instancingColor:re&&A.instanceColor!==null,instancingMorph:re&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:z===null?n.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ar,alphaToCoverage:!!b.alphaToCoverage,map:ee,matcap:Ne,envMap:F,envMapMode:F&&D.mapping,envMapCubeUVHeight:O,aoMap:ke,lightMap:we,bumpMap:xe,normalMap:he,displacementMap:d&&Xe,emissiveMap:Q,normalMapObjectSpace:he&&b.normalMapType===Gp,normalMapTangentSpace:he&&b.normalMapType===Hp,metalnessMap:ve,roughnessMap:Fe,anisotropy:Le,anisotropyMap:te,clearcoat:N,clearcoatMap:De,clearcoatNormalMap:ge,clearcoatRoughnessMap:Ce,dispersion:R,iridescence:X,iridescenceMap:Ie,iridescenceThicknessMap:de,sheen:ie,sheenColorMap:_e,sheenRoughnessMap:Be,specularMap:Ue,specularColorMap:Me,specularIntensityMap:Je,transmission:ce,transmissionMap:V,thicknessMap:me,gradientMap:ye,opaque:b.transparent===!1&&b.blending===rr&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:fe,alphaHash:ae,combine:b.combine,mapUv:ee&&y(b.map.channel),aoMapUv:ke&&y(b.aoMap.channel),lightMapUv:we&&y(b.lightMap.channel),bumpMapUv:xe&&y(b.bumpMap.channel),normalMapUv:he&&y(b.normalMap.channel),displacementMapUv:Xe&&y(b.displacementMap.channel),emissiveMapUv:Q&&y(b.emissiveMap.channel),metalnessMapUv:ve&&y(b.metalnessMap.channel),roughnessMapUv:Fe&&y(b.roughnessMap.channel),anisotropyMapUv:te&&y(b.anisotropyMap.channel),clearcoatMapUv:De&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:ge&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:de&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Be&&y(b.sheenRoughnessMap.channel),specularMapUv:Ue&&y(b.specularMap.channel),specularColorMapUv:Me&&y(b.specularColorMap.channel),specularIntensityMapUv:Je&&y(b.specularIntensityMap.channel),transmissionMapUv:V&&y(b.transmissionMap.channel),thicknessMapUv:me&&y(b.thicknessMap.channel),alphaMapUv:Ae&&y(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(he||Le),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!U.attributes.uv&&(ee||Ae),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:K,skinning:A.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ne,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:qe,decodeVideoTexture:ee&&b.map.isVideoTexture===!0&&at.getTransfer(b.map.colorSpace)===gt,decodeVideoTextureEmissive:Q&&b.emissiveMap.isVideoTexture===!0&&at.getTransfer(b.emissiveMap.colorSpace)===gt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===bt,flipSided:b.side===En,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&b.extensions.multiDraw===!0||se)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function f(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(w(M,b),v(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function w(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let M=g[b.type],P;if(M){let T=Ii[M];P=em.clone(T.uniforms)}else P=b.uniforms;return P}function _(b,M){let P;for(let T=0,A=u.length;T<A;T++){let L=u[T];if(L.cacheKey===M){P=L,++P.usedTimes;break}}return P===void 0&&(P=new Qb(n,M,b,r),u.push(P)),P}function S(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function E(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:_,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:C}}function n2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function i2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Em(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Am(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,p,g,y,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:y,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=y,f.group=m),e++,f}function a(h,d,p,g,y,m){let f=o(h,d,p,g,y,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(h,d,p,g,y,m){let f=o(h,d,p,g,y,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||i2),i.length>1&&i.sort(d||Em),s.length>1&&s.sort(d||Em)}function u(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function s2(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Am,n.set(i,[o])):s>=r.length?(o=new Am,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function r2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new nt};break;case"SpotLight":t={position:new W,direction:new W,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function o2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var a2=0;function c2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function l2(n){let e=new r2,t=o2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new W);let s=new W,r=new dt,o=new dt;function a(l){let u=0,h=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,w=0,v=0,x=0,_=0,S=0,E=0;l.sort(c2);for(let b=0,M=l.length;b<M;b++){let P=l[b],T=P.color,A=P.intensity,L=P.distance,U=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=T.r*A,h+=T.g*A,d+=T.b*A;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],A);E++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let D=P.shadow,O=t.get(P);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=P.shadow.matrix,w++}i.directional[p]=k,p++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(T).multiplyScalar(A),k.distance=L,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[y]=k;let D=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,D.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[y]=D.matrix,P.castShadow){let O=t.get(P);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,i.spotShadow[y]=O,i.spotShadowMap[y]=U,x++}y++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(T).multiplyScalar(A),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=k,m++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let D=P.shadow,O=t.get(P);O.shadowIntensity=D.intensity,O.shadowBias=D.bias,O.shadowNormalBias=D.normalBias,O.shadowRadius=D.radius,O.shadowMapSize=D.mapSize,O.shadowCameraNear=D.camera.near,O.shadowCameraFar=D.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=k,g++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(A),k.groundColor.copy(P.groundColor).multiplyScalar(A),i.hemi[f]=k,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==w||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==_||C.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+_-S,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,C.directionalLength=p,C.pointLength=g,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=w,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=_,C.numLightProbes=E,i.version=a2++)}function c(l,u){let h=0,d=0,p=0,g=0,y=0,m=u.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let v=l[f];if(v.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(v.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:i}}function Cm(n){let e=new l2(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function u2(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Cm(n),e.set(s,[a])):r>=o.length?(a=new Cm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var h2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f2=`uniform sampler2D shadow_pass;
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
}`;function d2(n,e,t){let i=new _a,s=new We,r=new We,o=new ct,a=new sl({depthPacking:Vp}),c=new rl,l={},u=t.maxTextureSize,h={[Ki]:En,[En]:Ki,[bt]:bt},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:h2,fragmentShader:f2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Pt;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new it(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wh;let f=this.type;this.render=function(S,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),T=n.state;T.setBlending(ns),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let A=f!==Ri&&this.type===Ri,L=f===Ri&&this.type!==Ri;for(let U=0,k=S.length;U<k;U++){let D=S[U],O=D.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",D,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let H=O.getFrameExtents();if(s.multiply(H),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,O.mapSize.y=r.y)),O.map===null||A===!0||L===!0){let J=this.type!==Ri?{minFilter:Nn,magFilter:Nn}:{};O.map!==null&&O.map.dispose(),O.map=new rn(s.x,s.y,J),O.map.texture.name=D.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let G=O.getViewportCount();for(let J=0;J<G;J++){let ne=O.getViewport(J);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),T.viewport(o),O.updateMatrices(D,J),i=O.getFrustum(),x(E,C,O.camera,D,this.type)}O.isPointLightShadow!==!0&&this.type===Ri&&w(O,C),O.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,P)};function w(S,E){let C=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new rn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,C,d,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,C,p,y,null)}function v(S,E,C,b){let M=null,P=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let T=M.uuid,A=E.uuid,L=l[T];L===void 0&&(L={},l[T]=L);let U=L[A];U===void 0&&(U=M.clone(),L[A]=U,E.addEventListener("dispose",_)),M=U}if(M.visible=E.visible,M.wireframe=E.wireframe,b===Ri?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let T=n.properties.get(M);T.light=C}return M}function x(S,E,C,b,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Ri)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let A=e.update(S),L=S.material;if(Array.isArray(L)){let U=A.groups;for(let k=0,D=U.length;k<D;k++){let O=U[k],H=L[O.materialIndex];if(H&&H.visible){let G=v(S,H,b,M);S.onBeforeShadow(n,S,E,C,A,G,O),n.renderBufferDirect(C,null,A,G,S,O),S.onAfterShadow(n,S,E,C,A,G,O)}}}else if(L.visible){let U=v(S,L,b,M);S.onBeforeShadow(n,S,E,C,A,U,null),n.renderBufferDirect(C,null,A,U,S,null),S.onAfterShadow(n,S,E,C,A,U,null)}}let T=S.children;for(let A=0,L=T.length;A<L;A++)x(T[A],E,C,b,M)}function _(S){S.target.removeEventListener("dispose",_);for(let C in l){let b=l[C],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var p2={[gl]:xl,[vl]:bl,[yl]:Ml,[or]:_l,[xl]:gl,[bl]:vl,[Ml]:yl,[_l]:or};function m2(n,e){function t(){let V=!1,me=new ct,ye=null,Ae=new ct(0,0,0,0);return{setMask:function(fe){ye!==fe&&!V&&(n.colorMask(fe,fe,fe,fe),ye=fe)},setLocked:function(fe){V=fe},setClear:function(fe,ae,Pe,qe,Tt){Tt===!0&&(fe*=qe,ae*=qe,Pe*=qe),me.set(fe,ae,Pe,qe),Ae.equals(me)===!1&&(n.clearColor(fe,ae,Pe,qe),Ae.copy(me))},reset:function(){V=!1,ye=null,Ae.set(-1,0,0,0)}}}function i(){let V=!1,me=!1,ye=null,Ae=null,fe=null;return{setReversed:function(ae){if(me!==ae){let Pe=e.get("EXT_clip_control");ae?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),me=ae;let qe=fe;fe=null,this.setClear(qe)}},getReversed:function(){return me},setTest:function(ae){ae?z(n.DEPTH_TEST):K(n.DEPTH_TEST)},setMask:function(ae){ye!==ae&&!V&&(n.depthMask(ae),ye=ae)},setFunc:function(ae){if(me&&(ae=p2[ae]),Ae!==ae){switch(ae){case gl:n.depthFunc(n.NEVER);break;case xl:n.depthFunc(n.ALWAYS);break;case vl:n.depthFunc(n.LESS);break;case or:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case _l:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case Ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=ae}},setLocked:function(ae){V=ae},setClear:function(ae){fe!==ae&&(me&&(ae=1-ae),n.clearDepth(ae),fe=ae)},reset:function(){V=!1,ye=null,Ae=null,fe=null,me=!1}}}function s(){let V=!1,me=null,ye=null,Ae=null,fe=null,ae=null,Pe=null,qe=null,Tt=null;return{setTest:function(ft){V||(ft?z(n.STENCIL_TEST):K(n.STENCIL_TEST))},setMask:function(ft){me!==ft&&!V&&(n.stencilMask(ft),me=ft)},setFunc:function(ft,Xi,Ti){(ye!==ft||Ae!==Xi||fe!==Ti)&&(n.stencilFunc(ft,Xi,Ti),ye=ft,Ae=Xi,fe=Ti)},setOp:function(ft,Xi,Ti){(ae!==ft||Pe!==Xi||qe!==Ti)&&(n.stencilOp(ft,Xi,Ti),ae=ft,Pe=Xi,qe=Ti)},setLocked:function(ft){V=ft},setClear:function(ft){Tt!==ft&&(n.clearStencil(ft),Tt=ft)},reset:function(){V=!1,me=null,ye=null,Ae=null,fe=null,ae=null,Pe=null,qe=null,Tt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,w=null,v=null,x=null,_=null,S=null,E=new nt(0,0,0),C=0,b=!1,M=null,P=null,T=null,A=null,L=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,D=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(O)[1]),k=D>=1):O.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),k=D>=2);let H=null,G={},J=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),oe=new ct().fromArray(J),ue=new ct().fromArray(ne);function Z(V,me,ye,Ae){let fe=new Uint8Array(4),ae=n.createTexture();n.bindTexture(V,ae),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<ye;Pe++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(me+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return ae}let B={};B[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),B[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),B[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(n.DEPTH_TEST),o.setFunc(or),xe(!1),he(Gh),z(n.CULL_FACE),ke(ns);function z(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function K(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function re(V,me){return h[V]!==me?(n.bindFramebuffer(V,me),h[V]=me,V===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=me),V===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=me),!0):!1}function se(V,me){let ye=p,Ae=!1;if(V){ye=d.get(me),ye===void 0&&(ye=[],d.set(me,ye));let fe=V.textures;if(ye.length!==fe.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,Pe=fe.length;ae<Pe;ae++)ye[ae]=n.COLOR_ATTACHMENT0+ae;ye.length=fe.length,Ae=!0}}else ye[0]!==n.BACK&&(ye[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(ye)}function ee(V){return g!==V?(n.useProgram(V),g=V,!0):!1}let Ne={[As]:n.FUNC_ADD,[dp]:n.FUNC_SUBTRACT,[pp]:n.FUNC_REVERSE_SUBTRACT};Ne[mp]=n.MIN,Ne[gp]=n.MAX;let F={[xp]:n.ZERO,[vp]:n.ONE,[yp]:n.SRC_COLOR,[qc]:n.SRC_ALPHA,[Tp]:n.SRC_ALPHA_SATURATE,[Sp]:n.DST_COLOR,[bp]:n.DST_ALPHA,[_p]:n.ONE_MINUS_SRC_COLOR,[Yc]:n.ONE_MINUS_SRC_ALPHA,[wp]:n.ONE_MINUS_DST_COLOR,[Mp]:n.ONE_MINUS_DST_ALPHA,[Ep]:n.CONSTANT_COLOR,[Ap]:n.ONE_MINUS_CONSTANT_COLOR,[Cp]:n.CONSTANT_ALPHA,[Rp]:n.ONE_MINUS_CONSTANT_ALPHA};function ke(V,me,ye,Ae,fe,ae,Pe,qe,Tt,ft){if(V===ns){y===!0&&(K(n.BLEND),y=!1);return}if(y===!1&&(z(n.BLEND),y=!0),V!==fp){if(V!==m||ft!==b){if((f!==As||x!==As)&&(n.blendEquation(n.FUNC_ADD),f=As,x=As),ft)switch(V){case rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case is:n.blendFunc(n.ONE,n.ONE);break;case Xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}w=null,v=null,_=null,S=null,E.set(0,0,0),C=0,m=V,b=ft}return}fe=fe||me,ae=ae||ye,Pe=Pe||Ae,(me!==f||fe!==x)&&(n.blendEquationSeparate(Ne[me],Ne[fe]),f=me,x=fe),(ye!==w||Ae!==v||ae!==_||Pe!==S)&&(n.blendFuncSeparate(F[ye],F[Ae],F[ae],F[Pe]),w=ye,v=Ae,_=ae,S=Pe),(qe.equals(E)===!1||Tt!==C)&&(n.blendColor(qe.r,qe.g,qe.b,Tt),E.copy(qe),C=Tt),m=V,b=!1}function we(V,me){V.side===bt?K(n.CULL_FACE):z(n.CULL_FACE);let ye=V.side===En;me&&(ye=!ye),xe(ye),V.blending===rr&&V.transparent===!1?ke(ns):ke(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ae=V.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Q(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?z(n.SAMPLE_ALPHA_TO_COVERAGE):K(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(V){M!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),M=V)}function he(V){V!==lp?(z(n.CULL_FACE),V!==P&&(V===Gh?n.cullFace(n.BACK):V===up?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):K(n.CULL_FACE),P=V}function Xe(V){V!==T&&(k&&n.lineWidth(V),T=V)}function Q(V,me,ye){V?(z(n.POLYGON_OFFSET_FILL),(A!==me||L!==ye)&&(n.polygonOffset(me,ye),A=me,L=ye)):K(n.POLYGON_OFFSET_FILL)}function ve(V){V?z(n.SCISSOR_TEST):K(n.SCISSOR_TEST)}function Fe(V){V===void 0&&(V=n.TEXTURE0+U-1),H!==V&&(n.activeTexture(V),H=V)}function Le(V,me,ye){ye===void 0&&(H===null?ye=n.TEXTURE0+U-1:ye=H);let Ae=G[ye];Ae===void 0&&(Ae={type:void 0,texture:void 0},G[ye]=Ae),(Ae.type!==V||Ae.texture!==me)&&(H!==ye&&(n.activeTexture(ye),H=ye),n.bindTexture(V,me||B[V]),Ae.type=V,Ae.texture=me)}function N(){let V=G[H];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function R(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function te(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ie(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _e(V){oe.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),oe.copy(V))}function Be(V){ue.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),ue.copy(V))}function Ue(V,me){let ye=l.get(me);ye===void 0&&(ye=new WeakMap,l.set(me,ye));let Ae=ye.get(V);Ae===void 0&&(Ae=n.getUniformBlockIndex(me,V.name),ye.set(V,Ae))}function Me(V,me){let Ae=l.get(me).get(V);c.get(me)!==Ae&&(n.uniformBlockBinding(me,Ae,V.__bindingPointIndex),c.set(me,Ae))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},H=null,G={},h={},d=new WeakMap,p=[],g=null,y=!1,m=null,f=null,w=null,v=null,x=null,_=null,S=null,E=new nt(0,0,0),C=0,b=!1,M=null,P=null,T=null,A=null,L=null,oe.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:z,disable:K,bindFramebuffer:re,drawBuffers:se,useProgram:ee,setBlending:ke,setMaterial:we,setFlipSided:xe,setCullFace:he,setLineWidth:Xe,setPolygonOffset:Q,setScissorTest:ve,activeTexture:Fe,bindTexture:Le,unbindTexture:N,compressedTexImage2D:R,compressedTexImage3D:X,texImage2D:Ie,texImage3D:de,updateUBOMapping:Ue,uniformBlockBinding:Me,texStorage2D:ge,texStorage3D:Ce,texSubImage2D:ie,texSubImage3D:ce,compressedTexSubImage2D:te,compressedTexSubImage3D:De,scissor:_e,viewport:Be,reset:Je}}function g2(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,R){return p?new OffscreenCanvas(N,R):io("canvas")}function y(N,R,X){let ie=1,ce=Le(N);if((ce.width>X||ce.height>X)&&(ie=X/Math.max(ce.width,ce.height)),ie<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let te=Math.floor(ie*ce.width),De=Math.floor(ie*ce.height);h===void 0&&(h=g(te,De));let ge=R?g(te,De):h;return ge.width=te,ge.height=De,ge.getContext("2d").drawImage(N,0,0,te,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+te+"x"+De+")."),ge}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),N;return N}function m(N){return N.generateMipmaps}function f(N){n.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(N,R,X,ie,ce=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let te=R;if(R===n.RED&&(X===n.FLOAT&&(te=n.R32F),X===n.HALF_FLOAT&&(te=n.R16F),X===n.UNSIGNED_BYTE&&(te=n.R8)),R===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.R8UI),X===n.UNSIGNED_SHORT&&(te=n.R16UI),X===n.UNSIGNED_INT&&(te=n.R32UI),X===n.BYTE&&(te=n.R8I),X===n.SHORT&&(te=n.R16I),X===n.INT&&(te=n.R32I)),R===n.RG&&(X===n.FLOAT&&(te=n.RG32F),X===n.HALF_FLOAT&&(te=n.RG16F),X===n.UNSIGNED_BYTE&&(te=n.RG8)),R===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RG8UI),X===n.UNSIGNED_SHORT&&(te=n.RG16UI),X===n.UNSIGNED_INT&&(te=n.RG32UI),X===n.BYTE&&(te=n.RG8I),X===n.SHORT&&(te=n.RG16I),X===n.INT&&(te=n.RG32I)),R===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RGB8UI),X===n.UNSIGNED_SHORT&&(te=n.RGB16UI),X===n.UNSIGNED_INT&&(te=n.RGB32UI),X===n.BYTE&&(te=n.RGB8I),X===n.SHORT&&(te=n.RGB16I),X===n.INT&&(te=n.RGB32I)),R===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),X===n.UNSIGNED_INT&&(te=n.RGBA32UI),X===n.BYTE&&(te=n.RGBA8I),X===n.SHORT&&(te=n.RGBA16I),X===n.INT&&(te=n.RGBA32I)),R===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),R===n.RGBA){let De=ce?fa:at.getTransfer(ie);X===n.FLOAT&&(te=n.RGBA32F),X===n.HALF_FLOAT&&(te=n.RGBA16F),X===n.UNSIGNED_BYTE&&(te=De===gt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(N,R){let X;return N?R===null||R===Ls||R===fo?X=n.DEPTH24_STENCIL8:R===_i?X=n.DEPTH32F_STENCIL8:R===uo&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ls||R===fo?X=n.DEPTH_COMPONENT24:R===_i?X=n.DEPTH_COMPONENT32F:R===uo&&(X=n.DEPTH_COMPONENT16),X}function _(N,R){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Nn&&N.minFilter!==xi?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function S(N){let R=N.target;R.removeEventListener("dispose",S),C(R),R.isVideoTexture&&u.delete(R)}function E(N){let R=N.target;R.removeEventListener("dispose",E),M(R)}function C(N){let R=i.get(N);if(R.__webglInit===void 0)return;let X=N.source,ie=d.get(X);if(ie){let ce=ie[R.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&b(N),Object.keys(ie).length===0&&d.delete(X)}i.remove(N)}function b(N){let R=i.get(N);n.deleteTexture(R.__webglTexture);let X=N.source,ie=d.get(X);delete ie[R.__cacheKey],o.memory.textures--}function M(N){let R=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(R.__webglFramebuffer[ie]))for(let ce=0;ce<R.__webglFramebuffer[ie].length;ce++)n.deleteFramebuffer(R.__webglFramebuffer[ie][ce]);else n.deleteFramebuffer(R.__webglFramebuffer[ie]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ie])}else{if(Array.isArray(R.__webglFramebuffer))for(let ie=0;ie<R.__webglFramebuffer.length;ie++)n.deleteFramebuffer(R.__webglFramebuffer[ie]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ie=0;ie<R.__webglColorRenderbuffer.length;ie++)R.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ie]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let X=N.textures;for(let ie=0,ce=X.length;ie<ce;ie++){let te=i.get(X[ie]);te.__webglTexture&&(n.deleteTexture(te.__webglTexture),o.memory.textures--),i.remove(X[ie])}i.remove(N)}let P=0;function T(){P=0}function A(){let N=P;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),P+=1,N}function L(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function U(N,R){let X=i.get(N);if(N.isVideoTexture&&ve(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let ie=N.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(X,N,R);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+R)}function k(N,R){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){B(X,N,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+R)}function D(N,R){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){B(X,N,R);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+R)}function O(N,R){let X=i.get(N);if(N.version>0&&X.__version!==N.version){z(X,N,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+R)}let H={[Zc]:n.REPEAT,[Es]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},G={[Nn]:n.NEAREST,[Bp]:n.NEAREST_MIPMAP_NEAREST,[Na]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[Tl]:n.LINEAR_MIPMAP_NEAREST,[Is]:n.LINEAR_MIPMAP_LINEAR},J={[Wp]:n.NEVER,[$p]:n.ALWAYS,[Xp]:n.LESS,[nf]:n.LEQUAL,[qp]:n.EQUAL,[Jp]:n.GEQUAL,[Yp]:n.GREATER,[Zp]:n.NOTEQUAL};function ne(N,R){if(R.type===_i&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===xi||R.magFilter===Tl||R.magFilter===Na||R.magFilter===Is||R.minFilter===xi||R.minFilter===Tl||R.minFilter===Na||R.minFilter===Is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,H[R.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,H[R.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,H[R.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,G[R.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,G[R.minFilter]),R.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,J[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Nn||R.minFilter!==Na&&R.minFilter!==Is||R.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function oe(N,R){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",S));let ie=R.source,ce=d.get(ie);ce===void 0&&(ce={},d.set(ie,ce));let te=L(R);if(te!==N.__cacheKey){ce[te]===void 0&&(ce[te]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ce[te].usedTimes++;let De=ce[N.__cacheKey];De!==void 0&&(ce[N.__cacheKey].usedTimes--,De.usedTimes===0&&b(R)),N.__cacheKey=te,N.__webglTexture=ce[te].texture}return X}function ue(N,R,X){return Math.floor(Math.floor(N/X)/R)}function Z(N,R,X,ie){let te=N.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,X,ie,R.data);else{te.sort((de,_e)=>de.start-_e.start);let De=0;for(let de=1;de<te.length;de++){let _e=te[De],Be=te[de],Ue=_e.start+_e.count,Me=ue(Be.start,R.width,4),Je=ue(_e.start,R.width,4);Be.start<=Ue+1&&Me===Je&&ue(Be.start+Be.count-1,R.width,4)===Me?_e.count=Math.max(_e.count,Be.start+Be.count-_e.start):(++De,te[De]=Be)}te.length=De+1;let ge=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let de=0,_e=te.length;de<_e;de++){let Be=te[de],Ue=Math.floor(Be.start/4),Me=Math.ceil(Be.count/4),Je=Ue%R.width,V=Math.floor(Ue/R.width),me=Me,ye=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),t.texSubImage2D(n.TEXTURE_2D,0,Je,V,me,ye,X,ie,R.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ge),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function B(N,R,X){let ie=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ie=n.TEXTURE_3D);let ce=oe(N,R),te=R.source;t.bindTexture(ie,N.__webglTexture,n.TEXTURE0+X);let De=i.get(te);if(te.version!==De.__version||ce===!0){t.activeTexture(n.TEXTURE0+X);let ge=at.getPrimaries(at.workingColorSpace),Ce=R.colorSpace===rs?null:at.getPrimaries(R.colorSpace),Ie=R.colorSpace===rs||ge===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let de=y(R.image,!1,s.maxTextureSize);de=Fe(R,de);let _e=r.convert(R.format,R.colorSpace),Be=r.convert(R.type),Ue=v(R.internalFormat,_e,Be,R.colorSpace,R.isVideoTexture);ne(ie,R);let Me,Je=R.mipmaps,V=R.isVideoTexture!==!0,me=De.__version===void 0||ce===!0,ye=te.dataReady,Ae=_(R,de);if(R.isDepthTexture)Ue=x(R.format===po,R.type),me&&(V?t.texStorage2D(n.TEXTURE_2D,1,Ue,de.width,de.height):t.texImage2D(n.TEXTURE_2D,0,Ue,de.width,de.height,0,_e,Be,null));else if(R.isDataTexture)if(Je.length>0){V&&me&&t.texStorage2D(n.TEXTURE_2D,Ae,Ue,Je[0].width,Je[0].height);for(let fe=0,ae=Je.length;fe<ae;fe++)Me=Je[fe],V?ye&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Me.width,Me.height,_e,Be,Me.data):t.texImage2D(n.TEXTURE_2D,fe,Ue,Me.width,Me.height,0,_e,Be,Me.data);R.generateMipmaps=!1}else V?(me&&t.texStorage2D(n.TEXTURE_2D,Ae,Ue,de.width,de.height),ye&&Z(R,de,_e,Be)):t.texImage2D(n.TEXTURE_2D,0,Ue,de.width,de.height,0,_e,Be,de.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){V&&me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ue,Je[0].width,Je[0].height,de.depth);for(let fe=0,ae=Je.length;fe<ae;fe++)if(Me=Je[fe],R.format!==ii)if(_e!==null)if(V){if(ye)if(R.layerUpdates.size>0){let Pe=hf(Me.width,Me.height,R.format,R.type);for(let qe of R.layerUpdates){let Tt=Me.data.subarray(qe*Pe/Me.data.BYTES_PER_ELEMENT,(qe+1)*Pe/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,qe,Me.width,Me.height,1,_e,Tt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Me.width,Me.height,de.depth,_e,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Ue,Me.width,Me.height,de.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Me.width,Me.height,de.depth,_e,Be,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Ue,Me.width,Me.height,de.depth,0,_e,Be,Me.data)}else{V&&me&&t.texStorage2D(n.TEXTURE_2D,Ae,Ue,Je[0].width,Je[0].height);for(let fe=0,ae=Je.length;fe<ae;fe++)Me=Je[fe],R.format!==ii?_e!==null?V?ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Me.width,Me.height,_e,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Ue,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ye&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Me.width,Me.height,_e,Be,Me.data):t.texImage2D(n.TEXTURE_2D,fe,Ue,Me.width,Me.height,0,_e,Be,Me.data)}else if(R.isDataArrayTexture)if(V){if(me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ue,de.width,de.height,de.depth),ye)if(R.layerUpdates.size>0){let fe=hf(de.width,de.height,R.format,R.type);for(let ae of R.layerUpdates){let Pe=de.data.subarray(ae*fe/de.data.BYTES_PER_ELEMENT,(ae+1)*fe/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ae,de.width,de.height,1,_e,Be,Pe)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,_e,Be,de.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,de.width,de.height,de.depth,0,_e,Be,de.data);else if(R.isData3DTexture)V?(me&&t.texStorage3D(n.TEXTURE_3D,Ae,Ue,de.width,de.height,de.depth),ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,_e,Be,de.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,de.width,de.height,de.depth,0,_e,Be,de.data);else if(R.isFramebufferTexture){if(me)if(V)t.texStorage2D(n.TEXTURE_2D,Ae,Ue,de.width,de.height);else{let fe=de.width,ae=de.height;for(let Pe=0;Pe<Ae;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,Ue,fe,ae,0,_e,Be,null),fe>>=1,ae>>=1}}else if(Je.length>0){if(V&&me){let fe=Le(Je[0]);t.texStorage2D(n.TEXTURE_2D,Ae,Ue,fe.width,fe.height)}for(let fe=0,ae=Je.length;fe<ae;fe++)Me=Je[fe],V?ye&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,_e,Be,Me):t.texImage2D(n.TEXTURE_2D,fe,Ue,_e,Be,Me);R.generateMipmaps=!1}else if(V){if(me){let fe=Le(de);t.texStorage2D(n.TEXTURE_2D,Ae,Ue,fe.width,fe.height)}ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Be,de)}else t.texImage2D(n.TEXTURE_2D,0,Ue,_e,Be,de);m(R)&&f(ie),De.__version=te.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function z(N,R,X){if(R.image.length!==6)return;let ie=oe(N,R),ce=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+X);let te=i.get(ce);if(ce.version!==te.__version||ie===!0){t.activeTexture(n.TEXTURE0+X);let De=at.getPrimaries(at.workingColorSpace),ge=R.colorSpace===rs?null:at.getPrimaries(R.colorSpace),Ce=R.colorSpace===rs||De===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Ie=R.isCompressedTexture||R.image[0].isCompressedTexture,de=R.image[0]&&R.image[0].isDataTexture,_e=[];for(let ae=0;ae<6;ae++)!Ie&&!de?_e[ae]=y(R.image[ae],!0,s.maxCubemapSize):_e[ae]=de?R.image[ae].image:R.image[ae],_e[ae]=Fe(R,_e[ae]);let Be=_e[0],Ue=r.convert(R.format,R.colorSpace),Me=r.convert(R.type),Je=v(R.internalFormat,Ue,Me,R.colorSpace),V=R.isVideoTexture!==!0,me=te.__version===void 0||ie===!0,ye=ce.dataReady,Ae=_(R,Be);ne(n.TEXTURE_CUBE_MAP,R);let fe;if(Ie){V&&me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Je,Be.width,Be.height);for(let ae=0;ae<6;ae++){fe=_e[ae].mipmaps;for(let Pe=0;Pe<fe.length;Pe++){let qe=fe[Pe];R.format!==ii?Ue!==null?V?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,0,0,qe.width,qe.height,Ue,qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,Je,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,0,0,qe.width,qe.height,Ue,Me,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe,Je,qe.width,qe.height,0,Ue,Me,qe.data)}}}else{if(fe=R.mipmaps,V&&me){fe.length>0&&Ae++;let ae=Le(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Je,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(de){V?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,_e[ae].width,_e[ae].height,Ue,Me,_e[ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Je,_e[ae].width,_e[ae].height,0,Ue,Me,_e[ae].data);for(let Pe=0;Pe<fe.length;Pe++){let Tt=fe[Pe].image[ae].image;V?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,0,0,Tt.width,Tt.height,Ue,Me,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,Je,Tt.width,Tt.height,0,Ue,Me,Tt.data)}}else{V?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ue,Me,_e[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Je,Ue,Me,_e[ae]);for(let Pe=0;Pe<fe.length;Pe++){let qe=fe[Pe];V?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,0,0,Ue,Me,qe.image[ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Pe+1,Je,Ue,Me,qe.image[ae])}}}m(R)&&f(n.TEXTURE_CUBE_MAP),te.__version=ce.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function K(N,R,X,ie,ce,te){let De=r.convert(X.format,X.colorSpace),ge=r.convert(X.type),Ce=v(X.internalFormat,De,ge,X.colorSpace),Ie=i.get(R),de=i.get(X);if(de.__renderTarget=R,!Ie.__hasExternalTextures){let _e=Math.max(1,R.width>>te),Be=Math.max(1,R.height>>te);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,te,Ce,_e,Be,R.depth,0,De,ge,null):t.texImage2D(ce,te,Ce,_e,Be,0,De,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),Q(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ce,de.__webglTexture,0,Xe(R)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ce,de.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(N,R,X){if(n.bindRenderbuffer(n.RENDERBUFFER,N),R.depthBuffer){let ie=R.depthTexture,ce=ie&&ie.isDepthTexture?ie.type:null,te=x(R.stencilBuffer,ce),De=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=Xe(R);Q(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ge,te,R.width,R.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ge,te,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,te,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,N)}else{let ie=R.textures;for(let ce=0;ce<ie.length;ce++){let te=ie[ce],De=r.convert(te.format,te.colorSpace),ge=r.convert(te.type),Ce=v(te.internalFormat,De,ge,te.colorSpace),Ie=Xe(R);X&&Q(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Ce,R.width,R.height):Q(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,Ce,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function se(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=i.get(R.depthTexture);ie.__renderTarget=R,(!ie.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),U(R.depthTexture,0);let ce=ie.__webglTexture,te=Xe(R);if(R.depthTexture.format===to)Q(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(R.depthTexture.format===po)Q(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function ee(N){let R=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let ie=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ie){let ce=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ie.removeEventListener("dispose",ce)};ie.addEventListener("dispose",ce),R.__depthDisposeCallback=ce}R.__boundDepthTexture=ie}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let ie=N.texture.mipmaps;ie&&ie.length>0?se(R.__webglFramebuffer[0],N):se(R.__webglFramebuffer,N)}else if(X){R.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ie]),R.__webglDepthbuffer[ie]===void 0)R.__webglDepthbuffer[ie]=n.createRenderbuffer(),re(R.__webglDepthbuffer[ie],N,!1);else{let ce=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=R.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,te)}}else{let ie=N.texture.mipmaps;if(ie&&ie.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),re(R.__webglDepthbuffer,N,!1);else{let ce=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,te)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(N,R,X){let ie=i.get(N);R!==void 0&&K(ie.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&ee(N)}function F(N){let R=N.texture,X=i.get(N),ie=i.get(R);N.addEventListener("dispose",E);let ce=N.textures,te=N.isWebGLCubeRenderTarget===!0,De=ce.length>1;if(De||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=R.version,o.memory.textures++),te){X.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer[ge]=[];for(let Ce=0;Ce<R.mipmaps.length;Ce++)X.__webglFramebuffer[ge][Ce]=n.createFramebuffer()}else X.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){X.__webglFramebuffer=[];for(let ge=0;ge<R.mipmaps.length;ge++)X.__webglFramebuffer[ge]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(De)for(let ge=0,Ce=ce.length;ge<Ce;ge++){let Ie=i.get(ce[ge]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&Q(N)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ge=0;ge<ce.length;ge++){let Ce=ce[ge];X.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ge]);let Ie=r.convert(Ce.format,Ce.colorSpace),de=r.convert(Ce.type),_e=v(Ce.internalFormat,Ie,de,Ce.colorSpace,N.isXRRenderTarget===!0),Be=Xe(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,_e,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,X.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),re(X.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ne(n.TEXTURE_CUBE_MAP,R);for(let ge=0;ge<6;ge++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ce=0;Ce<R.mipmaps.length;Ce++)K(X.__webglFramebuffer[ge][Ce],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ce);else K(X.__webglFramebuffer[ge],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(R)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let ge=0,Ce=ce.length;ge<Ce;ge++){let Ie=ce[ge],de=i.get(Ie),_e=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(_e=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,de.__webglTexture),ne(_e,Ie),K(X.__webglFramebuffer,N,Ie,n.COLOR_ATTACHMENT0+ge,_e,0),m(Ie)&&f(_e)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ge=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ge,ie.__webglTexture),ne(ge,R),R.mipmaps&&R.mipmaps.length>0)for(let Ce=0;Ce<R.mipmaps.length;Ce++)K(X.__webglFramebuffer[Ce],N,R,n.COLOR_ATTACHMENT0,ge,Ce);else K(X.__webglFramebuffer,N,R,n.COLOR_ATTACHMENT0,ge,0);m(R)&&f(ge),t.unbindTexture()}N.depthBuffer&&ee(N)}function ke(N){let R=N.textures;for(let X=0,ie=R.length;X<ie;X++){let ce=R[X];if(m(ce)){let te=w(N),De=i.get(ce).__webglTexture;t.bindTexture(te,De),f(te),t.unbindTexture()}}}let we=[],xe=[];function he(N){if(N.samples>0){if(Q(N)===!1){let R=N.textures,X=N.width,ie=N.height,ce=n.COLOR_BUFFER_BIT,te=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(N),ge=R.length>1;if(ge)for(let Ie=0;Ie<R.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Ce=N.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ie=0;Ie<R.length;Ie++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),ge){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let de=i.get(R[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,de,0)}n.blitFramebuffer(0,0,X,ie,0,0,X,ie,ce,n.NEAREST),c===!0&&(we.length=0,xe.length=0,we.push(n.COLOR_ATTACHMENT0+Ie),N.depthBuffer&&N.resolveDepthBuffer===!1&&(we.push(te),xe.push(te),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,xe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Ie=0;Ie<R.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let de=i.get(R[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,de,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let R=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Xe(N){return Math.min(s.maxSamples,N.samples)}function Q(N){let R=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ve(N){let R=o.render.frame;u.get(N)!==R&&(u.set(N,R),N.update())}function Fe(N,R){let X=N.colorSpace,ie=N.format,ce=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==ar&&X!==rs&&(at.getTransfer(X)===gt?(ie!==ii||ce!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),R}function Le(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=A,this.resetTextureUnits=T,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=D,this.setTextureCube=O,this.rebindTextures=Ne,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Q}function x2(n,e){function t(i,s=rs){let r,o=at.getTransfer(s);if(i===Pi)return n.UNSIGNED_BYTE;if(i===Al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jh)return n.BYTE;if(i===$h)return n.SHORT;if(i===uo)return n.UNSIGNED_SHORT;if(i===El)return n.INT;if(i===Ls)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===ho)return n.HALF_FLOAT;if(i===Qh)return n.ALPHA;if(i===ef)return n.RGB;if(i===ii)return n.RGBA;if(i===to)return n.DEPTH_COMPONENT;if(i===po)return n.DEPTH_STENCIL;if(i===Rl)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===tf)return n.RG;if(i===Il)return n.RG_INTEGER;if(i===Ll)return n.RGBA_INTEGER;if(i===ka||i===Fa||i===Oa||i===Ba)if(o===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dl||i===Ul||i===Nl||i===kl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fl||i===Ol||i===Bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fl||i===Ol)return o===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===zl||i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===$l||i===jl||i===Kl||i===Ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ql)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$l)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kl)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ql)return o===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eu||i===tu||i===nu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===eu)return o===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===iu||i===su||i===ru||i===ou)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===iu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ru)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ou)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var v2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y2=`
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

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $e({vertexShader:v2,fragmentShader:y2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tf=class extends Qi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new wf,f={},w=t.getContextAttributes(),v=null,x=null,_=[],S=[],E=new We,C=null,b=new mn;b.viewport=new ct;let M=new mn;M.viewport=new ct;let P=[b,M],T=new ml,A=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let z=_[B];return z===void 0&&(z=new ao,_[B]=z),z.getTargetRaySpace()},this.getControllerGrip=function(B){let z=_[B];return z===void 0&&(z=new ao,_[B]=z),z.getGripSpace()},this.getHand=function(B){let z=_[B];return z===void 0&&(z=new ao,_[B]=z),z.getHandSpace()};function U(B){let z=S.indexOf(B.inputSource);if(z===-1)return;let K=_[z];K!==void 0&&(K.update(B.inputSource,B.frame,l||o),K.dispatchEvent({type:B.type,data:B.inputSource}))}function k(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",D);for(let B=0;B<_.length;B++){let z=S[B];z!==null&&(S[B]=null,_[B].disconnect(z))}A=null,L=null,m.reset();for(let B in f)delete f[B];e.setRenderTarget(v),p=null,d=null,h=null,s=null,x=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",k),s.addEventListener("inputsourceschange",D),w.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,re=null,se=null;w.depth&&(se=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=w.stencil?po:to,re=w.stencil?fo:Ls);let ee={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ee),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new rn(d.textureWidth,d.textureHeight,{format:ii,type:Pi,depthTexture:new Ma(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let K={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new rn(p.framebufferWidth,p.framebufferHeight,{format:ii,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(B){for(let z=0;z<B.removed.length;z++){let K=B.removed[z],re=S.indexOf(K);re>=0&&(S[re]=null,_[re].disconnect(K))}for(let z=0;z<B.added.length;z++){let K=B.added[z],re=S.indexOf(K);if(re===-1){for(let ee=0;ee<_.length;ee++)if(ee>=S.length){S.push(K),re=ee;break}else if(S[ee]===null){S[ee]=K,re=ee;break}if(re===-1)break}let se=_[re];se&&se.connect(K)}}let O=new W,H=new W;function G(B,z,K){O.setFromMatrixPosition(z.matrixWorld),H.setFromMatrixPosition(K.matrixWorld);let re=O.distanceTo(H),se=z.projectionMatrix.elements,ee=K.projectionMatrix.elements,Ne=se[14]/(se[10]-1),F=se[14]/(se[10]+1),ke=(se[9]+1)/se[5],we=(se[9]-1)/se[5],xe=(se[8]-1)/se[0],he=(ee[8]+1)/ee[0],Xe=Ne*xe,Q=Ne*he,ve=re/(-xe+he),Fe=ve*-xe;if(z.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Fe),B.translateZ(ve),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),se[10]===-1)B.projectionMatrix.copy(z.projectionMatrix),B.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let Le=Ne+ve,N=F+ve,R=Xe-Fe,X=Q+(re-Fe),ie=ke*F/N*Le,ce=we*F/N*Le;B.projectionMatrix.makePerspective(R,X,ie,ce,Le,N),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function J(B,z){z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let z=B.near,K=B.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(K=m.depthFar)),T.near=M.near=b.near=z,T.far=M.far=b.far=K,(A!==T.near||L!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),A=T.near,L=T.far),T.layers.mask=B.layers.mask|6,b.layers.mask=T.layers.mask&3,M.layers.mask=T.layers.mask&5;let re=B.parent,se=T.cameras;J(T,re);for(let ee=0;ee<se.length;ee++)J(se[ee],re);se.length===2?G(T,b,M):T.projectionMatrix.copy(b.projectionMatrix),ne(B,T,re)};function ne(B,z,K){K===null?B.matrix.copy(z.matrixWorld):(B.matrix.copy(K.matrixWorld),B.matrix.invert(),B.matrix.multiply(z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(z.projectionMatrix),B.projectionMatrixInverse.copy(z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=no*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(B){c=B,d!==null&&(d.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function(B){return f[B]};let oe=null;function ue(B,z){if(u=z.getViewerPose(l||o),g=z,u!==null){let K=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let re=!1;K.length!==T.cameras.length&&(T.cameras.length=0,re=!0);for(let F=0;F<K.length;F++){let ke=K[F],we=null;if(p!==null)we=p.getViewport(ke);else{let he=h.getViewSubImage(d,ke);we=he.viewport,F===0&&(e.setRenderTargetTextures(x,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(x))}let xe=P[F];xe===void 0&&(xe=new mn,xe.layers.enable(F),xe.viewport=new ct,P[F]=xe),xe.matrix.fromArray(ke.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ke.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(we.x,we.y,we.width,we.height),F===0&&(T.matrix.copy(xe.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),re===!0&&T.cameras.push(xe)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let F=h.getDepthInformation(K[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(se&&se.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let F=0;F<K.length;F++){let ke=K[F].camera;if(ke){let we=f[ke];we||(we=new Sa,f[ke]=we);let xe=h.getCameraImage(ke);we.sourceTexture=xe}}}}for(let K=0;K<_.length;K++){let re=S[K],se=_[K];re!==null&&se!==void 0&&se.update(re,z,l||o)}oe&&oe(B,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),g=null}let Z=new Rm;Z.setAnimationLoop(ue),this.setAnimationLoop=function(B){oe=B},this.dispose=function(){}}},xr=new Ci,_2=new dt;function b2(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,af(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),y(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,v):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===En&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===En&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),v=w.envMap,x=w.envMapRotation;v&&(m.envMap.value=v,xr.copy(x),xr.x*=-1,xr.y*=-1,xr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),m.envMapRotation.value.setFromMatrix4(_2.makeRotationFromEuler(xr)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===En&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function M2(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,v){let x=v.program;i.uniformBlockBinding(w,x)}function l(w,v){let x=s[w.id];x===void 0&&(g(w),x=u(w),s[w.id]=x,w.addEventListener("dispose",m));let _=v.program;i.updateUBOMapping(w,_);let S=e.render.frame;r[w.id]!==S&&(d(w),r[w.id]=S)}function u(w){let v=h();w.__bindingPointIndex=v;let x=n.createBuffer(),_=w.__size,S=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,_,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let v=s[w.id],x=w.uniforms,_=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,E=x.length;S<E;S++){let C=Array.isArray(x[S])?x[S]:[x[S]];for(let b=0,M=C.length;b<M;b++){let P=C[b];if(p(P,S,b,_)===!0){let T=P.__offset,A=Array.isArray(P.value)?P.value:[P.value],L=0;for(let U=0;U<A.length;U++){let k=A[U],D=y(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,T+L,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,L),L+=D.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,v,x,_){let S=w.value,E=v+"_"+x;if(_[E]===void 0)return typeof S=="number"||typeof S=="boolean"?_[E]=S:_[E]=S.clone(),!0;{let C=_[E];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return _[E]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(w){let v=w.uniforms,x=0,_=16;for(let E=0,C=v.length;E<C;E++){let b=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,P=b.length;M<P;M++){let T=b[M],A=Array.isArray(T.value)?T.value:[T.value];for(let L=0,U=A.length;L<U;L++){let k=A[L],D=y(k),O=x%_,H=O%D.boundary,G=O+H;x+=H,G!==0&&_-G<D.storage&&(x+=_-G),T.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=x,x+=D.storage}}}let S=x%_;return S>0&&(x+=_-S),w.__size=x,w.__cache={},this}function y(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function m(w){let v=w.target;v.removeEventListener("dispose",m);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function f(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var hu=class{constructor(e={}){let{canvas:t=jp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,f=null,w=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,_=!1;this._outputColorSpace=qn;let S=0,E=0,C=null,b=-1,M=null,P=new ct,T=new ct,A=null,L=new nt(0),U=0,k=t.width,D=t.height,O=1,H=null,G=null,J=new ct(0,0,k,D),ne=new ct(0,0,k,D),oe=!1,ue=new _a,Z=!1,B=!1,z=new dt,K=new W,re=new ct,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function Ne(){return C===null?O:1}let F=i;function ke(I,q){return t.getContext(I,q)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",fe,!1),F===null){let q="webgl2";if(F=ke(q,I),F===null)throw ke(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let we,xe,he,Xe,Q,ve,Fe,Le,N,R,X,ie,ce,te,De,ge,Ce,Ie,de,_e,Be,Ue,Me,Je;function V(){we=new z_(F),we.init(),Ue=new x2(F,we),xe=new D_(F,we,e,Ue),he=new m2(F,we),xe.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),Xe=new G_(F),Q=new n2,ve=new g2(F,we,he,Q,xe,Ue,Xe),Fe=new N_(x),Le=new B_(x),N=new Jx(F),Me=new I_(F,N),R=new V_(F,N,Xe,Me),X=new X_(F,R,N,Xe),de=new W_(F,xe,ve),ge=new U_(Q),ie=new t2(x,Fe,Le,we,xe,Me,ge),ce=new b2(x,Q),te=new s2,De=new u2(we),Ie=new P_(x,Fe,Le,he,X,p,c),Ce=new d2(x,X,xe),Je=new M2(F,Xe,xe,he),_e=new L_(F,we,Xe),Be=new H_(F,we,Xe),Xe.programs=ie.programs,x.capabilities=xe,x.extensions=we,x.properties=Q,x.renderLists=te,x.shadowMap=Ce,x.state=he,x.info=Xe}V();let me=new Tf(x,F);this.xr=me,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=we.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=we.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(I){I!==void 0&&(O=I,this.setSize(k,D,!1))},this.getSize=function(I){return I.set(k,D)},this.setSize=function(I,q,$=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=I,D=q,t.width=Math.floor(I*O),t.height=Math.floor(q*O),$===!0&&(t.style.width=I+"px",t.style.height=q+"px"),this.setViewport(0,0,I,q)},this.getDrawingBufferSize=function(I){return I.set(k*O,D*O).floor()},this.setDrawingBufferSize=function(I,q,$){k=I,D=q,O=$,t.width=Math.floor(I*$),t.height=Math.floor(q*$),this.setViewport(0,0,I,q)},this.getCurrentViewport=function(I){return I.copy(P)},this.getViewport=function(I){return I.copy(J)},this.setViewport=function(I,q,$,j){I.isVector4?J.set(I.x,I.y,I.z,I.w):J.set(I,q,$,j),he.viewport(P.copy(J).multiplyScalar(O).round())},this.getScissor=function(I){return I.copy(ne)},this.setScissor=function(I,q,$,j){I.isVector4?ne.set(I.x,I.y,I.z,I.w):ne.set(I,q,$,j),he.scissor(T.copy(ne).multiplyScalar(O).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(I){he.setScissorTest(oe=I)},this.setOpaqueSort=function(I){H=I},this.setTransparentSort=function(I){G=I},this.getClearColor=function(I){return I.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(I=!0,q=!0,$=!0){let j=0;if(I){let Y=!1;if(C!==null){let pe=C.texture.format;Y=pe===Ll||pe===Il||pe===Pl}if(Y){let pe=C.texture.type,Se=pe===Pi||pe===Ls||pe===uo||pe===fo||pe===Al||pe===Cl,Re=Ie.getClearColor(),Ee=Ie.getClearAlpha(),Ve=Re.r,He=Re.g,Oe=Re.b;Se?(g[0]=Ve,g[1]=He,g[2]=Oe,g[3]=Ee,F.clearBufferuiv(F.COLOR,0,g)):(y[0]=Ve,y[1]=He,y[2]=Oe,y[3]=Ee,F.clearBufferiv(F.COLOR,0,y))}else j|=F.COLOR_BUFFER_BIT}q&&(j|=F.DEPTH_BUFFER_BIT),$&&(j|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ie.dispose(),te.dispose(),De.dispose(),Q.dispose(),Fe.dispose(),Le.dispose(),X.dispose(),Me.dispose(),Je.dispose(),ie.dispose(),me.dispose(),me.removeEventListener("sessionstart",Ti),me.removeEventListener("sessionend",Ld),Ks.stop()};function ye(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let I=Xe.autoReset,q=Ce.enabled,$=Ce.autoUpdate,j=Ce.needsUpdate,Y=Ce.type;V(),Xe.autoReset=I,Ce.enabled=q,Ce.autoUpdate=$,Ce.needsUpdate=j,Ce.type=Y}function fe(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ae(I){let q=I.target;q.removeEventListener("dispose",ae),Pe(q)}function Pe(I){qe(I),Q.remove(I)}function qe(I){let q=Q.get(I).programs;q!==void 0&&(q.forEach(function($){ie.releaseProgram($)}),I.isShaderMaterial&&ie.releaseShaderCache(I))}this.renderBufferDirect=function(I,q,$,j,Y,pe){q===null&&(q=se);let Se=Y.isMesh&&Y.matrixWorld.determinant()<0,Re=E1(I,q,$,j,Y);he.setMaterial(j,Se);let Ee=$.index,Ve=1;if(j.wireframe===!0){if(Ee=R.getWireframeAttribute($),Ee===void 0)return;Ve=2}let He=$.drawRange,Oe=$.attributes.position,tt=He.start*Ve,vt=(He.start+He.count)*Ve;pe!==null&&(tt=Math.max(tt,pe.start*Ve),vt=Math.min(vt,(pe.start+pe.count)*Ve)),Ee!==null?(tt=Math.max(tt,0),vt=Math.min(vt,Ee.count)):Oe!=null&&(tt=Math.max(tt,0),vt=Math.min(vt,Oe.count));let zt=vt-tt;if(zt<0||zt===1/0)return;Me.setup(Y,j,Re,$,Ee);let Ct,_t=_e;if(Ee!==null&&(Ct=N.get(Ee),_t=Be,_t.setIndex(Ct)),Y.isMesh)j.wireframe===!0?(he.setLineWidth(j.wireframeLinewidth*Ne()),_t.setMode(F.LINES)):_t.setMode(F.TRIANGLES);else if(Y.isLine){let ze=j.linewidth;ze===void 0&&(ze=1),he.setLineWidth(ze*Ne()),Y.isLineSegments?_t.setMode(F.LINES):Y.isLineLoop?_t.setMode(F.LINE_LOOP):_t.setMode(F.LINE_STRIP)}else Y.isPoints?_t.setMode(F.POINTS):Y.isSprite&&_t.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))_t.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let ze=Y._multiDrawStarts,kt=Y._multiDrawCounts,ut=Y._multiDrawCount,Hn=Ee?N.get(Ee).bytesPerElement:1,Or=Q.get(j).currentProgram.getUniforms();for(let Gn=0;Gn<ut;Gn++)Or.setValue(F,"_gl_DrawID",Gn),_t.render(ze[Gn]/Hn,kt[Gn])}else if(Y.isInstancedMesh)_t.renderInstances(tt,zt,Y.count);else if($.isInstancedBufferGeometry){let ze=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,kt=Math.min($.instanceCount,ze);_t.renderInstances(tt,zt,kt)}else _t.render(tt,zt)};function Tt(I,q,$){I.transparent===!0&&I.side===bt&&I.forceSinglePass===!1?(I.side=En,I.needsUpdate=!0,yc(I,q,$),I.side=Ki,I.needsUpdate=!0,yc(I,q,$),I.side=bt):yc(I,q,$)}this.compile=function(I,q,$=null){$===null&&($=I),f=De.get($),f.init(q),v.push(f),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),I!==$&&I.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),f.setupLights();let j=new Set;return I.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let pe=Y.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let Re=pe[Se];Tt(Re,$,Y),j.add(Re)}else Tt(pe,$,Y),j.add(pe)}),f=v.pop(),j},this.compileAsync=function(I,q,$=null){let j=this.compile(I,q,$);return new Promise(Y=>{function pe(){if(j.forEach(function(Se){Q.get(Se).currentProgram.isReady()&&j.delete(Se)}),j.size===0){Y(I);return}setTimeout(pe,10)}we.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ft=null;function Xi(I){ft&&ft(I)}function Ti(){Ks.stop()}function Ld(){Ks.start()}let Ks=new Rm;Ks.setAnimationLoop(Xi),typeof self<"u"&&Ks.setContext(self),this.setAnimationLoop=function(I){ft=I,me.setAnimationLoop(I),I===null?Ks.stop():Ks.start()},me.addEventListener("sessionstart",Ti),me.addEventListener("sessionend",Ld),this.render=function(I,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(q),q=me.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,q,C),f=De.get(I,v.length),f.init(q),v.push(f),z.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ue.setFromProjectionMatrix(z,gi,q.reversedDepth),B=this.localClippingEnabled,Z=ge.init(this.clippingPlanes,B),m=te.get(I,w.length),m.init(),w.push(m),me.enabled===!0&&me.isPresenting===!0){let pe=x.xr.getDepthSensingMesh();pe!==null&&oh(pe,q,-1/0,x.sortObjects)}oh(I,q,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(H,G),ee=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ee&&Ie.addToRenderList(m,I),this.info.render.frame++,Z===!0&&ge.beginShadows();let $=f.state.shadowsArray;Ce.render($,I,q),Z===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,Y=m.transmissive;if(f.setupLights(),q.isArrayCamera){let pe=q.cameras;if(Y.length>0)for(let Se=0,Re=pe.length;Se<Re;Se++){let Ee=pe[Se];Ud(j,Y,I,Ee)}ee&&Ie.render(I);for(let Se=0,Re=pe.length;Se<Re;Se++){let Ee=pe[Se];Dd(m,I,Ee,Ee.viewport)}}else Y.length>0&&Ud(j,Y,I,q),ee&&Ie.render(I),Dd(m,I,q);C!==null&&E===0&&(ve.updateMultisampleRenderTarget(C),ve.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(x,I,q),Me.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(f=v[v.length-1],Z===!0&&ge.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function oh(I,q,$,j){if(I.visible===!1)return;if(I.layers.test(q.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(q);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ue.intersectsSprite(I)){j&&re.setFromMatrixPosition(I.matrixWorld).applyMatrix4(z);let Se=X.update(I),Re=I.material;Re.visible&&m.push(I,Se,Re,$,re.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ue.intersectsObject(I))){let Se=X.update(I),Re=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),re.copy(I.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),re.copy(Se.boundingSphere.center)),re.applyMatrix4(I.matrixWorld).applyMatrix4(z)),Array.isArray(Re)){let Ee=Se.groups;for(let Ve=0,He=Ee.length;Ve<He;Ve++){let Oe=Ee[Ve],tt=Re[Oe.materialIndex];tt&&tt.visible&&m.push(I,Se,tt,$,re.z,Oe)}}else Re.visible&&m.push(I,Se,Re,$,re.z,null)}}let pe=I.children;for(let Se=0,Re=pe.length;Se<Re;Se++)oh(pe[Se],q,$,j)}function Dd(I,q,$,j){let Y=I.opaque,pe=I.transmissive,Se=I.transparent;f.setupLightsView($),Z===!0&&ge.setGlobalState(x.clippingPlanes,$),j&&he.viewport(P.copy(j)),Y.length>0&&vc(Y,q,$),pe.length>0&&vc(pe,q,$),Se.length>0&&vc(Se,q,$),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Ud(I,q,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new rn(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?ho:Pi,minFilter:Is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let pe=f.state.transmissionRenderTarget[j.id],Se=j.viewport||P;pe.setSize(Se.z*x.transmissionResolutionScale,Se.w*x.transmissionResolutionScale);let Re=x.getRenderTarget(),Ee=x.getActiveCubeFace(),Ve=x.getActiveMipmapLevel();x.setRenderTarget(pe),x.getClearColor(L),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),ee&&Ie.render($);let He=x.toneMapping;x.toneMapping=ss;let Oe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),Z===!0&&ge.setGlobalState(x.clippingPlanes,j),vc(I,$,j),ve.updateMultisampleRenderTarget(pe),ve.updateRenderTargetMipmap(pe),we.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let vt=0,zt=q.length;vt<zt;vt++){let Ct=q[vt],_t=Ct.object,ze=Ct.geometry,kt=Ct.material,ut=Ct.group;if(kt.side===bt&&_t.layers.test(j.layers)){let Hn=kt.side;kt.side=En,kt.needsUpdate=!0,Nd(_t,$,j,ze,kt,ut),kt.side=Hn,kt.needsUpdate=!0,tt=!0}}tt===!0&&(ve.updateMultisampleRenderTarget(pe),ve.updateRenderTargetMipmap(pe))}x.setRenderTarget(Re,Ee,Ve),x.setClearColor(L,U),Oe!==void 0&&(j.viewport=Oe),x.toneMapping=He}function vc(I,q,$){let j=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,pe=I.length;Y<pe;Y++){let Se=I[Y],Re=Se.object,Ee=Se.geometry,Ve=Se.group,He=Se.material;He.allowOverride===!0&&j!==null&&(He=j),Re.layers.test($.layers)&&Nd(Re,q,$,Ee,He,Ve)}}function Nd(I,q,$,j,Y,pe){I.onBeforeRender(x,q,$,j,Y,pe),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Y.onBeforeRender(x,q,$,j,I,pe),Y.transparent===!0&&Y.side===bt&&Y.forceSinglePass===!1?(Y.side=En,Y.needsUpdate=!0,x.renderBufferDirect($,q,j,Y,I,pe),Y.side=Ki,Y.needsUpdate=!0,x.renderBufferDirect($,q,j,Y,I,pe),Y.side=bt):x.renderBufferDirect($,q,j,Y,I,pe),I.onAfterRender(x,q,$,j,Y,pe)}function yc(I,q,$){q.isScene!==!0&&(q=se);let j=Q.get(I),Y=f.state.lights,pe=f.state.shadowsArray,Se=Y.state.version,Re=ie.getParameters(I,Y.state,pe,q,$),Ee=ie.getProgramCacheKey(Re),Ve=j.programs;j.environment=I.isMeshStandardMaterial?q.environment:null,j.fog=q.fog,j.envMap=(I.isMeshStandardMaterial?Le:Fe).get(I.envMap||j.environment),j.envMapRotation=j.environment!==null&&I.envMap===null?q.environmentRotation:I.envMapRotation,Ve===void 0&&(I.addEventListener("dispose",ae),Ve=new Map,j.programs=Ve);let He=Ve.get(Ee);if(He!==void 0){if(j.currentProgram===He&&j.lightsStateVersion===Se)return Fd(I,Re),He}else Re.uniforms=ie.getUniforms(I),I.onBeforeCompile(Re,x),He=ie.acquireProgram(Re,Ee),Ve.set(Ee,He),j.uniforms=Re.uniforms;let Oe=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Oe.clippingPlanes=ge.uniform),Fd(I,Re),j.needsLights=C1(I),j.lightsStateVersion=Se,j.needsLights&&(Oe.ambientLightColor.value=Y.state.ambient,Oe.lightProbe.value=Y.state.probe,Oe.directionalLights.value=Y.state.directional,Oe.directionalLightShadows.value=Y.state.directionalShadow,Oe.spotLights.value=Y.state.spot,Oe.spotLightShadows.value=Y.state.spotShadow,Oe.rectAreaLights.value=Y.state.rectArea,Oe.ltc_1.value=Y.state.rectAreaLTC1,Oe.ltc_2.value=Y.state.rectAreaLTC2,Oe.pointLights.value=Y.state.point,Oe.pointLightShadows.value=Y.state.pointShadow,Oe.hemisphereLights.value=Y.state.hemi,Oe.directionalShadowMap.value=Y.state.directionalShadowMap,Oe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Oe.spotShadowMap.value=Y.state.spotShadowMap,Oe.spotLightMatrix.value=Y.state.spotLightMatrix,Oe.spotLightMap.value=Y.state.spotLightMap,Oe.pointShadowMap.value=Y.state.pointShadowMap,Oe.pointShadowMatrix.value=Y.state.pointShadowMatrix),j.currentProgram=He,j.uniformsList=null,He}function kd(I){if(I.uniformsList===null){let q=I.currentProgram.getUniforms();I.uniformsList=vo.seqWithValue(q.seq,I.uniforms)}return I.uniformsList}function Fd(I,q){let $=Q.get(I);$.outputColorSpace=q.outputColorSpace,$.batching=q.batching,$.batchingColor=q.batchingColor,$.instancing=q.instancing,$.instancingColor=q.instancingColor,$.instancingMorph=q.instancingMorph,$.skinning=q.skinning,$.morphTargets=q.morphTargets,$.morphNormals=q.morphNormals,$.morphColors=q.morphColors,$.morphTargetsCount=q.morphTargetsCount,$.numClippingPlanes=q.numClippingPlanes,$.numIntersection=q.numClipIntersection,$.vertexAlphas=q.vertexAlphas,$.vertexTangents=q.vertexTangents,$.toneMapping=q.toneMapping}function E1(I,q,$,j,Y){q.isScene!==!0&&(q=se),ve.resetTextureUnits();let pe=q.fog,Se=j.isMeshStandardMaterial?q.environment:null,Re=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ar,Ee=(j.isMeshStandardMaterial?Le:Fe).get(j.envMap||Se),Ve=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,He=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Oe=!!$.morphAttributes.position,tt=!!$.morphAttributes.normal,vt=!!$.morphAttributes.color,zt=ss;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(zt=x.toneMapping);let Ct=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_t=Ct!==void 0?Ct.length:0,ze=Q.get(j),kt=f.state.lights;if(Z===!0&&(B===!0||I!==M)){let Mn=I===M&&j.id===b;ge.setState(j,I,Mn)}let ut=!1;j.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==kt.state.version||ze.outputColorSpace!==Re||Y.isBatchedMesh&&ze.batching===!1||!Y.isBatchedMesh&&ze.batching===!0||Y.isBatchedMesh&&ze.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&ze.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&ze.instancing===!1||!Y.isInstancedMesh&&ze.instancing===!0||Y.isSkinnedMesh&&ze.skinning===!1||!Y.isSkinnedMesh&&ze.skinning===!0||Y.isInstancedMesh&&ze.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&ze.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&ze.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&ze.instancingMorph===!1&&Y.morphTexture!==null||ze.envMap!==Ee||j.fog===!0&&ze.fog!==pe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ge.numPlanes||ze.numIntersection!==ge.numIntersection)||ze.vertexAlphas!==Ve||ze.vertexTangents!==He||ze.morphTargets!==Oe||ze.morphNormals!==tt||ze.morphColors!==vt||ze.toneMapping!==zt||ze.morphTargetsCount!==_t)&&(ut=!0):(ut=!0,ze.__version=j.version);let Hn=ze.currentProgram;ut===!0&&(Hn=yc(j,q,Y));let Or=!1,Gn=!1,ta=!1,Ft=Hn.getUniforms(),Qn=ze.uniforms;if(he.useProgram(Hn.program)&&(Or=!0,Gn=!0,ta=!0),j.id!==b&&(b=j.id,Gn=!0),Or||M!==I){he.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ft.setValue(F,"projectionMatrix",I.projectionMatrix),Ft.setValue(F,"viewMatrix",I.matrixWorldInverse);let Un=Ft.map.cameraPosition;Un!==void 0&&Un.setValue(F,K.setFromMatrixPosition(I.matrixWorld)),xe.logarithmicDepthBuffer&&Ft.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ft.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,Gn=!0,ta=!0)}if(Y.isSkinnedMesh){Ft.setOptional(F,Y,"bindMatrix"),Ft.setOptional(F,Y,"bindMatrixInverse");let Mn=Y.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Ft.setValue(F,"boneTexture",Mn.boneTexture,ve))}Y.isBatchedMesh&&(Ft.setOptional(F,Y,"batchingTexture"),Ft.setValue(F,"batchingTexture",Y._matricesTexture,ve),Ft.setOptional(F,Y,"batchingIdTexture"),Ft.setValue(F,"batchingIdTexture",Y._indirectTexture,ve),Ft.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ft.setValue(F,"batchingColorTexture",Y._colorsTexture,ve));let ei=$.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&de.update(Y,$,Hn),(Gn||ze.receiveShadow!==Y.receiveShadow)&&(ze.receiveShadow=Y.receiveShadow,Ft.setValue(F,"receiveShadow",Y.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Qn.envMap.value=Ee,Qn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&q.environment!==null&&(Qn.envMapIntensity.value=q.environmentIntensity),Gn&&(Ft.setValue(F,"toneMappingExposure",x.toneMappingExposure),ze.needsLights&&A1(Qn,ta),pe&&j.fog===!0&&ce.refreshFogUniforms(Qn,pe),ce.refreshMaterialUniforms(Qn,j,O,D,f.state.transmissionRenderTarget[I.id]),vo.upload(F,kd(ze),Qn,ve)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(vo.upload(F,kd(ze),Qn,ve),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ft.setValue(F,"center",Y.center),Ft.setValue(F,"modelViewMatrix",Y.modelViewMatrix),Ft.setValue(F,"normalMatrix",Y.normalMatrix),Ft.setValue(F,"modelMatrix",Y.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Mn=j.uniformsGroups;for(let Un=0,ah=Mn.length;Un<ah;Un++){let Qs=Mn[Un];Je.update(Qs,Hn),Je.bind(Qs,Hn)}}return Hn}function A1(I,q){I.ambientLightColor.needsUpdate=q,I.lightProbe.needsUpdate=q,I.directionalLights.needsUpdate=q,I.directionalLightShadows.needsUpdate=q,I.pointLights.needsUpdate=q,I.pointLightShadows.needsUpdate=q,I.spotLights.needsUpdate=q,I.spotLightShadows.needsUpdate=q,I.rectAreaLights.needsUpdate=q,I.hemisphereLights.needsUpdate=q}function C1(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,q,$){let j=Q.get(I);j.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Q.get(I.texture).__webglTexture=q,Q.get(I.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,q){let $=Q.get(I);$.__webglFramebuffer=q,$.__useDefaultFramebuffer=q===void 0};let R1=F.createFramebuffer();this.setRenderTarget=function(I,q=0,$=0){C=I,S=q,E=$;let j=!0,Y=null,pe=!1,Se=!1;if(I){let Ee=Q.get(I);if(Ee.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(F.FRAMEBUFFER,null),j=!1;else if(Ee.__webglFramebuffer===void 0)ve.setupRenderTarget(I);else if(Ee.__hasExternalTextures)ve.rebindTextures(I,Q.get(I.texture).__webglTexture,Q.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Oe=I.depthTexture;if(Ee.__boundDepthTexture!==Oe){if(Oe!==null&&Q.has(Oe)&&(I.width!==Oe.image.width||I.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(I)}}let Ve=I.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Se=!0);let He=Q.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(He[q])?Y=He[q][$]:Y=He[q],pe=!0):I.samples>0&&ve.useMultisampledRTT(I)===!1?Y=Q.get(I).__webglMultisampledFramebuffer:Array.isArray(He)?Y=He[$]:Y=He,P.copy(I.viewport),T.copy(I.scissor),A=I.scissorTest}else P.copy(J).multiplyScalar(O).floor(),T.copy(ne).multiplyScalar(O).floor(),A=oe;if($!==0&&(Y=R1),he.bindFramebuffer(F.FRAMEBUFFER,Y)&&j&&he.drawBuffers(I,Y),he.viewport(P),he.scissor(T),he.setScissorTest(A),pe){let Ee=Q.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ee.__webglTexture,$)}else if(Se){let Ee=q;for(let Ve=0;Ve<I.textures.length;Ve++){let He=Q.get(I.textures[Ve]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ve,He.__webglTexture,$,Ee)}}else if(I!==null&&$!==0){let Ee=Q.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,$)}b=-1},this.readRenderTargetPixels=function(I,q,$,j,Y,pe,Se,Re=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee){he.bindFramebuffer(F.FRAMEBUFFER,Ee);try{let Ve=I.textures[Re],He=Ve.format,Oe=Ve.type;if(!xe.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=I.width-j&&$>=0&&$<=I.height-Y&&(I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Re),F.readPixels(q,$,j,Y,Ue.convert(He),Ue.convert(Oe),pe))}finally{let Ve=C!==null?Q.get(C).__webglFramebuffer:null;he.bindFramebuffer(F.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(I,q,$,j,Y,pe,Se,Re=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee)if(q>=0&&q<=I.width-j&&$>=0&&$<=I.height-Y){he.bindFramebuffer(F.FRAMEBUFFER,Ee);let Ve=I.textures[Re],He=Ve.format,Oe=Ve.type;if(!xe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.bufferData(F.PIXEL_PACK_BUFFER,pe.byteLength,F.STREAM_READ),I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Re),F.readPixels(q,$,j,Y,Ue.convert(He),Ue.convert(Oe),0);let vt=C!==null?Q.get(C).__webglFramebuffer:null;he.bindFramebuffer(F.FRAMEBUFFER,vt);let zt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Kp(F,zt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,tt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,pe),F.deleteBuffer(tt),F.deleteSync(zt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,q=null,$=0){let j=Math.pow(2,-$),Y=Math.floor(I.image.width*j),pe=Math.floor(I.image.height*j),Se=q!==null?q.x:0,Re=q!==null?q.y:0;ve.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Se,Re,Y,pe),he.unbindTexture()};let P1=F.createFramebuffer(),I1=F.createFramebuffer();this.copyTextureToTexture=function(I,q,$=null,j=null,Y=0,pe=null){pe===null&&(Y!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=Y,Y=0):pe=0);let Se,Re,Ee,Ve,He,Oe,tt,vt,zt,Ct=I.isCompressedTexture?I.mipmaps[pe]:I.image;if($!==null)Se=$.max.x-$.min.x,Re=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,Ve=$.min.x,He=$.min.y,Oe=$.isBox3?$.min.z:0;else{let ei=Math.pow(2,-Y);Se=Math.floor(Ct.width*ei),Re=Math.floor(Ct.height*ei),I.isDataArrayTexture?Ee=Ct.depth:I.isData3DTexture?Ee=Math.floor(Ct.depth*ei):Ee=1,Ve=0,He=0,Oe=0}j!==null?(tt=j.x,vt=j.y,zt=j.z):(tt=0,vt=0,zt=0);let _t=Ue.convert(q.format),ze=Ue.convert(q.type),kt;q.isData3DTexture?(ve.setTexture3D(q,0),kt=F.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ve.setTexture2DArray(q,0),kt=F.TEXTURE_2D_ARRAY):(ve.setTexture2D(q,0),kt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,q.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,q.unpackAlignment);let ut=F.getParameter(F.UNPACK_ROW_LENGTH),Hn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Or=F.getParameter(F.UNPACK_SKIP_PIXELS),Gn=F.getParameter(F.UNPACK_SKIP_ROWS),ta=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ct.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ve),F.pixelStorei(F.UNPACK_SKIP_ROWS,He),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Oe);let Ft=I.isDataArrayTexture||I.isData3DTexture,Qn=q.isDataArrayTexture||q.isData3DTexture;if(I.isDepthTexture){let ei=Q.get(I),Mn=Q.get(q),Un=Q.get(ei.__renderTarget),ah=Q.get(Mn.__renderTarget);he.bindFramebuffer(F.READ_FRAMEBUFFER,Un.__webglFramebuffer),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,ah.__webglFramebuffer);for(let Qs=0;Qs<Ee;Qs++)Ft&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Q.get(I).__webglTexture,Y,Oe+Qs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Q.get(q).__webglTexture,pe,zt+Qs)),F.blitFramebuffer(Ve,He,Se,Re,tt,vt,Se,Re,F.DEPTH_BUFFER_BIT,F.NEAREST);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||I.isRenderTargetTexture||Q.has(I)){let ei=Q.get(I),Mn=Q.get(q);he.bindFramebuffer(F.READ_FRAMEBUFFER,P1),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,I1);for(let Un=0;Un<Ee;Un++)Ft?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ei.__webglTexture,Y,Oe+Un):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ei.__webglTexture,Y),Qn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Mn.__webglTexture,pe,zt+Un):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mn.__webglTexture,pe),Y!==0?F.blitFramebuffer(Ve,He,Se,Re,tt,vt,Se,Re,F.COLOR_BUFFER_BIT,F.NEAREST):Qn?F.copyTexSubImage3D(kt,pe,tt,vt,zt+Un,Ve,He,Se,Re):F.copyTexSubImage2D(kt,pe,tt,vt,Ve,He,Se,Re);he.bindFramebuffer(F.READ_FRAMEBUFFER,null),he.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Qn?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(kt,pe,tt,vt,zt,Se,Re,Ee,_t,ze,Ct.data):q.isCompressedArrayTexture?F.compressedTexSubImage3D(kt,pe,tt,vt,zt,Se,Re,Ee,_t,Ct.data):F.texSubImage3D(kt,pe,tt,vt,zt,Se,Re,Ee,_t,ze,Ct):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,pe,tt,vt,Se,Re,_t,ze,Ct.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,pe,tt,vt,Ct.width,Ct.height,_t,Ct.data):F.texSubImage2D(F.TEXTURE_2D,pe,tt,vt,Se,Re,_t,ze,Ct);F.pixelStorei(F.UNPACK_ROW_LENGTH,ut),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Hn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Or),F.pixelStorei(F.UNPACK_SKIP_ROWS,Gn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ta),pe===0&&q.generateMipmaps&&F.generateMipmap(kt),he.unbindTexture()},this.initRenderTarget=function(I){Q.get(I).__webglFramebuffer===void 0&&ve.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ve.setTextureCube(I,0):I.isData3DTexture?ve.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ve.setTexture2DArray(I,0):ve.setTexture2D(I,0),he.unbindTexture()},this.resetState=function(){S=0,E=0,C=null,he.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var _o=`
float silkLine(float d,float h,float fall){
 return 1.-smoothstep(h,h+fall,abs(d));
}
float microGrain(vec3 p) {
 vec3 q=fract(p*.1031);
 q+=dot(q,q.yxz+33.33);
 return fract((q.x+q.y)*q.z);
}
vec3 wetIris(vec2 str,vec2 gaze,float w,vec3 tint,vec3 n,float salt){
 float r=length(str);
 vec2 uv=str-gaze;
 float d=length(uv);
 float angle=atan(uv.y,uv.x);
 float ridge=sin(77.*angle+1.82*cos(32.*d+17.*angle)+40.*salt);
 float rays=.53*sin(186.*angle+3.95*cos(12.*angle)+.9*cos(42.*d))+.47*ridge;
 float grain=microGrain(floor(vec3(78.*uv.xy,29.*r)));
 float loading=clamp(.5+.41*str.y+.119*n.y,0.,1.);
 vec3 blue=vec3(.082,.172,.218);
 vec3 gold=mix(vec3(.29,.176,.08),tint,.75);
 vec3 tissue=mix(gold,blue,.081+.16*(1.-loading));
 float arc=.13*sin(7.*angle+.13*ridge);
 tissue*=.82+.23*rays+.093*grain+.13*cos(38.*d+.27*ridge)+arc;
 tissue+=vec3(.85,.827,.46)*(.16+.51*pow(.5+.5*rays,4.))*silkLine(d-w-.061,.035,.064);
 tissue+=vec3(.154,.293,.297)*silkLine(r-.786,.015,.034);
 tissue*=.64+.51*smoothstep(-.95,.12,-str.y);
 vec3 black=vec3(.008,.018,.038);
 vec3 pupil=black+vec3(.006,.024,.052)*(1.+str.y);
 vec3 c=mix(pupil,tissue,smoothstep(w-.006,w+.021,d+.006*ridge));
 c=mix(c,black+.042*n.y*blue,smoothstep(.812,.923,r+.012*ridge));
 c+=vec3(.37,.567,.674)*silkLine(r-.946,.011,.036)*(.346+.31*sin(angle));
 float flash=.142*pow(max(.0,dot(n,normalize(vec3(-.26,.51,.87)))),5.);
 float horizon=str.y-.19+str.x*str.x*.37-.075*sin(7.*str.x+salt)+.043*n.x;
 c+=vec3(.53,.79,1.)*flash*smoothstep(-.13,.05,horizon)*(1.-.46*grain);
 c+=vec3(.196,.524,.69)*silkLine(horizon,.006,.026)*.34;
 vec2 high=str-vec2(.227,.332)-gaze*.32+.042*n.xy;
 high.y+=.29*high.x;
 c+=vec3(.936,.986,1.)*(1.-smoothstep(.073,.114,length(high*vec2(.71,1.5))));
 c+=vec3(.79,.94,1.)*(1.-smoothstep(.011,.041,length(high+vec2(.172,-.018))));
 c+=vec3(.48,.87,1.)*(1.-smoothstep(.017,.057,length(str+vec2(.337,.314))));
 c+=vec3(.481,.76,1.)*.21*silkLine(r-.71,.012,.016)*smoothstep(.41,.78,-str.y);
 return c;
}
`;var{PI:Us,cos:Um,sin:bo,sqrt:km,abs:du,max:Mo,min:Rf}=Math,Fm=n=>Rf(1,Mo(0,n)),S2=[.012,.018,.025,.031,.037,.042,.048,.054,.062,.077,.092,.096,.086,.058,.028,.006],w2=[.006,.011,.014,.017,.02,.023,.027,.031,.037,.045,.054,.063,.06,.036,.019,.004];function Nm(n,e){let t=Fm(e)*(n.length-1),i=Rf(Math.floor(t),n.length-2),s=t-i;return n[i]+s*(n[i+1]-n[i])}function Af(n){return{height:Nm(S2,n),width:Nm(w2,n),mid:.007*bo(n*Us)+.004*n}}function Cf(n,e){let{height:t,width:i,mid:s}=Af((n+.31)/.81);return i*km(Mo(0,1-((e-s)/t)**2))}function T2(n,e,t,i){let s=i<0?-1:1;switch(n){case 0:{let{height:r,width:o,mid:a}=Af(e);return[e*.81-.31,a+r*bo(2*Us*t),o*Um(2*Us*t)]}case 1:{let r=(t-.5)*2;return[-.271-e*(.221-.069*du(r)**3.2),r*(.011+.071*e)+.006*e,.004*bo(e*Us)*Um(t*Us)]}case 2:case 3:{let r=.004+e*(n===2?.707:.548),{height:o,mid:a}=Af(r),c=(.034+.035*(1-e))*bo(Us*(.29+.71*e))**.62;return[-.31+.81*r-t*.125*(1-e)**2,a+(n===2?1:-1)*(.93*o+t*c*(n===2?1:.74)),.004*bo(Us*(t+e))]}case 4:return[.234-.113*e-.022*t,-.019+(t-.5)*(.018+.054*e)-e*.028,s*(.057+.016*t+.014*e)];case 5:return[.117-.065*e-.029*t*(1-e),-.051-.031*e-.013*t,s*.016];case 6:return[.344+.052*e,.029+.052*t,s*(Cf(.344,.029)-.003)];default:{let r=.501-.079*e,o=.006+(t-.5)*.0035-.0039*bo(Us*e);return[r,o,s*(Cf(r,o)+.0014)]}}}function Om(n,e=!1){let t=n.attributes.position,i=n.attributes.aux,s=new Float32Array(t.count*3),r=1,o=-1;for(let c=0;c<t.count;c++)i.getX(c)===6&&(r=Rf(r,du(t.getZ(c))),o=Mo(o,du(t.getZ(c))));for(let c=0;c<t.count;c++){let l=i.getX(c),u=t.getZ(c),h=l===8?[t.getX(c),t.getY(c),u]:T2(l,i.getY(c),i.getZ(c),u);if(l===6){let d=u<0?-1:1;if(e){let p=i.getY(c),g=i.getZ(c),y=d*n.attributes.normal.getZ(c)>=0?1:-1;h[2]=d*Mo(.001,Cf(h[0],h[1])-.001+.019*y*km(Mo(0,1-p*p-g*g)))}else h[2]+=d*.035*((du(u)-r)/Mo(1e-4,o-r)*2-1)}s.set(h,c*3)}let a=new Pt;a.setAttribute("position",new jt(s,3)),a.setIndex(n.index),a.computeVertexNormals(),n.setAttribute("spawn",a.attributes.position),n.setAttribute("spawnNormal",a.attributes.normal)}var si=(n,e)=>n&&n.grown>n.born?Fm((e-n.born)/(n.grown-n.born)):1;function pu(n){return n<.19?"\u8179\u4FA7\u8FD8\u6709\u4E00\u5C0F\u56E2\u7425\u73C0\u8272\u7684\u5375\u9EC4\u3002":n<.43?"\u900F\u8FC7\u8EAB\u4F53\uFF0C\u8FD8\u80FD\u770B\u5230\u4E00\u8282\u4E00\u8282\u7684\u808C\u8089\u3002":n<.77?"\u5934\u90E8\u5F00\u59CB\u7740\u8272\uFF0C\u82B1\u7EB9\u6B63\u5411\u5C3E\u90E8\u5C55\u5F00\u3002":n<1?"\u5C3E\u67C4\u53D8\u5F97\u7ED3\u5B9E\uFF0C\u9CCD\u6761\u548C\u82B1\u7EB9\u6E10\u6E10\u6E05\u6670\u3002":"\u4F53\u4FA7\u5DF2\u7ECF\u663E\u51FA\u4ECE\u4EB2\u9C7C\u7EE7\u627F\u7684\u82B1\u7EB9\u3002"}var Bm=`
 attribute vec3 spawn,spawnNormal;
 uniform float fingerling,hatch;
 varying vec3 larva;
 varying float larval,seeds;
`,zm=`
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
`,Vm=`
 uniform float fingerling,hatch;
 varying vec3 larva;
 varying float larval,seeds;
 float cell(float d,float w,float softness){
  return 1.-smoothstep(w,w+softness,abs(d));
 }
`,Hm=`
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
`;var{sin:an,cos:Ns,sqrt:E2,pow:ks,PI:on,abs:Gm,max:wo,min:Va}=Math,So=on*2,It=[["\u954A\u53E3\u9C7C","Chelmon rostratus","\u94DC\u8272\u7AD6\u5E26\u7A7F\u8FC7\u773C\u775B\uFF0C\u80CC\u9CCD\u4E0A\u8FD8\u85CF\u7740\u4E00\u679A\u5047\u773C\u3002"],["\u84DD\u5012\u540A","Paracanthurus hepatus","\u7559\u610F\u94B4\u84DD\u8272\u7684\u8EAB\u4F53\u3001\u8C03\u8272\u677F\u5F62\u7684\u9ED1\u7EB9\u548C\u660E\u9EC4\u7684\u5C3E\u9CCD\u3002"],["\u773C\u6591\u53CC\u952F\u9C7C","Amphiprion ocellaris","\u4E09\u9053\u767D\u5E26\u914D\u4E0A\u9ED1\u8FB9\u5706\u9CCD\uFF0C\u5E38\u5728\u7901\u533A\u9644\u8FD1\u5C0F\u5E45\u6298\u8FD4\u3002"],["\u89D2\u9570\u9C7C","Zanclus cornutus","\u957F\u957F\u7684\u767D\u8272\u80CC\u9CCD\u50CF\u4E00\u6761\u4E1D\u5E26\uFF0C\u8F6C\u8EAB\u65F6\u4F1A\u987A\u52BF\u5F2F\u66F2\u3002"],["\u9EC4\u9AD8\u9CCD\u523A\u5C3E\u9C7C","Zebrasoma flavescens","\u901A\u4F53\u67E0\u6AAC\u9EC4\uFF0C\u5C3E\u67C4\u4E24\u4FA7\u5404\u6709\u4E00\u679A\u767D\u8272\u5C0F\u68D8\u3002"],["\u4E1D\u5C3E\u62DF\u82B1\u9BA8","Pseudanthias squamipinnis","\u6A59\u7EA2\u8272\u7FA4\u4F53\u5728\u7901\u77F3\u4E0A\u65B9\u5DE1\u6E38\uFF0C\u5C3E\u9CCD\u4E24\u7AEF\u7EC6\u957F\u3002"],["\u9752\u7EFF\u5149\u9CC3\u9C7C","Chromis viridis","\u5C0F\u7FA4\u7A7F\u8FC7\u5149\u675F\u65F6\uFF0C\u9CDE\u7247\u4F1A\u6CDB\u51FA\u94F6\u7EFF\u548C\u6DE1\u84DD\u8272\u3002"],["\u9EC4\u80CC\u6885\u9CB7","Caesio xanthonota","\u80CC\u4E0A\u7684\u9EC4\u8272\u4E00\u76F4\u5EF6\u4F38\u5230\u53C9\u5F62\u5C3E\u9CCD\uFF0C\u5E38\u5728\u5F00\u9614\u6C34\u57DF\u7ED3\u7FA4\u3002"],["\u6D77\u6708\u6C34\u6BCD","Aurelia sp.","\u534A\u900F\u660E\u7684\u4F1E\u4F53\u4E00\u5F20\u4E00\u5408\uFF0C\u4F1E\u4E0B\u6709\u56DB\u679A\u82B1\u74E3\u72B6\u7ED3\u6784\u3002"]],If=[.244,.197,.178,.272,.25,.134,.153,.094],Xm=[.078,.081,.092,.069,.067,.065,.061,.051],A2=[[.268,.062,.033],[.285,.064,.036],[.307,.044,.042],[.247,.074,.034],[.25,.073,.036],[.302,.029,.035],[.316,.029,.038],[.324,.02,.031]],C2=[[.995,.706,.305],[.24,.679,.985],[1,.58,.169],[1,.848,.375],[1,.938,.431],[1,.692,.356],[.573,.976,.906],[.458,.828,.958]].map(n=>new W().fromArray(n)),R2=[[.12,.28,.62,.83,.94,1,.98,.85,.64,.29,.105,.042],[.17,.32,.56,.78,.92,1,.99,.93,.78,.54,.27,.061],[.21,.3,.51,.73,.89,.98,1,.95,.81,.62,.34,.092],[.11,.31,.57,.79,.93,1,.98,.9,.65,.35,.117,.058],[.12,.29,.6,.83,.97,1,.98,.86,.68,.35,.15,.055],[.21,.31,.45,.64,.82,.945,1,.976,.856,.64,.34,.049],[.15,.31,.53,.7,.87,.98,1,.95,.83,.63,.35,.083],[.18,.27,.47,.66,.81,.95,1,.99,.88,.66,.34,.055]],qm=[-.06,-.028,-.012,-.079,-.055,.011,.012,.006];function Wm(n,e){let t=Math.min(.999999,Math.max(0,e))*(n.length-1),i=Math.floor(t),s=t-i,r=n[wo(0,i-1)],o=n[i],a=n[i+1],c=n[Va(i+2,n.length-1)];return o+.5*s*(a-r+s*(2*r-5*o+4*a-c+s*(3*(o-a)+c-r)))}function Pf(n,e){let t=If[n]*Wm(R2[n],e),i=qm[n]*ks(wo(0,(e-.58)/.42),2.8)+.006*an(on*e),s=Xm[n]*Wm([.114,.21,.49,.77,.92,.99,1,.97,.84,.61,.255,.054],e);return[t,i,s]}var An=class{constructor(e=1){mt(this,"subdivision");mt(this,"pos",[]);mt(this,"aux",[]);mt(this,"ix",[]);mt(this,"joins",[]);this.subdivision=e}grid(e,t,i,s,r=!1){e*=this.subdivision,t*=this.subdivision;let o=this.pos.length/3,a=(c,l)=>{let u=this.pos;Math.abs(u[3*c]-u[3*l])+Math.abs(u[3*c+1]-u[3*l+1])+Math.abs(u[3*c+2]-u[3*l+2])<1e-5&&this.joins.push([c,l])};for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=c/e,h=l/t,d=s(u,h);this.pos.push(d[0],d[1],d[2]),this.aux.push(i,d[3]??u,d[4]??h);let p=o+c*(t+1)+l;if(l===t&&a(p,p-t),c===e&&a(p,o+l),c&&l){let g=o+c*(t+1)+l,y=g-t-2,m=g-1,f=g,w=y+1;this.ix.push(...r?[y,f,m,y,w,f]:[y,m,f,y,f,w])}}}finish(){let e=new Pt;e.setAttribute("position",new rt(this.pos,3)),e.setAttribute("aux",new rt(this.aux,3)),e.setIndex(this.ix),e.computeVertexNormals();let t=e.getAttribute("normal");for(let[i,s]of this.joins){let r=t.getX(i)+t.getX(s),o=t.getY(i)+t.getY(s),a=t.getZ(i)+t.getZ(s),c=Math.hypot(r,o,a);c>.001&&(t.setXYZ(i,r/c,o/c,a/c),t.setXYZ(s,r/c,o/c,a/c))}return e}};function mu(n,e=!1,t=!1,i=!1){let s=new An(i?n<5?2:3:1),r=n<5,o=e?r?12:8:r?20:11,a=If[n],c=Xm[n],l=n===0||n===3||n===4;s.grid(e?r?19:12:r?29:16,o,0,(f,w)=>{let v=-.31+.81*f,[x,_,S]=Pf(n,f),E=i?Va(1,46*(1-f)):1;return[v,_+E*x*an(w*So),E*S*Ns(w*So)]});let u=[.105,.122,.101,.135,.128,.142,.132,.107],h=[.017,.088,-.044,.079,.027,.12,.094,.083];s.grid(e?4:6,e?r?12:8:r?17:10,1,(f,w)=>{let v=w*2-1,x=Gm(v),_=-.51+h[n]*(1-x*x)+.017*ks(x,10);return n===2&&(_=-.512+.071*ks(x,2.65)),n===5&&(_-=.053*ks(x,6)),[-.257*(1-f)+f*_,v*(.024*(1-f)+u[n]*f)*(1-.11*ks(f,7)),.01*an(f*on)*Ns(w*on)]});for(let f of[1,-1]){let v=f===1?.84:.68,x=f===1&&n===3;s.grid(e&&!x?r?16:10:r?25:12,e&&!x?3:5,f===1?2:3,(_,S)=>{let E=.075+_*(v-.075),[C,b]=Pf(n,E),M=-.31+.81*E,P=(f>0?[.11,.071,.063,.107,.125,.052,.029,.026]:[.099,.052,.047,.086,.121,.035,.023,.023])[n],T=ks(an(on*ks(_,.65)),.73),A=(1-_)**2;n===2&&f>0&&(T*=1-.38*Math.exp(-((_-.48)**2)/.004));let L=f===1?.0055*(.5+.5*Ns(_*on*30))*S**3:0,U=b+f*(C*.87+S*(P*T+C*.14+L)),k=M-S*(.09*A+.04*T);if(n===3&&f>0){let D=ks(wo(0,1-Gm(_-.612)/.2),3.2);k-=S*.53*D,U+=S*.215*D+S*D*(1-D)*.15+.09*D*an(on*S)}return[k,U,.007*an(S*on+_*on)]})}let[d,p,g]=A2[n],y=(f,w)=>{let[v,x,_]=Pf(n,(f+.31)/.81);return _*E2(wo(0,1-((w-x)/v)**2))};for(let f of[-1,1]){let w=y(d,p);s.grid(i?14:e?4:r?8:5,i?27:e?r?10:8:r?14:8,6,(v,x)=>{let _=an(v*on),S=Ns(x*So)*_,E=an(x*So)*_,C=y(d+g*S,p+g*E),b=i?wo(.001,C-75e-5+Va(.78*C,g*.394)*Ns(on*v)):w-.002+g*.67*Ns(on*v);return[d+g*S,p+g*E,f*b,S,E]},f<0),s.grid(i?17:8,i?3:1,7,(v,x)=>{let _=.502-v*(l?.072:.09),S=qm[n]+(x-.5)*(i?.013*(.22+.78*an(on*v**.61)):.005)-.007*an(v*on)+v*.009;return[_,S,f*(y(_,S)+.002+(i?.0028*an(on*x):0))]}),s.grid(e?4:r?9:5,e?5:8,4,(v,x)=>{let _=.171-(.046*(1-v)+.208*v)*(1-.23*(2*x-1)**2)-.033*x,S=-a*.05+(x-.5)*(.034+v*a*.49)-v*a*.34,E=c*(.966+.39*v)+.025*an(on*v)+.016*x,C=y(_,S)-.002;return[_,S,f*(i?C+(E-C)*Va(1,v*4.4):E)]},f<0),s.grid(e?3:6,e?2:3,5,(v,x)=>[.139-v*(n===3?.253:.156)-x*.054*(1-v),-a*(.79+.51*v+.15*x)+v*.014,f*(.023+.029*v)],f<0)}if(t){let f=s.ix.length;s.grid(11,18,8,(w,v)=>{let x=an(on*w);return[.115+.126*Ns(on*w),-.051+.061*x*an(So*v),.055*x*Ns(So*v)]}),s.ix=s.ix.slice(f).concat(s.ix.slice(0,f))}let m=s.finish();return t&&Om(m,i),m.boundingSphere=new vi(new W,.92),m}var P2=`
 attribute vec3 aux;
 uniform vec4 look;
 uniform float phase, power, bend, clockT, gulp, youth, morphSeed, breath;
 varying vec3 A,P,N,S;
 #ifdef FRY
 ${Bm}
 #endif
 void main(){
   vec3 p=position; P=p; A=aux;
   vec3 baseNormal=normal;
   if(aux.x==6.)p.xy+=aux.yz*(.0069*youth);
   // Keep the feeding point and the whole head fixed to the pose.
   p.yz*=1.-.074*youth*(1.-smoothstep(-.24,.16,p.x));
   #ifdef FRY
   ${zm}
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
   #ifdef DIVE
   S*=127.;
   #endif
   gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,I2=`
 varying vec3 A,P,N,S;
 uniform float clockT, morphSeed, fog, h, daylight, youth, marking, breath;
 uniform vec3 youngTint;
 uniform vec4 look;
 uniform float patina;
 uniform vec2 gaze;
 uniform int kind;
 #ifdef DIVE
 ${_o}
 #endif
 #ifdef FRY
 ${Vm}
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
     #ifndef DIVE
     float cheek=x-.218+.009*breath+.066*cos(y*2.76);
     float band=.006+.31*pixel;
     float edge=(1.-smoothstep(.27,.72,abs(y)))*(.007/band);
     col*=1.-.30*edge*(1.-smoothstep(0.,band,abs(cheek)));
     col+=vec3(.16,.181,.184)*edge*(1.-smoothstep(0.,band,abs(cheek+.012)));
     #endif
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
    #ifdef DIVE
    if(part==6)c=wetIris(A.yz,gaze,.542+.06*youth,mix(vec3(1.,.624,.174),vec3(.84,.946,.801),.41+.29*sin(morphSeed*9.+trait)),n,marking);
    else if(part==7){
     vec3 lip=.55*c+vec3(.15,.094,.102);
     float edge=smoothstep(.06,.52,abs(v-.51));
     c=mix(jet,lip,edge);
     c+=vec3(.44,.356,.257)*.68*silkLine(v-.19,.02,.13);
     c*=.8+.2*cos(u*33.);
    }else if(part<6){
     float grain=microGrain(floor(P*641.));
     float mist=pow(abs(cos(813.*P.x+4.7*sin(31.*P.y))*sin(523.*P.y+2.3*sin(P.x*71.))),6.);
     if(part==0){
      // Fine cheek platelets avoid replacing the large colour boundaries.
      float cheek=smoothstep(.164,.24,x)*(1.-smoothstep(.41,.483,x));
      float gloss=pow(max(0.,dot(n,normalize(vec3(.33,.25,.912)))),13.);
      float cell=sin(593.*P.y+21.*x*x+cos(97.*x))*.57+.43*cos(397.*x+3.2*sin(133.*P.y));
      c*=.976+.051*grain+cheek*(.029*cell+.07*mist);
      c+=vec3(.74,.856,.92)*(.092*gloss+.023*grain+.079*mist*cheek);
      float cut=x-.223-.007*breath+.052*cos(y*2.76);
      c*=1.-.29*silkLine(cut,.001,.0031)*(1.-smoothstep(.43,.78,abs(y)));
      c+=vec3(.177,.174,.185)*silkLine(cut-.004,.0004,.003)*(1.-smoothstep(.35,.68,abs(y)));
     }else{
      float fanRay=cos(ribPhase*2.+.27*sin(13.*tip));
      c*=.93+.061*fanRay+.082*grain+.05*cos(ribPhase);
      c+=.146*silkLine(fanRay-.87,.048,.152)*smoothstep(.1,.52,tip);
      alpha*=.97+.03*fanRay;
     }
    }
    #else
    if(part==7)c=jet;
    #endif
   if(part<6)c=mix(c,vec3(dot(c,vec3(.27,.57,.16))),.21*patina)*(1.-.069*patina);
   #ifdef FRY
   ${Hm}
   #endif
   c=mix(c,vec3(.029,.50,.695)+vec3(0.,.09,0.)*(S.y/900.),fog);
   gl_FragColor=vec4(c*vec3(daylight,daylight*.8+.2,daylight*.44+.56),alpha);
 }`,Ym=1;function Zm(n){Number.isFinite(n)&&n>0&&(Ym=n)}var L2=[],D2=[],U2=[];function os(n,e,t){let i=n?.obj?.material?.uniforms;if(!i?.look||!e)return;let s=e.genes;s?i.look.value.set(s.hue-.5,s.density-.5,s.build-.5,Number(s.rare)):i.look.value.set(0,0,0,0),e.marking!=null&&(i.marking.value=e.marking,i.morphSeed.value=e.marking);let{elder:r,end:o}=e;i.patina.value=t!=null&&r!=null&&o!=null&&o>r?wo(0,Va(1,(t-r)/(o-r))):0}function Li(n,e,t){let i=n.lens?mu(n.k,!1,!!n.growing,!0):n.growing?U2[n.k]??=mu(n.k,!1,!0):L2[n.k]??=mu(n.k),s=n.L>1&&!n.growing?D2[n.k]??=mu(n.k,!0):i,r={gaze:{value:new We},gulp:{value:0},phase:{value:0},power:{value:.18},bend:{value:0},clockT:e,daylight:t,kind:{value:n.k},morphSeed:{value:n.seed},fog:{value:0},h:{value:If[n.k]},look:{value:new ct(0,0,0,0)},patina:{value:0},breath:{value:0},youth:{value:0},marking:{value:n.seed},youngTint:{value:C2[n.k]}};n.growing&&Object.assign(r,{fingerling:{value:0},hatch:{value:1}});let o=new $e({defines:{...n.growing?{FRY:1}:{},...n.lens?{DIVE:1}:{}},vertexShader:P2,fragmentShader:I2,uniforms:r,side:bt,transparent:!0,depthWrite:!0});o.forceSinglePass=!0;let a=new it(i,o);os({obj:a},n);let c=-1;return{obj:a,pose(l,u,h,d,p,g,y,m){let f=e.value-c,w=n.growing||c<0||f<0||f>.5?1:1-Math.exp(-f*13.5),v=Math.tanh(y*.58),x=.095+Math.min(.17,m/n.L*.22);w===1?(r.bend.value=v,r.power.value=x):(r.bend.value+=w*(v-r.bend.value),r.power.value+=w*(x-r.power.value)),c=e.value,a.position.set(l,900-u,h),a.rotation.set(-.217*r.bend.value,-d,-p,"YZX"),a.scale.setScalar(n.L*(1+h*85e-5));let _=a.scale.x*Ym;_<102?a.geometry=s:_>126&&(a.geometry=i);let S=e.value+r.morphSeed.value*47;r.gaze.value.set(.057+.095*Math.tanh(3*an(S*.96)+an(S*2.41))+.039*v,.084*an(S*1.52)-.072*p-.036*r.gulp.value),r.phase.value=g,r.breath.value=an(e.value*3.34+g*.34+r.morphSeed.value*5),r.fog.value=Math.min(.81,Math.max(.015,(118-h)*.00194)),a.renderOrder=600+Math.round(h)}}}var Jm=["hue","density","build","bold","curiosity","activity","aggression"],N2=n=>Math.max(0,Math.min(1,n));function k2(n){let e=(Math.imul(n,2654435761)^1919247718)>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function $m(n,e,t){let i=k2(n),s={};for(let r of Jm){let o=.18+.64*i(),a=o*e[r]+(1-o)*t[r],c=(i()+i()-1)*(i()<.075?.32:.105);s[r]=N2(a+c)}return s.rare=i()<[.0125,.27,.61][Number(e.rare)+Number(t.rare)],s}function To(n){return n?[n.rare?"\u73CD\u73E0\u5F02\u8272":n.hue<.36?"\u51B7\u8272\u8C03":n.hue>.64?"\u6696\u8272\u8C03":"\u81EA\u7136\u8272",n.density<.36?"\u758F\u7EB9":n.density>.64?"\u5BC6\u7EB9":"\u4E2D\u7EB9",n.build<.36?"\u4FEE\u957F":n.build>.64?"\u5706\u6DA6":"\u5300\u79F0"].join(" \xB7 "):""}function Ha(n,e,t){if(!n||!e||!t)return"";let i=[];n.rare&&i.push(e.rare||t.rare?"\u4E0E\u4EB2\u9C7C\u540C\u4E3A\u73CD\u73E0\u5F02\u8272":"\u51FA\u73B0\u53CC\u4EB2\u672A\u663E\u73B0\u7684\u73CD\u73E0\u5F02\u8272");let s=["\u4F53\u8272","\u82B1\u7EB9","\u4F53\u578B","\u80C6\u91CF","\u597D\u5947\u5FC3","\u6D3B\u8DC3\u5EA6","\u9886\u5730\u6027"],r=Jm.map((o,a)=>{let c=Math.abs(n[o]-e[o]),l=Math.abs(n[o]-t[o]),u=n[o]>Math.max(e[o],t[o])+.085||n[o]<Math.min(e[o],t[o])-.085;return{score:u?1+Math.min(c,l):Math.abs(c-l),text:s[a]+(u?"\u8D85\u51FA\u53CC\u4EB2\u8303\u56F4":c<l?"\u66F4\u50CF\u6BCD\u9C7C":"\u66F4\u50CF\u7236\u9C7C")}});for(let{score:o,text:a}of r.sort((c,l)=>l.score-c.score)){if(i.length>=2||o<.055)break;i.push(a)}return i.join("\uFF0C")||"\u5404\u9879\u7279\u5F81\u63A5\u8FD1\u53CC\u4EB2"}var cn=n=>Math.min(1,Math.max(0,n)),as=(n,e,t,i)=>n+(e-n)*-Math.expm1(-t*i),F2={forage:.59,hunters:.4,recyclers:.42,refuge:.35,hunt:0,recycle:0,production:0,competition:0,balance:.88};var JT=Object.keys(F2),O2=12e3;var B2=["algae","phyto","zoo","prey","waste"],z2={algae:46e-5,phyto:36e-5,zoo:36e-5,prey:49e-5,waste:.0011};function Lf(){return{algae:0,phyto:0,zoo:0,prey:0,waste:0}}function jm(n,e,t){let i=Lf(),s=0,r=0;for(let o of B2){let a=n[o],c=e[o]*z2[o];if(!c)continue;let l=c/t/(a+.045),u=a/(a+(o==="waste"?.032:.139)),h=l/(2.6+l),d=Math.min(a/c,u*(1-.31*h));n[o]=Math.max(0,a-d*c),i[o]=d,s+=c*h,r+=c}return n.web.competition=as(n.web.competition,r?s/r:0,32,t),i}function Km(n,e,t){let i=n.web,s=n.habitat,r=1-s.flow,o=cn(.4*n.quality+.6*n.oxygen);i.refuge=cn(.44*s.grass+.36*s.coral+.12*s.film+.08*r);let a=e*(.84+.36*s.flow+.82*Math.max(0,.77-n.quality)),c=n.waste*-Math.expm1(-(1.13+n.oxygen*(1.48+4.25*i.recyclers))*t);n.waste-=Math.min(n.waste,c+n.waste*a*t*.77);let l=Math.min(.14*(1-i.recyclers),.113*c),u=.14*i.recyclers*(.32+.46*(1-o))*t;i.recyclers=cn(i.recyclers+(l-u)/.14),i.recyclers=as(i.recyclers,.32,.26*a,t),i.recycle=cn(c/(t*.56)),n.nutrients=cn(n.nutrients+.72*c+.55*u);let h=n.light*n.nutrients/(.18+n.nutrients)*t,d=4.6*h*n.algae*(1-n.algae),p=9.3*h*n.phyto*(1-n.phyto),g=Math.min(1,n.nutrients/Math.max(1e-20,d+p)),y=d*g,m=p*g;n.nutrients=cn(n.nutrients-y-m),i.production=cn((y+m)/(t*1.62));let f=Math.min(n.phyto,.94*n.zoo*n.phyto*t),w=Math.min(n.zoo,.31*n.prey*n.zoo*t),v=Math.min(n.waste,.48*n.prey*n.waste*t),x=(.16*n.algae+.22*n.phyto+.16*n.zoo+.093*n.prey)*t;n.algae=cn(n.algae+y-.16*n.algae*t),n.phyto=cn(n.phyto+m-.22*n.phyto*t-f),n.zoo=cn(n.zoo+.61*f-.16*n.zoo*t-w),n.prey=cn(n.prey+.6*w+.56*v-.093*n.prey*t),n.waste=cn(n.waste-v+.53*x+.19*(f+w+v)+.28*u),n.algae=as(n.algae,.55,.32*a,t),n.phyto=as(n.phyto,.53,.66*a,t),n.zoo=as(n.zoo,.57,.85*a,t),n.prey=as(n.prey,.54,.38*a,t),n.nutrients=as(n.nutrients,.44,1.04*a,t)}function Qm(n,e,t,i){let s=n.web,r=cn(.42*n.quality+.58*n.oxygen),o=(.33+.67*Math.sqrt(n.light))*(1-.72*s.refuge)*(.48+.52*r),a=Math.min(s.forage,.88*o*s.hunters*s.forage*e),c=a/e;s.hunt=cn(c/.18);let l=a*O2,u=s.pending+l,h=Math.floor(u);s.pending=u-h,h&&(s.captures+=h,s.lastCatch=n.lastUpdate+t*(1-s.pending/l));let d=.59*i*(1-s.forage)*r,p=.49*(.62*a)*(1-s.hunters)*r,g=.62*s.forage*(.057+.16*(1-r))*e,y=.35*s.hunters*(.096+.18*(1-r))*e;s.forage=cn(s.forage-a+(d-g)/.62),s.hunters=cn(s.hunters+(p-y)/.35);let m=.15+.46*n.habitat.flow;s.forage=as(s.forage,.62+.14*s.refuge,m,e),s.hunters=as(s.hunters,.35,.58*m,e),n.waste=cn(n.waste+.25*(i-d+.62*a-p)+.51*(g+y))}function e0(n){let e=n.web,t=Math.min(1,e.forage/.36,e.hunters/.25,e.recyclers/.21,n.zoo/.25,n.prey/.27,n.phyto/.3,n.algae/.35);e.balance=cn(.4*n.quality+.27*n.oxygen+.21*t+.12*(1-e.competition))}var Fs=n=>Math.min(1,Math.max(0,n));function t0(n){let e=Fs(n);return e*e*(3-2*e)}var n0=n=>Math.floor((n+28800)/86400)*86400-28800;function en(n){return new Date((n+28800)*1e3).toISOString().slice(11,16)}function V2(n){let e=n0(n),t=new Date((e+28800)*1e3).getUTCFullYear(),i=Date.UTC(t,0,1)/1e3,s=Math.PI/180,r=2*Math.PI*(e+28800-i)/(Date.UTC(t+1,0,1)/1e3-i),{sin:o,cos:a,tan:c,acos:l}=Math,u=229.18*(75e-6+.001868*a(r)-.032077*o(r)-.014615*a(2*r)-.040849*o(2*r)),h=.006918-.399912*a(r)+.070257*o(r)-.006758*a(2*r)+907e-6*o(2*r)-.002697*a(3*r)+.00148*o(3*r),d=l(a(90.833*s)/(a(31.221*s)*a(h))-c(31.221*s)*c(h))/s*240,p=e+28800+(720-4*121.545-u)*60;return{date:e,rise:Math.round(p-d),set:Math.round(p+d)}}function H2(n){return n===0?"\u6674":n===1?"\u5C11\u4E91":n===2?"\u591A\u4E91":n===3?"\u9634":n===45||n===48?"\u96FE":n>=95?"\u96F7\u96E8":n===85||n===86?"\u9635\u96EA":n>=80&&n<=82?"\u9635\u96E8":n>=71&&n<=77?"\u96EA":[56,57,66,67].includes(n)?"\u51BB\u96E8":n>=51&&n<=55?"\u6BDB\u6BDB\u96E8":n===61||n===63||n===65?n===61?"\u5C0F\u96E8":n===63?"\u4E2D\u96E8":"\u5927\u96E8":"\u5929\u6C14\u53D8\u5316\u4E2D"}function Eo(n,e,t=!1){let i=e?.days.find(P=>P.date===n0(n)),{rise:s,set:r}=i||V2(n),o=n<(s+r)/2,a=(o?n-s:r-n)/60,c=1-t0((a+38)/48),l=t0((a+5)/70),u=(1-c)*(1-l),d=[(1-c)*l,o?0:u,c,o?u:0],p=Fs(Math.sin(Math.PI*Fs((n-s)/(r-s)))),g=Fs((n-s)/(r-s)),y=e?n-e.weather.observed:1/0,m=e&&y>=-300&&y<=7200?e.weather:null,f=m?t||y>2100||n-e.fetched>1500?"cached":"fresh":"offline",w=m?.code??-1,v=w>=71&&w<=77||w===85||w===86,x=w>=51&&w<=67||w>=80&&w<=82||w>=95,_=m?Fs(Math.sqrt(m.rain/1.65)+(x?.19:v?.1:0)):0,S=m?Fs(m.cloud/100):0,E=m?Fs(m.wind/12):0,C=w===45||w===48?1:v?.47:0,b=m?H2(w):null,M=c>.56?"\u591C\u95F4":u>.32?o?"\u6668\u66E6":"\u66AE\u8272":"\u767D\u5929";return{now:n,location:"\u4E0A\u6D77 \xB7 \u6D66\u4E1C",zone:"Asia/Shanghai",rise:s,set:r,estimated:!i,mix:d,stage:M,height:p,x:g,status:f,weather:m?{...m,name:b}:null,cloud:S,wind:E,rain:_,fog:C,rest:Fs(c+.27*u+.11*S+.065*_)}}var Df=n=>Math.max(0,Math.min(1,n));function i0(n,e,t){let i=n.habitat,s=n.lastUpdate+t*.5,r=(u,h,d)=>u+(Df(h)-u)*-Math.expm1(-t/(86400*d)),o=.43+.24*Math.sin(s*2*Math.PI/44714);i.flow=r(i.flow,o+.32*Df(e),.004);let a=Df(1.25*Math.min(n.quality,n.oxygen+.12)-.24),c=n.nutrients/(.12+n.nutrients),l=Math.sqrt(n.light);i.plankton=r(i.plankton,.54*n.phyto+.36*n.zoo+.16*i.flow,.11),i.film=r(i.film,n.algae*(.27+.6*l+.33*c)+n.waste*.32-i.flow*.11,.74),i.grass=r(i.grass,a*(.26+c*(.26+1.52*l)),1.65),i.coral=r(i.coral,a*(.39+.44*l+.34*i.plankton+.14*i.flow-.31*Math.max(0,i.film-.57)),3.8)}var G2=[["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,1],["\u6742\u98DF","\u85FB\u7C7B\u3001\u6D6E\u6E38\u52A8\u7269","algae","zoo",.7,1],["\u6742\u98DF","\u6D6E\u6E38\u52A8\u7269\u3001\u85FB\u7C7B","zoo","algae",.72,1.08],["\u6742\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269\u3001\u85FB\u7C7B","prey","algae",.61,.98],["\u8349\u98DF","\u7901\u9762\u85FB\u7C7B","algae","algae",1,1.04],["\u8089\u98DF","\u5C0F\u578B\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.12],["\u6742\u98DF","\u6D6E\u6E38\u52A8\u7269\u3001\u6D6E\u6E38\u690D\u7269","zoo","phyto",.8,1.13],["\u8089\u98DF","\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.12],["\u6EE4\u98DF","\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,.68],["\u8349\u98DF","\u6D77\u85FB\u4E0E\u6D77\u8349","algae","algae",1,.72],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,.87],["\u8089\u98DF","\u5C0F\u578B\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.18],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,.89,!0],["\u6742\u98DF","\u5C0F\u578B\u5E95\u6816\u52A8\u7269\u3001\u788E\u5C51","prey","waste",.67,.92],["\u8150\u98DF","\u6709\u673A\u788E\u5C51\u3001\u85FB\u7C7B","waste","algae",.76,.83,!0],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269\u3001\u788E\u5C51","prey","waste",.85,.57,!0],["\u6DF7\u5408\u8425\u517B","\u5171\u751F\u85FB\u4F9B\u80FD\u3001\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,.48],["\u6444\u98DF","\u6D6E\u6E38\u690D\u7269\u3001\u6D6E\u6E38\u52A8\u7269","phyto","zoo",.85,.46,!0]],{max:Jn,min:Ga,abs:rE,exp:W2,sin:s0,PI:r0}=Math,Et=n=>Ga(1,Jn(0,n)),a0=n=>Number.isFinite(n)&&n>=0;var X2=n=>Number.isSafeInteger(n)&&n>=0;function q2(n){let e=Et(n.height??1-(n.rest??0)),t=(n.mix?.[0]??e)+.23*((n.mix?.[1]??0)+(n.mix?.[3]??0));return Et((.72*e+.28*t)*(1-.39*Et(n.cloud??0)-.14*Et(n.rain??0)-.09*Et(n.fog??0)))}function c0(n){n.quality=Et(1-.65*n.waste-.44*Jn(0,n.nutrients-.53)-.12*Jn(0,n.phyto-.78)-.78*Jn(0,.81-n.oxygen)),e0(n)}var o0=n=>.063+.022*(1-n.activity);function l0(n,e){if(!X2(e))throw Error("invalid pellet count");let t=n.eco;t.uneaten+=e,t.waste=Et(t.waste+e*.0052),c0(t)}function Ao(n,e,t,i){return n+(e-n)*(1-W2(-t*i))}function Y2(n){return Et(Jn((.79-n.quality)/.32,(.71-n.oxygen)/.19,(n.waste-.28)/.49))}function u0(n,e,t){let i=n.eco,s=t/86400,r=i.lastUpdate+t*.5,o=i.light=q2(e),a=Et(e.mix?.[2]??e.rest??1-o),c=.84+.16*s0(r*2*r0/44714);Km(i,c,s);let l=Lf(),u=0,h=0,d=0;for(let _ of n.life?.young??[])r<_.born||r>=_.depart||(d+=.14+.86*Et((r-_.born)/(_.mature-_.born)));h+=d,l.zoo=s*d*10.5,l.phyto=s*d*3.5;let p=i.web.forage*(.48+.52*Math.sqrt(o))*s;l.zoo+=p*420,l.phyto+=p*310;let g=[];for(let _ of n.animals){let S=i.fish[_.id],[,,E,C,b,M,P]=G2[_.k],T=P?a:1-a,A=(.52+.48*T)*(.76+.48*S.activity),L=M*(.49+.55*A);h+=A,S.ageDays+=s;let U=_.k===16?.78*o:0;S.hunger=Et(S.hunger+Jn(0,L-U)*s);let k=s0(r%3600*2*r0/3600+_.seed*42+_.id*.94),D=Et((S.hunger-.265+.025*S.curiosity)*4.6),O=Et((k+.22)*1.52+.55*D),H=Et(.135+.76*O+.35*Jn(0,S.hunger-.56)),G=Et((S.hunger-.6)/.22),J=.34+.66*Jn(T,.78*G),ne=s*M*3.65*D*H*J/o0(S),oe=ne*b,ue=ne-oe;l[E]+=oe,l[C]+=ue,g.push({p:S,a:E,b:C,first:oe,second:ue,motion:A,foraging:D>.23&&H>.58&&(T>.4||S.hunger>.63)})}let y=jm(i,l,s),m=d*s*(y.zoo*10.5+y.phyto*3.5);i.waste=Et(i.waste+m*14e-5),Qm(i,s,t,p*(y.zoo*420+y.phyto*310)*36e-5);for(let{p:_,a:S,b:E,first:C,second:b,foraging:M,motion:P}of g){let T=y[S]*C+y[E]*b,A=T*o0(_);_.hunger=Et(_.hunger-A),_.foraging=T>0&&M,u+=T,_.natural+=T;let L=Ga(i.oxygen+.08,i.quality+.11,1),U=Et((_.hunger-.48)*1.88),k=Et(1.02-.128*P-.51*U-.54*(1-L));_.energy=Et(Ao(_.energy,k,5.8,s)+.32*A);let D=.65*U+.51*Jn(0,.64-_.energy)+.76*Jn(0,.83-i.quality)+.56*Jn(0,.73-i.oxygen);_.health=Et(Ao(_.health,Et(.987-D),D>.2?1.48:.87,s));let O=.86+.26*Et(.622+.93*(.384-_.hunger)-.73*(1-_.health));_.mass=Jn(.86,Ga(1.12,Ao(_.mass,O,.39,s)))}i.natural+=u,i.waste=Et(i.waste+u*14e-5);let f=Y2(i);f>0&&(i.waste*=Math.exp(-3.5*f*s),i.nutrients=Ao(i.nutrients,.4,1.9*f,s),i.oxygen=Ao(i.oxygen,.91,14*f,s));let w=.846+.03*(e.wind??0)+.021*c,v=.032*o*i.habitat.grass-.014*i.web.recycle-.008*(i.web.forage+i.web.hunters),x=w+v+.143*o*(i.algae+i.phyto)-.41*i.waste-.042*(1-o)*(i.algae+i.phyto)-.021*h/48;i.oxygen=Et(Ao(i.oxygen,Et(x),10.4,s)),c0(i),i0(i,e.wind??0,t),i.day+=s,i.lastUpdate+=t}function Uf(n,e,t=15){if(!a0(t))throw Error("invalid ecology duration");if(t>86400)return Z2(n,n.eco.lastUpdate+t);for(let i=t;i>0;i-=300)u0(n,e,Ga(i,300))}function Z2(n,e,t){let i=n.eco;if(!a0(e)||e>253402300799)throw Error("invalid ecology clock");if(e<=i.lastUpdate)return;let s=Jn(0,e-i.lastUpdate-30*86400);if(s){i.day+=s/86400,i.lastUpdate+=s;for(let r of n.animals)i.fish[r.id].ageDays+=s/86400;t?.(i.lastUpdate)}for(;e-i.lastUpdate>1e-6;){let r=Ga(300,e-i.lastUpdate);u0(n,Eo(i.lastUpdate+r/2,null),r),t?.()}i.lastUpdate=e}function h0(n,e){let t=()=>{let{eco:c,animals:l}=structuredClone(n);return{version:5,tick:0,animals:l,eco:c,life:{young:c.life.young}}},i=t(),s=t(),r=[];e==="grass"&&(s.eco.habitat.grass*=.4);let o=c=>[c.quality,c.oxygen,c.waste,c.phyto,c.web.refuge,c.web.forage,c.web.captures-a],a=i.eco.web.captures;for(let c=0;c<=864&&(c%36===0&&r.push({t:c/12,a:o(i.eco),b:o(s.eco)}),c!==864);c++){let l=Eo(i.eco.lastUpdate+150,null);e==="waste"&&c%288===0&&l0(s,24),Uf(i,l,300),Uf(s,e==="cloud"?{...l,cloud:1}:l,300)}return r}var gu=n=>document.getElementById(n),f0=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0"),Nf=n=>new Date((n+28800)*1e3).toISOString().slice(0,16).replace("T"," "),xu=n=>(n*100).toFixed(1)+"%",Wa=n=>"fish:"+n;function st(n,e="",t=""){let i=document.createElement(n);return i.className=t,i.textContent=e,i}function br(n,e,t=""){let i=st("button",n,t);return i.onclick=e,i}function Os(...n){let e=st("div","","brRow");return e.append(...n),e}function d0(n,e,t,i){let s=document.createElement("select");s.setAttribute("aria-label",i);for(let[r,o]of n)s.add(new Option(o,String(r)));return s.value=String(e),s.onchange=()=>t(s.value),s}function p0({water:n,animals:e,portrait:t,go:i,showNest:s,wake:r,notify:o,inspect:a}){let c=gu("soundings"),l=gu("brBody"),u=0,h=new Set,d=()=>{c.close(),r()};gu("brExit").onclick=d,c.onclose=()=>{u++,r()},c.onclick=E=>{E.target===c&&d()};function p(E){return u++,gu("brTitle").textContent=E,l.replaceChildren(),l.scrollTop=0,c.open||c.showModal(),u}async function g(E,C){let b=p("\u8DE8\u7A9D\u65CF\u8C31");l.append(st("p","\u6B63\u5728\u7FFB\u5F00\u5BB6\u65CF\u8BB0\u5F55\u2026"));let M=async D=>{let O=await fetch(D,{cache:"no-store"});if(!O.ok)throw Error();return O.json()},P,T;try{[P,T]=await Promise.all([M("./lineage"),location.pathname.startsWith("/apps/")?M("/api/island").catch(()=>null):null])}catch{b===u&&l.replaceChildren(st("p","\u672A\u8BFB\u5230\u65CF\u8C31\uFF0C\u539F\u6709\u76F8\u518C\u4ECD\u53EF\u4F7F\u7528\u3002"),br("\u91CD\u65B0\u8BFB\u53D6",()=>g(E,C)));return}if(b!==u)return;let A=new Map(P.members.map(D=>[D.uid,D])),L=D=>[D.name||(D.k===2?"\u5C0F\u4E11\u9C7C":It[D.k][0]),f0(D.uid)].join(" "),U=P.members.sort((D,O)=>O.nest-D.nest||D.uid-O.uid);h=new Set(T?.personal.following.filter(D=>D.app==="tide").map(D=>D.target)||[]);let k=D=>{let O=A.get(D);if(!O){l.replaceChildren(st("p","\u6CA1\u6709\u627E\u5230\u8FD9\u6761\u9C7C\u7684\u8BB0\u5F55\u3002"),br("\u67E5\u770B\u6700\u8FD1\u4E00\u7A9D",()=>g()));return}l.replaceChildren(),l.append(d0(U.map(ee=>[ee.uid,L(ee)+" \xB7 "+ee.stage]),D,ee=>k(+ee),"\u9009\u62E9\u9C7C\u7684\u7EC8\u8EAB\u7F16\u53F7"));let H=U.filter(ee=>ee.nest&&ee.nest===O.nest&&ee.uid!==D),G=U.filter(ee=>ee.parents.includes(D)),J=O.parents.map(ee=>A.get(ee)).filter(Boolean);function ne(ee,Ne,F=!1){let ke=F?st("div","","brFish focal"):br("",()=>k(ee.uid),"brFish"),we=new Image;return we.alt="",we.src=t(ee),ke.append(we,st("small",Ne+" \xB7 "+ee.sex),st("b",L(ee)),st("small","\u7B2C "+ee.generation+" \u4EE3 \xB7 "+ee.stage)),ke}J.length&&l.append(Os(...J.map(ee=>ne(ee,ee.sex==="\u96CC"?"\u6BCD\u9C7C":"\u7236\u9C7C"))),st("div","","twig"));let oe=ne(O,O.nest?"\u7B2C "+O.nest+" \u7A9D":"\u5BB6\u65CF\u8D77\u70B9",!0);l.append(Os(oe,...H.map(ee=>ne(ee,"\u540C\u7A9D"))));let ue=br("",async()=>{let ee=!h.has(Wa(D));ue.disabled=!0;try{if(!(await fetch("/api/island/personal",{method:"POST",headers:{"Content-Type":"application/json","X-Portal":"1"},body:JSON.stringify({op:"follow",app:"tide",target:Wa(D),on:ee})})).ok)throw Error();ee?h.add(Wa(D)):h.delete(Wa(D))}catch{ue.textContent="\u540C\u6B65\u5931\u8D25\uFF0C\u91CD\u8BD5";return}finally{ue.disabled=!1}Z()},"brHot");function Z(){let ee=h.has(Wa(D));ue.textContent=ee?"\u5DF2\u5173\u6CE8 \xB7 \u53D6\u6D88":"\u5173\u6CE8 "+f0(D),ue.setAttribute("aria-pressed",String(ee))}Z();let B=Os();T?.personal&&B.append(ue);let z=n().life;if((Object.keys(z.fish).find(ee=>z.fish[ee].uid===D)||z.young.some(ee=>ee.id===D))&&(B.append(br("\u5728\u6D45\u6E7E\u8DDF\u968F",()=>{d(),i(D)})),B.append(br("\u7528\u6F5C\u955C\u770B",()=>{a(D)||g(D)}))),O.nest&&[...z.young,...z.archive].some(ee=>ee.nest===O.nest)&&B.append(br("\u770B\u8FD9\u4E00\u7A9D",()=>{d(),s(O.nest)})),l.append(B),G.length){l.append(st("h3","\u4E0B\u4E00\u4EE3 \xB7 "+G.length+" \u5C3E"));for(let ee of new Set(G.map(Ne=>Ne.nest)))l.append(Os(...G.filter(Ne=>Ne.nest===ee).map(Ne=>ne(Ne,"\u7B2C "+Ne.nest+" \u7A9D"))))}let re=O.genes;if(re){l.append(st("h3","\u82B1\u7EB9\u4E0E\u6027\u683C"),st("p",To(re)));for(let[ee,Ne]of[["bold","\u5927\u80C6"],["curiosity","\u597D\u5947"],["activity","\u6D3B\u8DC3"],["aggression","\u597D\u6597"]]){let F=st("span","","brScale"),ke=st("i");ke.style.width=xu(re[ee]),F.append(ke);for(let we of J)if(we.genes){let xe=st("b");xe.style.left=xu(we.genes[ee]),xe.style.background=we.sex==="\u96CC"?"#ffbe89":"#bcdbff",F.append(xe)}l.append(Os(st("small",Ne),F,st("small",Math.round(re[ee]*100)+" / 100")))}J.length===2&&l.append(st("p","\u6A59\u70B9\u4E3A\u6BCD\u9C7C\uFF0C\u84DD\u70B9\u4E3A\u7236\u9C7C\u3002"+Ha(re,J[0].genes,J[1].genes)))}l.append(st("h3","\u751F\u5E73\u8BB0\u5F55"));let se=P.history.filter(ee=>ee.uid===D);for(let ee of se)l.append(Os(st("small",Nf(ee.at)),st("b",(ee.nest?"\u7B2C "+ee.nest+" \u7A9D \xB7 ":"")+ee.action)));se.length||l.append(st("p","\u5C1A\u65E0\u7E41\u80B2\u6216\u8FC1\u5F99\u8BB0\u5F55\u3002")),l.scrollTop=0};k(E??(C?U.find(D=>D.nest===C)?.uid||0:U[0]?.uid))}function y(){p("\u5E73\u884C\u6D45\u6E7E");let E=structuredClone({eco:n(),animals:e()}),C="grass",b=24,M,P=st("section"),T=document.createElement("input"),A=k=>{C=k,M=h0(E,C),U()},L=d0([["grass","\u6D77\u8349\u4E30\u5EA6\u964D\u4F4E\u516D\u6210"],["waste","\u6BCF\u5929\u591A\u51FA 24 \u7C92\u6B8B\u9975"],["cloud","\u8FDE\u7EED\u4E09\u5929\u9634\u4E91\u8986\u76D6"]],C,A,"\u6539\u53D8\u5B9E\u9A8C\u7EC4\u6761\u4EF6");T.type="range",T.min="0",T.max="24",T.value="24",T.setAttribute("aria-label","\u6BCF\u6B65\u4E09\u5C0F\u65F6"),T.oninput=()=>{b=+T.value,U()},l.append(st("p",Nf(E.eco.lastUpdate)+" \xB7 \u4ECE\u5F53\u524D\u6C34\u4F53\u590D\u5236\u4E24\u4EFD\uFF0C\u6309\u76F8\u540C\u7684\u592A\u9633\u9AD8\u5EA6\u63A8\u6F14\u4E09\u5929\u3002\u53EA\u6539\u53D8\u53F3\u7EC4\u7684\u4E00\u4E2A\u6761\u4EF6\u3002"),L,T,P,st("p","\u91C7\u7528\u6D45\u6E7E\u751F\u6001\u6A21\u578B\uFF0C\u56FA\u5B9A\u8D77\u59CB\u9C7C\u7FA4\u4E0E\u80B2\u5E7C\u540D\u5355\uFF0C\u4E0D\u5199\u56DE\u539F\u7F38\u3002\u6355\u98DF\u5C3E\u6570\u7531\u6A21\u578B\u4E2D\u7684\u751F\u7269\u91CF\u6298\u7B97\u3002"));function U(){let{a:k,b:D,t:O}=M[b];P.replaceChildren(Os(st("b",O+" \u5C0F\u65F6"),st("small","\u5BF9\u7167\u7EC4"),st("small","\u5B9E\u9A8C\u7EC4"))),["\u6C34\u8D28","\u6EB6\u6C27","\u5E9F\u7269","\u6D6E\u6E38\u690D\u7269","\u8349\u7901\u5E87\u62A4","\u9975\u9C7C\u4E30\u5EA6","\u65B0\u589E\u6355\u98DF"].forEach((H,G)=>{let J=ue=>G===6?ue+" \u5C3E":xu(ue),ne=Os(st("span",H),st("span",J(k[G])),st("span",J(D[G]))),oe=Math.max(1,k[G],D[G]);for(let ue=1;ue<=2;ue++)ne.children[ue].style.setProperty("--len",xu((ue===1?k[G]:D[G])/oe));P.append(ne)})}A(C)}let m=0,f=!1,w="",v=()=>{try{return JSON.parse(localStorage.getItem("reef-notes-24")||"[]")}catch{return[]}};function x(E){Date.now()-m>18e3&&!f&&(w=E)}function _(E){if(!w||f||c.open)return;let C=w;w="",f=!0,m=Date.now();try{let b=document.createElement("canvas"),M=Math.min(1,800/Math.max(E.width,E.height));b.width=E.width*M,b.height=E.height*M,b.getContext("2d").drawImage(E,0,0,b.width,b.height);let P=b.toDataURL("image/jpeg",.79),T=[{title:C,at:m/1e3,data:P},...v()].slice(0,10);for(;T.length;)try{localStorage.setItem("reef-notes-24",JSON.stringify(T));break}catch{T.pop()}}catch{}finally{f=!1}}function S(){p("\u6C34\u4E0B\u7559\u5F71");let E=v();l.append(st("p","\u89C2\u8D4F\u65F6\u81EA\u52A8\u8BB0\u5F55\u7ED3\u5BF9\u3001\u5B75\u5316\u3001\u62A4\u5375\u548C\u8FFD\u9010\u53D1\u751F\u65F6\u7684\u955C\u5934\u3002\u672C\u673A\u6700\u591A\u4FDD\u7559\u6700\u8FD1 10 \u5F20\uFF0C\u70B9\u7167\u7247\u53EF\u4FDD\u5B58\u3002")),E.length||l.append(st("p","\u8FD8\u6CA1\u6709\u81EA\u52A8\u7559\u5F71\u3002\u4E5F\u53EF\u4EE5\u7528\u6D45\u6E7E\u53F3\u4E0A\u89D2\u7684\u76F8\u673A\u624B\u52A8\u62CD\u7167\u3002"));for(let C of E){if(!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(C.data))continue;let b=document.createElement("a"),M=new Image;M.src=C.data,M.alt=C.title,b.href=C.data,b.download="\u6D45\u6E7E-"+Math.floor(C.at)+".jpg",b.append(M,st("small",Nf(C.at)+" \xB7 "+C.title)),l.append(b)}}return{family:g,compare:y,request:x,capture:_,gallery:S}}var xE=Number.isSafeInteger;var m0=n=>Math.max(n.mother.generation,n.father.generation)+1;var J2=3600,Mr=24*J2;var g0=[[473,663,54,8,25,12],[1142,649,42,9,28,14],[320,590,36,7,20,9],[1003,704,60,8,26,13],[1240,590,48,9,27,12],[550,690,30,6,18,8],[437,639,45,6,16,8],[1083,680,33,7,19,10]];var kf=n=>{let e=1e4*Math.sin(n*7.81+1.3);return e-Math.floor(e)};function $2(n,e,t,i){let s=t+g0[n][4]*Mr+Math.round((i-.5)*Mr);return{sex:e,born:t,mature:s,elder:t+Math.round((216+138*i)*Mr),marking:i}}function j2(n,e){return{mother:e.kin?.mother.marking??n.fish[e.mother].marking,father:e.kin?.father.marking??n.fish[e.father].marking,variation:e.variation}}function K2(n,e){let{mother:t,father:i,variation:s}=j2(n,e);return .4*(t+i)+.2*s}function x0(n,e){let{k:t,x:i,y:s,mother:r,father:o,paired:a,laid:c,hatch:l,count:u}=e,h=[];for(let d=0;d<e.count;d++){let p=1e3+(e.id-1)*2+d,g=kf(p),y=structuredClone(e.kin),m=m0(y),f=K2(n,{mother:r,father:o,variation:g,kin:y}),w=$2(t,kf(p+19)<.5?"\u96CC":"\u96C4",l,f),v=l+g0[t][3]*Mr+Math.round((f-.5)*Mr),x=w.mature+Mr+Math.round(kf(p+31)*Mr),_=$m(p,y.mother.genes,y.father.genes);h.push({id:p,kin:y,genes:_,generation:m,nest:e.id,k:t,x:i,y:s,mother:r,father:o,...w,grown:v,depart:x,variation:g,paired:a,laid:c,count:u})}return h}var PE=Number.isSafeInteger;function Xa(n){let e=[...n.young,...n.archive||[]].sort((i,s)=>i.id-s.id);return[...new Set([...n.nests.map(i=>i.id),...e.map(i=>i.nest)])].sort((i,s)=>s-i).map(i=>{let s=n.nests.find(a=>a.id===i),r=e.filter(a=>a.nest===i),o=s||r[0];return{id:i,nest:s,kids:r,mother:o.mother,father:o.father,k:o.k}})}function Ff(n,e){let t=Xa(n).find(u=>u.id===e);if(!t)return null;let{nest:i,kids:s}=t,r=s[0];if(i?i.laid>n.now:!r?.laid||r.count!==s.length)return null;let o=i?{...i}:{id:e,k:r.k,x:r.x,y:r.y,mother:r.mother,father:r.father,laid:r.laid,paired:r.paired,hatch:r.born,count:s.length},a=i?x0(n,i):s.map(u=>({...u})),c=i?o.hatch+12:Math.min(n.now,...a.map(u=>u.depart)),l=c-o.hatch>120?31:10+Math.min(12,c-o.hatch);return{nest:o,young:a,preview:!!i,until:c,length:l}}var v0=n=>Math.min(1,Math.max(0,n));function y0(n,e){let{laid:t,hatch:i}=n.nest,s=Math.min(n.length,Math.max(0,e)),r=s<8?t+(i-t-2)*s/8:s<=22?i+(s-10):i+12+(n.until-i-12)*v0((s-22)/9),o=v0((r-t)/(i-t)),a=s<8?o<.4?"\u5375\u9EC4\u521D\u73B0":o<.8?"\u80DA\u80CE\u663E\u5F62":"\u5373\u5C06\u7834\u58F3":s<10?"\u5373\u5C06\u7834\u58F3":s<14?"\u7834\u58F3\u800C\u51FA":s<=22?"\u521D\u6B21\u6E38\u52A8":r>=n.young[0].mature?"\u957F\u6210\u6210\u9C7C":r>=n.young[0].grown?"\u5E7C\u9C7C\u6210\u957F":"\u4ED4\u9C7C\u6210\u957F";return{at:r,phase:a,progress:o,elapsed:s}}var{sin:Xt,cos:Co,sqrt:Q2,abs:eM,max:vu,min:_0,PI:Mt}=Math,Ro=[.021,.027,.04,.059,.08,.098,.112,.119,.117,.102,.084,.061,.039,.021,.006];function Of(n){let e=_0(.999999,vu(0,n))*(Ro.length-1),t=Math.floor(e),i=e-t,[s,r,o,a]=[Ro[vu(0,t-1)],Ro[t],Ro[t+1],Ro[_0(Ro.length-1,t+2)]],c=r+.5*i*(o-s+i*(2*s-5*r+4*o-a+i*(3*(r-o)+a-s)));return{h:c,w:c*(.432+.227*n),c:.013*Xt(Mt*n)+.005*n*n}}var qa=(n,e)=>{let{h:t,c:i,w:s}=Of((n+.318)/.818);return s*Q2(vu(0,1-((e-i)/t)**2))};function tM(n){let e=new An(n);e.grid(29,16,0,(t,i)=>{let{c:s,h:r,w:o}=Of(t),a=i*2*Mt;return[-.318+t*.818,s+Xt(a)*r,Co(a)*o]}),e.grid(7,22,1,(t,i)=>{let s=i*2-1,r=eM(s),o=.084+.122*r**1.35-.019*r**12;return[-.297-t*o-.011*Xt(Mt*t),.021*s*(1-t)+t*s*(.154+.007*s)+.009*Xt(Mt*t)*s,.006*s*Xt(Mt*t)]});for(let[t,i,s,r]of[[.45,.726,.082,2],[.066,.468,.056,3],[.076,.437,.046,4]]){let o=r===4?-1:1;e.grid(15,5,r,(a,c)=>{let l=t+a*(i-t),{h:u,c:h}=Of(l),d=Xt(Mt*a)**.61*(.5+.78*a**3+.12*Co(2*Mt*a)),p=c*(.026+.065*(1-a)+.025*Xt(Mt*a));return[-.318+.818*l-p,h+o*(u*(.88+.135*c)+s*d*c+.0018*c*Co(Mt*a*18)),.004*Xt(Mt*c+Mt*a)]})}for(let t of[-1,1]){e.grid(10,8,5,(o,a)=>{let c=.197-.205*o-.021*a-.024*Xt(Mt*o),l=-.007+(.024+.045*Xt(Mt*o))*(a-.5)*(1-o**3)-.019*o-.02*Xt(o*Mt),u=qa(c,l)-.002,h=n>1?u+o*(.058+.021*o)+.018*Xt(Mt*o):.069+.019*o+.025*Xt(Mt*o);return[c,l,t*h]},t<0),e.grid(5,4,6,(o,a)=>[.133-o*.116-a*(1-o)*.05,-.089-o*.048-.011*Xt(Mt*o)*(1-a),t*(.012+.027*o)],t<0);let i=n===1?.352:.339,s=n===1?.033:.023,r=n===1?.0325:.0275;e.grid(n===1?8:14,n===1?16:27,7,(o,a)=>{let c=Co(a*2*Mt)*Xt(o*Mt),l=Xt(a*2*Mt)*Xt(o*Mt),u=n>1?vu(.001,qa(i+c*r,s+l*r)-.001+.0092*Co(Mt*o)):qa(i,s)-.002+.022*Co(Mt*o);return[i+c*r,s+l*r,t*u,c,l]},t<0),e.grid(10,2,8,(o,a)=>{let c=.501-.094*o,l=.003+.003*o-.007*Xt(Mt*o)+(.003+.004*Xt(Mt*o))*(a-.5);return[c,l,t*(.0015+qa(c,l))]},t<0),e.grid(10,5,9,(o,a)=>{let c=.246-.026*Xt(o*Mt)+a*.052,l=.07-o*.14;return[c,l,t*(qa(c,l)+(.006-.005*a)*Xt(Mt*o))]},t<0)}return e.finish()}var nM=`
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
   #ifdef DIVE
   v.xy+=a.yz*vec2(.002*(1.-gold),.001*(1.-gold));
   #else
   v.xy+=a.yz*vec2(.006*(1.-gold),.010*(1.-gold));
   #endif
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
 }`,iM=`
 varying vec3 a,n,p,world;
 varying float gold,clock,effort;
 uniform float light,time;
 #ifdef DIVE
 ${_o}
 #endif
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
   #ifdef DIVE
   c=wetIris(q,vec2(.092+.061*sin(.21*clock),.053*cos(.19*clock)),.54,mix(amber,silver,.26+.21*q.y),N,.64);
   #endif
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
 }`;function Bs(n,e,t=1){let i=tM(t),s=new Da;for(let[l,u]of Object.entries(i.attributes))s.setAttribute(l,u);s.setIndex(i.index);let r=new kn(new Float32Array(e*4),4),o=new kn(new Float32Array(e*4),4);s.setAttribute("pose",r.setUsage(pr)),s.setAttribute("swim",o.setUsage(pr));let a={light:n,time:{value:0},gape:{value:0}},c=new it(s,new $e({defines:t>1?{DIVE:1}:{},uniforms:a,vertexShader:nM,fragmentShader:iM,transparent:!0,depthWrite:!0,side:bt}));return c.material.forceSinglePass=!0,c.frustumCulled=!1,c.renderOrder=4,s.instanceCount=0,{school:c,mesh:s,coords:r,swim:o,uniforms:a}}function sM(n,e){let t=e.web;return!!n&&t.since===n.since&&t.captures>n.captures&&t.lastCatch<=e.lastUpdate&&e.lastUpdate-t.lastCatch<=20}var{min:M0,max:bu,sin:Lt,cos:yn,PI:cs,atan2:rM,hypot:b0,tanh:yu}=Math,zf=n=>M0(1,bu(0,n)),Jt=n=>{let e=zf(n);return e*e*(3-2*e)},Di=(n,e,t)=>n+(e-n)*t,_u=(n,e,t,i,s)=>{let r=zf(s);return Di(n,e,Jt(r))+r*(r-1)*((r-1)*t+r*i)},Bf=n=>275*Lt(.064*n+1.4),Ui=2.48;function Vf(n,e,t,i,s,r,o){let a=M0(16,Math.round((6+i*10)*[.46,.76,1][r])),c=n*.091,l=808+159*Lt(c)+56*yn(.204*n),u=295+44*yn(.176*n)+17*Lt(.47*n),h=14.47*yn(c)-11.42*Lt(.204*n),d=-7.74*Lt(.176*n)+7.99*yn(.47*n),p=1-Jt((e-4.9)/4.1),g=Jt(e/.78)*p,y=0,m=0,f=0;for(let G=0;G<a;G++){let J=G*2.39996,ne=Math.sqrt(G),oe=ne*29*Lt(J+.24*Lt(n+J))+9*Lt(n*.84+J),ue=ne*12*yn(J+.16*Lt(.79*n+J))+6*yn(.93*n+J),Z=e-1.71-.0043*(t*oe+68)-.09*Lt(J),B=Jt((Z+.07)/.78),z=B*(1-Jt((Z-.73)/3.6)),K=n-e+2,se=ne*12*yn(J+.16*Lt(.79*K+J))+6*yn(.93*K+J)>0?1:-1,ee=33+21*yn(J)+ne*6,Ne=Jt((Z+.19)/.95)*(1-Jt((Z-1.08)/3.84)),F=oe+Ne*t*(39+ee*.76),ke=ue+z*(ue*.55+se*ee)+se*8.4*Lt(B*cs),we=11+2.7*Lt(J),xe=Math.acos(yu((h+2.1*yn(n+J))/6.2)),he=-.24*yu(d*.11)+.14*Lt(n*.93+J);if(G===0){if(F=Di(-57,-t*(62-5*Jt((e-2.19)/.37)),g),ke=8+2.9*Lt(n*.87)*(1-g),we*=1-Jt((e-Ui+.036)/.116)+Jt((e-8)/3),we<=.45)continue;xe=Di(xe,t<0?cs:0,g),he=Di(he,.065*Lt(n*2.2),g)}else{xe=Di(xe,(t<0?cs-.12:.12)+.08*yn(J),z);let Q=Jt((Z+.17)/.33)*(1-Jt((Z-.42)/.38));he=Di(he,-se*(.69+.28*Lt(J))*(1-Jt((Z-.3)/.34)),Q),he+=.15*Lt(J+2*n)*z}let Xe=n*(8.65+Lt(J))+J+2*cs*(B+Jt((Z-.12)/1.43));o(G,l+F,u+ke,we,he,xe,Xe,z),y+=F,m+=ke,f++}let w=36+7*s,v=117+28*Lt(.32*n),x=Bf(n),_=-(60+.95*w),S=e/Ui,E=(e-Ui)/2.42,C=t*Bf(n-e),b=117+28*Lt(.32*(n-e)),M=e<=Ui,P=M?_u(C,_,23,318,S):_u(_,152,310,68,E),T=M?_u(b,18,-11,-82,S):_u(18,91,-80,71,E),A=l+Di(x,t*P,g),L=u+Di(v,T,g),U=Math.acos(yu((h+17.6*yn(.064*n+1.4))/7.5)),k=Di(U,t<0?cs-.064:.064,g),D=Di(-.23*yu((d+8.96*yn(.32*n))*.09),.31+.166*Lt(cs*zf(S))-.833*Jt(E*1.57),g),O=Jt((e-.65)/1.67)*(1-Jt((e-2.99)/1.75)),H=n*4.96+.67*Lt(n*1.7)+6*cs*Jt((e-.48)/4.23);return o(-1,A,L,w,D,k,H,O),{x:l+y/bu(1,f),y:u+m/bu(1,f)}}function Mu(n,e){let{school:t,mesh:i,coords:s,swim:r,uniforms:o}=Bs(e,17);n.add(t);let a=null,c=-1e5,l=1,u={x:800,y:300},h=0,d=0,p=0;function g(_,S,E=!1){_?.web&&(!E&&sM(a,_)&&(c=S/15,l=Bf(c)>0?-1:1),a=_.web,E&&(c=-1e5,h=a.forage,d=a.hunters))}let y=(_,S,E,C,b,M,P,T)=>{s.setXYZW(p,S,E,C,b),r.setXYZW(p++,M,P%(2e3*cs),_===-1?1:0,T)};function m(_,S,E,C){p=0,u=Vf(_,S,E,h,d,C,y),o.time.value=_%(200*cs),o.gape.value=Jt((S-Ui+.26)/.23)*(1-Jt((S-Ui-.017)/.115)),i.instanceCount=p,s.needsUpdate=r.needsUpdate=!0}function f(_,S,E){if(!a)return;let C=_/15,b=1-Math.exp(-E*.72);h+=b*(a.forage-h),d+=b*(a.hunters-d),m(C,C-c,l,S)}function w(_){if(p)return _==="hunter"?{x:s.getX(p-1),y:s.getY(p-1)}:u}function v(_,S,E){let C=null,b=1;for(let M=p-1;M>=0;M--){let P=_-s.getX(M),T=S-s.getY(M),A=s.getZ(M),L=s.getW(M),U=yn(L)*yn(r.getX(M)),k=Lt(L),D=rM(k,U),O=yn(D),H=Lt(D),G=bu(.24,b0(U,k))*A,J=b0((P*O-T*H)/(G+E*.55),(P*H+T*O)/(.3*A+E));J<b&&(b=J,C={kind:M===p-1?"hunter":"school",score:J})}return C}function x(){n.remove(t),i.dispose(),t.material.dispose()}return{sync:g,move:f,pose:m,focus:w,hit:v,dispose:x,get x(){return u.x}}}var{min:Io,max:Lo,hypot:oM}=Math,Hf=21,w0=55.31,T0=1,Ya=n=>{let e=Io(1,Lo(0,n));return e*e*(3-2*e)},Po=(n,e,t)=>n+(e-n)*t;function aM(n){let e=Io(Hf,Lo(0,n)),t=e>=5.6&&e<14.4,i=e<5.6?e*.375-.3:e<14.4?Ui+(e-12.4)*.1:2.68+(e-14.4)*.375,s=i<.46?"\u5C3E\u968F\u9C7C\u7FA4":i<1.8?"\u4ECE\u4E0B\u65B9\u63A5\u8FD1":i<2.18?"\u60CA\u52A8\u5916\u7F18":i<Ui?"\u9C7C\u7FA4\u5206\u6D41":i<2.79?"\u4E00\u77AC\u4EA4\u4F1A":i<3.81?"\u730E\u9C7C\u8F6C\u5411":"\u91CD\u65B0\u805A\u7FA4";return{time:i,slow:t,phase:s}}function cM(n){let e=[],t=[],i=[],o=Array.from({length:17},()=>[]);for(let h=0;h<=450;h++){let d=-1.3+h*.015;Vf(w0+d,d,T0,n.forage,n.hunters,2,(p,g,y)=>{o[p+1].push([g,900-y,d])})}o.forEach((h,d)=>{let p=d===0?.76:d===1?.53:.39,g=d===0?1:d===1?.5:0;for(let y=0;y<h.length;y++){let[m,f,w]=h[y],v=h[Lo(0,y-1)],x=h[Io(h.length-1,y+1)],_=x[0]-v[0],S=x[1]-v[1],E=p/Lo(.001,oM(_,S)),C=e.length/3;e.push(m+S*E,f-_*E,40,m-S*E,f+_*E,40),t.push(w,g,-1,w,g,1),y&&i.push(C-2,C-1,C,C,C-1,C+1)}});let a=new Pt;a.setAttribute("position",new rt(e,3)),a.setAttribute("trace",new rt(t,3)),a.setIndex(i);let c={value:0},l=new $e({transparent:!0,side:bt,depthWrite:!1,uniforms:{cursor:c},vertexShader:`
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
  `});l.forceSinglePass=!0;let u=new it(a,l);return u.renderOrder=3,u.visible=!1,{mesh:u,cursor:c,dispose(){l.dispose(),a.dispose()}}}function E0(n,e,t){let i={...t},s=Mu(n,e),r=cM(i);s.sync({web:i},0,!0),n.add(r.mesh);let o=!1,a=!1;return{toggleAngle(){return o=!o,o},toggleTrail(){return a=!a,r.mesh.visible=a,a},dispose(){s.dispose(),n.remove(r.mesh),r.dispose()},frame(c,l,u,h){let{time:d,slow:p,phase:g}=aM(c);s.pose(w0+d,d,T0,2),r.cursor.value=d;let y=s.focus("hunter"),m=s.focus("school"),f=Ya((c-1.13)/3.2),w=Ya((c-13.6)/5.1),v=y.x+23,x=y.y-6,_=o?1:w,S=Po(161,295,f)-127*Ya((c-4.25)/6.12),E=Po(83,159,f)-65*Ya((c-4.25)/6.12),C=Po(S,411+Math.abs(y.x-m.x),_),b=Po(E,239+Math.abs(y.y-m.y),_),M=Io(.75,Lo(.36,1-237/u)),P=Lo(1,Io(12,l/(C*h),u*M/(b*h))),T=f*(1-Ya((c-4.6)/6.45)),A=Po(v+40*T,S0(y.x,m.x),_),L=Po(x-14*T,S0(y.y,m.y),_)+Io(36,u*.051)/(h*P),U=p?"1/10\xD7 \u6162\u955C":"3/8\xD7 \u6162\u955C",k=d<1.81?"\u7559\u610F\u84DD\u80CC\u4E0A\u95EA\u8FC7\u7684\u94F6\u5149\u548C\u9010\u6E10\u52A0\u5FEB\u7684\u6446\u5C3E\u3002":d<Ui?"\u9760\u8FD1\u730E\u9C7C\u7684\u51E0\u5C3E\u5148\u8F6C\u8EAB\uFF0C\u60CA\u52A8\u4E86\u66F4\u8FDC\u7684\u9C7C\u3002":d<2.84?"\u53EA\u6709\u6389\u961F\u7684\u90A3\u4E00\u5C3E\uFF0C\u7559\u5728\u730E\u9C7C\u6B63\u524D\u65B9\u3002":"\u770B\u4E24\u80A1\u94F6\u9CDE\u7ED5\u8FC7\u730E\u9C7C\uFF0C\u5728\u5B83\u8EAB\u540E\u91CD\u65B0\u5408\u62E2\u3002";return{x:A,y:L,z:P,phase:g,caption:U,note:a?"\u91D1\u8272\u662F\u730E\u9C7C\uFF0C\u767D\u8272\u662F\u843D\u5355\u7684\u5C0F\u9C7C\uFF0C\u9752\u8272\u662F\u9C7C\u7FA4\u3002":k}}}}var S0=(n,e)=>.41*n+.59*e;var{PI:lM,sin:bi,cos:Ni,abs:A0,max:VE,min:C0,sqrt:uM}=Math,Do=lM*2;function hM(n,e=9){let t=742372,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),s=v=>v[Math.floor(i()*v.length)],r=v=>{n.fillStyle=v,n.fill()},o=(v,x)=>{n.strokeStyle=v,n.lineWidth=x,n.stroke()},a=(v,x,_,S,E,C=0)=>{n.beginPath(),n.ellipse(v,x,_,S,C,0,Do),r(E)},c=(v,x)=>(x.forEach((_,S)=>v.addColorStop(S/(x.length-1),_)),v),l=(v,x,_)=>c(n.createLinearGradient(0,v,0,x),_),u=(v,x,_,S,E="#001420c4")=>{n.save(),n.translate(v,x),n.scale(_,S),a(0,0,1,1,c(n.createRadialGradient(0,0,0,0,0,1),[E,"#01102000"])),n.restore()},h=(v,x,_,S,E,C,b,M)=>{n.beginPath(),n.moveTo(v,x),n.bezierCurveTo(_,S,E,C,b,M)};n.save(),n.scale(e,e),n.translate(70,46),n.lineJoin="round",n.lineCap="round";function d(v,x,_,S,E=!1){n.save(),n.translate(v,x),n.scale(_,_),n.rotate(S);function C(b,M,P){n.save(),n.rotate(M);let T=.083+.023*b*P,A=(.5-i())*b*.31;h(0,0,.05,-b*.44,A*.6,-b*.58,A,-b),o(E?"#743d53":"#194e57",T),o(E?"#f0927d":"#68bea7",T*.49),n.translate(A,-b),P?(C(b*(.59+.39*i()),.17+.56*i(),P-1),C(b*(.56+.38*i()),-.61+.42*i(),P-1),i()<.32&&C(b*.72,.13*i(),P-1)):(a(0,0,.31,.48,E?"#f7a078":"#70d6c4"),a(-.1,-.18,.16,.18,"#ffeab1c4")),n.restore()}C(8.3,0,4),n.restore()}function p(v,x,_,S,E,C){n.save(),n.translate(v,x),n.rotate(E);let b=(i()-.5)*5;h(0,0,b-S,-.5*_,-S-b,-.73*_,b,-_),n.bezierCurveTo(S-b,-_+.7,S+b,-_*.48,0,0),r(l(-_,0,C?["#57a792","#24655d","#062e3e"]:["#caaa69","#3e9475","#083846"])),h(0,0,b,-.44*_,-b,-_*.75,b,-_),o("#fff6ae55",.155),n.restore()}for(let[v,x,_,S]of[[-44,35,1.2,-.29],[40,26,1.4,.34],[36,15,1,.16],[-29,10,.92,-.33]])for(let E=0;E<10;E++)p(v+(i()-.5)*10,x+5*i(),_*(9+22*i()),1+2*i(),S+i()-.5,i()<.7);d(-35,12,1.56,-.26,!0),d(36,17,1.63,.4),d(27,10,1.27,-.1,!0),d(-32,21,1.08,.34);function g(v,x,_,S,E,C=!1){n.save(),n.translate(v,x),n.rotate(E);let b=Do*i(),M=A=>.13*bi(A*9+b)+.076*bi(28*A+b*1.7)+.07*Ni(A*53+b)+.054*bi(A*102+b*3),P=(A,L=1)=>{n.beginPath();for(let U=-110;U<=110;U++){let k=U/110,D=k*_*(.955+.031*Ni(k*18)+.012*bi(k*163)),O=T(k)*L+A*(1+.088*Ni(13*k+A*.04)+.05*Ni(23*k+b))+.19*M(2.8*k);U===-110?n.moveTo(D,O):n.lineTo(D,O)}n.lineTo(.85*_,S),n.lineTo(-.79*_,S),n.closePath()},T=A=>4.1*M(A)+C0(1,S/27)*13*A0(A)**4.4;P(0),r(l(-1,S,C?["#487883","#23465b","#152b47","#0a233e"]:["#e0c695","#aa8076","#365266","#0e3246","#0f354c"])),n.clip();for(let A=12;A>0;A--)P(1.11*A+(i()-.5)),r(s(["#0e345e29","#08304042","#63415c24","#bddfc615"]));for(let A=0;A<26;A++){let L=_*(i()*2-1),U=2+i()*S*.55;h(L,U,L+2,U+4,L-11+i()*10,U+7,L-3+i()*5,U+19),o("#10283c23",.35+1.4*i())}for(let A=0;A<_*14;A++){let L=2*i()-1,U=.07+1.01*i()**2,k=L*_,D=T(L)+i()**1.8*C0(30,S);a(k-.02,D+.13,U,U*(.26+.64*i()),s(["#391f3c38","#1120314a","#f0be9e33","#88b39f38"])),i()<.56&&a(k-.12,D-U*.33,U*.56,.04+U*.14,"#e9f3ce30")}n.restore()}g(-4,41,48,70,.06,!0),g(-33,14,24,85,-.29,!0),g(35,19,24,89,.28,!0),g(-29,11,20,58,-.21),g(25,7,22,59,.11),g(-1,5.35,26,64,.061),g(17,26,22,57,-.16,!0),g(-28,22,22,49,.31,!0);let y=["#783d61","#a34e68","#b56479","#d2747b","#ed9e88","#f8c69e"];function m(v,x,_,S,E=0){n.save(),n.translate(v,x),n.scale(_,S);let C=E?["#10515a","#2b756c","#3a8774","#62ab89","#a7d2a0","#e1e3a5"]:y,b=Do*i();for(let M=0;M<6;M++){let P=1-.126*M;n.beginPath();for(let T=0;T<82;T++){let A=Do*T/81,L=P*(1+.141*bi(5*A+b)+.097*Ni(A*16+b)+.052*bi(32*A+b)+i()*.061),U=Ni(A)*L,k=bi(A)*L;T?n.lineTo(U,k):n.moveTo(U,k)}n.closePath(),r(C[M%2===0?M/2:M<4?4:3]),n.translate(-.025,-.076)}for(let M=0;M<27;M++){let P=Do*i(),T=.86*uM(i());a(Ni(P)*T,bi(P)*T,.015+.019*i(),.034,"#fffacc62")}n.restore()}for(let[v,x,_,S,E]of[[-24,12,7,3,0],[-18,11,6,2.3,0],[-21,15,8,3,0],[23,15,9,3.6,1],[28,12,6,2.5,1],[29,16,6,2,1],[2,17,4,1.8,0],[5,17,3.4,1.5,0],[-1,20,5,2.6,0],[-30,31,8,5,1],[21,30,9,4.6,0]])m(v,x,_,S,E);for(let v=0;v<493;v++){let x=(i()*2-1)*20.1,_=5.64+.07*x+.0094*x*x+i()**1.36*4.7,S=.028+i()**2*.49;a(x,_+.129,S*1.09,S*.72,"#38263a57"),a(x,_,S,S*.6,s(["#7d6358","#baa182","#987578","#f0cca1","#e3b27e","#dac9ae","#8d9177"]),i()-.5),S>.21&&a(x-.08,_-.12,.5*S,.063,"#fffbd1ba")}u(-6.4,5.9,9.1,1.62),u(6.8,6.99,9.1,1.42);for(let v=0;v<32;v++){let x=(i()-.5)*38,_=7.6+i()*6,S=.041+.048*i();a(x,_,S,S*.72,"#fff4c6ae")}function f(v,x,_,S,E){n.save(),n.translate(v,x),n.rotate(S),n.scale(_,_),u(.4,1,3.6,1.2),h(-1.07,.32,-.62,-1.71,-1.38,-2.71,-.79,-4.99),n.lineTo(.83,-4.99),n.quadraticCurveTo(.42,-3.58,1.19,.18),r(c(n.createLinearGradient(-1,0,1,0),["#774853","#eeaf78","#e8d3ae","#654353"]));for(let b=0;b<9;b++){let M=-.5*b-.67;h(-.84,M-.08,-.44,M+.24,.17,M+.26,.86,M-.09),o("#62363b96",.12)}a(0,-4.91,1.09,.36,"#f2d99a"),a(0,-4.98,.83,.23,"#481e2a"),n.translate(0,-5.1);let C=E?"#a9efcc":"#ffbc80";for(let b=-16;b<=16;b++){let M=b/16*1.39;n.save(),n.rotate(M);let P=3.78+1.02*i()+Ni(M)*1.08;h(0,0,.56,-.27*P,.27,-.77*P,.65,-P),o(E?"#28554e":"#8e4248",.25),o(C,.116);for(let T=0;T<11;T++){let A=(T+.72)/12,L=.65*A+.17*bi(A*5.4);n.beginPath(),n.moveTo(L-.168,-P*A-.18),n.lineTo(L,-P*A),n.lineTo(L+.2,-P*A-.17),o(T%3===0?"#fff1b992":C,.1)}a(.65,-P,.122,.205,"#ffefb6"),n.restore()}n.restore()}function w(v,x,_,S){n.save(),n.translate(v,x),n.rotate(S),n.scale(_,_),u(0,1,3.1,2.2),h(-1.67,-1,-2.08,-3,-1.36,-4.1,-1.64,-7.1),n.lineTo(1.64,-7.1),n.bezierCurveTo(1.76,-5.6,2.04,-1.81,1.9,-1.23),n.bezierCurveTo(1.51,.19,-.8,.54,-1.67,-1),r(c(n.createLinearGradient(-1.87,0,1.87,.12),["#23545e","#93c4b2","#427d79","#205560","#092943"]));for(let C=0;C<83;C++){let b=-1.39+3*i(),M=-6.56+5.63*i(),P=.033+.137*i()**2;a(b,M+P*.34,P,P*.74,"#caf7c077"),a(b,M,P,P*.9,"#0d3e4d87")}n.translate(0,-7.22),n.rotate((i()-.5)*.38);let E=c(n.createLinearGradient(-1.51,-.5,1.63,.5),["#b5dfc7","#d6dfae","#91bbab","#357675"]);a(0,0,1.67,.7,E),a(0,-.04,1.37,.503,l(-.54,.42,["#397970","#0b3845","#052337"])),a(0,.07,1.01,.31,"#07253792");for(let C=0;C<18;C++){let b=Do*i();a(1.52*Ni(b),.61*bi(b),.027+.038*i(),.073,s(["#173c46ac","#ffefcab3","#1d6a625e"]))}n.restore()}for(let v of[-1,1]){for(let x=0;x<9;x++){let _=i()*16;w(v*(28+_),15+x*.7,.94+i()**1.2*1.86,(.87*i()-.24)*v)}for(let x=0;x<(v<0?4:3);x++)w(v*(14.8+x*1.8),13.8+i()*2,.35+i()*.77,(i()*.63-.19)*v)}f(21.3,8.5,.91,.31,!1),f(-21.67,10,.73,-.2,!0),f(-13.16,12.61,.56,-.33,!1),f(8.1,18.97,.69,.58,!0),f(12.8,20,.41,.4,!1);for(let v=0;v<73;v++){let x=(v%2?1:-1)*(22+28*i());p(x,32+37*i(),9+14*i(),1.21+2*i(),.87*i()-.44,i()<.72)}for(let v=0;v<23;v++)w(-18+i()*36,41+v,1.14+i()*1.45,(i()-.5)*1.32);for(let[v,x,_]of[[-13,19,1.21],[16,22,.71],[-9,13,.57],[26,26,1.19]]){n.save(),n.translate(v,x),n.scale(_,_),u(.3,.66,3,2.05),n.beginPath(),n.moveTo(-.3,.1);for(let S=0;S<142;S++){let E=S*.129,C=1.71*Math.exp(-E*.137);n.lineTo(C*Ni(E),C*bi(E)*.823)}o("#512948",.72),o("#d4a281",.43),o("#f5dfb7",.23),n.restore()}for(let v=0;v<2340;v++){let x=(i()-.5)*95,_=9+26*i()+A0(x)*.31,S=.017+.13*i()**2;a(x,_,S,.9*S,i()<.54?"#fff8e249":"#0a26355b")}n.restore()}var Su;function R0(){if(!Su&&typeof document<"u"){let n=document.createElement("canvas"),e=9;n.width=140*e,n.height=148*e,hM(n.getContext("2d"),e),Su=new ba(n),Su.anisotropy=2}return Su??null}var P0=`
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
`;var{sin:hn,cos:I0,hypot:wu,atan2:L0,min:Za,max:ri}=Math,Ja=n=>ri(0,Za(1,n)),zs=n=>{let e=Ja(n);return e*e*(3-2*e)},ki=(n,e)=>{let t=Ja((e-n.born)/(n.grown-n.born)),i=Ja((e-n.grown)/(n.mature-n.grown));return .23+.31*t+.46*i},ls=(n,e)=>e>=n.elder?"\u8001\u5E74":e>=n.mature?"\u6210\u5E74":e>=n.grown?"\u5E7C\u9C7C":"\u4ED4\u9C7C",Wf=(n,e)=>(n-(e-1)*.5)*13.4,D0=n=>-4+2*n,$a=1.18;function Gf(n,e,t,i,s,r,o,a){let c=o?1:-1,l=t*(.265+.043*hn(r))+r,u=l*3.31+r,h=l+.134*hn(u)+.045*hn(2*u),d=45+118*s,p=14+35*s,g=d*hn(h)+8.2*hn(l*1.84+r),y=-35-51*s+p*I0(.73*l+r)+8*hn(h*1.52),m=270+(.44*d+6)*I0(h)+10*hn(r);if(i>=11)return n.set(e.x+g,e.y+y,m);let f=ri(0,i),w=zs(f/1.04),v=zs((f-.79)/2.3),x=zs((f-2)/9),_=Wf(o,a)+c*(6*w+16*v+2.4*f+.87*hn(2.4*f)),S=D0(o)-12*w-14*v-2.3*f+2.2*hn(f),E=322+6*v-4*f;return n.set(e.x+_+(g-_)*x,e.y+S+(y-S)*x,E+(m-E)*x)}var Uo=new W,No=new W,ko=new W;function fM(n,e,t,i,s=i.now,r=s-e.born,o=e.count||1){let a=e.id*2.399963%(Math.PI*2),c=ki(e,s),l=e.id%2,u=r-$a*l;Gf(Uo,e,t,u,c,a,l,o),Gf(ko,e,t+.075,u+.075,c,a,l,o),Gf(No,e,t-.075,u-.075,c,a,l,o);let h=ko.x-No.x,d=ko.y-No.y,p=ko.z-No.z,g=L0(p,h),m=-.785+(.785+L0(d,wu(h,p)+.92))*zs(u/.414),f=wu(h,d,p)/.15,w=si(e,s),v=1-w,x=t*(6.95+hn(a))+a+.92*hn(t*(.265+.043*hn(a))*3.31+4*a)+3.2*zs(u/1.14)+v*(1.3*hn(4.52*t+a)+.41*hn(8.6*t+a)),_=(p*(ko.x+No.x-2*Uo.x)-h*(ko.z+No.z-2*Uo.z))/(.14+h*h+p*p)*33;n.pose(ri(36,Za(1564,Uo.x)),ri(78,Za(735,Uo.y)),Uo.z,g,m,x%(Math.PI*200),_,f);let S=n.obj.scale.x*c,E=Za(11.45,S);n.obj.scale.setScalar(E+(S-E)*zs(u/1.24));let C=n.obj.material.uniforms;C.fingerling&&(C.fingerling.value=w,u<4&&(n.obj.renderOrder=1002+l),C.hatch.value=zs((u+.015)/.107),C.power.value+=v*(.058+.035*hn(t*4.52+a))),C.youth&&(C.youth.value=1-Ja((c-.23)/.77)),C.marking&&(C.marking.value=e.marking)}function Tu(n,e,t){let i=new Tn(1,1),s=32,r=new kn(new Float32Array(s*4),4);i.setAttribute("clutch",r);let o=new ts(i,new $e({transparent:!0,depthWrite:!1,uniforms:{t:e,sun:t,shelf:{value:R0()}},vertexShader:`
   attribute vec4 clutch;
   varying vec2 st; varying vec4 egg;
   void main(){st=uv*2.-1.;egg=clutch;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
  `,fragmentShader:P0}),s);o.frustumCulled=!1,o.visible=!1,o.renderOrder=994,n.add(o);let a=new Map,c=new dt,l=new W,u=null,h=[],d=[],p=1,g=!1,y=!1;function m(E,C){let b=u;u=E,h=[...u.young].sort((M,P)=>P.born-M.born||M.id-P.id),d=u.nests.map(M=>({...M}));for(let[M,P]of a)h.some(T=>T.id===M)||(n.remove(P.obj),P.obj.material.dispose(),a.delete(M));for(let M of h){if(!a.has(M.id)){let A=C.find(D=>D.id===M.mother),L=C.find(D=>D.id===M.father),U=(A.L+L.L)/2,k=Li({k:M.k,L:U,seed:M.marking,genes:M.genes,growing:!0},e,t);k.obj.visible=!1,a.set(M.id,k),n.add(k.obj)}let P=a.get(M.id);os(P,M,u.now);let T=b?.nests.some(A=>A.id===M.nest)&&u.now-M.born<18;(u.now-M.born>=18||P.start>e.value)&&(P.start=void 0),(T||P.start==null&&u.now-M.born<14)&&(P.start=e.value-(T?0:ri(0,u.now-M.born))),P.count=M.count||h.filter(A=>A.nest===M.nest).length,d.some(A=>A.id===M.nest)||d.push({...M,id:M.nest,laid:M.laid??M.born,hatch:M.born,count:P.count})}w()}function f(E,C){if(C!=null)return C-E.hatch;let b=a.get(1e3+2*(E.id-1))?.start;return b!=null?ri(0,e.value-b):u.now-E.hatch}function w(E){let C=0;g=!1;for(let b of d){let M=f(b,E);if(E==null&&M>=14)continue;g||=M>=0;let P=[1,4,5,7].includes(b.k),T=P?10:0,A=ri(119,(b.k===2?681:760)-b.y)+46;if(c.makeScale(140,A,1).setPosition(b.x,900-b.y+46-T-A*.5,158),o.setMatrixAt(C,c),r.setXYZW(C++,b.id,A,P?2:1,E==null?1-zs((M-7)/7):1),(E??u.now)<b.laid)continue;let L=M>=0?1:Ja(((E??u.now)-b.laid)/(b.hatch-b.laid));for(let U=0;U<b.count;U++){let k=M-$a*U;if(k>=3.8)continue;let D=12.7+.58*hn(U+b.id);c.makeRotationZ(-Wf(U,b.count)*.021+.086*hn(U*7.3+b.id)),c.scale(l.set(D*2,D*2.78,1)),c.setPosition(b.x+Wf(U,b.count),900-b.y-D0(U),317+U),o.setMatrixAt(C,c),r.setXYZW(C++,b.id+U,L,.25*U,ri(-1,k))}}o.count=C,o.visible=C>0,C&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}function v(E,C,b){if(!u)return;(b!=null||g||y)&&w(b),y=b!=null;let M=[2,6,12][p],P=C?.type==="young"?h.find(L=>L.id===C.id):null,T=P&&h.find(L=>L.nest===P.nest&&L.id===(P.id%2?P.id-1:P.id+1)),A=M-+!!P-+!!T;h.forEach(L=>{let U=a.get(L.id),k=b!=null?b-L.born:U.start!=null?ri(0,e.value-U.start):u.now-L.born,D=L===P||L===T,O=D||A>0;!D&&O&&A--,U.obj.visible=k>=$a*(L.id%2)&&O,(U.obj.visible||C?.type==="young"&&C.id===L.id)&&fM(U,L,E/15,u,b??u.now,k,U.count)})}function x(E){if(!(!E||!u))if(E.type==="young"){let C=a.get(E.id)?.obj;if(C)return{x:C.position.x,y:900-C.position.y,length:C.scale.x,visible:C.visible}}else return u.nests.find(C=>C.id===E.id)}function _(E,C,b){if(u){for(let M of h){let P=a.get(M.id).obj;if(P.visible&&wu((E-P.position.x)/ri(b,.43*P.scale.x),(C+P.position.y-900)/ri(b,.22*P.scale.x))<1)return{type:"young",id:M.id}}for(let M of u.nests)if(u.now>=M.laid&&wu(E-M.x,C-M.y+4)<ri(17,b))return{type:"nest",id:M.id}}}function S(){for(let E of a.values())n.remove(E.obj),E.obj.material.dispose();a.clear(),n.remove(o),o.dispose(),i.dispose(),o.material.dispose(),u=null,h=[],d=[]}return{update:m,position:x,hit:_,animate:v,dispose:S,setLevel(E){p=E},get count(){return Za([2,6,12][p],h.length)}}}var Ut=n=>document.getElementById(n),Eu=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)},U0=n=>String(Math.floor(n)).padStart(2,"0"),Sr=(n,e)=>{Ut(n).textContent!==e&&(Ut(n).textContent=e)};function N0(n,e,t,i){let s=Ut("cinema"),r=Ut("seek"),o=new gn,a={value:0},c=Ut("play"),l=0,u,h=null,d=!1,p=0,g=!1,y=!1,m=0,f=b=>{d=b,c.setAttribute("aria-label",d?"\u6682\u505C":p>=m?"\u91CD\u65B0\u64AD\u653E":"\u64AD\u653E"),Ut("playIcon").setAttribute("d",d?"M8 5v14m8-14v14":"M7 4l12 8-12 8Z")};function w(){p>=m&&(p=0),f(!d)}c.onclick=w,Ut("photo").appendChild(Ut("snapshot").firstElementChild.cloneNode(!0)),Ut("photo").onclick=i,Ut("exitFilm").onclick=()=>t(!0),Ut("backLive").onclick=()=>t(!1);let v=!1;r.onpointerdown=b=>{v=!0,g=d,f(!1),r.setPointerCapture(b.pointerId)},r.oninput=()=>{p=Number(r.value),f(!1)},r.onpointerup=()=>{p=Number(r.value),v=!1,g&&p<m&&f(!0),g=!1},r.onpointercancel=()=>{v=g=!1},r.onlostpointercapture=()=>{v=g=!1};function x(b){p=0,v=g=!1,m=b,s.hidden=!1,document.body.classList.add("watching"),r.max=String(b),r.value="0",r.style.setProperty("--progress","0%"),Ut("chaseTools").hidden=!y;let M=Ut("fryTools");if(l=0,M.hidden=y,M.replaceChildren(),!y){let P=[0,...u.young.map(T=>T.id)];for(let T of P){let A=document.createElement("button");A.textContent=T?"#"+T:"\u540C\u7A9D",A.setAttribute("aria-pressed",String(T===0)),A.onclick=()=>{l=T,Array.from(M.children).forEach(L=>L.setAttribute("aria-pressed",String(L===A)))},M.append(A)}}f(!0),c.focus({preventScroll:!0})}Ut("showWide").onclick=()=>{y&&Ut("showWide").setAttribute("aria-pressed",String(h.toggleAngle()))},Ut("showTrails").onclick=()=>{y&&Ut("showTrails").setAttribute("aria-pressed",String(h.toggleTrail()))};function _(b){y=!0,h=E0(o,e,b),n.add(o),Ut("filmTitle").textContent="\u94F6\u9CDE\u6C34\u9053 \xB7 \u4E00\u5C3E\u4E4B\u8DDD",Ut("filmType").textContent="\u8FFD\u9010\u6162\u955C\u3000/\u3000\u6A21\u62DF\u753B\u9762",Ut("showWide").setAttribute("aria-pressed","false"),Ut("showTrails").setAttribute("aria-pressed","false"),x(Hf)}function S(b,M){u=b,y=!1;let P=b.nest;h=Tu(o,a,e),h.update({nests:[P],young:b.young,now:P.laid},M),n.add(o),Ut("filmTitle").textContent=(P.k===2?"\u5C0F\u4E11\u9C7C":It[P.k][0])+" \xB7 \u7B2C "+P.id+" \u7A9D",Ut("filmType").textContent=b.preview?"\u5B75\u5316\u9884\u6F14\u3000/\u3000\u6A21\u62DF\u753B\u9762":"\u6210\u957F\u56DE\u770B\u3000/\u3000\u6839\u636E\u8BB0\u5F55\u91CD\u73B0",Ut("filmHint").textContent=b.preview?"\u4EC5\u5728\u5F53\u524D\u9875\u9762\u9884\u6F14\uFF0C\u9C7C\u7F38\u6309\u4E0A\u6D77\u65F6\u95F4\u8FD0\u884C":"\u91CD\u73B0\u751F\u957F\u8FC7\u7A0B\uFF0C\u9C7C\u7F38\u7EE7\u7EED\u8FD0\u884C",x(b.length)}function E(){h&&(h.dispose(),n.remove(o),h=null,y=!1,s.hidden=!0,document.body.classList.remove("watching"))}function C(b,M,P,T){if(d&&(p=Math.min(p+b,m)),d&&p>=m&&f(!1),Sr("filmLength",U0(p)+" / "+U0(m)+"s"),!v&&Math.abs(Number(r.value)-p)>=.004&&(r.value=String(p)),r.style.setProperty("--progress",(p/m*100).toFixed(2)+"%"),a.value=p,y){let he=h.frame(p,M,P,T);return Sr("filmPhase",he.phase),Sr("filmDate",he.caption),Sr("filmHint",he.note),he}let{at:A,phase:L,progress:U}=y0(u,p),k=u.nest,D=new Date((A+28800)*1e3).toISOString().slice(5,10).replace("-","/"),O=A<k.hatch?p<8?"\u5B75\u5316 "+Math.floor(U*100)+"%":"\u7834\u58F3\u524D "+Math.ceil(k.hatch-A)+" \u79D2":A-k.hatch<60?"\u51FA\u751F "+Math.floor(A-k.hatch)+" \u79D2":A-k.hatch<3600?"\u51FA\u751F "+Math.floor((A-k.hatch)/60)+" \u5206\u949F":A-k.hatch<86400?"\u51FA\u751F "+Math.floor((A-k.hatch)/3600)+" \u5C0F\u65F6":"\u51FA\u751F "+Math.floor((A-k.hatch)/86400)+" \u5929";Sr("filmDate",D+" "+en(A)+" \xB7 "+O),Sr("filmPhase",L),h.animate(p*15,null,A);let H=u.young.filter(he=>l===0||he.id===l),G=k.count,J=1/0,ne=-1/0,oe=1/0,ue=-1/0,Z=0,B=Eu((p-9.56)/2.11);for(let he of H){let Xe=he.id%2,Q=h.position({type:"young",id:he.id}),ve=k.x+(Xe-(G-1)*.5)*13.4,Fe=k.y-4+2*Xe,Le=Q?.visible?Eu((A-k.hatch-$a*Xe+.019)/.66):0,N=Le?ve+(Q.x-ve)*Le:ve,R=Le?Fe+(Q.y-Fe)*Le:Fe,X=Le?18+(Q.length-18)*Le:18;J=Math.min(J,N-.55*X),ne=Math.max(ne,N+.55*X),oe=Math.min(oe,R-.53*X),ue=Math.max(ue,R+.53*X),Z=Math.max(Z,X)}let z=l>0,K=ne-J,re=ue-oe,se=Math.max(z?43:73,K+(z?.61:.79)*Z)+16*(1-Eu(p/7)),ee=Math.max(z?29:37,re+Z*(z?.19:.27))+(z?6:11)*(1-Eu(p/7)),Ne=Math.max(.41,Math.min(.71,1-232/P)),F=Math.max(1,Math.min(24,M/(T*se),P*Ne/(T*ee))),ke=(oe+ue)*.5+Math.min(39,P*(M<=450?.011:.047))/(F*T),we=si(H[0],A),xe=p<8?"\u968F\u5B75\u5316\u8FDB\u5EA6\u91CD\u73B0\uFF0C\u7559\u610F\u819C\u5185\u9010\u6E10\u53D8\u6DF1\u7684\u773C\u70B9\u3002":p<10?"\u5375\u819C\u8F7B\u8F7B\u9707\u52A8\uFF0C\u5377\u7740\u7684\u5C3E\u7AEF\u5F00\u59CB\u677E\u5F00\u3002":p<14&&G>1?"\u4E24\u5C3E\u9519\u5F00\u7EA6\u4E00\u79D2\u7834\u819C\u3002\u8BD5\u7740\u5355\u72EC\u8DDF\u4E00\u5C3E\u3002":pu(we);return Sr("filmHint",xe),{x:(J+ne)*.5,y:ke+1.4*(1-B),z:F}}return{get active(){return!!h},get chasing(){return y},open:S,openChase:_,end:E,draw:C,toggle:w,get filename(){return y?"\u4E00\u5C3E\u4E4B\u8DDD-"+p.toFixed(1)+"s":(u.preview?"\u5B75\u5316\u9884\u6F14":"\u6210\u957F\u56DE\u770B")+"-\u7B2C"+u.nest.id+"\u7A9D-"+p.toFixed(1)+"s"}}}var{PI:ja,sin:Dt,cos:ln}=Math,Fo=ja*2,dM=n=>()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,pM=(n,e,t)=>{let i=Math.min(1,Math.max(0,(n-e)/(t-e)));return i*i*(3-2*i)};function Xf(n,e=!1){let t=new An,i=dM(7008),s=n?1:2,r=(l,u=1)=>.459*(1+(.027*ln(16*l)+.008*ln(32*l))*u**9),o=l=>1.704*l,a=(l,u)=>.311*ln(o(u))-.021*ln(l*16)*u**6+.006*Dt(32*l)*u**10;t.grid(128*s,18*s,0,(l,u)=>{let h=l*Fo,d=r(h,u)*Dt(o(u));return[d*ln(h),a(h,u),d*Dt(h)]}),t.grid(119*s,7,1,(l,u)=>{let h=l*Fo,d=u*Fo,p=Dt(o(1))*r(h)+.0066*ln(d);return[p*ln(h),a(h,1)+.0084*Dt(d),p*Dt(h)]});for(let l=0;l<4;l++){let u=l*ja*.5+.24,h=(d,p,g)=>[d*ln(u)-g*Dt(u),p,d*Dt(u)+g*ln(u)];t.grid(27*s,6*s,2,(d,p)=>{let g=(d-.5)*1.59*ja,y=Fo*p,m=.115+.885*pM(Dt(ja*d),0,.29),f=e?.086+m*(.0185*Dt(y)+.0027*ln(12*g)):.087+m*(.017*Dt(y)+.008*ln(19*g)),w=f*ln(g),v=.883*f*Dt(g);return h(.126+w,.188-.41*w+.024*m*ln(y)+.008*Dt(g*4),v)}),t.grid(62*s,10*s,3,(d,p)=>{let g=2*p-1,y=d*(.75+.14*Dt(l*5)),m=g*(.046+.053*Dt(ja*d)+.016*ln(21*d))*(1-.67*d**5),f=l+d*8.1+.42*Dt(d*31),w=(.021*Dt(71*d+l)+.008*ln(189*d+l))*g**4;return h(.079+.051*Dt(8.47*d+u)+m*ln(f)+w,.101-y+.039*Dt(23*d+5*p)*g**4,.087*Dt(6*d+l)+m*Dt(f)-w)})}let c=n?32:107;for(let l=0;l<c;l++){let u=Fo*l/c,h=Dt(o(1))*r(u),d=a(u,1),p=(l%7?.29:.56)+.31*i()**2,g=i()*.4;t.grid(n?14:36,1,4,(y,m)=>{let f=h*(1-.29*y+.057*y*Dt(Fo*y+g)),w=(.5-m)*(.0056-.0044*y);return[f*ln(u)+w*ln(u*37),d-p*y,f*Dt(u)+w*Dt(u*37),y,u]})}return t.finish()}var k0=`
varying vec3 place,n,segment;
void main(){
  segment=aux;
  float u=aux.y,v=aux.z;
  float beat=pose.x;
  float t=filmTime+pose.y;
  float pull=sin(beat-1.72*position.y);
  float fall=max(.0,-position.y-.014);
  vec3 p=position;
  float piston=.964+.104*pull;
  p.xz*=piston;
  p.y*=.996-.171*pull;
  p.y+=.049*pull;
  if(aux.x>2.5){
    float seed=p.z*9.+p.x*8.71;
    p.x+=fall*(.166*sin(t*2.37-fall*7.5+seed)+.163*sin(1.69*t-4.3*fall)+.14);
    p.z+=fall*.13*cos(1.62*t+seed*.83-9.*fall);
    p.y+=.023*fall*sin(1.8*t-fall*7.+seed);
  }
  if(aux.x>3.5){
    p.x+=fall*.047*sin(t*3.15-17.*fall+v*12.);
    p.z+=fall*.031*cos(t*2.67-fall*21.+v*8.);
  }
  vec4 world=actor*vec4(p,1.);
  place=world.xyz;
  n=normalize(mat3(actor)*normal);
  gl_Position=worldToScreen*world;
}`,F0=`
varying vec3 place,n,segment;
float seed(vec2 st) {
  vec3 k=fract(st.xyx*.1031);
  k+=dot(k,k.yzx+31.32);
  return fract((k.x+k.y)*k.z);
}
float petal(float f,float g){
  return smoothstep(1.-g-max(.004,fwidth(f)),1.-g+max(.004,fwidth(f)),f);
}
void main(){
  int part=int(segment.x+.1);
  float u=segment.y,v=segment.z;
  vec3 V=normalize(eyePos.xyz-place),N=normalize(n);
  float fres=1.-abs(dot(N,V));
  float side=fres*fres;
  float alpha=0.;
  vec3 c=vec3(.91,.905,1.);
  float night=1.-skyLevel,beat=pose.x;
  float shine=pow(abs(dot(N,normalize(vec3(-.29,.76,.52)))),19.);
  float star=.5+.5*sin(beat);
  float glow=night*(.76+.24*sin(beat+v*4.21));
  vec3 cold=vec3(.49,.94,1.);
  if(part==0||part==1){
    float theta=u*6.2831853;
    float r=sin(v*1.704);
    float fil=16.*theta+.36*sin(beat+v*6.1)+.77*sin(theta*4.+v*4.);
    float fold=pow(.5+.5*cos(fil),11.)*smoothstep(.135,.9,v);
    float arc=pow(.5+.5*cos(theta*16.),5.);
    float split=cos(fil*2.+1.12*sin(theta*16.+v*15.));
    float root=petal(split,.045)*smoothstep(.21,.54,v);
    float stripes=petal(cos(fil*4.+1.32*sin(v*13.+theta*16.)),.19);
    vec2 cell=vec2(theta*48.,v*52.);
    float spot=(1.-smoothstep(.03,.17,length(fract(cell)-.5)))*step(.88,seed(floor(cell)));
    float ring=pow(v,12.);
    float vein=.12*fold+.119*root+.24*ring*arc+.27*ring*stripes;
    c=mix(vec3(.725,.531,.937),cold,.33+.35*cos(theta*4.+v*2.33)+.27*shine)
      +vec3(.23,.48,.69)*(side+.48*glow)+.51*vein;
    alpha=.093+.46*side+.46*shine+.52*ring+.4*spot+vein+.067*glow;
    if(part==1){
      float glint=petal(cos(theta*112.),.26);
      c=mix(cold,vec3(.986,.931,1.),.58+.31*glint)+.25*glow;
      alpha=.31+.51*glint+.26*fres;
    }
  }else if(part==2){
    c=vec3(1.23,.541,.845)+vec3(.02,.42,.65)*(side+.44*shine+.81*glow);
    alpha=(.31+.39*side+.098*sin(74.*u))*(.54+.46*sin(u*3.14));
  }else if(part==3){
    float r=pow(abs(2.*v-1.),2.);
    c=mix(vec3(.78,.639,1.),cold,.36+.4*cos(17.*u+9.1*v))+.59*shine+.13*r+.14*glow;
    alpha=(.163+.174*side+.28*r)*(.78+.38*cos(u*28.+4.3*v))*(1.-.71*u);
  }else{
    c=mix(vec3(.69,.76,1.),cold,.46+.43*cos(16.*u-v))+.41*star*night;
    alpha=(.6-.46*u)*(.73+.27*cos(v*7.))+.082*sin(beat-7.*u+v);
  }
  gl_FragColor=vec4(c,min(.98,alpha*pose.z));
}`;var mM=`
attribute vec3 aux;
uniform float filmTime;
uniform vec4 pose;
#define actor modelMatrix
#define worldToScreen (projectionMatrix*viewMatrix)
`+k0,gM=`
uniform float skyLevel;
uniform vec4 pose;
`+F0.replace("eyePos.xyz-place","isOrthographic?vec3(0.,0.,1.):cameraPosition-place"),xM,vM;function qf(n){return n?xM??=Xf(!1,!0):vM??=Xf(!0,!0)}function Oo(n,e,t){let i=n.seed*2*Math.PI,s={filmTime:e,pose:{value:new ct(0,i,1,0)},skyLevel:t},r=new $e({vertexShader:mM,fragmentShader:gM,uniforms:s,side:bt,transparent:!0,depthWrite:!1});r.forceSinglePass=!0;let o=new it(qf(n.L<=1),r);return o.scale.setScalar(n.L),{obj:o,quality(a){a>=173?o.geometry=qf(!0):a<136&&n.L>1&&(o.geometry=qf(!1))},pose(a,c,l,u,h,d){s.pose.value.x=d;let p=e.value;o.rotation.set(.27+.145*Math.sin(p*.62+i),i+.118*p,u+.08,"ZXY"),o.position.set(a,900-c,l),o.renderOrder=600+Math.round(l)}}}function O0(n,e,t,i){let s=Math.cos(i),r=Math.sin(i),o=n*s-e*r,a=n*r+e*s,c=Math.hypot(o/Math.max(18,.529*t),(a+.082*t)/Math.max(17,.4*t));if(a<=0)return c;let l=Math.hypot((o-.127*a)/Math.max(15,t*.493-a*.209),Math.max(0,a-.315*t)/Math.max(16,t*.61));return Math.min(c,.23+.77*l)}var B0=_o+`
float grains(vec3 p){
 return microGrain(floor(p))*2.-1.;
}
float speckle(vec2 p,float r,float salt){
 vec2 a=floor(p),b=fract(p)-.5;
 float d=length(b+.41*vec2(grains(vec3(a,salt)),grains(vec3(a,16.))));
 return 1.-smoothstep(r,r+.043,d);
}
vec3 shellClose(vec3 p,float t,float yaw,float grit){
 vec2 q=vec2((p.x+.061)/.356,p.z/.272);
 q.y/=1.+.16*cos(yaw);
 float r=length(q);
 float angle=atan(q.y,q.x);
 float along=q.x+.018*cos(16.*q.y)+.036*cos(2.*angle);
 float width=.247*(1.03-.26*q.x*q.x)+.038*cos(15.71*along);
 float middle=abs(q.y)-width;
 float plate=middle>.0?1.:0.;
 float band=5.1*(atan(q.x,abs(q.y))+1.55)*.31831;
 float axial=(along+1.)*2.5;
 float segment=mix(axial,band,plate);
 float rim=fract(angle*3.659);
 vec2 cell=mix(vec2(fract(axial)-.5,q.y/(2.*width)),
  vec2(fract(band)-.5,(abs(q.y)-width)/max(.04,sqrt(max(.0,1.-q.x*q.x))-width)-.5),plate);
 if(r>.872)cell=vec2(rim-.5,(r-.932)*7.66);
 float cut=max(abs(cell.x),abs(cell.y))+.013*sin(q.y*62.)+.006*sin(q.x*51.);
 float seam=max(cut,.50-10.*abs(r-.872));
 float age=mix(length(cell),cut,.27);
 float streak=.58*sin(126.*age+2.33*cos(angle*9.+29.*r))+.42*cos(76.*cut+.583*sin(41.*age));
 vec3 pale=vec3(.93,.699,.315),dark=vec3(.139,.131,.054);
 float palette=.284+.142*cos(3.21*floor(segment))+.229*age+.12*streak+.052*grit;
 vec3 col=mix(dark,pale,palette);
 col+=vec3(.176,.117,.047)*silkLine(cut-.448,.009,.035);
 col=mix(col,vec3(.115,.144,.066),smoothstep(.446,.49,seam));
 col+=vec3(.27,.153,.071)*silkLine(seam-.46,.005,.016);
 col=mix(col,vec3(.895,.779,.532),smoothstep(.892,.996,t)*(.854+.086*cos(yaw*23.)));
 return col;
}
vec3 starPlate(vec3 col,vec3 p,float grit){
 vec2 b=vec2(length(p.xy),atan(p.y,p.x));
 float ridge=abs(sin((b.y-.1)*2.5))*b.x;
 float dotLine=length(vec2(fract(b.x*34.)-.5,ridge*18.));
 float spine=(1.-smoothstep(.018,.048,ridge))*(.73+.27*sin(b.x*82.));
 col*=.828+.138*spine+.035*grit;
 col+=vec3(.339,.246,.199)*(1.-smoothstep(.196,.318,dotLine));
 col+=vec3(.86,.459,.293)*speckle(p.xy*85.,.139,15.)*.47;
 col+=vec3(.32,.156,.085)*exp(-377.*dot(p.xy,p.xy));
 return col;
}
`,z0=`
 float grit=grains(P*548.);
 vec2 surface=vec2(P.x+.23*P.z,P.y-.347*P.z);
 float wave=sin(123.*q.x+13.*q.y)*cos(144.*q.y+1.67*sin(41.*q.x));
 float gloss=pow(max(.0,dot(n,normalize(vec3(.235,.41,.928)))),17.);
 if(m==19){
  c=wetIris(A.yz,vec2(.03+.07*cos(.9*t),.041*sin(t*1.5)),kind==9?.63:.708,vec3(.963,.628,.219),n,seed);
  gl_FragColor=vec4(c*vec3(daylight,.7*daylight+.3,.57*daylight+.43),1.);
  return;
 }
 if(m==23){
  vec2 at=A.yz;
  float r=length(at);
  vec2 iris=at-vec2(.045*sin(t),.068);
  float pupil=length(vec2(iris.x,iris.y*(2.91+.14*cos(t*2.))));
  float ridges=cos(74.*atan(iris.y,iris.x)+.84*sin(27.*r));
  vec3 dark=vec3(.028,.014,.029);
  c=mix(vec3(.621,.278,.061),vec3(.982,.803,.487),.49+.059*grit+.17*ridges-.453*at.y);
  c=mix(c,dark,smoothstep(.809,.956,r));
  c=mix(c,dark,1.-smoothstep(.707,.814,pupil));
  c+=vec3(.189,.316,.373)*gloss+.86*(1.-smoothstep(.066,.128,length(at+vec2(.254,-.248))));
  c+=.24*silkLine(r-.804,.016,.036);
  gl_FragColor=vec4(c*vec3(daylight,.7*daylight+.3,.57*daylight+.43),1.);
  return;
 }
 if(m==20)c=vec3(.049,.069,.037);
 if(kind==9){
  if(m==1){
   c=shellClose(P,v,6.283*u,grit);
   c+=vec3(.175,.206,.197)*gloss;
  }else if(m==4||m==5||m==3){
   bool face=m==3;
   vec2 at=(face?vec2(P.x-.019*sin(P.z*8.),P.y-.36*P.z):P.xz);
   float hex=scute(at*(face?31.:37.)+.067*cos(104.*at.yx)+.14*sin(61.*at));
   vec3 shell=mix(vec3(.177,.241,.116),vec3(.415,.454,.201),.43+.236*w+.136*wave+.054*grit+.16*hex);
   shell=mix(shell,vec3(1.,.883,.597),smoothstep(.794,.962,hex)*.84);
   if(face){
    float Y=P.y-.018*sin(21.*P.x);
    float folds=cos((P.x+.042*sin(21.*P.y))*193.);
    shell*=1.-.083*folds*(1.-smoothstep(.236,.364,P.x));
    shell=mix(vec3(.926,.831,.539),shell,smoothstep(-.06,.034,Y));
    vec2 p=vec2(P.x-.461,P.y-.077);
    float socket=length(p);
    shell*=1.-.29*silkLine(socket-.022,.002,.013);
    shell+=.183*silkLine(socket-.032,.0012,.006)*step(.01,p.y);
   }
   c=shell+.075*gloss;
  }else if(m==0){
   c*=.95+.063*w+.021*grit;
  }
 }else if(kind==10&&m==1){
  vec2 wrap=P.xz+.0023*cos(P.zx*137.);
  float sparkle=speckle(wrap*78.,.157,37.);
  if(P.y<-.009){
   float side=abs(P.z)-.124+.037*cos(9.*P.x);
   float gills=smoothstep(.04,.067,P.x)*(1.-smoothstep(.157,.176,P.x))*silkLine(side,.002,.047);
   c*=1.-.26*gills*silkLine(fract(P.x*43.+side*side*53.)-.54,.039,.125);
   float lip=P.x-.221-1.9*P.z*P.z;
   c*=1.-.58*silkLine(lip,.003,.005)*(1.-smoothstep(.04,.056,abs(P.z)));
  }else c+=vec3(.159,.191,.131)*sparkle;
  c+=.032*grit+.081*gloss+.024*wave;
 }else if(kind==11&&m==1){
  float nicks=pow(.5+.5*cos(117.*P.y+1.63*sin(24.*P.x)),6.);
  c*=.93-.187*nicks+.075*wave+.051*grit;
  c+=vec3(.48,.278,.156)*speckle(surface*77.,.126,3.);
  c+=.14*gloss;
 }else if(kind==12&&m!=2){
  float freckles=speckle(surface*89.,.114,14.);
  c*=.839+.061*grit+.129*wave+.149*freckles;
  c+=vec3(.191,.179,.142)*freckles+.073*gloss;
  if(m==22){
   c=mix(vec3(.463,.121,.123),vec3(.982,.767,.567),smoothstep(.14,.58,v));
   c+=.22*silkLine(v-.74,.045,.114);
   c*=1.-.156*smoothstep(.81,.999,v);
  }
 }else if(kind==13||kind==14){
  if(m==9){
   float lines=cos(106.*(q.x+.101*sin(17.*q.y)));
   c*=.947+.077*lines+.043*grit;
   c+=.141*gloss;
  }else if(m!=2){
   float saddle=cos((P.x+.018*sin(P.y*41.))*86.);
   c*=.921+.079*saddle+.064*wave;
   c+=vec3(.399,.237,.175)*speckle(surface*97.,.153,4.);
   c+=.217*gloss;
  }
 }else if(kind==15)c=starPlate(c,P,grit);
 else if(kind==16&&m==12){
  float dots=speckle(vec2(v*8.,u*32.),.096,6.);
  c+=.218*dots+.143*gloss+.053*grit;
  c*=.644+.356*smoothstep(.06,.608,u);
  c+=vec3(.163,.223,.131)*silkLine(u-.849,.004,.027);
 }
 if(m!=2){
  c*=.981+.026*grit;
  c+=vec3(.169,.214,.251)*pow(1.-abs(n.z),3.);
 }
`;var{sin:ht,cos:xt,abs:Yf,sqrt:Au,pow:uA,PI:$n}=Math,Bt=$n*2,Cu=[["\u7EFF\u6D77\u9F9F","Chelonia mydas","\u524D\u80A2\u5212\u8FC7\u4E00\u9053\u5F27\u7EBF\uFF0C\u63A5\u7740\u6ED1\u7FD4\u4E00\u6BB5\u3002\u7B49\u4E00\u7B49\uFF0C\u80FD\u770B\u89C1\u5B83\u5411\u6C34\u9762\u6362\u6C14\u3002"],["\u84DD\u70B9\u9CD0","Taeniura lymma","\u770B\u80F8\u9CCD\u8FB9\u7F18\u8D77\u4F0F\u7684\u6CE2\u7EB9\uFF0C\u4E00\u8DEF\u4F20\u5230\u8EAB\u540E\u7EC6\u957F\u7684\u5C3E\u5DF4\u3002"],["\u6D77\u9A6C","Hippocampus sp.","\u559C\u6B22\u5F85\u5728\u53F3\u4FA7\u7901\u4E1B\u3002\u5C0F\u5C0F\u7684\u80CC\u9CCD\u5FEB\u901F\u6247\u52A8\uFF0C\u5377\u5C3E\u8F7B\u8F7B\u7ED5\u4F4F\u679D\u68A2\u3002"],["\u7901\u7AE0\u9C7C","Octopus sp.","\u4ECE\u53F3\u4FA7\u7901\u6D1E\u91CC\u63A2\u51FA\u8155\u8DB3\uFF0C\u6E38\u5230\u4EAE\u5904\u65F6\uFF0C\u76AE\u80A4\u9010\u6E10\u8F6C\u6210\u73CA\u745A\u7EA2\u3002"],["\u6E05\u6D01\u867E","Lysmata amboinensis","\u767D\u8272\u89E6\u987B\u5728\u6C34\u6D41\u4E2D\u6446\u52A8\uFF0C\u5076\u5C14\u8DC3\u51FA\u5DE6\u8FB9\u7684\u73CA\u745A\u4E1B\u3002"],["\u5BC4\u5C45\u87F9","Paguroidea","\u5728\u6C99\u5730\u4E0A\u6765\u56DE\u8D70\u52A8\uFF0C\u5230\u4E24\u7AEF\u65F6\u4F1A\u505C\u4E0B\u811A\u6B65\u6362\u4E00\u53EA\u58F3\u3002"],["\u6D77\u661F","Asteroidea","\u6CBF\u6C99\u5E95\u7F13\u6162\u79FB\u52A8\uFF0C\u4E94\u6761\u8155\u4E0A\u5E03\u6EE1\u7EC6\u5C0F\u7684\u6D45\u8272\u9897\u7C92\u3002"],["\u5976\u5634\u6D77\u8475","Entacmaea quadricolor","\u89E6\u624B\u672B\u7AEF\u50CF\u4E00\u9897\u9897\u5C0F\u6C34\u73E0\u3002\u5C0F\u4E11\u9C7C\u4F1A\u94BB\u8FDB\u89E6\u624B\u4E4B\u95F4\uFF0C\u53C8\u5F88\u5FEB\u6E38\u51FA\u53BB\u3002"],["\u591C\u5149\u866B","Noctiluca scintillans","\u767D\u5929\u53EA\u6709\u70B9\u70B9\u5FAE\u5149\u3002\u591C\u91CC\u8F7B\u6572\u6C34\u9762\uFF0C\u9644\u8FD1\u4F1A\u6CDB\u8D77\u84DD\u8272\u8367\u5149\u3002"]],Zf=new Map;function V0(n,e=1){let t=new An,i=[],s=W,r=16772027,o=16757575,a=463657,c=15087398,l=16383999,u=9017681;function h(m,f,w,v,x){w*=e,v*=e,t.grid(w,v,m,x);for(let _=0;_<(w+1)*(v+1);_++)i.push((f>>16)/255,(f>>8&255)/255,(f&255)/255)}function d(m,f,w,v,x,_,S=_,E=_,C=10,b=7){h(m,f,b,C,(M,P)=>[w+_*ht($n*M)*xt(Bt*P),v+S*xt($n*M),x+E*ht($n*M)*ht(Bt*P)])}function p(m,f,w,v,x,_=10,S=6,E=1){let C=new Ta(w.map(T=>new s(...T))),b=[],M=_*e,P=new s(0,0,1);for(let T=0;T<=M;T++){let A=T/M,L=C.getTangent(A);Yf(L.dot(P))>.995&&(P=new s(0,1,0));let U=new s().crossVectors(L,P).normalize();P=new s().crossVectors(U,L).normalize(),b.push([C.getPoint(A),P,U])}if(e>1&&m===8)for(let T=4;T<M-2;T+=3){let A=T/M,L=b[T][0],U=C.getTangent(A),k=new s(0,-1,0).addScaledVector(U,U.y).normalize(),D=new s().crossVectors(k,U).normalize(),O=v(A);for(let H of[-1,1]){let G=k.clone().addScaledVector(D,.444*H).normalize(),J=L.clone().addScaledVector(G,.761*O),ne=new s().crossVectors(G,U);h(22,16766358,5,3,(oe,ue)=>{let Z=ue*.431*O,B=O*(.228+.283*ht(2.163*ue**2.18));return[...J.clone().addScaledVector(G,B).addScaledVector(U,Z*xt(Bt*oe)).addScaledVector(ne,Z*ht(Bt*oe)).toArray(),A,ue]})}}h(m,f,_,S,(T,A)=>{let[L,U,k]=b[Math.round(T*M)],D=typeof v=="function"?v(T):v*(1-T)+x*T;return L.clone().addScaledVector(U,xt(Bt*A)*D).addScaledVector(k,ht(Bt*A)*D*E).toArray()})}function g(m,f,w,v,x){if(e>1){h(19,o,14,24,(_,S)=>{let E=$n*_,C=ht(E),b=C*xt(Bt*S),M=C*ht(Bt*S);return[m+b*v,f+M*v,w+x*v*(.096+.724*xt(E)),b,M]});return}d(2,o,m,f,w,v,v,v*.64),d(2,a,m+v*.06,f,w+x*.28*v,.83*v,.83*v,.59*v),d(2,l,m+v*.26,f+v*.31,w+x*.82*v,.19*v,.19*v,.13*v,6,4)}if(n===9){d(3,r,-.059,-.046,0,.329,.09,.242,28,11),h(1,9658679,28,12,(m,f)=>{let w=ht(f*1.64)*(1+.018*xt(m*Bt*13)*f**4);return[-.061+.356*w*xt(Bt*m),-.032+.216*xt(f*1.64),.272*w*ht(Bt*m)*(1+.16*xt(Bt*m))]}),p(3,u,[[.19,0,0],[.296,.005,0],[.389,.041,0]],.086,.064,8,12),d(3,11383905,.423,.055,0,.114,.091,.09,17,12),d(0,r,.455,.018,0,.081,.043,.077,13,7),p(3,u,[[-.32,-.051,0],[-.483,-.088,0]],.038,.003,4);for(let m of[-1,1]){g(.461,.077,m*.078,.023,m),p(0,4796443,[[.538,.037,0],[.519,.031,m*.052],[.484,.025,m*.071],[.455,.035,m*.078]],.0036,.0012,8,4),e===1?d(0,a,.523,.085,m*.029,.006):d(20,a,.523,.082,m*.029,.0037,.0031,.0054);for(let f of[!0,!1])h(f?4:5,11906400,15,8,(w,v)=>{let x=(f?.096:.079)*(.51+.66*ht($n*w))*(1-.96*w**3);return[(f?.202:-.247)-(f?.238:.216)*w**1.75+x*xt(Bt*v),-.042-.089*w+.028*ht($n*w)+x*.32*ht(Bt*v),m*((f?.148:.123)+w*(f?.372:.167))]})}}else if(n===10){h(1,3763853,38,26,(m,f)=>{let w=2*m-1,v=Yf(w),x=1-v**1.34;return[-.076*v+.339*x*xt(f*Bt),.009*v+(.009+.064*x*x)*ht(f*Bt),w*.585]}),p(6,3633297,[[-.23,0,0],[-.46,.014,0],[-.769,-.047,-.06],[-.99,.02,.02]],.031,.003,23,8);for(let m of[-1,1])d(0,3633297,.194,.066,.084*m,.053,.038,.045),g(.209,.081,.108*m,.023,m)}else if(n===11){p(1,16292382,[[.024,.328,0],[-.102,.273,0],[-.109,.163,0],[-.006,.014,0],[.017,-.144,0],[-.077,-.264,0],[-.215,-.365,0],[-.18,-.467,0],[-.084,-.455,0],[-.079,-.396,0],[-.127,-.391,0],[-.131,-.421,0]],f=>.062*(1-f)+.067*Math.exp(-((f-.33)**2)*64)+.009,0,60,10),d(1,16758841,.027,.312,0,.123,.11,.093,16,10),p(1,o,[[.082,.322,0],[.173,.274,0],[.278,.247,0]],f=>.069-.056*f+.028*f**7,0,12,9);for(let f=-2;f<=2;f++)p(0,o,[[-.016,.38,0],[-.041+.039*f,.492-.022*Yf(f),0]],.036,.005,4);for(let f=0;f<9;f++)p(0,r,[[-.124+.01*f,.24-.045*f,0],[-.201+.012*f,.272-.045*f,0]],.022,.003,4);h(7,16764502,10,3,(f,w)=>[-.12-.113*w*Au(ht($n*f)),.183-.195*f+.044*w,0]);for(let f of[-1,1])g(.073,.336,f*.076,.036,f);p(14,6070900,[[-.116,-.73,.193],[-.12,-.56,.091],[-.128,-.425,.018],[-.21,-.287,-.06]],.033,.008,9,6),p(14,9289828,[[-.135,-.43,.064],[-.056,-.351,.04],[-.02,-.336,.012]],.019,.002,7,6)}else if(n===12){d(1,15231046,-.016,.138,-.018,.194,.239,.174,19,13),d(1,15231046,0,.017,0,.169,.128,.154,16,11);for(let f=0;f<8;f++){let w=Bt*f/8+.29,v=xt(w),x=ht(w),_=.49+.075*xt(f*3);p(8,15231046,[[.068*v,.012,.07*x],[.16*v,-.1,.135*x],[_*.59*v+.052*x,-.2,.268*x],[_*.86*v,-.18-.052*xt(3*f),.375*x],[_*v-.072*x,-.12-.116*ht(f),.43*x],[_*.89*v-.082*x,-.086-.116*ht(f),.469*x]],S=>.076*(1-S)**1.29+.003,0,23,8)}for(let f of[-1,1])d(1,15231046,.118*f,.089,.118,.078,.094,.065),e>1?h(23,16760406,17,24,(w,v)=>{let x=ht($n*w),_=x*xt(Bt*v),S=x*ht(Bt*v);return[.131*f+.048*_,.093+.049*S,.164+.031*xt($n*w),_,S]}):(d(2,16760406,.132*f,.092,.168,.046,.049,.027),d(2,a,.132*f,.096,.188,.038,.014,.011),d(2,l,.132*f-.015,.107,.196,.007))}else if(n===13||n===14){let m=n===13;if(m){p(1,c,[[-.426,-.105,0],[-.295,.049,0],[-.107,.099,0],[.142,.061,0],[.338,.089,0]],f=>.01+.093*ht($n*f)**.7,0,22,10);for(let f=-1;f<2;f++)d(0,c,-.459,-.128,f*.065,.116,.031,.085)}else{d(9,16760698,-.099,.063,0,.322,.301,.275,18,14);for(let f of[-1,1]){let w=Array.from({length:28},(v,x)=>{let _=.012+.0085*x;return[-.126+_*xt(x*.454),.099+_*ht(x*.454),f*(.276-.0033*x)]});p(9,16765841,w,.018,.064,38,7)}d(0,15421738,.142,-.069,0,.17,.113,.135)}for(let f of[-1,1]){let w=m?.226:.215,v=m?.123:.111;p(0,c,[[.166,-.029,.069*f],[w,v,.092*f]],.027,.017,6),g(w,v,.092*f,m?.035:.044,f);for(let x=0;x<4;x++){let _=.153-x*.086;p(10,m?r:c,[[_,.034,.06*f],[_+.04,-.065,.14*f],[_+.086,-.026,.185*f],[_+.072-.04*x,-.243,.269*f]],m?.016:.033,.006,9,5)}for(let x=0;x<2;x++)p(11,m?l:o,[[w,.052,.07*f],[w+.15,.174-x*.093,f*.12],[w+(m?.63:.27),(.373-.36*x)*(m?1:.5),f*.287],[w+(m?.89:.314),.057-.2*x,.33*f]],m?.009:.008,.002,13,4);if(!m){p(10,c,[[.158,-.035,.085*f],[.24,-.164,.171*f],[.35,-.084,.198*f]],.04,.058),d(0,16074017,.347,-.064,.198*f,.102,.076,.061);for(let x of[-1,1])p(0,16741440,[[.404,-.063+x*.032,.198*f],[.502,-.053+x*.036,.206*f]],.042,.003,5)}}}else if(n===15){for(let m=0;m<5;m++){let f=m*Bt/5+.1;h(1,16537128,12,9,(w,v)=>{let x=.049+.457*w,_=.119*(1-w**.67)+.011;return[x*xt(f)+_*xt(Bt*v)*ht(f),x*ht(f)-_*xt(Bt*v)*xt(f),_*.86*ht(Bt*v)+.038*ht($n*w)]})}d(1,16738088,0,0,0,.136,.136,.119)}else if(n===16){d(0,13986907,0,-.106,0,.346,.129,.192,17,8);for(let m=0;m<42;m++){let f=m*2.399963,w=.419*Au(m/42),v=w*xt(f),x=w*ht(f)*.79,_=.155+.098*xt(m*31.1)-w*.154+.113*(x<0?1:0);p(12,16749443,[[v*.6,-.16,x*.49],[v*.79,-.058,x*.94],[v+.022*ht(m),_*.68,x],[v,_,x]],S=>{let E=.03+.003*xt(m*12.1);if(S>.88)return 5e-4+E*Au(Math.max(0,1-((S-.88)/.12)**2));let C=Ds.smoothstep(S,.75,.88);return(.013+.008*ht($n*S)+.001*xt(m*31.1))*(1-C)+E*C},0,24,10)}}else for(let m=0;m<42;m++){let f=.45*Au(m/42),w=m*2.4;d(13,6422527,f*xt(w),f*.68*ht(w),.13*ht(13*w),.009+.008*(.5+.5*ht(m*18)),void 0,void 0,6,4)}let y=t.finish();return y.setAttribute("pigment",new rt(i,3)),y}var yM=`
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
 else if(m==8||m==22){
  p.y+=.062*u*sin(beat+position.x*13.+u*4.);
  p.x+=.052*u*cos(1.4*t+8.*p.z+u*5.);
  p.z+=.061*u*sin(beat+u*6.);
 }else if(m==9){
  p.x-=.34*abs(bank);p.y-=.067*abs(bank);p.y+=.049*shell*(p.y+.05);
 }else if(m==10){
  p.x+=.049*u*cos(beat+12.*p.x);
  p.y+=.043*u*max(0.,sin(beat+11.*p.x));
 }else if(m==11)p.y+=.081*u*u*sin(2.6*t+5.*p.z+4.*u);
 else if(m==12){float s=smoothstep(0.,.898,u);p.x+=s*(.062*sin(t*1.5+p.z*4.+u*1.8)+.014*cos(beat+12.*p.x+3.*u));p.y+=.026*s*sin(beat+p.x*5.);}
 else if(m==13){p.y+=.078*sin(beat+17.*p.z);p.x+=.052*cos(beat+8.*p.y);}
 else if(kind==12)p.y*=1.+.043*cos(beat);
 N=normalMatrix*normalLocal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,_M=`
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
#ifdef DIVE
${B0}
#endif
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
  float rib=.036*cos(12.*v*6.283+sin(7.*u))+.034*w;
  c+=rib*sin(u*3.142);
  c=mix(c,vec3(1.,.886,.628),smoothstep(.737,.964,u)*.85);
  c+=vec3(.22,.219,.184)*smoothstep(.89,.98,u);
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
 #ifdef DIVE
 ${z0}
 #endif
 float diffuse=max(0.,dot(n,normalize(vec3(-.4,.81,.62))));
 float spec=pow(max(0.,dot(n,normalize(vec3(-.23,.55,.87)))),19.);
 float rim=pow(1.-min(1.,n.z),3.);
 if(m!=2)c=c*(.673+.42*diffuse)+.222*spec+rim*vec3(.067,.14,.153);
 c+=max(0.,n.y)*.088*pow(1.-min(1.,abs(sin(21.*q.x+t)+sin(29.*q.y-.7*t))),4.);
 c*=vec3(daylight,daylight*.8+.2,daylight*.48+.52);
 gl_FragColor=vec4(c,1.);
}`;function Bo(n,e,t,i){let s=n.k;!n.lens&&!Zf.has(s)&&Zf.set(s,V0(s));let r={buried:{value:0},ink:{value:0},shell:{value:0},beat:{value:0},t:e,kind:{value:s},bank:{value:0},daylight:t,seed:{value:n.seed},glow:i},o=new $e({defines:n.lens?{DIVE:1}:{},vertexShader:yM,fragmentShader:_M,uniforms:r,side:bt,transparent:s===17,depthWrite:s!==17});o.forceSinglePass=!0;let a=new it(n.lens?V0(s,2):Zf.get(s),o);return{obj:a,pose(c,l,u,h,d,p,g,y){a.position.set(c,900-l,u),a.rotation.set(s<11?g*xt(h):s===15?-1.06:s===16?.24:0,-h,-d,"YZX"),a.scale.setScalar(n.L*(1+u*55e-5)),r.beat.value=p,r.bank.value=g,s===14&&(r.shell.value=Ds.smoothstep(-xt(h),-.43,.43)),a.renderOrder=600+Math.round(u)}}}var bM=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0");function Vs(n,e,t,i){if(!n?.life)return null;let s=n.life,r=s.now;if(i){let y=i==="hunter";return{k:y?18:19,common:y?"\u84DD\u80CC\u91D1\u5C3E\u730E\u9C7C":"\u94F6\u9CDE\u5C0F\u9C7C\u7FA4",latin:"\u73CA\u745A\u6D45\u6E7E \xB7 \u6A21\u62DF\u79CD\u7FA4",code:y?"\u6355\u98DF\u8005":"\u9975\u9C7C\u7FA4",seed:y?.8:.4,now:r,stage:"\u7901\u95F4\u98DF\u7269\u7F51",young:!1}}let o=t?.type==="young"?s.young.find(y=>y.id===t.id):null,a=o||e;if(!a||t&&!o)return null;let c=a.k,l=o||s.fish[a.id],[u,h]=c>=9?Cu[c-9]:It[c],d=l?.uid??a.id,p=o||s.archive?.find(y=>y.id===d),g;if(l){let{born:y,mature:m,elder:f,end:w,sex:v,generation:x,marking:_,genes:S}=l;g={born:y,mature:m,elder:f,end:w,sex:v,generation:x,marking:_,grown:p?.grown,genes:S?{...S}:void 0}}return{k:c,common:u,latin:h,code:bM(d),id:d,now:r,seed:l?.marking??a.seed,stage:l?ls(l,r):c===17?"\u5355\u4F53\u653E\u5927\u793A\u610F":"\u6D45\u6E7E\u5E38\u9A7B",young:!!p,profile:g}}function Ka(n,e){let t=n.profile,i=n.young&&e==="early",s=n.young&&e==="adult",r=i?t.born:s?t.mature:n.now,o=new Date((r+28800)*1e3).toISOString().slice(0,10).replaceAll("-","."),a=i?"\u521D\u751F\u7559\u5F71":s?"\u6210\u5E74\u793A\u610F":n.stage,c=t?["\u7B2C "+t.generation+" \u4EE3",t.sex,a].join(" \xB7 "):a;return{moment:r,date:o,tag:c,stage:a}}function MM(n,e){let t=Bs({value:1},8),i=e===18?[[0,0,49,.036]]:[[-35,19,13.3,-.06],[-5,26,11.1,.085],[19,14,13.7,.18],[-21,1,14.4,.07],[10,-8,12.6,.05],[-39,-18,10,.071],[-14,-24,12,.09],[36,-2,12.3,.12]];return i.forEach(([s,r,o,a],c)=>{t.coords.setXYZW(c,s,900-r,o,a),t.swim.setXYZW(c,.123,c*2.18+.49,e===18?1:0,.081)}),t.mesh.instanceCount=i.length,t.school.scale.setScalar(.01),n.add(t.school),{obj:t.school,ext:1.164}}function SM(n,e,t){let{k:i,profile:s,seed:r}=e,{moment:o}=Ka(e,t),a={value:1.54},c={value:1},l=e.young?si(s,o):1,u={k:i,seed:r,L:1,genes:s?.genes,marking:r,growing:l<1},h=i<8?Li(u,a,c):i===8?Oo(u,a,c):Bo(u,a,c,{value:1}),{obj:d}=h;if(h.pose(0,900,124,0,0,i===9?1.51:.21+.24*r,i===9?.56:i===10?1.21:0,.08),i<8){os(h,s,o);let f=d.material.uniforms;u.growing&&(f.fingerling.value=l),e.young&&(f.youth.value=Math.max(0,Math.min(1,(1-ki(s,o))/.77)))}else i===15?d.rotation.set(-.12,.11,-.24):i===10?d.rotation.set(1.4,.19,.056):i===9?d.rotation.set(.891,.083,.02):i===13?d.rotation.set(.28,-.16,.027):i===12&&d.rotation.set(.16,-.08,.019);d.position.set(0,0,0),d.scale.setScalar(1),n.add(d),d.updateMatrixWorld(),d.geometry.computeBoundingBox();let p=d.geometry.boundingBox.clone().applyMatrix4(d.matrixWorld),g=p.getCenter(new W),y=p.getSize(new W);d.position.sub(g);let m=Math.max(y.x,y.y)*1.18;return{obj:d,ext:m}}function H0(n,e,t,i=1536){let s=Math.min(i,n.capabilities.maxTextureSize),r=new wn,{obj:o,ext:a}=e.k>=18?MM(r,e.k):SM(r,e,t),c=new ni(-a/2,a/2,a/2,-a/2,.01,10);c.position.z=4;let l=new rn(s,s,{samples:0}),u=n.getRenderTarget(),h=n.getClearColor(new nt),d=n.getClearAlpha();try{let p=new Uint8Array(s*s*4);n.setRenderTarget(l),n.setClearColor(0,0),n.render(r,c),n.readRenderTargetPixels(l,0,0,s,s,p);let g=s,y=0,m=s,f=0;for(let _=0;_<s;_++)for(let S=0;S<s;S++){let E=(_*s+S)*4;p[E+3]<5||(g=Math.min(S,g),y=Math.max(S,y),m=Math.min(_,m),f=Math.max(_,f))}if(y<=g||f<=m)throw Error("No visible specimen");let w=y-g+7,v=f-m+7,x=new Uint8ClampedArray(w*v*4);for(let _=m;_<=f;_++){let S=4*(_*s+g);x.set(p.subarray(S,S+4*(w-6)),4*((f-_+3)*w+3))}return{rgba:x,w,h:v}}finally{r.remove(o),o.material.dispose(),e.k>=18&&o.geometry.dispose(),n.setRenderTarget(u),n.setClearColor(h,d),l.dispose()}}var Ho=[{label:"\u82B1\u9752",paper:"#f6efd9",key:"#183c47",tide:"#527f81",sun:"#db6942",rim:"#b58b4d",seal:"#b73e29",black:[12,36,46],middle:[19,93,108],wash:[61,145,137],accent:[202,112,33]},{label:"\u6731\u7802",paper:"#faf0db",key:"#562f31",tide:"#b4543b",sun:"#c79048",rim:"#a8684b",seal:"#ab3924",black:[49,28,38],middle:[152,41,40],wash:[227,95,45],accent:[48,90,104]},{label:"\u6708\u767D",paper:"#0d2d42",key:"#faebbd",tide:"#83d2cd",sun:"#76c2b6",rim:"#daba77",seal:"#d26144",black:[206,234,220],middle:[99,199,197],wash:[36,114,151],accent:[247,191,91]}],{min:Lu,max:G0,abs:Ru,floor:W0,cos:zo,sin:Iu,PI:jf}=Math,Pu=2*jf;function X0(n){let e=n+4915>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var jn=n=>G0(0,Lu(1,n));function q0(n,e,t){let{rgba:i,w:s,h:r}=n,o=Ho[e],a=e===2,c=new Float32Array(s*r),l=X0(t*171+1021),u=new Uint8ClampedArray(i.length),h=t===8||t===17;for(let p=0;p<c.length;p++){let g=p*4,y=i[g+3];y<4||(c[p]=jn((.22*i[g]+.63*i[g+1]+.15*i[g+2])/y))}let d=s*4;for(let p=2;p<r-2;p++){let g=0;for(let y=2;y<s-2;y++){let m=p*s+y,f=m*4,w=i[f+3];if(w<4)continue;let v=i[f]/w,x=i[f+1]/w,_=i[f+2]/w,S=c[m],E=.25*(c[m+1]+c[m-1]+c[m+s]+c[m-s]),C=.25*(c[m+2]+c[m-2]+c[m+s*2]+c[m-s*2]),b=Ru(c[m+1]-c[m-1])+Ru(c[m+s]-c[m-s]),M=jn((Ru(S-E)+Ru(S-C)*.7)*2.34+.63*b),P=(5*y+2*p+W0(12*S))%33/33,T=P<.13?.13:P<.27?-.06:0,A=1-(S+(S-E)*1.61+(S-C)*.94),L=G0(v,x,_)-Lu(v,x,_),U=i[f-8-d+3]||w,k=jn((i[f-8-d]-i[f-8-d+2])/U*1.56-.15);e===1&&(k=jn((_-v)*1.87-.18)),h&&(k=jn(.16+M*.72));let D=jn((S-.18)*1.68),O=jn((S-.52)*2.26),H=l(),G=l();g=.75*g+.25*(H-.48);let J=(H-.5)*.25+g*.39+T*(.07+jn(1-4*M)),ne=jn((h?.47:.049)+.94*A+.54*L+.63*M+J+(a?.13:0)),oe=jn((w-Lu(i[f+7],i[f-1],i[f+d+3],i[f-d+3]))/155),ue=jn(.113+.97*ne+.3*oe)*(G<.037&&H>.57?.16:.984);u[f+3]=255*ue*(h?wM(w):jn(w/220));for(let Z=0;Z<3;Z++){let B=o.black[Z]*(1-D)+o.middle[Z]*D,z=B+(o.wash[Z]-B)*O,K=z+(o.accent[Z]-z)*k*(.47+.49*S);a&&t===8&&(K+=(o.black[Z]-K)*(.34+.38*S));let re=jn(oe*.58+.85*M);u[f+Z]=K*(1-re)+o.black[Z]*re+J*29}}}return{rgba:u,w:s,h:r}}var wM=n=>Math.min(1,Math.sqrt(n/115)),Jf='"STKaiti","Kaiti SC","KaiTi","Songti SC","Songti TC","Noto Serif CJK SC",serif',$f='"Songti SC","STSong","SimSun","Noto Serif CJK SC",serif';function Y0(n,e,t,i,s=2){let r=Ho[i],o=i===2,a=X0(W0(e.seed*7907)+e.k*71),{date:c,tag:l}=Ka(e,t),u=r.key,h=T=>T*(2*a()-1),d=(T,A,L,U)=>{n.beginPath(),n.arc(T,A,L,0,Pu),n.fillStyle=U,n.fill()},p=(T,A)=>{n.strokeStyle=T,n.lineWidth=A,n.stroke()},g=(T,A,L,U,k,D="left")=>{n.textAlign=D,n.textBaseline="middle",n.font=U,n.fillStyle=k,n.fillText(T,A,L)};n.save(),n.scale(s,s),n.fillStyle=r.paper,n.fillRect(0,0,1080,720);let y=n.createRadialGradient(432,263,83,523,331,649);y.addColorStop(0,o?"#47b39b22":"#fffbe886"),y.addColorStop(.7,o?"#104f660d":"#ffeaca07"),y.addColorStop(1,o?"#021b3470":"#af74371f"),n.fillStyle=y,n.fillRect(0,0,1080,720);let m=688,f=295,w=179;n.save(),n.beginPath();for(let T=0;T<583;T++){let A=T*Pu/582,L=w+.56*h(1)+.43*zo(17*A);n.lineTo(m+zo(A)*L,f+Iu(A)*L)}n.closePath(),n.clip();let v=n.createLinearGradient(0,f-w,0,f+w);v.addColorStop(0,r.sun+(o?"99":"ab")),v.addColorStop(.58,r.sun+(o?"39":"55")),v.addColorStop(1,r.sun+"04"),n.fillStyle=v,n.fillRect(m-w-3,f-w-3,w*2+6,w*2+6);for(let T=0;T<1936;T++){let A=m+h(w),L=f+h(w);n.fillStyle=a()<.73?r.paper+"43":r.seal+"17",n.fillRect(A,L,1+a()**4*24,h(.91))}for(let T=0;T<19;T++){let A=m+h(w),L=f-w*.82+1.6*w*a();n.beginPath(),n.ellipse(A,L,25+89*a(),.27+a()*1.7,-.035,0,Pu),n.fillStyle=r.paper+"b3",n.fill()}n.restore(),n.save();let x=n.createLinearGradient(43,0,1035,0);for(let[T,A]of[[0,"00"],[.12,"58"],[.48,"18"],[.81,"43"],[1,"00"]])x.addColorStop(T,r.tide+A);for(let T=0;T<26;T++){n.beginPath();for(let A=0;A<=128;A++){let L=A/128,U=48+980*L,k=489+T*3.3+19*Iu(.013*U+T*.082)+7.6*zo(.0251*U-T*.039)+zo(U*.046)*2.6;n.lineTo(U,k)}n.strokeStyle=x,n.lineWidth=T%4===0?1.13:.6,n.stroke()}n.restore();for(let T=0;T<460;T++){let A=a()*Pu,L=110+273*a(),U=530+1.16*zo(A)*L,k=342+.64*Iu(A)*L;d(U,k,.18+1.97*a()**3,r.rim+(a()>.46?"8c":"47"))}for(let T=0;T<3;T++){let A=213+71*T,L=173-19*T;n.beginPath(),n.moveTo(A-68,L),n.bezierCurveTo(A-54,L+3,A-7,L-4,A+8,L-2),n.bezierCurveTo(A+24,L-1,A+46,L-7,A+75,L-5),p(r.rim+"59",.91)}n.strokeStyle=r.rim+"85",n.lineWidth=.83,n.strokeRect(28,28,1024,664),n.strokeStyle=r.rim+"5d",n.lineWidth=.46,n.strokeRect(32,32,1016,656);for(let[T,A]of[[32,32],[1048,32],[1048,688],[32,688]])n.beginPath(),n.moveTo(T,A),n.lineTo(T+(T<50?25:-25),A),n.moveTo(T,A),n.lineTo(T,A+(A<50?25:-25)),p(r.rim,2);n.save(),n.translate(84,82),n.beginPath(),n.arc(0,0,15.5,.27*jf,2.05*jf),p(u,2.4);for(let T=0;T<3;T++)n.beginPath(),n.moveTo(-15+T*2,-1+T*6),n.bezierCurveTo(-3,5+T*5,-3,-12+T*5,7,-5+T*5),n.lineTo(15,1+T*5),p(u,1.89);n.restore(),g("\u6E38 \u5149    \xB7    \u73CA \u745A \u6D45 \u6E7E",117,82,"600 18px "+$f,u);let _=[...e.common],S=_.length,E=S>=6?52:58,C=956,b=107;_.forEach((T,A)=>g(T,C+h(.9),b+E*A,"bold "+(E-9)+"px "+Jf,u,"center"));let M=b+E*(S-1)+46;n.save(),n.translate(C,M),n.rotate(-.039),n.beginPath(),n.roundRect(-21,-1,42,67,3.2),n.fillStyle=r.seal,n.fill(),n.strokeStyle=r.seal,n.lineWidth=1.7,n.strokeRect(-23.7,-3.69,47.4,72);let P=o?"#ffe1ae":"#ffedc7";g("\u6816",0,16,"bold 29px "+Jf,P,"center"),g("\u5C9B",0,47,"bold 29px "+Jf,P,"center");for(let T=0;T<283;T++)n.fillStyle=(a()<.41?r.paper:r.seal)+"a8",n.fillRect(h(21),66*a(),a()*1.81,a()*1.74);n.restore(),n.beginPath(),n.moveTo(67,600),n.lineTo(1014,600),p(r.rim+"9d",.72),g(e.latin,68,638,e.k>=18?"23px "+$f:'italic 27px Georgia,"Times New Roman",serif',u),g(e.code+"    "+l,624,637,"18px "+$f,u,"center"),g(c,1012,637,"21px Georgia,serif",u,"right");for(let T=0;T<12438;T++){let A=a()*1080,L=a()*720;n.fillStyle=(a()<.52?r.rim:r.key)+(a()<.9?"12":"18"),n.fillRect(A,L,.38+5.61*a()**7,.25+.81*a())}n.restore()}var Vo=-.041,Qa=510,ec=336;function Z0(n,e){let t=zo(Vo),i=Iu(Vo),s=2*((n-Qa)*t+(e-ec)*i);return[n-t*s,e-i*s]}function J0(n){let e=Lu(725/n.w,452/n.h),t=e*n.w,i=e*n.h;return{x:Qa-t/2,y:ec-i/2,w:t,h:i}}function $0(n,e,t){let{PI:i,sin:s,cos:r}=Math,o=i*2,a=e.key,c=e.tide,l=e.rim,u=e.paper,h=t*77131+401>>>0;function d(){return h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296}function p(m,f,w,v){n.beginPath(),n.arc(m,f,w,0,o),n.fillStyle=v,n.fill()}function g(m,f){n.lineWidth=m,n.strokeStyle=f,n.stroke()}function y(m,f,w,v,x=!1){let _=w/145;n.save(),n.translate(m,f),n.rotate(v),n.scale(_,_);let S=()=>{n.beginPath(),n.moveTo(95,25),n.bezierCurveTo(100,6,148,12,144,-31),n.bezierCurveTo(135,-117,27,-168,-57,-131),n.bezierCurveTo(-162,-88,-182,62,-78,128),n.bezierCurveTo(12,181,136,134,138,54),n.bezierCurveTo(140,29,99,48,95,25),n.closePath()};S();let E=n.createRadialGradient(-35,-22,0,0,0,155);for(let[T,A]of[[0,c+"12"],[.36,c+"29"],[.81,c+"6d"],[.93,a+"d5"],[.952,c+"85"],[.996,a+"9c"]])E.addColorStop(T,A);n.fillStyle=E,n.fill(),g(2.1,a+"df"),n.save(),n.clip();for(let T=0;T<8;T++){let A=1-T*.014;n.save(),n.translate(3*d(),-2*d()),n.scale(A,A),S(),g(T===1?2.6:.82,(T%2?u:a)+"ac"),n.restore()}let C=59,b=14;for(let T=0;T<(x?35:85);T++){let A=.23+(T+d())/(x?35:85)*(o-.43),L=148*r(A),U=148*s(A),k=(C+L)*.5+16*s(3*A)+d()*8,D=(b+U)*.5-17*r(A)+16*d();if(n.beginPath(),n.moveTo(C,b),n.bezierCurveTo(C+29*r(A),b+32*s(A),k,D,L,U),g(.47+d()**4*2,a+(T%4?"7d":"dc")),!x){let O=148*r(A+.07+d()*.14),H=148*s(A+.07+d()*.14);n.beginPath(),n.moveTo((k+L)/2,(D+U)/2),n.quadraticCurveTo((k+O)*.57,(D+H)*.57,O,H),g(.59,a+"73")}}for(let T=0;T<(x?130:1213);T++){let A=d()*o,L=148*(1-d()**2),U=2.57*d()**3+.29;p(L*r(A),L*s(A),U,(T%7===0?l:T%3?u:a)+(T%7?"b3":"ea"))}for(let T=0;T<13;T++){let A=d()*o,L=93*d(),U=2+d()**2*16;p(L*r(A)-12,L*s(A),U,c+"71"),g(.76,a+"a4"),p(L*r(A)-13-U*.28,L*s(A)-U*.4,U*.34,u+"cb")}p(C,b,26,a+"72"),g(1.2,a+"bf"),p(C,b,21,u+"b3"),p(C+1,b-1,15.3,l+"f7"),g(1.31,a+"c4"),p(C+2,b,7,a+"e5"),p(C-2,b-6,4.6,u+"d8"),n.beginPath(),n.ellipse(-48,-72,70,33,-.73,i+.29,1.92*i),g(2.9,u+"cb"),n.restore();let M=x?184:265,P=T=>[78+M*T,23+50*T+s(T*6.39)*(9+62*T)+T*T*4+13*s(T*3.4),6.4*(1-T**.83)+.32];n.beginPath();for(let T=0;T<=150;T++){let[A,L,U]=P(T/150);n.lineTo(A,L-U)}for(let T=150;T>=0;T--){let[A,L,U]=P(T/150);n.lineTo(A,L+U)}n.closePath(),n.fillStyle=c+"d9",n.fill(),g(.93,a);for(let T=0;T<125;T++){let[A,L,U]=P(T/125);n.beginPath(),n.moveTo(A,L-U),n.lineTo(A-1.1,L+U),g(.73,T%2?a:u)}n.beginPath(),n.moveTo(97,23),n.bezierCurveTo(121,2,160,39,181,-15),n.bezierCurveTo(207,-73,241,-13,282,-63),g(1.2,a+"dd"),n.restore()}n.save(),n.scale(n.canvas.width/720,n.canvas.height/448),n.lineCap="round",n.lineJoin="round";for(let m=0;m<256;m++){let f=m*o/256,w=d()*39,v=d()*o,x=1.7+d()**4*5.2,_=342+290*r(f)+w*r(v),S=224+179*s(f*2-.44)*(.6+.3*d())+w*s(v);p(_,S,x*2.3,c+"10"),p(_,S,x*.57,(m%4?c:l)+(m%3?"b8":"82"))}y(513,93,50,-.57,!0),y(107,329,32,.42,!0),y(572,341,21,.75,!0),y(263,210,181,-.13),n.restore()}var Fn=n=>document.getElementById(n),Uu=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t},wr=2160,Tr=1440;function Kf(){return Uu(wr,Tr).getContext("2d")}function TM(){let n=Uu(312,312).getContext("2d"),e=n.createRadialGradient(156,156,35,156,156,156);for(let[s,r]of[[0,.99],[.38,.91],[.67,.57],[.9,.16],[1,0]])e.addColorStop(s,"rgba(0,0,0,"+r+")");n.fillStyle=e,n.fillRect(0,0,312,312);let t=n.getImageData(0,0,312,312),i=177;for(let s=3;s<t.data.length;s+=4)i=Math.imul(i,1664525)+1013904223>>>0,t.data[s]*=.36+.64*i/4294967296;return n.putImageData(t,0,0),n.canvas}var Du=(n,e)=>Fn(n).onclick=e;function j0(n){let e=Fn("rubbing"),t=Fn("inkPaper"),i=t.getContext("2d"),s=Fn("handPrint"),r=Fn("inkSave"),o=Fn("inkNotice"),a=null,c=null,l="now",u=!1,h=0,d=!1,p=null,g=null,y=null,m=-1,f=[0,0],w=!1,v=0,x=0;function _(){if(a.k===17){let k=Uu(1440,896);return $0(k.getContext("2d"),Ho[h],a.seed),k}let T=q0(c,h,a.k),A=Uu(T.w,T.h),L=A.getContext("2d"),U=L.createImageData(T.w,T.h);return U.data.set(T.rgba),L.putImageData(U,0,0),A}function S(){if(!a||!c||!p)return;let T=p,A=_(),L=J0(c);T.clearRect(0,0,wr,Tr),T.save(),T.scale(2,2),T.translate(L.x+L.w*.5,L.y+L.h*.5),T.rotate(Vo),u&&T.scale(-1,1),T.imageSmoothingQuality="high",T.globalAlpha=.064,T.drawImage(A,-L.w*.5+1.68,-L.h*.5+.6,L.w,L.h),T.globalAlpha=.99,T.drawImage(A,-L.w*.5,-L.h*.5,L.w,L.h),T.restore(),A.width=A.height=1}function E(){w=!1,!(!c||!a||!p)&&(d?g&&(i.globalCompositeOperation="copy",i.drawImage(p.canvas,0,0),i.globalCompositeOperation="destination-in",i.save(),u&&(i.translate(2*Qa,2*ec),i.rotate(Vo),i.scale(-1,1),i.rotate(-Vo),i.translate(-2*Qa,-2*ec)),i.drawImage(g.canvas,0,0),i.restore(),i.globalCompositeOperation="destination-over",i.globalAlpha=.062,i.drawImage(p.canvas,0,0),i.globalAlpha=1):i.drawImage(p.canvas,0,0),i.globalCompositeOperation="destination-over",i.drawImage(C.canvas,0,0),i.globalCompositeOperation="source-over")}let C=null;function b(T=!1){if(a)try{(T||!c)&&(c=a.k===17?{w:1440,h:896,rgba:new Uint8ClampedArray(0)}:H0(n,a,l)),M(),p||(p=Kf()),C||(C=Kf()),Y0(C,a,l,h),S(),i.clearRect(0,0,wr,Tr),E(),r.disabled=!1,o.textContent=d?"\u5728\u7EB8\u4E0A\u6765\u56DE\u8F7B\u64E6\uFF0C\u91CD\u53E0\u5904\u7740\u8272\u66F4\u6DF1\u3002":"\u53EF\u76F4\u63A5\u4FDD\u5B58\uFF0C\u4E5F\u53EF\u4EE5\u4EB2\u624B\u62D3\u4E00\u5F20\u3002"}catch(A){o.textContent="\u8FD9\u5F20\u62D3\u7247\u672A\u80FD\u663E\u5F71\uFF0C\u8BF7\u5173\u95ED\u540E\u91CD\u8BD5\u3002",r.disabled=!0,console.warn("Cannot prepare print",A)}}function M(){let T=Fn("inkColors").children;Array.from(T).forEach((L,U)=>L.setAttribute("aria-pressed",String(U===h)));let A=Fn("inkAge").children;Array.from(A).forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.view===l))),Fn("flipPrint").setAttribute("aria-pressed",String(u)),Fn("inkAge").hidden=!a?.young,s.textContent=d?"\u4E00\u952E\u62D3\u6EE1":"\u4EB2\u624B\u62D3",s.setAttribute("aria-pressed",String(d)),t.classList.toggle("dry",d)}Ho.forEach((T,A)=>{let L=document.createElement("button"),U=document.createElement("i");U.style.backgroundColor=["#2998a3","#cc5134","#e2edca"][A],L.append(U,T.label),L.onclick=()=>{h!==A&&(h=A,b())},Fn("inkColors").append(L)});for(let T of Array.from(Fn("inkAge").children))T.onclick=()=>{l!==T.dataset.view&&(l=T.dataset.view,d=!1,b(!0))};Du("flipPrint",()=>{u=!u,m=-1,b()}),Du("handPrint",()=>{d=!d,d&&(g||(g=Kf()),g.clearRect(0,0,wr,Tr),y??=TM(),x=0),M(),i.clearRect(0,0,wr,Tr),E(),o.textContent=d?"\u5728\u7EB8\u4E0A\u6765\u56DE\u8F7B\u64E6\uFF0C\u91CD\u53E0\u5904\u7740\u8272\u66F4\u6DF1\u3002":"\u6574\u5F20\u62D3\u7247\u5DF2\u663E\u5F71\u3002"});let P=(T,A=!1)=>{if(!d||!g||!y||m!==T.pointerId)return;let L=t.getBoundingClientRect(),U=(T.clientX-L.x)*(wr/2)/L.width,k=(T.clientY-L.y)*(Tr/2)/L.height,[D,O]=u?Z0(U,k):[U,k],H=2*D,G=2*O,J=T.pointerType==="pen"?86+163*T.pressure:T.pointerType==="touch"?192:146,[ne,oe]=A?[H,G]:f,ue=Math.max(1,Math.min(75,Math.ceil(Math.hypot(H-ne,G-oe)/23)));for(let Z=1;Z<=ue;Z++){let B=J*(1+.046*Math.cos(.371*x++)),z=Z/ue;g.drawImage(y,ne+(H-ne)*z-B,oe+(G-oe)*z-B,2*B,2*B)}f=[H,G],w||(w=!0,v=requestAnimationFrame(E))};return t.onpointerdown=T=>{!d||m!==-1||T.button!==0||(m=T.pointerId,t.setPointerCapture(m),P(T,!0))},t.onpointermove=T=>P(T),t.onpointerup=t.onpointercancel=t.onlostpointercapture=T=>{m===T.pointerId&&(m=-1)},Du("inkSave",()=>{if(!a||r.disabled)return;let T=a,{date:A,stage:L}=Ka(T,l),U=["\u6E38\u5149",T.common,T.code,L,Ho[h].label,A].join("-");w&&(cancelAnimationFrame(v),E()),r.disabled=!0,o.textContent="\u6B63\u5728\u88C5\u88F1\u2026",t.toBlob(k=>{if(a===T&&(r.disabled=!1),!k){a===T&&(o.textContent="\u672A\u80FD\u751F\u6210\u62D3\u7247\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002");return}let D=document.createElement("a");D.href=URL.createObjectURL(k),D.download=U+".png",document.body.append(D),D.click(),D.remove(),setTimeout(()=>URL.revokeObjectURL(D.href),6e4),a===T&&(o.textContent="\u5DF2\u751F\u6210 2160 \xD7 1440 \u50CF\u7D20\u7684\u62D3\u7247\u3002")},"image/png")}),Du("inkClose",()=>e.close()),e.onclose=()=>{if(!e.open){cancelAnimationFrame(v),m=-1,c=a=null,w=d=!1;for(let T of[g,p,C])T&&(T.canvas.width=T.canvas.height=1);g=p=C=null,y=null,t.width=t.height=1}},{open(T,A,L,U){e.open||(a=Vs(T,A,L,U),a&&(c=null,d=u=!1,l="now",r.disabled=!0,t.width=wr,t.height=Tr,Fn("inkTitle").textContent="\u6D45\u6E7E\u62D3\u5370",Fn("inkSubject").textContent=a.common+"\u3000"+a.code,t.setAttribute("aria-label",a.common+"\u7684\u62D3\u7247"),o.textContent="\u6B63\u5728\u53D6\u5F62\u2026",M(),e.showModal(),v=requestAnimationFrame(()=>{e.open&&b(!0)})))}}}var tc=["copper","blue","clown","banner","yellow","anthias","chromis","fusilier","jelly","turtle","ray","seahorse","octopus","shrimp","hermit","star","anemone","spark","hunter","school"];function Nu(n,e,t){return!Number.isInteger(t)||t<0||t>=tc.length?null:Vs(n,e.find(i=>i.k===t),null,t>=18?tc[t]:!1)}function K0(n,e,t){let i=tc.indexOf(n);if(i>=0)return Nu(e,t,i);if(!/^-?[1-9][0-9]{0,12}$/.test(n))return null;let s=Number(n),r=t.find(o=>(e?.life?.fish[o.id]?.uid??o.id)===s);return Vs(e,r,r?null:{type:"young",id:s},!1)}function Ze(n,e,t,i,s,r,o,a){return{title:n,caption:e,x:t,y:i,z:s,yaw:r,pitch:o,span:a}}var EM=[.268,.285,.307,.247,.274,.302,.316,.324],AM=[.062,.064,.044,.074,.053,.029,.029,.02],CM=[["\u5BF9\u7167\u773C\u775B\u548C\u5934\u90E8\u6A59\u5E26\uFF0C\u518D\u770B\u80CC\u9CCD\u4E0A\u90A3\u679A\u6DF1\u8272\u7684\u5047\u773C\u3002","\u5047\u773C","\u80CC\u4E0A\u7684\u5706\u6591\u671D\u5411\u5C3E\u90E8\uFF0C\u524D\u65B9\u624D\u662F\u771F\u773C\u3002",-.133,.21],["\u9760\u8FD1\u80F8\u9CCD\uFF0C\u770B\u770B\u9ED1\u7EB9\u600E\u6837\u6CBF\u7740\u4F53\u4FA7\u8F6C\u6210\u4E00\u5708\u3002","\u84DD\u73AF","\u7EC6\u770B\u9ED1\u8272\u5F27\u7EBF\u56F4\u4F4F\u7684\u4E00\u5C0F\u7247\u84DD\u3002",-.04,.06],["\u4ECE\u5634\u8FB9\u6570\u5230\u5C3E\u5DF4\uFF0C\u6709\u51E0\u9053\u5E26\u9ED1\u8FB9\u7684\u767D\u7EB9\uFF1F","\u767D\u5E26","\u5BBD\u5BBD\u7684\u767D\u5E26\u7ED5\u8FC7\u80CC\u90E8\uFF0C\u8F6C\u4E2A\u89D2\u5EA6\u770B\u53E6\u4E00\u9762\u3002",.061,.025],["\u7EC6\u957F\u7684\u80CC\u9CCD\u8F6C\u5F2F\u65F6\u6BD4\u8EAB\u4F53\u6162\u534A\u62CD\u3002","\u957F\u9CCD","\u6CBF\u9ED1\u767D\u4EA4\u754C\u5F80\u4E0A\u770B\uFF0C\u9CCD\u5C16\u6B63\u5728\u5F2F\u5411\u8EAB\u540E\u3002",-.074,.339],["\u6574\u6761\u9C7C\u7684\u9EC4\u8272\u4F1A\u968F\u9CDE\u7247\u7684\u671D\u5411\u6539\u53D8\u3002","\u5C3E\u67C4","\u5C3E\u9CCD\u524D\u65B9\u6709\u4E00\u9053\u5F88\u6D45\u7684\u767D\u75D5\u3002",-.237,.004],["\u4FA7\u7740\u5149\u770B\uFF0C\u6A59\u8272\u7684\u8EAB\u4F53\u4E0A\u4F1A\u6D6E\u8D77\u4E00\u6392\u6392\u7EC6\u9CDE\u3002","\u5C3E\u9CCD","\u53C9\u5F00\u7684\u4E24\u7AEF\u6BD4\u5C3E\u9CCD\u4E2D\u90E8\u4F38\u5F97\u66F4\u8FDC\u3002",-.37,.01],["\u4ECE\u80CC\u4E0A\u5411\u4E0B\u770B\uFF0C\u518D\u8F6C\u5230\u4FA7\u9762\uFF0C\u94F6\u8272\u6162\u6162\u53D8\u6210\u84DD\u7EFF\u3002","\u9CDE\u7247","\u8F6C\u52A8\u8EAB\u4F53\uFF0C\u770B\u6BCF\u6392\u7EC6\u9CDE\u5982\u4F55\u4F9D\u6B21\u63A5\u4F4F\u4E00\u9053\u5149\u3002",-.051,.022],["\u6CBF\u7740\u80CC\u90E8\u7684\u9EC4\u8272\u4E00\u76F4\u770B\u5230\u6DF1\u53C9\u7684\u5C3E\u5DF4\u3002","\u80CC\u7EBF","\u91D1\u9EC4\u8272\u4ECE\u80CC\u90E8\u5411\u5C3E\u67C4\u5EF6\u4F38\u3002",-.124,.071]];function Qf(n,e=!1){let t=n.k;if(t<8){let[i,s,r,o,a]=CM[t];return e?[Ze("\u5168\u8EAB","\u4ECE\u4E0B\u65B9\u770B\u900F\u660E\u7684\u8179\u90E8\u3002\u7528\u751F\u957F\u5C3A\u6BD4\u8F83\u540C\u4E00\u5C3E\u9C7C\u5728\u4E0D\u540C\u9636\u6BB5\u7684\u6837\u5B50\u3002",0,0,0,-.16,.08,1.15),Ze("\u5375\u9EC4\u56CA","\u62E8\u5230\u300C\u521D\u751F\u300D\u770B\u8179\u4E0B\u7684\u5375\u9EC4\u56CA\u3002\u5F80\u540E\u62D6\u52A8\u751F\u957F\u5C3A\uFF0C\u5B83\u4F1A\u9010\u6E10\u6536\u5C0F\u3002",.115,-.062,.018,-.16,-.46,.447),Ze("\u6446\u5C3E","\u7559\u610F\u810A\u7D22\u672B\u7AEF\uFF0C\u6446\u52A8\u4F1A\u4E00\u8DEF\u4F20\u5230\u5C3E\u5C16\u3002",-.287,0,0,.23,.71,.61)]:[Ze("\u5168\u8EAB",i,0,t===3?.071:0,0,-.218,.091,t===3?1.38:1.19),Ze("\u773C\u775B","\u770B\u8679\u819C\u4E0A\u7684\u53CD\u5149\u548C\u5FAE\u5C0F\u7684\u89C6\u7EBF\u53D8\u5316\uFF0C\u518D\u7559\u610F\u5634\u8FB9\u7684\u547C\u5438\u52A8\u4F5C\u3002",EM[t],AM[t],.058,-.21,.023,.334),Ze(s,r,o,a,.015,.148,t<2?.284:-.113,t===3?.69:.484)]}switch(t){case 8:return[Ze("\u5168\u8C8C","\u7B49\u4F1E\u7F18\u6536\u8D77\uFF0C\u770B\u770B\u7EC6\u4E1D\u8FD8\u4F1A\u98D8\u591A\u4E45\u3002",0,-.173,0,.22,.346,1.442),Ze("\u4F1E\u9876","\u4ECE\u4E0A\u65B9\u627E\u56DB\u679A\u9A6C\u8E44\u5F62\u7684\u7C89\u8272\u73AF\uFF0C\u518D\u987A\u7740\u7EC6\u7EB9\u770B\u5230\u4F1E\u7F18\u3002",0,.151,0,-.23,1.52,.921),Ze("\u4F1E\u4E0B","\u4E2D\u592E\u662F\u8936\u76B1\u7684\u53E3\u8155\uFF0C\u7EC6\u957F\u7684\u89E6\u624B\u4ECE\u4F1E\u8FB9\u5782\u4E0B\u6765\u3002",0,-.079,0,.42,-.722,.91)];case 9:return[Ze("\u5168\u8C8C","\u4E00\u6B21\u524D\u80A2\u4E0B\u5212\u4E4B\u540E\uFF0C\u6D77\u9F9F\u4F1A\u6ED1\u884C\u4E00\u5C0F\u6BB5\u3002",0,0,0,-.57,.58,1.53),Ze("\u80CC\u7532","\u4ECE\u80CC\u9762\u770B\u76FE\u7247\u7684\u8F6E\u5ED3\uFF0C\u518D\u770B\u524D\u540E\u4E24\u5BF9\u9CCD\u80A2\u7684\u5927\u5C0F\u3002",-.044,.057,0,-.19,1.48,1.26),Ze("\u543B\u90E8","\u6CBF\u5599\u7684\u5F27\u7EBF\u7ED5\u8FC7\u53BB\uFF0C\u770B\u770B\u5C0F\u5C0F\u7684\u9F3B\u5B54\u3002",.411,.045,.044,-.57,.09,.389)];case 10:return[Ze("\u5168\u8C8C","\u770B\u4E24\u4FA7\u7684\u6CE2\u6D6A\u600E\u6837\u7531\u524D\u5411\u540E\u4F20\u3002",-.209,0,0,-.213,1.082,1.83),Ze("\u84DD\u70B9","\u9760\u8FD1\u80CC\u9762\uFF0C\u627E\u51FA\u84DD\u70B9\u4E4B\u95F4\u7684\u95F4\u9699\u3002",.003,.051,0,-.07,1.32,.743),Ze("\u8FCE\u9762","\u4ECE\u5934\u90E8\u5E73\u89C6\uFF0C\u8FFD\u8E2A\u4E24\u8FB9\u8D77\u4F0F\u7684\u80F8\u9CCD\u3002",.08,0,0,-1.42,.176,1.38)];case 11:return[Ze("\u5168\u8C8C","\u773C\u775B\u5F80\u4E0B\uFF0C\u8D8A\u8FC7\u62F1\u8D77\u7684\u80F8\u8179\uFF0C\u4E00\u76F4\u770B\u5230\u6253\u5377\u7684\u5C3E\u5C16\u3002",0,-.072,0,-.236,.153,1.456),Ze("\u5377\u5C3E","\u6362\u4E00\u9762\u770B\uFF0C\u5C3E\u7AEF\u548C\u90A3\u679D\u9752\u8272\u7684\u6D77\u8349\u51E0\u4E4E\u91CD\u5408\u3002",-.15,-.421,.023,.276,-.097,.417),Ze("\u80CC\u9CCD","\u80CC\u4E0A\u7684\u5C0F\u9CCD\u6247\u5F97\u5F88\u5FEB\u3002\u628A\u901F\u5EA6\u8C03\u4F4E\u518D\u770B\u3002",-.122,.103,0,.322,.136,.384)];case 12:return[Ze("\u5168\u8C8C","\u56F4\u7740\u5B83\u770B\u4E00\u5708\uFF0C\u516B\u6761\u8155\u7684\u5377\u66F2\u5404\u4E0D\u76F8\u540C\u3002",0,.027,0,.21,.217,1.49),Ze("\u5438\u76D8","\u4ECE\u4E0B\u9762\u6CBF\u7740\u4E00\u6761\u8155\u770B\u8FC7\u53BB\uFF0C\u5438\u76D8\u6210\u53CC\u6392\u5217\uFF0C\u8D8A\u9760\u8FD1\u8155\u5C16\u8D8A\u5C0F\u3002",.241,-.132,.163,-.39,-1.18,.763),Ze("\u77B3\u5B54","\u7559\u610F\u4E24\u6761\u6A2A\u7740\u7684\u6DF1\u8272\u77B3\u5B54\u3002",.084,.083,.16,-.238,.026,.493)];case 13:return[Ze("\u5168\u8C8C","\u8EAB\u4F53\u53EA\u6709\u8FD9\u4E48\u957F\uFF0C\u89E6\u987B\u5374\u80FD\u626B\u5230\u5F88\u8FDC\u3002",.24,.028,0,-.138,.313,2.075),Ze("\u89E6\u987B","\u4E00\u8FB9\u6709\u4E24\u6761\u3002\u7ED5\u5230\u5934\u90E8\u6B63\u524D\u65B9\uFF0C\u770B\u770B\u5B83\u4EEC\u5728\u54EA\u513F\u5206\u5F00\u3002",.345,.131,0,-.829,.29,.87),Ze("\u5C3E\u6247","\u51E0\u7247\u8584\u8584\u7684\u7EA2\u8272\u5C3E\u6247\u53E0\u5728\u4E00\u8D77\u3002",-.394,-.084,0,.17,1.052,.493)];case 14:return[Ze("\u5168\u8C8C","\u5148\u627E\u5230\u58F3\u53E3\uFF0C\u518D\u770B\u770B\u4ECE\u4E0B\u9762\u63A2\u51FA\u6765\u7684\u6B65\u8DB3\u3002",.027,.05,0,-.53,.251,1.323),Ze("\u87BA\u58F3","\u987A\u7740\u87BA\u65CB\uFF0C\u4ECE\u58F3\u9876\u8F6C\u5230\u5916\u7F18\u3002",-.129,.072,.189,.246,.317,.876),Ze("\u53CC\u87AF","\u4ECE\u6B63\u524D\u65B9\u770B\uFF0C\u4E00\u5BF9\u87AF\u4F38\u5728\u773C\u775B\u4E0B\u65B9\u3002",.327,-.048,0,-1.38,.045,.759)];case 15:return[Ze("\u5168\u8C8C","\u5148\u6570\u4E94\u6761\u8155\uFF0C\u518D\u770B\u770B\u8155\u5C16\u5411\u54EA\u4E2A\u65B9\u5411\u7FD8\u3002",0,0,0,.18,-.154,1.21),Ze("\u4F53\u8868","\u6D45\u8272\u7684\u5C0F\u9897\u7C92\u4E00\u76F4\u94FA\u5230\u6BCF\u4E00\u6761\u8155\u4E0A\u3002",.172,.019,.065,.223,-.241,.548),Ze("\u4FA7\u9762","\u6CBF\u7740\u4E00\u6761\u8155\u770B\u8FC7\u53BB\uFF0C\u4E2D\u95F4\u6BD4\u8155\u5C16\u539A\u5F97\u591A\u3002",0,0,0,.04,-1.307,1.225)];case 16:return[Ze("\u5168\u8C8C","\u89E6\u624B\u8DDF\u7740\u6C34\u6D41\u503E\u659C\uFF0C\u56DE\u6446\u7684\u65F6\u95F4\u53C8\u5404\u6709\u4E0D\u540C\u3002",0,.012,0,-.23,.48,1.193),Ze("\u6307\u5C16","\u4ECE\u4FA7\u9762\u770B\uFF0C\u672B\u7AEF\u4E00\u9897\u9897\u5706\u73E0\u8FCE\u7740\u6C34\u6D41\u6643\u3002",.108,.174,.167,-.232,.101,.495),Ze("\u4FEF\u671B","\u4ECE\u4E0A\u9762\u770B\u6BCF\u6839\u89E6\u624B\u7684\u95F4\u8DDD\u5982\u4F55\u53D8\u5316\u3002",0,.104,0,.182,1.501,1.13)];case 17:return[Ze("\u5355\u4F53","\u6D45\u6E7E\u91CC\u7684\u4E00\u70B9\u5FAE\u5149\uFF0C\u5728\u955C\u4E0B\u653E\u5927\u6210\u8FD9\u4E00\u9897\u3002\u8F7B\u70B9\u6C34\u9762\uFF0C\u770B\u770B\u5B83\u7684\u56DE\u5E94\u3002",.119,0,0,-.058,.094,1.117),Ze("\u7EC6\u4E1D","\u4ECE\u4E00\u4FA7\u770B\u8FC7\u53BB\uFF0C\u7EC6\u4E1D\u5411\u7740\u9760\u8FD1\u51F9\u53E3\u7684\u4E00\u70B9\u805A\u62E2\u3002",.071,-.017,.039,.184,.199,.449),Ze("\u89E6\u624B","\u8F6C\u4E00\u8F6C\uFF0C\u627E\u51FA\u51F9\u53E3\u5904\u4F38\u51FA\u7684\u89E6\u624B\u3002",.351,-.092,.017,.21,-.179,.713)];case 18:return[Ze("\u5168\u8EAB","\u770B\u91D1\u7EBF\u7A7F\u8FC7\u8138\u988A\uFF0C\u63A5\u5230\u53C9\u5F00\u7684\u5C3E\u9CCD\u3002",0,0,0,-.31,.124,1.165),Ze("\u543B\u90E8","\u8FFD\u51FB\u65F6\u5F20\u5F00\u7684\u5634\uFF0C\u5408\u4E0A\u540E\u53EA\u5269\u4E00\u6761\u7EC6\u7EBF\u3002",.352,.011,.04,-.421,.039,.364),Ze("\u91D1\u5C3E","\u4E0A\u4E0B\u4E24\u53F6\u6446\u5230\u6700\u8FDC\u7684\u4F4D\u7F6E\u540E\uFF0C\u9CCD\u5C16\u7D27\u63A5\u7740\u56DE\u5F39\u3002",-.34,.002,0,.148,.168,.603)];default:return[Ze("\u7ED3\u961F","\u56DE\u6E38\u7684\u5C0F\u9C7C\u4F1A\u9519\u5F00\u4E00\u70B9\uFF0C\u7ED9\u8EAB\u8FB9\u7684\u540C\u4F34\u7559\u51FA\u7A7A\u9699\u3002",0,0,0,-.141,.174,1.782),Ze("\u94F6\u9CDE","\u9760\u8FD1\u524D\u6392\u7684\u4E00\u5C3E\uFF0C\u4ECE\u659C\u4FA7\u9762\u627E\u6700\u4EAE\u7684\u4E00\u9053\u53CD\u5149\u3002",.426,.047,.114,-.434,.059,.498),Ze("\u4FEF\u77B0","\u770B\u9C7C\u7FA4\u600E\u6837\u524D\u540E\u9519\u5F00\uFF0C\u518D\u8F6C\u56DE\u4FA7\u9762\u3002",0,0,0,.184,1.476,1.702)]}}var{sin:Vt,cos:On,PI:nc,sqrt:ed,max:RM,exp:PM}=Math,Er=2*nc;function ku(n,e,t){let s=.31*(1-.294*(PM(-38*((e+.153)**2+.41*t*t))*RM(0,n)**2)+.012*On(5*e+3*n)+.008*Vt(4*n-8*t));return new W(s*n,s*(1+.094*n)*e,s*.907*t)}function IM(n){let e=new An,t=7748*n+746>>>0,i=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296;function s(o,a,c,l=6){e.grid(l,Math.round(l*1.5),c,(u,h)=>{let d=u*nc,p=Er*h;return[o.x+a*On(d),o.y+a*Vt(d)*Vt(p),o.z+a*Vt(d)*On(p)]})}let r=new W(.114,-.026,.031);for(let o=0;o<127;o++){let a=o*2.39996,c=2*(o+.5)/127-1,l=ed(1-c*c),u=ku(On(a)*l,Vt(a)*l,c),h=new W(On(6.4*a),Vt(1.8*o),Vt(2.86*a)).normalize(),d=48e-5+.00147*i()**3;e.grid(28,1,2,(p,g)=>{let y=r.clone().lerp(u,p);return y.addScaledVector(h,(g-.5)*d+.011*Vt(nc*p)*Vt(11*p+a)+.028*Vt(nc*p)),y.z+=.015*Vt(p*Er)*c,[...y.toArray(),p,o]})}for(let o=0;o<429;o++){let a=Er*i(),c=i()*2-1,l=ed(1-c*c),u=ku(On(a)*l,Vt(a)*l,c).multiplyScalar(.995-.76*i()**3);s(u,.00133+.00417*i()**3,o%8===0?4:3,4)}for(let o=0;o<18;o++){let a=Er*i(),c=i()*2-1,l=ed(1-c*c),u=ku(On(a)*l,Vt(a)*l,c).multiplyScalar(.37+.49*i());s(u,.009+.021*i(),5,9)}return s(r,.031,6,19),s(r,.047,5,23),e.grid(136,14,7,(o,a)=>{let c=a*Er,l=.0158*(1-o**.755)+93e-5;return[.151+.52*o,-.041-.124*o+.078*o*Vt(7*o)+On(c)*l,.017+.071*o*Vt(9*o)+Vt(c)*l]}),e.grid(126,5,8,(o,a)=>{let c=a*Er,l=.00102*(1-.8*o);return[.207+.35*o,-.039+.182*o-.044*Vt(11*o)+l*Vt(c),.035*On(10*o)+l*On(c)]}),e.grid(121,88,0,(o,a)=>{let c=o*Er,l=nc*a;return ku(On(c)*Vt(l),Vt(c)*Vt(l),On(l)).toArray()}),e.finish()}var LM=`
 attribute vec3 aux;
 varying vec3 n,p,region;
 uniform float t;
 void main(){
  region=aux;vec3 w=position;
  if(aux.x>6.5){
   float l=aux.y;
   w.y+=.09*l*l*sin(l*10.-t*2.51+7.*aux.x);
   w.z+=.12*l*l*cos(l*9.-t*2.47);
  }
  w.xy+=.006*vec2(sin(8.*w.y+2.*t),cos(7.*w.x+1.66*t));
  n=normalize(normalMatrix*normal);
  p=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);
 }`,DM=`
 varying vec3 n,p,region;
 uniform float t,start,day;
 void main(){
  vec3 N=normalize(n);
  if(N.z<.0)N=-N;
  float rim=pow(1.-abs(N.z),2.4);
  float spot=pow(max(.0,dot(N,normalize(vec3(-.23,.56,.93)))),51.);
  float wave=sin(74.*p.x+121.*p.z)*cos(161.*p.y+87.*p.z);
  float f=t-start-abs(p.x-.142)*.41;
  float wake=smoothstep(.0,.133,f)*exp(-1.714*max(f,0.));
  float spark=wake+.097+.11*(.5+.5*cos(3.*t-p.z*22.+p.x*39.));
  float u=region.y;
  vec3 cold=vec3(.28,.927,1.);
  vec3 ice=vec3(.91,1.,.916);
  vec3 sky=vec3(.055,.523,.969);
  vec3 amber=vec3(.982,.724,.303);
  int part=int(region.x+.5);
  vec3 c=mix(cold,ice,rim+.47*spot);
  float a=.31+.55*rim;
  if(part==0){
   a=.085+.653*rim+.263*spot+.115*spark+.03*wave;
   c=mix(vec3(.027,.51,.467),cold,.271+rim)+.15*spot+.069*wave;
   c+=.27*pow(.5+.5*cos(N.z*61.),3.)*rim;
  }else if(part==2){
   c=mix(ice,sky,u*.714+.14*wave);
   a=(.633-.295*u)*(.68+.22*cos(region.z*2.39996));
  }else if(part==3){
   a=.59+.2*rim+.075*wave;
   c=mix(cold,ice,spot+.18*wave);
  }else if(part==4){
   c=amber+.41*rim;
   a=.619+.12*wave+.26*spot;
  }else if(part==5){
   c+=.24*spot;
   a=.059+.56*rim+.57*spot;
  }else if(part==6){
   c=mix(amber,ice,.238+.24*wave+.46*rim);
   a=.942;
  }else{
   c=mix(ice,sky,.26+.174*wave)*(.9+.14*cos(u*676.));
   a=.519+.3*rim;
  }
  c*=.85+.15*day;
  c+=spark*(cold+.51*sky)*1.62;
  gl_FragColor=vec4(c,min(1.,a*(1.+spark+.37*wake)));
 }`;function Q0(n,e,t){let i={t:e,day:t,start:{value:-9}},s=new $e({uniforms:i,vertexShader:LM,fragmentShader:DM,transparent:!0,depthWrite:!1,side:bt});s.forceSinglePass=!0;let r=new it(IM(n),s);return r.renderOrder=300,r.frustumCulled=!1,{obj:r,move(){r.rotation.set(.069*On(e.value),.12*Vt(.913*e.value),.051*On(.81*e.value))},pulse(){i.start.value=e.value-.064},dispose(){r.geometry.dispose(),s.dispose()}}}var{sin:oi,cos:td,PI:UM}=Math;function nd(n){let e=n.profile;if(!n.young||!e||!(e.born<e.grown&&e.grown<e.mature))return;let t=e.born,i=e.grown,s=Math.max(e.mature,n.now);function r(c){return c<=.5?t+2*c*(i-t):i+2*(c-.5)*(s-i)}let o=n.now<i?.5*(n.now-t)/(i-t):.5+.5*(n.now-i)/(s-i),a=.5+.5*(e.mature-i)/(s-i);return{now:o,adult:a,moment:r,describe(c){let l=c===a?e.mature:c===o?n.now:r(c),u=l===t?"\u521D\u751F":ls(e,l),h=new Date((l+28800)*1e3),d=h.getUTCMonth()+1+" \u6708 "+h.getUTCDate()+" \u65E5",p=l===n.now?"\u5165\u955C\u65F6":l>n.now?"\u6210\u957F\u793A\u610F":"\u56DE\u770B";return{at:l,stage:u,early:l<i,text:p+" \xB7 "+d+" \xB7 "+u+" \xB7 \u76F8\u5BF9\u4F53\u957F "+Math.round(ki(e,l)*100)+"%"}}}}function NM(n,e,t){let i=n===18,s=i?[[0,0,50,0]]:[[-43,18,11,-.042],[-5,27,10.8,.065],[23,-17,13.6,.042],[-14,-11,12.6,.04],[43,4.7,15.9,-.061],[-47,-24,10,.074],[-13,-36,8.9,.08],[29,33,9.7,-.028],[-4,9,12,.013],[6,-3,10,.025],[-46,-7,10,.003],[45,-29,9.6,-.044]],r=Bs(t,s.length,2),{school:o,coords:a,swim:c,mesh:l,uniforms:u}=r;return l.instanceCount=s.length,o.scale.setScalar(.01),o.position.z=i?-.96:-.79,{obj:o,move(){let h=e.value;u.time.value=h,u.gape.value=i?.67*Math.pow(.5+.5*oi(3.64*h+.9),18):0;for(let d=0;d<s.length;d++){let[p,g,y,m]=s[d],f=d*2.39996,w=i?0:d===4?.42:1;a.setXYZW(d,p+w*3.84*oi(h+f),900-g-w*2.84*td(1.9*h-f),y,m+.064*w*oi(2*h+f)),c.setXYZW(d,.081*oi(f+1.44*h),h*(i?6.4:10.3)+f,i?1:0,i?.36:.141)}a.needsUpdate=c.needsUpdate=!0},dispose(){o.material.dispose(),l.dispose()}}}function eg(n,e,t){let{k:i,profile:s,seed:r}=n;if(i>=18)return NM(i,e,t);if(i===17)return Q0(r,e,t);let o={value:1},a=nd(n),c={k:i,L:1,seed:r,marking:r,growing:!!a,genes:s?.genes,lens:!0},l=i<8?Li(c,e,t):i===8?Oo(c,e,t):Bo(c,e,t,o),{obj:u}=l;u.frustumCulled=!1;let h=[4,4.9,5.3,3.8,4.9,6.1,7.4,7,3.22,2.72,3.139,16.4,1.81,4.21,3.2,.73,1.43,2.6][i],d=r*2*UM,p=u.material.uniforms,g=y=>y*h+.12*oi(y*1.16+d)+d;return{obj:u,move(y=n.now){let m=e.value,f=g(m),w=.097*oi(m*1.62+d);i>=9&&(w=i===12?.73+.218*oi(m*1.54):0);let v=a&&s?si(s,y):1;o.value=.68+.32*oi(2.8*m),l.pose(0,900,127,0,0,f+(1-v)*2*oi(m)+.025*td(2*m),w,.31),u.scale.setScalar(1),u.position.set(0,0,0),i<8?(os(l,s,y),a&&(p.fingerling.value=v,p.youth.value=Ds.clamp((1-ki(s,y))/.77,0,1)),p.fog.value=0):i===8?(u.rotation.set(.054*oi(1.37*m),.097*m,.059*td(1.1*m),"ZXY"),u.position.y=.029*oi(f-.51)+.012*oi(2*f)):(u.rotation.set(0,0,0),i===14&&(p.shell.value=.25))},dispose(){u.material.dispose(),i!==8&&u.geometry.dispose()}}}var tg=`
float urn(vec2 p){
  vec3 q=fract(p.xyx*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float haze(vec2 p){
  vec2 a=floor(p),d=fract(p);
  d=d*d*(3.-2.*d);
  return mix(mix(urn(a),urn(a+vec2(1,0)),d.x),mix(urn(a+vec2(0,1)),urn(a+vec2(1)),d.x),d.y);
}
float depthMap(vec2 p){
  mat2 m=mat2(.84,.55,-.55,.84);
  float a=.53*haze(p);
  a+=.27*haze(m*p*2.21+vec2(17.5,4.7));
  a+=.14*haze(m*m*p*4.5+vec2(41.1,16.6));
  a+=.06*haze(m*m*m*p*9.45);
  return a;
}
float current(vec2 x,float t){
  vec2 d=vec2(1.,-1.13)*t*.23,p=vec2(x.x*.62,x.y);
  return depthMap(p+vec2(0.,.65*haze(.7*p+d))+d)+.6*depthMap(p.yx+17.-d);
}
float caustic(vec2 p,float t){
  vec2 d=vec2(.39*t+.34*sin(t*.9),-.26*t);
  float a=current(p,t);
  float b=current(p*1.07+vec2(.4,.9)-.68*d,-t);
  float w=min(abs(a-.704),abs(b-.674));
  return .18*pow(1.-abs(a-b),4.)+.65*exp(-35.*w)+.35*exp(-20.*abs(a+b-1.56));
}
vec3 volume(vec2 uv,float t,float daylight){
  vec2 v=(uv-.5)*vec2(1.77778,1.);
  float sunPos=-.272+.31*smoothstep(1.,12.4,t)+.018*cos(.49*t);
  vec2 s=vec2(sunPos,.593)-v;
  float side=length(s*vec2(.88,1.29));
  float rays=s.x/(.27+s.y);
  float up=uv.y,ht=1.-up;
  float mottled=depthMap(v*vec2(5.,3.)+vec2(t*.026,2.52));
  float bubble=exp(-1.49*side*side);
  vec3 mid=mix(vec3(.012,.097,.195),vec3(.015,.385,.56),min(up*1.19,.86));
  mid=mix(mid,vec3(.035,.558,.632),.65*bubble+.26*(mottled-.5));
  vec3 broad=mix(vec3(.016,.105,.184),vec3(.102,.323,.475),.74*bubble);
  vec3 col=mix(broad,mid+vec3(0.,.036,.072)*mottled,daylight);

  // Shallow ripples and thin reflected caustic streaks, foreshortened.
  float fog=smoothstep(.464,.986,up);
  vec2 surface=vec2(v.x*4.81+.53*t,(up-.45)*19.68)/(.22+up);
  float wav=current(surface,t);
  float seam=caustic(surface*1.9,t);
  float rippleLight=smoothstep(.63,1.34,wav)*(.53+seam*.56);
  float water=pow(fog,2.2);
  vec3 surfaceColor=mix(vec3(.012,.142,.303),vec3(.295,.72,.816),min(.82,rippleLight));
  surfaceColor+=vec3(.762,.87,.94)*smoothstep(.91,1.4,seam)*smoothstep(.73,1.09,wav);
  col=mix(col,surfaceColor*(.38+.84*daylight),.87*water);
  vec3 sun=mix(vec3(.26,.59,.85),vec3(1.,1.,.775),daylight);
  float ripple=1.+water*(.7*(wav-.57)+1.09*rippleLight-.44);
  col+=sun*(.13+.29*daylight)*ripple*exp(-8.7*side*side);
  col+=sun*(.66+1.18*daylight)*ripple*exp(-57.*side*side);
  float f=depthMap(vec2(rays*6.75+.23*t,.15*t+.75));
  float g=depthMap(vec2(rays*26.2-.087*t,.17*t+.34));
  float f2=haze(vec2(rays*128.1-.49*t,.12*t));
  float shaft=(smoothstep(.368,.83,f)*(.5+g)+.47*smoothstep(.68,.92,g)*f2);
  col+=mix(vec3(.088,.231,.295),vec3(.289,.349,.245),daylight)
    *(shaft+.09*smoothstep(.74,.96,f2))*exp(-1.96*side)*(.69+.68*daylight);
  col*=1.-.27*ht*ht;
  col+=.012*(urn(gl_FragCoord.xy)-.5);
  return col;
}`;function ng(n,e,t){let i=new wn,s=new lr,r={value:new We},o={value:0},a={value:new We},c={value:1},l=new $e({uniforms:{tick:e,sun:t,texel:r,tint:o,direction:a},depthWrite:!1,depthTest:!1,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
   uniform float tick,sun,tint;
   uniform vec2 texel,direction;
   `+tg.replace("vec2(1.77778,1.)","vec2(texel.x/texel.y,1.)")+`
   void main(){
     vec2 uv=gl_FragCoord.xy/texel;
     vec2 view=uv;
     view.x+=.12*sin(direction.x);
     view.y+=.068*sin(direction.y);
     vec3 light=volume(view,tick*.665+6.,sun);
     light*=vec3(.94,1.,1.);
     light+=vec3(.014,.031,.034)*max(.0,uv.y-.1);
     light*=1.-.195*(1.-smoothstep(.36,.95,uv.y));
     vec3 moon=vec3(.008,.011,.058)+light*vec3(.56,.61,.956)+vec3(.052,.039,.023)*smoothstep(.72,.98,uv.y);
     float beam=smoothstep(.18,.86,light.g);
     vec3 amber=vec3(.008,.038,.086)+light*vec3(.83,.81,.63)+vec3(.69,.27,.063)*beam;
     light=mix(light,moon,max(0.,-tint));
     light=mix(light,amber,max(0.,tint));
     float low=1.-smoothstep(-.23,.44,uv.y);
     light*=1.-.28*low-.49*dot(uv-.5,uv-.5);
     gl_FragColor=vec4(light,1.);
   }`}),u=new it(new Tn(2,2),l);u.frustumCulled=!1,i.add(u);let h=134468,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,p=722,g=new Pt().setAttribute("position",new rt(Array.from({length:p*3},d),3)),y=new $e({uniforms:{tick:e,tint:o,grain:c,direction:a},transparent:!0,depthWrite:!1,depthTest:!1,blending:is,vertexShader:`
   uniform float tick,tint,grain;
   uniform vec2 direction;
   varying vec3 lum;
   varying float soft;
   void main(){
    vec3 a=position;
    float depth=a.z*a.z;
    float p=283.*a.y;
    float speed=.32+.46*depth+.22*cos(6.*a.x);
    vec2 m=vec2(-.029*speed,.047*speed)*tick
     +.014*vec2(sin(1.27*tick+p),cos(1.61*tick+5.*p));
    m+=depth*vec2(.031*sin(direction.x),-.054*sin(direction.y));
    vec2 p2=fract(a.xy+m)*2.18-1.09;
    gl_Position=vec4(p2,0.,1.);
    soft=smoothstep(.928,.995,a.z);
    gl_PointSize=clamp(grain*(1.4+depth*2.075+soft*24.),1.36,58.);
    float life=.5+.5*sin(tick*(1.39+.74*a.y)+p+1.9*sin(4.*a.x));
    float amp=(.122+.65*pow(life,4.))*(1.-.89*soft);
    lum=amp*mix(vec3(.58,.917,1.),vec3(1.,.819,.46),.19*step(.75,a.x)+.69*max(tint,0.));
   }`,fragmentShader:`
   varying vec3 lum;
   varying float soft;
   void main(){
     float d=length(gl_PointCoord-.5)*2.;
     float a=mix(1.-smoothstep(.04,.93,d),.64*(1.-smoothstep(.18,.96,d))+.41*exp(-121.*(d-.68)*(d-.68)),soft);
     gl_FragColor=vec4(lum,a);
   }`}),m=new yi(g,y);m.frustumCulled=!1,m.renderOrder=21;let f=new rn(1,1,{depthBuffer:!1,stencilBuffer:!1}),w=new $e({uniforms:{water:{value:f.texture}},depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 st; uniform sampler2D water; void main(){gl_FragColor=texture2D(water,st);}"}),v=new it(u.geometry,w);v.frustumCulled=!1,v.renderOrder=-990;let x=-100,_=new We(1/0,1/0),S=NaN;return{plankton:m,sky:v,paint(E,C,b,M,P,T=!1){let A=Math.min(1,Math.sqrt(484e3/(E*C))),L=T?E:Math.max(1,Math.round(E*A)),U=T?C:Math.max(1,Math.round(C*A));if(a.value.set(b,M),c.value=Math.max(.8,Math.min(E,C*1.4)/935),!T&&f.width===L&&f.height===U&&Math.abs(x-e.value)<.033&&S===P&&_.distanceToSquared(a.value)<9e-4)return;r.value.set(L,U),f.setSize(L,U),o.value=P;let k=n.getRenderTarget();try{n.setRenderTarget(f),n.render(i,s)}finally{n.setRenderTarget(k)}_.copy(a.value),S=P,x=e.value},dispose(){f.dispose(),g.dispose(),w.dispose(),y.dispose(),u.geometry.dispose(),l.dispose()}}}var{min:Fu,max:us,sin:rg,cos:kM,tan:FM,PI:OM,atan2:BM,sqrt:zM}=Math,ig=Ds.clamp,sg=()=>({x:0,y:0,z:0,yaw:0,pitch:0,span:1}),VM=(n,e)=>BM(rg(e-n),kM(e-n));function HM(n,e,t,i,s){let r=e<t*.87,o=t<490,a=o?0:r?.05:.021,c=o?.095:r?s?us(.204,186/t):.144:.095,l=o?.205:r?us(.205,150/t):.208,u=e/t,h=n===3?1.1:n<5?1.34:n<8||n===18?1.68:n===19?1.297:n===13?1.57:1.015;n===17&&(h=1.197),h=1+(h-1)*(1-.46*Math.abs(rg(i.pitch)));let d=i.span/Fu((1-c-l)*h,(1-2*a)*u);return{size:d,cy:.5*(l-c)*d}}function og(n){let e=new wn,t=new gn,i=new gn,s=new mn(34,1,.02,32),r=2.76;s.position.z=r,e.add(t),t.add(i);let o={value:1},a={value:0},c={value:1},l=ng(n,a,o);e.add(l.sky,l.plankton);let u,h,d,p=0,g=0,y=sg(),m=sg(),f=new We,w=0,v=!0,x=-1,_=-1,S=A=>{Object.assign(y,A)},E=()=>Math.log2(y.span);function C(A){let L=(k,D)=>k+(D-k)*A;m.x=L(m.x,y.x),m.y=L(m.y,y.y),m.z=L(m.z,y.z),m.pitch=L(m.pitch,y.pitch),m.yaw+=VM(m.yaw,y.yaw)*A,m.span=2**L(Math.log2(m.span),E()),g=L(g,p);let U=h.k===8?.354:h.k===17?.473:.736;o.value=U-(U-.131)*us(-g,0)+(.71-U)*us(g,0),c.value=1-.48*us(0,-g)-.08*us(0,g),u.move(d),i.position.set(-m.x,-m.y,-m.z),t.rotation.set(m.pitch,m.yaw,0,"XYZ")}function b(A,L,U=!1){let{size:k,cy:D}=HM(h.k,A,L,m,h.young),O=U?k*(A<L?.98:.89):k;t.position.y=U?0:D,s.aspect=A/L,s.zoom=r*2*FM(s.fov*OM/360)/O,s.updateProjectionMatrix(),l.paint(A,L,m.yaw,m.pitch,g,U)}function M(A){d=A,v=!0}function P(){u&&(i.remove(u.obj),u.dispose(),u=null)}function T(){n.getDrawingBufferSize(f);let A=Fu(3e3,n.capabilities.maxTextureSize),L=Fu(A/us(f.x,f.y),zM(455e4/(f.x*f.y))),U=us(1,Math.round(f.x*L)),k=us(1,Math.round(f.y*L)),D=new rn(U,k,{samples:Fu(2,n.capabilities.maxSamples)}),O=n.getRenderTarget(),H=new Uint8Array(4*U*k);try{C(0),b(U,k,!0),n.setRenderTarget(D),n.render(e,s),n.readRenderTargetPixels(D,0,0,U,k,H)}finally{n.setRenderTarget(O),D.dispose(),v=!0}let G=document.createElement("canvas");G.width=U,G.height=k;let J=G.getContext("2d"),ne=J.createImageData(U,k),oe=4*U;for(let ue=0;ue<k;ue++)ne.data.set(H.subarray(ue*oe,(ue+1)*oe),(k-1-ue)*oe);return J.putImageData(ne,0,0),G}return{subject(A,L){P(),h=A,u=eg(A,a,c),i.add(u.obj),S(L),Object.assign(m,L),M(A.now),w=0},setAge:M,photograph:T,pulse(){u?.pulse?.(),v=!0},move(A,L){y.yaw+=A,y.pitch=ig(y.pitch+L,-1.571,1.571),w=0},zoom(A){A>0&&Number.isFinite(A)&&(y.span=ig(y.span/A,.168,3)),w=0},view(A,L=!1){S(A),w=0,L&&Object.assign(m,A)},tone(A){p=A,w=0},draw(A,L){u&&(n.getDrawingBufferSize(f),f.x>0&&f.y>0&&(!v&&L===0&&w>=.71&&x===f.x&&_===f.y||(x=f.x,_=f.y,w+=A,a.value+=A*L,C(w>=.71?1:1-Math.exp(-A*11.51)),b(f.x,f.y),n.render(e,s),v=!1)))},dispose(){P(),e.background=null,l.dispose()}}}var tn=n=>document.getElementById("dive"+n),un=n=>tn(n),ag=n=>String(n).padStart(2,"0");function cg(n,e,t,i){let s=tn(""),r=tn("Glass"),o=tn("Select"),a=tn("Dial"),c=Array.from(tn("Focus").querySelectorAll("button")),l=matchMedia("(prefers-reduced-motion: reduce)"),u=[1,.5,.25,.1],h=new Map,d=tn("Notice"),p,g,y=null,m,f=[],w=[],v=0,x=0,_=0,S=0,E=!1,C=!1,b,M=!1,P=!1;function T(Z){d.textContent=Z,d.hidden=!1,clearTimeout(p),p=setTimeout(()=>{d.hidden=!0},2450)}function A(Z,B=!1){v=Z;let z=f[v];c.forEach((K,re)=>{K.textContent=f[re].title,K.setAttribute("aria-pressed",String(v===re))}),tn("Story").textContent=z.caption,g?.view(z,B||l.matches)}function L(Z,B=!1){if(!b)return;a.value=String(Math.round(1e4*Z));let z=Z===b.now,K=Z,re=b.describe(K);tn("AgeText").textContent=re.text,a.setAttribute("aria-valuetext",re.text);for(let[se,ee]of[["Born",K===0],["Now",z],["Adult",K===b.adult]])tn(se).setAttribute("aria-pressed",String(ee));g?.setAge(re.at),(M!==re.early||B)&&(M=re.early,f=Qf(m,M),A(0,B))}function U(Z){x=(Z+w.length)%w.length,m=w[x],b=nd(m),M=!!b&&b.now<.5,f=Qf(m,M),g.subject(m,f[0]),o.value=String(x),tn("Code").textContent=ag(1+x)+" / "+ag(w.length),tn("Title").textContent=m.common,tn("Latin").textContent=m.latin,tn("Profile").textContent=m.k===17?"\u5355\u4F53\u653E\u5927\u793A\u610F":m.k>=18?m.code:m.code+"\u3000"+(m.profile?"\u7B2C "+m.profile.generation+" \u4EE3"+(b?" \xB7 \u5165\u955C\u65F6\u4E3A":" \xB7 ")+m.stage:m.stage),tn("Age").hidden=!b,b?(a.style.setProperty("--then",100*b.now+"%"),L(b.now,!0)):A(0,!0)}function k(Z){E=Z;let B=un("Freeze");B.setAttribute("aria-label",Z?"\u7EE7\u7EED\u52A8\u4F5C":"\u6682\u505C\u52A8\u4F5C"),B.title=B.getAttribute("aria-label"),B.querySelector("path").setAttribute("d",Z?"M7 4v16l12-8Z":"M8 5v14M16 5v14")}function D(Z){S=Z%3;let B=["\u65E5\u5149","\u6708\u591C","\u7425\u73C0"][S],z=tn("Moon");z.querySelector("span").textContent=B,z.title="\u5F53\u524D\u5149\u7EBF \xB7 "+B+"\uFF0C\u70B9\u51FB\u5207\u6362",z.dataset.light=String(S),g?.tone([0,-1,1][S])}function O(Z){_=Z%u.length,tn("Rate").textContent=u[_]+"\xD7",tn("Rate").title="\u52A8\u4F5C\u901F\u5EA6 \xB7 "+u[_]+"\xD7"}function H(Z){C=Z,s.classList.toggle("clean",C),tn("Clean").setAttribute("aria-pressed",String(C)),r.focus({preventScroll:!0}),Z?T("\u8F7B\u70B9\u4EFB\u610F\u5904\uFF0C\u6062\u590D\u6309\u94AE"):d.hidden=!0}function G(Z){if(!Z||s.open)return;y=document.activeElement instanceof HTMLElement?document.activeElement:null,g?.dispose(),g=og(n);let B=t(),z=e(),K=z.life.young.some(re=>re.id===Z.id);w=tc.map((re,se)=>se===Z.k&&!K?Z:Nu(z,B,se)).filter(re=>!!re);for(let re of z.life.young){let se=re.id===Z.id?Z:Vs(z,null,{type:"young",id:re.id},!1);se&&w.push(se)}o.replaceChildren(...w.map((re,se)=>{let ee=document.createElement("option");return ee.textContent=re.common+(re.profile?"\u3000"+re.code+" \xB7 "+re.stage:""),ee.value=String(se),ee})),U(w.indexOf(Z)),k(l.matches),O(0),D(Z.k===17?1:0),J(!0),s.showModal(),H(!1)}function J(Z){document.body.classList.toggle("diving",Z)}function ne(){s.open||(clearTimeout(p),d.hidden=!0,h.clear(),g?.dispose(),g=void 0,w=[],J(!1),i(),y&&y!==document.body&&y.isConnected&&y.getClientRects().length?y.focus({preventScroll:!0}):document.querySelector("#album")?.focus({preventScroll:!0}),y=null)}s.onclose=ne,s.addEventListener("cancel",Z=>{C&&(Z.preventDefault(),H(!1))}),un("Exit").onclick=()=>s.close(),un("Clean").onclick=()=>H(!C),un("Prev").onclick=()=>U(x-1),un("Next").onclick=()=>U(x+1),o.onchange=()=>U(Number(o.value)),c.forEach((Z,B)=>Z.onclick=()=>A(B)),un("Freeze").onclick=()=>k(!E),un("Rate").onclick=()=>{O(_+1),k(!1)},un("Moon").onclick=()=>D(S+1),un("In").onclick=()=>g?.zoom(1.4),un("Out").onclick=()=>g?.zoom(1/1.4),un("Reset").onclick=()=>A(v),a.oninput=()=>L(Number(a.value)/1e4),un("Born").onclick=()=>L(0),un("Now").onclick=()=>{b&&L(b.now)},un("Adult").onclick=()=>{b&&L(b.adult)},un("Launch").onclick=()=>G(Nu(e(),t(),8)),un("Photo").onclick=()=>{if(!g||P)return;let Z=m.common+"-"+m.code.replace("#",""),B=g;P=un("Photo").disabled=!0;let z=()=>{P=un("Photo").disabled=!1};try{let K=g.photograph(),re=K.width+" \xD7 "+K.height;K.toBlob(se=>{if(z(),K.width=K.height=1,g!==B)return;if(!se){T("\u7167\u7247\u672A\u751F\u6210\uFF0C\u8BF7\u91CD\u8BD5");return}let ee=document.createElement("a");ee.href=URL.createObjectURL(se),ee.download="\u6E38\u5149-\u6F5C\u955C-"+Z+".png",document.body.appendChild(ee),ee.click(),ee.remove(),setTimeout(()=>URL.revokeObjectURL(ee.href),6e4),T("\u5DF2\u62CD\u4E0B\u3000"+re)},"image/png")}catch{z(),T("\u7167\u7247\u672A\u751F\u6210\uFF0C\u8BF7\u8BD5\u8BD5\u8F83\u4F4E\u753B\u8D28\u6216\u6362\u4E2A\u6D4F\u89C8\u5668")}};let oe=0,ue=()=>{let[Z,B]=h.values();return Math.hypot(Z.x-B.x,Z.y-B.y)};return r.onpointerdown=Z=>{Z.button!==0||h.size>=2||(r.setPointerCapture(Z.pointerId),h.set(Z.pointerId,{x:Z.clientX,y:Z.clientY}),oe=h.size===1?0:9)},r.onpointermove=Z=>{let B=h.get(Z.pointerId);if(!B||!g)return;let z=h.size>1?ue():0,K=Z.clientX-B.x,re=Z.clientY-B.y;if(B.x+=K,B.y+=re,oe+=Math.hypot(K,re),h.size>1){z>4&&g.zoom(ue()/z);return}let se=Math.PI/Math.max(215,Math.min(472,innerWidth*.74,innerHeight*.7));g.move(K*se,re*se)},r.onpointerup=Z=>{!h.delete(Z.pointerId)||oe>=6||(C?H(!1):m.k===17&&(E?T("\u5DF2\u6682\u505C \xB7 \u6062\u590D\u52A8\u4F5C\u540E\u518D\u8F7B\u70B9"):g?.pulse()))},r.onlostpointercapture=r.onpointercancel=Z=>{h.delete(Z.pointerId)},r.ondblclick=()=>A(v),r.addEventListener("wheel",Z=>{Z.preventDefault(),g?.zoom(Math.exp(-.00194*Z.deltaY*(Z.deltaMode===1?14:1)))},{passive:!1}),s.addEventListener("keydown",Z=>{if(Z.stopPropagation(),Z.metaKey||Z.altKey||Z.ctrlKey||Z.target===o||Z.target===a)return;let B=Z.key.toLowerCase();if(B==="h"){H(!C);return}if(!(B===" "&&Z.target instanceof HTMLButtonElement)){if(B===" ")k(!E);else if(B==="arrowleft")g?.move(-.25,0);else if(B==="arrowright")g?.move(.25,0);else if(B==="arrowup")g?.move(0,-.197);else if(B==="arrowdown")g?.move(0,.197);else if(B==="="||B==="+")g?.zoom(1.27);else if(B==="-")g?.zoom(1/1.27);else if(B==="0")A(0);else return;Z.preventDefault()}}),{get active(){return s.open},open(Z,B,z){G(Vs(e(),Z,B,z))},launch(Z){let B=K0(Z,e(),t());return B&&G(B),!!B},draw(Z){g?.draw(Z,E?0:u[_])}}}function lg(n){let e=new Map,t=240,i=132,s=new Uint8Array(t*i*4),r=new wn,o=new ni(-.64,.64,.352,-.352,.1,2500);o.position.z=1500;let a=document.createElement("canvas");a.width=t,a.height=i;let c=a.getContext("2d"),l=c.createImageData(t,i);return(u,h,d=!1,p=u.genes,g)=>{let y=d&&g!=null&&u.grown>u.born&&u.mature>u.grown,m=y?si(u,g):1,f=y?Math.min(1,Math.max(0,(1-ki(u,g))/.77)):d?.74:0,w=m<1,v=[u.k,u.uid??u.id,h,Math.round(400*f),Math.round(400*m),p?.hue,p?.density,p?.build,p?.rare].join("/");if(e.has(v))return e.get(v);let x=new rn(t,i,{samples:2}),_=Li({k:u.k,L:1,seed:h,marking:h,genes:p,growing:w},{value:1.1},{value:1}),S=n.getRenderTarget(),E=n.getClearColor(new nt),C=n.getClearAlpha();try{_.pose(0,900,127,0,0,.32,0,.23),_.obj.material.uniforms.youth.value=f,w&&(_.obj.material.uniforms.fingerling.value=m),_.obj.position.y=u.k===3?-.08:0,_.obj.scale.setScalar((u.k===3?.88:1.04)/(1+.18*Math.max(0,(p?.build??.5)-.5))),r.add(_.obj),n.setRenderTarget(x),n.setClearColor(0,0),n.render(r,o),n.readRenderTargetPixels(x,0,0,t,i,s);for(let M=0;M<i;M++)l.data.set(s.subarray(4*t*M,4*t*(M+1)),(i-1-M)*t*4);c.putImageData(l,0,0);let b=a.toDataURL();return e.size>=64&&e.delete(e.keys().next().value),e.set(v,b),b}finally{r.remove(_.obj),_.obj.material.dispose(),n.setRenderTarget(S),n.setClearColor(E,C),x.dispose()}}}var{sin:ug,cos:hg,max:fg,min:Ou,hypot:QA}=Math,Bu=18,dg=[18,29,48],GM=[1,3,5,14,16,17,37,53];function zu(n,e,t){return t===2||t===1&&e<29||t===0&&(n.k<=7?GM.includes(n.id):[93,96,97,98,99,100,101,102,104,106].includes(n.id))}function pg(n,e,t){let i=fg(0,(t-n.start)/15),s=e*2.39996+n.serial*1.07,r=Math.sqrt(e+.9)*(4.4+Ou(i,5)*2.1),o=Ou(1567,fg(33,n.x+hg(s)*r+ug(i*.66+e)*Ou(17,i))),a=Ou(743,n.y-14+i*(6.3+e%5*.57))+ug(s)*r*.64;return{x:o,y:a,z:96+38*hg(s*3.1)}}function mg(n,e,t){let i=new Pt,s=500,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new jt(r,3).setUsage(pr),c=new jt(o,3).setUsage(pr);i.setAttribute("position",a),i.setAttribute("stylePt",c);let l=new $e({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{px:t},vertexShader:`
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
 }`}),u=new yi(i,l);return u.frustumCulled=!1,u.renderOrder=2100,n.add(u),(h,d,p,g,y)=>{let m=0,f=(v,x,_,S,E)=>{m>=s||(a.setXYZ(m,v,900-x,366),c.setXYZ(m++,_,S,E))},w=h/15;for(let v of d){let x=Math.max(0,(h-v.start)/15);if(!(h>=v.expires)){if(v.type==="feed")for(let _=0;_<Bu;_++){let S=v.bites.find(b=>b.i===_);if(S&&h>=S.at)continue;let{x:E,y:C}=pg(v,_,h);f(E,C,5+_%4,1,Math.min(1,(v.expires-h)/18))}else if(x<1.6)for(let _=0;_<3;_++){let S=(x-.185*_)/1.13;S>=0&&S<1&&f(v.x,v.y,16+168*S,2,.65*(1-S))}if(v.type==="tap"&&x<3.36)for(let _=0;_<(y?28:63);_++){let S=_*2.39996,E=(1-Math.exp(-x*2.9))*(37+89*(_%13)/13);f(v.x+E*Math.cos(S),v.y+E*Math.sin(S)-x*9,12+18*(_%7)/7,0,(.35+e.value)*Math.max(0,1-x*.3))}}}e.value>.01&&p.forEach(({obj:v},x)=>{if(!v.visible)return;let _=g[x].k;if(_===17)for(let S=0;S<(y?29:70);S++){let E=S*2.4+w*.03,C=12+Math.sqrt(S)*11;f(v.position.x+C*Math.cos(E)+12*Math.sin(w+S),900-v.position.y+.58*C*Math.sin(E),10+S%23,0,e.value*(.56+.42*Math.sin(w*1.74+S)))}else if((_<5||_===9||_===10)&&(!y||_>4))for(let S=0;S<8;S++){let E=(w*.56+S*.125)%1,C=v.scale.x*(.34+.6*E);f(v.position.x-C*Math.cos(v.rotation.y),900-v.position.y+Math.sin(S*2.4+w)*E*26,9+S%7,0,e.value*.68*(1-E))}}),i.setDrawRange(0,m),u.visible=m>0,m&&(c.needsUpdate=!0,a.needsUpdate=!0)}}function gg(n,e,t){let s=new Tn(1,1),r=new kn(new Float32Array(52),1);s.setAttribute("strength",r);let o=new ts(s,new $e({transparent:!0,depthWrite:!1,uniforms:{daylight:t},vertexShader:`attribute float strength;varying vec2 v;varying float alpha;
 void main(){v=uv;alpha=strength;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;varying float alpha;uniform float daylight;
 void main(){vec2 d=2.*v-1.;float k=max(0.,1.-dot(d,d));gl_FragColor=vec4(.003,.048,.09,alpha*k*k*daylight);}`}),52);o.frustumCulled=!1,o.renderOrder=-50,n.add(o);let a=new dt;return(c,l,u)=>{let h=0;c.forEach(({obj:d},p)=>{let g=l[p].k;if(!d.visible||g===8||g===11||g===13||g===17||h>=52)return;let{x:y,y:m,z:f}=d.position,w=d.scale.x;if(g>=12)a.makeScale(w*1.44,w*(g===15?.69:.44),1).setPosition(y,m-w*(g===15?.063:.212),-578),r.setX(h,.58);else{if(u===0&&g<9||u===1&&g>=5&&g<8)return;let v=Math.min(207,Math.max(39,114-.33*f)),x=Math.max(0,m-v),_=Math.min(1,x/600),S=y+(y-527)*22e-5*x;if(S<400||S>1260||x>692)return;let E=Math.max(0,Math.min(1,(S-400)/200,(1260-S)/200)),C=w*(1.44+.93*_);a.makeScale(C*(.55+.45*Math.abs(Math.cos(d.rotation.y))),w*((g===10?.76:.31)+.43*_),1),a.setPosition(S,Math.min(v,m-w*.14),-579),r.setX(h,E*(.29-.225*_))}o.setMatrixAt(h++,a)}),o.count=h,o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0}}var Fi=null;function xg(n){try{Fi??=new AudioContext,Fi.state==="suspended"&&Fi.resume().catch(()=>{});let e=Fi.createBufferSource(),t=Fi.sampleRate,i=Fi.createBuffer(1,Math.ceil(t*.32),t),s=i.getChannelData(0),r=1+Math.random()*.036-.018,o=0;for(let a=0;a<s.length;a++){let c=a/t,l=c*6.2831853*r,u=Math.random()*2-1,h=.29*Math.sin(l*932)*Math.exp(-26*c)+.104*Math.sin(l*1666)*Math.exp(-36*c)+.045*Math.sin(l*2827)*Math.exp(-59*c),d=.183*Math.sin(l*294)*Math.exp(-45*c)+.177*Math.sin(l*513)*Math.exp(-25*c);s[a]=(h+d+.124*(u-o)*Math.exp(-325*c))*Math.min(1,c*2900),o=u}if(e.buffer=i,Fi.createStereoPanner){let a=Fi.createStereoPanner();a.pan.value=Math.max(-.67,Math.min(.67,n)),e.connect(a),a.connect(Fi.destination)}else e.connect(Fi.destination);return e.start(),!0}catch{return!1}}function vg(n){let e=u=>document.getElementById(u),t=e("linkStats"),i=e("settings"),s=(u,h)=>{let d=e("link"+u);d.textContent!==h&&(d.textContent=h)},r=0,o=null,a=u=>Math.round(u)+" \u6BEB\u79D2";async function c(){let u=new AbortController;o=u;let h=performance.now(),d=setTimeout(()=>u.abort(),3e3);r=h+5e3;try{let p=await fetch("./ping?at="+Math.floor(h),{cache:"no-store",signal:u.signal});o===u&&s("Rtt",p.status===204?a(performance.now()-h):"\u65E0\u6CD5\u6D4B\u91CF")}catch{o===u&&s("Rtt","\u672A\u54CD\u5E94")}finally{clearTimeout(d),o===u&&(o=null)}}function l(){let u=!i.hidden&&!document.hidden;if((!u||!t.open)&&(o&&(o.abort(),o=null),r=0,!u))return;let h=n(),d=performance.now(),p=h.lastArrival<0?0:d-h.lastArrival;s("Brief",h.lastArrival<0?"\u8FDE\u63A5\u4E2D":p>700?"\u7B49\u5F85\u6570\u636E":h.predicted?"\u9884\u6D4B\u6E38\u52A8":h.delay>185?"\u7F13\u51B2\u8C03\u8282\u4E2D":"\u5B9E\u65F6\u64AD\u653E"),t.open&&(s("Buffer",a(h.delay)),s("Max",a(Math.max(h.longestGap,p))),s("Gaps",h.gaps+" \u6B21"),s("Coast",h.predictions+" \u6B21"),s("Stops",h.freezes+" \u6B21"),s("Draw",h.slowFrames+" \u6B21"),!o&&d>=r&&c())}t.addEventListener("toggle",l),document.addEventListener("visibilitychange",l),new MutationObserver(l).observe(i,{attributes:!0,attributeFilter:["hidden"]}),setInterval(l,1e3)}var WM=[20,30,45,60],sd=[20,60,60],rd=(n,e)=>WM.includes(e)?e:sd[n];function bg(n,e,t){let i=1e3/t;return n<e-1?0:(n-e>=i?n:e)+i}var id=2*Math.PI,Vu=(n,e)=>e+id*Math.round((n-e)/id),Ar=(n,e,t)=>Math.max(e,Math.min(n,t)),yg=(n,e)=>n*e<=0?0:2*n*e/(n+e),ic=152,XM=460,_g=340,qM=240,YM=[22,60,-409],ZM=[1578,850,360],Go=class{constructor(e=1e3/15){mt(this,"frames",[]);mt(this,"step");mt(this,"delay",ic);mt(this,"target",ic);mt(this,"lastArrival",-1);mt(this,"holdUntil",0);mt(this,"lastDraw",-1);mt(this,"predicted",!1);mt(this,"predictions",0);mt(this,"longestGap",0);mt(this,"gaps",0);mt(this,"freezes",0);mt(this,"slowFrames",0);mt(this,"frozenSince",-1);mt(this,"frozen",!1);mt(this,"lateTicks",0);mt(this,"cursor",-1/0);mt(this,"correcting",-1/0);mt(this,"extrapolatedFrom",-1);mt(this,"output",new Float64Array(0));mt(this,"velocity",new Float64Array(0));mt(this,"error",new Float64Array(0));this.step=e}widen(e,t){e<ic-22||(this.target=Math.max(this.target,Math.min(XM,e+23)),this.holdUntil=t+6e3)}push(e,t){let i=this.frames,s=i.at(-1),r=t;if(s){let o=e[0]-s.packet[0];if(o<=0||e.length!==s.packet.length)return;let a=t-this.lastArrival;this.longestGap=Math.max(a,this.longestGap),a>150&&this.gaps++,this.widen(a,t);let c=s.at+this.step*o;if(Math.abs(c-t)>1150||o>10)i.length=0;else{let l=t-c;this.lateTicks=l>55&&a>this.step*.55?this.lateTicks+1:0,this.lateTicks>=3&&this.widen(l+this.step,t);let u=l>55?this.lateTicks>=3?this.step*.05:0:1;r=c+Ar(l*.035,-this.step*.033,u);for(let h=1;h<e.length;h+=8){e[h+3]=Vu(s.packet[h+3],e[h+3]);let d=Vu(s.packet[h+5],e[h+5]);e[h+5]=o>1&&d<s.packet[h+5]-.2?d+id:d}}}i.length||(this.lastDraw=-1,this.delay=this.target=ic,this.predicted=!1,this.cursor=-1/0,this.lateTicks=0,this.frozenSince=-1,this.frozen=!1,this.correcting=-1/0,this.output=new Float64Array(e.length),this.velocity=new Float64Array(e.length),this.error=new Float64Array(e.length)),this.lastArrival=t,i.push({at:r,packet:e}),i.length>24&&i.shift()}read(e,t=60){let i=this.frames,s=i.at(-1),r=this.lastDraw<0?0:Math.max(0,e-this.lastDraw);r>Math.max(50,1800/t)&&this.slowFrames++,this.lastDraw=e;let o=e-this.lastArrival;this.widen(o,e),e>this.holdUntil&&(this.target=Math.max(ic,this.target-r*.012)),this.delay+=Ar(this.target-this.delay,-r*.03,r*.11);let a=this.cursor===-1/0?1/0:this.cursor+r*1.08,c=this.cursor=Math.min(e-this.delay,s.at+_g,a);for(;i.length>3&&c>=i[2].at;)i.shift();let l=i.length>=3&&c>=i[1].at?1:0,u=i[l],h=i[l+1]??u,d=Math.max(1,h.at-u.at),p=u.packet,g=h.packet,y=i[l-1],m=i[l+2],f=Math.max(0,c-h.at),w=u!==h&&f>0,v=Ar((c-u.at)/d,0,1),x=v*(1-v)*(1-v),_=v*v*(v-1),S=y?d/(u.at-y.at):0,E=m?d/(m.at-h.at):0,C=this.output;w&&!this.predicted&&this.predictions++;let b=this.predicted&&(!w||this.extrapolatedFrom!==g[0]);this.extrapolatedFrom=g[0],b&&(this.correcting=e),this.predicted=w;let M=Ar((e-this.correcting)/qM,0,1),P=1-M*M*(3-2*M),T=f/d,A=T*(1-.21*f/_g),L=C[0];C[0]=Math.max(L,p[0]+(g[0]-p[0])*(v+T)),r&&C[0]===L&&e-this.frames[0].at>this.delay?(this.frozenSince<0&&(this.frozenSince=e-r),!this.frozen&&e-this.frozenSince>=100&&(this.freezes++,this.frozen=!0)):(this.frozenSince=-1,this.frozen=!1);for(let U=1;U<p.length;U++){let k=g[U]-p[U],D=(U-1)%8,O=p[U]+v*k;if(w)if(D<3){let G=D===0?65:D===1?48:40;O+=Ar(k*A,-G,G)}else if(D===3||D===4){let G=D===3?.6:.2;O+=Ar(k*A,-G,G)}else D===5&&(O+=k*A);else if(k&&v>0&&v<1){let G=y?yg((p[U]-y.packet[U])*S,k):k,J=m?yg((m.packet[U]-g[U])*E,k):k;O+=(G-k)*x+(J-k)*_}if(b){let G=C[U]+this.velocity[U]*Math.min(r,35);this.error[U]=(D===3||D===5?Vu(O,G):G)-O}P&&(O+=this.error[U]*P),D===7&&P&&(O=Math.max(0,O)),(w||P)&&D<3&&(O=Ar(O,Math.min(p[U],g[U],YM[D]),Math.max(p[U],g[U],ZM[D])));let H=O-C[U];this.velocity[U]=r>0?((D===3||D===5)&&Math.abs(H)>Math.PI?Vu(C[U],O)-C[U]:H)/r:0,C[U]=O}return C}};var Qe=n=>document.getElementById(n),Hs=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0"),cd=86400,od=(n,e)=>e-n.born<cd?Math.floor((e-n.born)/3600)+" \u5C0F\u65F6":Math.floor((e-n.born)/cd)+" \u5929";function Bi(n,e=!1){let t=new Date((n+28800)*1e3).toISOString();return e?t.slice(0,10):t.slice(5,10).replace("-","/")+" "+en(n)}var Mg=(n,e,t)=>Math.max(0,Math.min(100,Math.floor((t-n)*100/(e-n)))),Cr=n=>n===2?"\u5C0F\u4E11\u9C7C":It[n][0];function yt(n,e){let t=Qe(n);t.textContent!==e&&(t.textContent=e)}function Te(n,e="",t=""){let i=document.createElement(n);return t&&(i.className=t),i.textContent=e,i}function Oi(n,e){Qe(n).hidden=!e,yt(n,e)}function JM(n){let e=Te("div","","incubation"),t=Te("i");return t.style.width=n+"%",e.append(t),e}function ad(n,e){let t=e>=n.laid,i=t?Mg(n.laid,n.hatch,e):Mg(n.paired,n.laid,e),s=t?n.hatch:n.laid,r=t?"\u5B75\u5316":"\u4EA7\u5375",o=s-e,a=o<3600?"\u7EA6 "+Math.max(1,Math.ceil(o/60))+" \u5206\u949F\u540E"+r:"\u9884\u8BA1 "+Bi(s)+" "+r;return{laid:t,percent:i,eta:a,status:t?"\u5B75\u5316\u4E2D":"\u7ED3\u4F34\u6C42\u5076"}}function Sg(n,e,t,i,s){let r,o,a=0,c=!1,l=0,u="",h="water",d="";try{d=localStorage.getItem("tide-last-family-event")||""}catch{}let p=Qe("nick"),g=Qe("renameForm"),y=Qe("submitName"),m=(D,O)=>(O?O+" ":"")+Hs(D),f=D=>m(r.life.fish[D]?.uid??D,r.names[D]),w=(D,O)=>{let H=D.kin?.[O],G=D[O];return!H||r.life.fish[G]?.uid===H.uid?f(G):m(H.uid,r.life.succession.log.find(J=>J.uid===H.uid)?.name||H.name)},v=D=>"\u6BCD "+w(D,"mother")+"  \xB7  \u7236 "+w(D,"father");function x(D){let O=typeof D=="boolean"?D?"life":"water":D;h=O;for(let H of["water","garden","life","family"])Qe(H+"Body").hidden=H!==O,Qe(H+"Tab").setAttribute("aria-pressed",String(H===O));Qe("ecoBody").scrollTop=0,M()}Qe("waterTab").onclick=()=>x(!1),Qe("gardenTab").onclick=()=>x("garden"),Qe("lifeTab").onclick=()=>x(!0),Qe("familyTab").onclick=()=>x("family");function _(D){l=D,x("family")}function S(D,O){let H=Te("button",O?"\u5B75\u5316\u9884\u6F14":"\u6210\u957F\u56DE\u770B","filmBtn");return H.onclick=()=>{let G=Ff(r.life,D);G?t(G):e("\u8FD9\u7A9D\u7684\u8BB0\u5F55\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9")},H}function E(){let D=r.life,O=Xa(D),H=Qe("portrait"),G=Qe("clutches"),J=O.find(Q=>Q.id===l)||O[0];l=J?.id||0;let ne=JSON.stringify([l,Math.floor(D.now/3600),D.serial,D.hatched,D.departed,D.succession.deaths,D.events.at(-1),r.names]);if(ne===u)return;if(u=ne,H.replaceChildren(),G.replaceChildren(),yt("albumCount",O.length+" \u7A9D \xB7 "+D.departed+" \u5C3E\u8FC1\u51FA"),!J){H.append(Te("p","\u7B2C\u4E00\u5BF9\u4EB2\u9C7C\u7ED3\u4F34\u540E\uFF0C\u8FD9\u91CC\u4F1A\u8BB0\u4E0B\u5B83\u4EEC\u7684\u6545\u4E8B\u3002","empty"));return}if(O.length>1){let Q=Te("select");Q.setAttribute("aria-label","\u9009\u62E9\u5BB6\u65CF");for(let ve of O){let Fe=Te("option","\u7B2C "+ve.id+" \u7A9D \xB7 "+Cr(ve.k)+"\u3000"+(ve.nest?ad(ve.nest,D.now).status:ve.kids.some(Le=>D.now<Le.depart)?"\u5728\u7F38":"\u5DF2\u8FC1\u51FA"));Fe.value=String(ve.id),Fe.selected=ve.id===l,Q.add(Fe)}Q.onchange=()=>_(+Q.value),G.append(Q)}let{id:oe,k:ue,mother:Z,father:B,kids:z,nest:K}=J,re=Te("div","","albumHead");re.append(Te("b",Cr(ue)+" \xB7 \u7B2C "+oe+" \u7A9D"),Te("small",It[ue][1])),H.append(re);function se(Q,ve,Fe,Le,N){let R=Te(Le?"button":"div","","profile"),X=Te("img");return X.alt="",X.src=i(Q,N?.marking??D.fish[Q.id]?.marking??Q.marking,!!Q.born,N?.genes??Q.genes,D.now),R.append(X,Te("strong",ve),Te("small",Fe)),Le&&(R.onclick=Le),R}let ee=Te("div","","relatives pair");for(let Q of[Z,B]){let ve=Q===Z?"mother":"father",Fe=K||z[0],Le=Fe.kin?.[ve]||D.fish[Q],N=D.fish[Q].uid===Le.uid,R=(Q===Z?"\u6BCD":"\u7236")+" \xB7 \u7B2C "+Le.generation+" \u4EE3";ee.append(se({k:ue,id:Le.uid},w(Fe,ve),R+(N?" \xB7 \u8DDF\u968F \u203A":" \xB7 \u7559\u5F71"),N?()=>s(Q):null,Le))}let Ne=Te("div","","relatives offspring");if(H.append(ee,Te("div","","branch"),Ne),K){let Q=D.now>=K.laid,ve=Te("button","","unborn");if(Q)for(let Fe=0;Fe<K.count;Fe++)ve.append(Te("i"));ve.append(Te("span",Q?K.count+" \u679A\u5375 \xB7 \u770B\u5DE2\u4F4D \u203A":"\u7ED3\u4F34\u6C42\u5076 \xB7 \u770B\u5DE2\u4F4D \u203A")),ve.onclick=()=>n({type:"nest",id:oe}),Ne.append(ve)}else for(let Q of z){let ve=D.now>=Q.depart,Fe=Object.keys(D.fish).find(R=>D.fish[R].uid===Q.id),Le=Fe?"\u5DF2\u56DE\u6E38 \xB7 \u8DDF\u968F \u203A":ve?Q.returned?"\u56DE\u6E38\u7559\u5F71":"\u5DF2\u8FC1\u51FA":ls(Q,D.now)+" \xB7 \u8DDF\u968F \u203A",N=Fe?()=>s(+Fe):ve?null:()=>n({type:"young",id:Q.id});Ne.append(se(Q,Fe?f(+Fe):ve?m(Q.id,Q.name):f(Q.id),"\u7B2C "+Q.generation+" \u4EE3 \xB7 "+Le,N))}let F=K||z[0],ke=K?K.hatch:z[0].born,we=Te("div","","milestones"),xe=(Q,ve)=>{if(!ve)return;let Fe=Te("div","","");Fe.append(Te("small",Q),Te("time",(ve>D.now?"\u9884\u8BA1 ":"")+Bi(ve))),we.append(Fe)};xe("\u7ED3\u4F34",F.paired),xe("\u4EA7\u5375",F.laid),(!K||D.now>=K.laid)&&xe("\u5B75\u5316",ke);for(let Q of z)xe(Hs(Q.id)+" \u6210\u5E74",Q.mature),xe(Hs(Q.id)+" \u8FC1\u51FA",Q.depart),xe(Hs(Q.id)+" \u56DE\u6E38",Q.returned);H.append(we);let he=Ff(D,oe);he&&H.append(S(oe,!!K));let Xe=K?he?.young:z;if(Xe?.length&&F.kin){let Q=Te("details","","inheritance");Q.append(Te("summary",K?"\u5B50\u4EE3\u7279\u5F81\u9884\u89C8":"\u5B50\u4EE3\u7684\u9057\u4F20\u7279\u5F81"));let{mother:ve,father:Fe}=F.kin;for(let Le of Xe){let N=Te("div","","traitBio"),R=Te("img");R.alt="",R.src=i(Le,Le.marking,!1,Le.genes);let X=Te("div");X.append(Te("strong",Hs(Le.id)+" \xB7 \u7B2C "+Le.generation+" \u4EE3 \xB7 \u6210\u5E74\u793A\u610F"),Te("small",To(Le.genes))),N.append(R,X),Q.append(N,Te("p",Ha(Le.genes,ve.genes,Fe.genes),"traitSummary"));let ie=Te("div","","traitChart"),ce=Te("div","","traitLegend");ce.append(Te("span","\u6BCD\u9C7C"),Te("span","\u7236\u9C7C"),Te("span","\u5B50\u4EE3")),Q.append(ce);for(let[te,De]of[["hue","\u51B7\u6696"],["density","\u7EB9\u5BC6"],["build","\u4F53\u5BBD"],["bold","\u80C6\u91CF"],["curiosity","\u597D\u5947"],["activity","\u6D3B\u8DC3"],["aggression","\u9886\u5730\u6027"]]){let ge=Te("div");ge.append(Te("small",De));let Ce=Te("span");for(let[Ie,de]of[["\u6BCD\u9C7C",ve.genes],["\u7236\u9C7C",Fe.genes],["\u5B50\u4EE3",Le.genes]]){let _e=Te("i"),Be=Math.round(100*de[te]);_e.title=Ie+" "+Be,_e.style.left=Be+"%",Ce.append(_e)}ge.append(Ce,Te("b",String(Math.round(Le.genes[te]*100)))),ie.append(ge)}Q.append(ie)}Q.append(Te("p","\u5404\u9879\u6309 0 \u5230 100 \u663E\u793A\uFF0C\u8D8A\u9760\u53F3\u8272\u8C03\u8D8A\u6696\u3001\u82B1\u7EB9\u8D8A\u5BC6\u3001\u4F53\u578B\u8D8A\u5706\u6DA6\u6216\u76F8\u5E94\u6027\u683C\u8D8A\u660E\u663E\u3002"+(K?"\u9884\u89C8\u4F7F\u7528\u8FD9\u7A9D\u9C7C\u7684\u9884\u5B9A\u7279\u5F81\uFF0C\u4E0D\u63D0\u524D\u5B75\u5316\u3002":""),"albumNote")),H.append(Q)}z.length&&H.append(Te("p","\u5B50\u4EE3\u753B\u50CF\u968F\u5E74\u9F84\u53D8\u5316\u3002\u70B9\u5F00\u9057\u4F20\u7279\u5F81\uFF0C\u53EF\u770B\u6210\u5E74\u540E\u7684\u82B1\u7EB9\u793A\u610F\uFF0C\u548C\u53CC\u4EB2\u5BF9\u7167\u3002","albumNote"))}function C(){let{now:D,fish:O,succession:H}=r.life,G=Object.values(O),J=G.filter(oe=>oe.elder<=D).length;yt("generation","\u7B2C "+Math.max(...G.map(oe=>oe.generation))+" \u4EE3"),yt("ageStats",G.length+" \u5C3E\u5E38\u9A7B\u9C7C \xB7 "+J+" \u5C3E\u8001\u5E74\u9C7C"),yt("reefStats",H.outer.length+" \u5C3E\u5728\u5916\u7901 \xB7 "+H.returns+" \u5C3E\u56DE\u6E38 \xB7 "+H.immigrants+" \u5C3E\u8FC1\u5165"),yt("turnovers",H.deaths?"\u4E16\u4EE3\u66F4\u66FF \xB7 "+H.deaths+" \u6B21":"\u56DE\u6E38\u4E0E\u66F4\u66FF");let ne=Qe("successionLog");ne.replaceChildren(),H.log.length||ne.append(Te("p","\u5E38\u9A7B\u9C7C\u81EA\u7136\u7EC8\u8001\u540E\uFF0C\u6D45\u6E7E\u4F1A\u4F18\u5148\u8FCE\u56DE\u540C\u79CD\u7684\u6210\u5E74\u5B50\u4EE3\u3002\u62A4\u5375\u7684\u4EB2\u9C7C\u4F1A\u7B49\u5230\u8FD9\u4E00\u7A9D\u5B75\u5316\u3002","albumNote"));for(let oe of[...H.log].reverse()){let ue=Te("div","","replacement"),Z=m(oe.uid,oe.name),B=m(oe.successor,oe.successorName);ue.append(Te("small",Bi(oe.at,!0)+" \xB7 "+Cr(oe.k)),Te("span",Z+" \u81EA\u7136\u7EC8\u8001\uFF0C\u4EAB\u5E74 "+Math.floor((oe.at-oe.born)/cd)+" \u5929"));let z=O[oe.slot].uid===oe.successor,K=Te(z?"button":"span","\u7B2C "+oe.nextGeneration+" \u4EE3 \xB7 "+B+" "+oe.origin+(z?"\u3000\u8DDF\u968F \u203A":""));z&&(K.onclick=()=>s(oe.slot)),ue.append(K),ne.append(ue)}}function b(){let D=r?.life?.events?.at(-1),O=Qe("lifeTab").querySelector("i"),H=r?.life?.succession?.log.at(-1),G=H&&(!D||H.at>D.at)?"succession-"+H.uid:D?[D.at,D.nest,D.type,D.child].join("-"):"";if((h==="life"||h==="family")&&!Qe("ecoPanel").hidden&&G!==d){d=G;try{localStorage.setItem("tide-last-family-event",G)}catch{}}O.hidden=!(G&&G!==d),Qe("habitat").classList.toggle("news",!O.hidden)}function M(){if(!r||(b(),Qe("ecoPanel").hidden))return;if(h==="family"){C(),E();return}if(Qe("lifeBody").hidden)return;let{now:D,nests:O,young:H,events:G,hatched:J,departed:ne}=r.life;yt("nurseryCount",O.length+" \u7A9D \xB7 "+H.length+" \u5C3E\u5728\u7F38"),yt("historyCount","\u7D2F\u8BA1\u5B75\u5316 "+J+" \u5C3E \xB7 \u8FC1\u51FA "+ne+" \u5C3E");let oe=Qe("nests"),ue=Qe("children"),Z=Qe("lifeEvents");O.length?oe.replaceChildren(...O.map(B=>{let{laid:z,percent:K,eta:re,status:se}=ad(B,D),ee=Te("button","","nest"),Ne=Te("div","","nestTitle"),F=Te("span",se);Ne.append(Te("b",Cr(B.k)+" \xB7 \u7B2C "+B.id+" \u7A9D"),F);let ke=Te("div","","nestFoot");ke.append(Te("small",re),Te("span","\u770B\u5DE2\u4F4D \u203A")),ee.append(Ne,Te("small",v(B)+(z?"  \xB7  "+B.count+" \u679A\u5375":"")),JM(K),ke),ee.onclick=()=>n({type:"nest",id:B.id});let we=Te("section","","nestBlock"),xe=Te("div","","nestActions"),he=Te("button","\u67E5\u770B\u5BB6\u8C31");return he.onclick=()=>_(B.id),xe.append(he),z&&xe.append(S(B.id,!0)),we.append(ee,xe),we})):oe.replaceChildren(Te("p","\u76EE\u524D\u6CA1\u6709\u65B0\u7A9D\u3002\u914D\u5BF9\u4F1A\u5728\u6668\u95F4\u548C\u508D\u665A\u8FDB\u884C\uFF0C\u826F\u597D\u7684\u6C34\u8D28\u548C\u5145\u8DB3\u7684\u98DF\u7269\u6709\u5229\u4E8E\u7E41\u80B2\u3002","empty")),Qe("youngHead").hidden=!H.length,ue.replaceChildren(...[...H].reverse().map(B=>{let z=Te("button","","fry");z.append(Te("span",r.names[B.id]||Cr(B.k)+" "+Hs(B.id)),Te("small",ls(B,D)+" \xB7 "+od(B,D)+" \u203A")),z.onclick=()=>n({type:"young",id:B.id});let K=Te("div","","kidRow"),re=Te("button","\u5BB6\u8C31");return re.onclick=()=>_(B.nest),K.append(z,re),K})),Z.replaceChildren(...[...G].reverse().map(B=>{let z=Te("li"),K=B.child&&r.life.archive?.find(ee=>ee.id===B.child)?.name,re=B.child?K?K+" "+Hs(B.child):f(B.child):"\u7B2C "+B.nest+" \u7A9D",se=B.type==="\u5B75\u5316"?" "+B.count+" \u5C3E":B.type==="\u4EA7\u5375"?" "+B.count+" \u679A":"";return z.append(Te("time",Bi(B.at)),Te("span",Cr(B.k)+" \xB7 "+re+" "+B.type+se)),z}))}function P(D){a=D,Qe("rename").hidden=!c||!D,yt("rename",r.names[D]?"\u6539\u540D":"\u53D6\u540D")}function T(D,O){yt("name",r.names[O]||It[D][0]),yt("latin",r.names[O]?It[D][0]:It[D][1]),yt("desc",It[D][2]),P(O)}function A(D,O){if(!r||!D)return;let{now:H,fish:G,nests:J}=r.life,ne=G[D.id];T(D.k,D.id),Qe("vitals").hidden=!1,Qe("familyBack").hidden=!0;let oe=ne&&J.find(B=>B.mother===D.id||B.father===D.id);Oi("lifeLine",ne?ne.sex+" \xB7 "+ne.origin+" \xB7 "+ls(ne,H)+" \xB7 \u6A21\u62DF\u5E74\u9F84 "+od(ne,H)+" \xB7 \u751F\u4E8E "+Bi(ne.born,!0)+(oe?" \xB7 \u7B2C "+oe.id+" \u7A9D"+(H<oe.laid?"\u6C42\u5076\u4E2D":"\u62A4\u5375\u4E2D"):""):""),Oi("traitsLine",To(ne?.genes));let ue=!!ne&&Number.isFinite(O?.trust);if(Qe("socialBar").hidden=!ue,ue){yt("rapport","\u719F\u6089\u5EA6 "+Math.round(O.trust*100)+"%"+(O.home?" \xB7 "+O.home:""));let B=Qe("bestFriend"),z=O.friend;B.hidden=!z,z&&(yt("bestFriend","\u540C\u4F34 "+f(z)+" \u203A"),B.onclick=()=>s(z));let K=[z?"\u4E0E "+f(z)+" \u7684\u4EB2\u5BC6\u5EA6 "+Math.round(100*O.bond)+"%":"",O.rival?"\u6700\u8FD1\u4E0E "+f(O.rival)+" \u4E89\u8FC7\u9886\u5730":""];Oi("socialLine",K.filter(Boolean).join("\u3002")||"\u5403\u4E0B\u9C7C\u98DF\u3001\u56DE\u5E94\u62DB\u624B\u540E\u9760\u8FD1\uFF0C\u90FD\u80FD\u589E\u52A0\u5BF9\u6295\u5582\u8005\u7684\u719F\u6089\u5EA6\u3002")}else Oi("socialLine","");let Z=[];if(O?.foodMemory>.07){let B=O.foodX<565?"\u5DE6\u4FA7":O.foodX>1035?"\u53F3\u4FA7":"\u4E2D\u90E8",z=O.foodY<290?"\u4E0A\u5C42":O.foodY>590?"\u4E0B\u5C42":"\u4E2D\u5C42";Z.push("\u8BB0\u5F97"+B+z+"\u7684\u6295\u5582\u70B9")}O?.fearMemory>.09&&Z.push("\u4ECD\u5728\u907F\u5F00\u53D7\u60CA\u533A\u57DF"),Oi("memoryLine",Z.join("\uFF0C"))}function L(){if(!o||!r)return;let{now:D,nests:O,young:H}=r.life,G=o.type==="nest"?O.find(ne=>ne.id===o.id):null,J=o.type==="young"?H.find(ne=>ne.id===o.id):null;if(!(!G&&!J))if(Qe("socialBar").hidden=Qe("socialLine").hidden=!0,Oi("traitsLine",J?.genes?To(J.genes)+"\u3002"+Ha(J.genes,J.kin?.mother?.genes,J.kin?.father?.genes):""),Qe("vitals").hidden=!0,Qe("next").hidden=!0,Qe("familyBack").hidden=!1,G){let{laid:ne,status:oe,percent:ue,eta:Z}=ad(G,D);P(0),yt("name",Cr(G.k)),yt("latin","\u7B2C "+G.id+" \u7A9D"),yt("mood",oe+" "+(ue||"\u4E0D\u8DB3 1")+"%"),yt("bioLine",Z),yt("which","\u89C2\u5BDF\u5DE2\u4F4D"),Oi("lifeLine",v(G)),Oi("memoryLine",ne?"\u5DF2\u4EA7 "+G.count+" \u679A\u5375 \xB7 "+Bi(G.laid):"\u914D\u5BF9\u4E8E "+Bi(G.paired)),yt("desc",ne?"\u4EB2\u9C7C\u4F1A\u8F6E\u6D41\u9760\u8FD1\u5DE2\u4F4D\uFF0C\u5375\u5185\u7684\u80DA\u80CE\u9010\u6E10\u663E\u5F62\u3002":"\u7559\u610F\u4EB2\u9C7C\u76F8\u5411\u6E38\u52A8\u7684\u5F27\u7EBF\u3002\u4FDD\u6301\u6C34\u8D28\u7A33\u5B9A\uFF0C\u7B49\u5F85\u5B83\u4EEC\u4EA7\u5375\u3002"),yt("personality",""),yt("mealLog","")}else T(J.k,J.id),yt("mood",ls(J,D)+" \xB7 "+J.sex),yt("bioLine","\u7B2C "+J.nest+" \u7A9D \xB7 \u51FA\u751F "+od(J,D)+" \xB7 \u4F53\u957F "+Math.round(100*ki(J,D))+"%"),yt("which",Hs(J.id)),Oi("lifeLine",v(J)),Oi("memoryLine","\u5B75\u5316\u4E8E "+Bi(J.born,!0)+" "+en(J.born)),yt("desc",pu(si(J,D))),yt("personality","\u4F53\u957F\u4EE5\u53CC\u4EB2\u5E73\u5747\u4F53\u957F\u4E3A\u57FA\u51C6\u3002"),yt("mealLog",D<J.mature?"\u9884\u8BA1 "+Bi(J.mature,!0)+" \u6027\u6210\u719F":"\u9884\u8BA1 "+Bi(J.depart,!0)+" \u8FC1\u5F80\u5916\u7901")}function U(){g.hidden=!0,o=null,a=0,Qe("vitals").hidden=!1,Qe("familyBack").hidden=!0}let k=0;return Qe("rename").onclick=()=>{k=r.life.fish[a]?.uid??a,g.hidden=!1,p.value=r.names[a]||"",p.focus(),p.select()},Qe("cancelName").onclick=()=>{g.hidden=!0},g.onsubmit=async D=>{D.preventDefault();let O=a,H=p.value.trim();if(!(!c||!O||y.disabled)){if(!/^[\p{L}\p{N}\p{M} ·_-]*$/u.test(H)||[...H].length>12){e("\u540D\u5B57\u9650 12 \u4E2A\u5B57\uFF0C\u53EF\u7528\u4E2D\u82F1\u6587\u3001\u6570\u5B57\u3001\u7A7A\u683C\u548C\u95F4\u9694\u53F7");return}y.disabled=!0;try{let G=await fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"name",id:O,name:H,uid:k})});if(!G.ok){e(G.status===409?"\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9":G.status===429?"\u64CD\u4F5C\u592A\u5FEB\uFF0C\u8BF7\u7A0D\u7B49\u4E00\u4E0B":"\u540D\u5B57\u6CA1\u6709\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650\u6216\u540D\u5B57");return}a===O&&(g.hidden=!0),e(H?"\u5DF2\u4FDD\u5B58\u540D\u5B57":"\u5DF2\u6062\u590D\u7269\u79CD\u540D")}catch{e("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u540D\u5B57\u6CA1\u6709\u4FDD\u5B58")}finally{y.disabled=!1}}},{paint:M,tab:x,adult:A,end:U,openAlbum:_,update(D,O){!g.hidden&&k!==(D.life.fish[a]?.uid??a)&&(g.hidden=!0,e("\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\uFF0C\u5DF2\u53D6\u6D88\u6539\u540D")),r=D,c=O,M(),L()},observe(D){U(),o=D,L(),Qe("bioDetails").open=!0}}}var Bn=n=>document.getElementById(n),Rr=n=>Math.round(n*100)+"%",$M=n=>Number(n.toFixed(1)).toLocaleString("zh-CN"),jM=["","quality","oxygen","waste","algae"],KM=["","\u6C34\u8D28\u6307\u6570","\u6EB6\u6C27\u6307\u6570","\u5E9F\u7269\u8D1F\u8377","\u9644\u7740\u85FB\u7C7B"],QM=[["phyto","\u6D6E\u6E38\u690D\u7269","#75e1c6"],["zoo","\u6D6E\u6E38\u52A8\u7269","#b7ddfc"],["prey","\u5C0F\u578B\u730E\u7269","#f7c68e"],["nutrients","\u8425\u517B\u76D0","#afa7f8"]],e3=[["hunger","\u9971\u8179","#f4cf95"],["energy","\u4F53\u529B","#77ddff"],["health","\u5065\u5EB7","#84eac8"]],wg=n=>{let e=Math.floor(n*1440);return e<60?e+" \u5206\u949F":e<1440?Math.floor(e/60)+" \u5C0F\u65F6 "+e%60+" \u5206\u949F":Math.floor(e/1440)+" \u5929 "+Math.floor(e/60)%24+" \u5C0F\u65F6"};function sc(n,e){let t=e.map(([i,s,r])=>{let o=document.createElement("div"),a=document.createElement("span"),c=document.createElement("b"),l=document.createElement("i"),u=document.createElement("u");return o.className="measure",o.style.setProperty("--paint",r),a.append(document.createTextNode(s),c),l.append(u),o.append(a,l),Bn(n).append(o),h=>{let d=i==="hunger"?1-h[i]:h[i];u.style.width=c.textContent=Rr(d)}});return i=>t.forEach(s=>s(i))}function At(n,e){let t=Bn(n);t.textContent!==String(e)&&(t.textContent=String(e))}function t3(n){return[[n.bold,"\u5927\u80C6","\u8C28\u614E"],[n.curiosity,"\u597D\u5947","\u5B89\u9759"],[n.activity,"\u6D3B\u6CFC","\u6C89\u7A33"],[n.aggression,"\u597D\u6597","\u6E29\u548C"]].sort((t,i)=>Math.abs(i[0]-.5)-Math.abs(t[0]-.5)).slice(0,2).map(([t,i,s])=>t>.5?i:s).join("\u3001")}function Tg(n,e,t){let i=sc("foodFlux",[["forage","\u9975\u9C7C\u7FA4","#80f5ec"],["hunters","\u730E\u9C7C\u7FA4","#f8cb8c"],["recyclers","\u5206\u89E3\u8005","#ace0b0"],["competition","\u7ADE\u4E89\u5F3A\u5EA6","#e5a1bc"]]),s=sc("energyFlux",[["refuge","\u8349\u7901\u5E87\u62A4","#83e7d4"],["hunt","\u6355\u98DF\u5F3A\u5EA6","#facb8d"],["production","\u5149\u5408\u5F3A\u5EA6","#c8ef9c"],["recycle","\u5206\u89E3\u5F3A\u5EA6","#bad2eb"]]),r=sc("gardenMeters",[["coral","\u73CA\u745A\u751F\u957F","#ffa59b"],["grass","\u6D77\u8349\u4E30\u5EA6","#80eac3"],["film","\u7901\u9762\u85FB\u819C","#d5e598"],["plankton","\u6D6E\u6E38\u751F\u7269","#8be2ff"]]),o=sc("foodWeb",QM),a=sc("vitals",e3),c=[],l={},u,h=-1,d=1,p=0,g=x=>l[x]?.mode||"\u89C2\u5BDF\u4E2D",y=Array.from({length:3},()=>{let x=document.createElement("button"),_=document.createElement("span"),S=document.createElement("small"),E=document.createElement("i");return E.textContent="\u203A",x.append(_,S,E),Bn("highlights").appendChild(x),x.onclick=()=>n(Number(x.dataset.index)),{b:x,name:_,tag:S}});function m(x=!1){if(!u||Bn("ecoPanel").hidden)return;let _=performance.now();if(x||_-p>7500){p=_;let S=new Set,E=c.map((b,M)=>{let P=g(b.id),T=/喷墨|扬沙|更换贝壳|追食|啄食|回应招手|结伴并游|好奇靠近|巡守领地|追逐同伴|潜入沙地|拂沙起游|换壳|清洁|换气|追赶|驱赶|进食|潜沙|求偶|躲避|逃|抢食|争/.test(P)?4:/啃|采|埋|回巢|护|觅|共生|摆动|休息|捕|探索/.test(P)?2:0;return{i:M,f:b,score:T+Math.sin(b.id*4.941+Math.floor(_/7500))*.42}}).filter(({i:b})=>e(b)).sort((b,M)=>M.score-b.score),C=0;for(let{i:b,f:M}of E){if(S.has(M.k))continue;S.add(M.k);let{name:P,b:T}=y[C++];if(T.dataset.index=String(b),P.textContent=u.names?.[M.id]||It[M.k][0],C===y.length)break}}for(let{b:S,tag:E}of y){let C=c[Number(S.dataset.index)];S.hidden=!C,C&&E.textContent!==g(C.id)&&(E.textContent=g(C.id))}}function f(){let x=c[h],_=u?.fish[x?.id];if(!_||h<0)return;let S=c.find((M,P)=>M.id===l[x.id]?.target&&e(P));t.adult(x,l[x.id]),At("mood",g(x.id)),a(_);let E=u.life.fish[x.id],C=E?.uid??x.id,b=C<0?"\u5916\u7901 "+-C:"\u4E2A\u4F53 "+String(C).padStart(3,"0");At("bioLine",b+(E?" \xB7 \u7B2C "+E.generation+" \u4EE3":"")+" \xB7 "+_.kind+" \xB7 "+t3(_)),At("personality","\u5165\u7F38\u7EA6 "+wg(_.ageDays)+"\uFF0C\u4E3B\u8981\u98DF\u7269\u4E3A"+_.diet+"\u3002"+(S?"\u6B63\u5728\u4E0E"+It[S.k][0]+"\u4E92\u52A8\u3002":"")),At("mealLog","\u4EBA\u5DE5\u9975\u6599 "+(_.fed-(E?.fedBase||0))+" \u7C92 \xB7 \u81EA\u7136\u6444\u98DF\u7EA6\u5408 "+$M(Math.max(0,_.natural-(E?.naturalBase||0)))+" \u7C92 \xB7 \u4F53\u51B5 "+Rr(_.mass))}function w(){if(!u||Bn("ecoPanel").hidden)return;let x=jM[d],_=u[x];At("statName",KM[d]),At("statVal",Rr(_));let S=["",_>.77?"\u6E05\u6F88":_>.55?"\u8F7B\u5FAE\u6D51\u6D4A":"\u51CF\u5C11\u6295\u5582",_>.68?"\u6C27\u6C14\u5145\u8DB3":_>.46?"\u6EB6\u6C27\u4E00\u822C":"\u6EB6\u6C27\u504F\u4F4E",_<.25?"\u8D1F\u8377\u8F83\u4F4E":_<.57?"\u5206\u89E3\u4E2D":"\u8D1F\u8377\u504F\u9AD8",_>.7?"\u751F\u957F\u65FA\u76DB":_>.24?"\u53EF\u4F9B\u5543\u98DF":"\u85FB\u91CF\u504F\u5C11"];At("statText",S[d]);let C=(u.history?.filter(A=>A[0]>=u.lastUpdate-86400&&A[0]<u.lastUpdate)??[]).map(A=>[A[0],A[d]]);C.push([u.lastUpdate,_]);let b=u.lastUpdate-C[0][0],M=b>=900;Bn("noTrend").hidden=M,At("timeStart",M?en(C[0][0]):"\u5F00\u59CB\u8BB0\u5F55"),At("timeEnd",en(u.lastUpdate));let P=A=>52-44*A;Bn("latest").setAttribute("cx","296"),Bn("latest").setAttribute("cy",String(P(_)));let T=M?C.map(([A,L],U)=>{let k=4+292*(A-C[0][0])/b;return(!U||A-C[U-1][0]>1850?"M":"L")+k.toFixed(1)+" "+P(L).toFixed(2)}).join(" "):"";Bn("curve").setAttribute("d",T),Bn("area").setAttribute("d",M&&T.lastIndexOf("M")===0?T+" L296 58 L4 58 Z":""),document.querySelectorAll("[data-stat]").forEach(A=>A.setAttribute("aria-pressed",String(Number(A.dataset.stat)===d)))}function v(){if(!u||Bn("ecoPanel").hidden)return;At("ecoTime","\u6D66\u4E1C \xB7 "+en(u.lastUpdate)+" \u66F4\u65B0"),At("ecoDay","\u7B2C "+(Math.floor(u.day)+1)+" \u5929");let x=u.system;if(x){let M=u.web,P=x.regulation>.01?"\u6362\u6C34\u589E\u6C27\u4E2D":M.balance<.78?"\u9010\u6B65\u6062\u590D":"\u6C34\u4F53\u7A33\u5B9A";At("equilibrium",Rr(M.balance)),At("healthTitle",P),At("serverPulse",x.health==="error"?"\u4E3B\u5B58\u6863\u5199\u5165\u5931\u8D25":x.health==="archive"?"\u8F6E\u6362\u5907\u4EFD\u672A\u5B8C\u6210":(x.recovered?"\u4ECE\u5907\u4EFD\u6062\u590D \xB7 ":"")+en(x.lastSave/1e3)+" \u5DF2\u4FDD\u5B58"),At("serverMeta","\u5DF2\u8FD0\u884C "+wg(x.age/86400)+" \xB7 \u5185\u5B58 "+x.MB+" MB \xB7 "+x.snapshots+" \u4EFD\u5907\u4EFD"),At("reefStatus",x.regulation>.01?"\u81EA\u52A8\u6362\u6C34\u4E0E\u589E\u6C27\u5F3A\u5EA6 "+Rr(x.regulation)+"\u3002\u6B8B\u9975\u51CF\u5C11\u3001\u6EB6\u6C27\u6062\u590D\u540E\u4F1A\u9010\u6E10\u51CF\u5F31\u3002":"\u6D77\u6C34\u81EA\u7136\u4EA4\u6362\u3002\u5E9F\u7269\u8FC7\u591A\u6216\u7F3A\u6C27\u65F6\uFF0C\u6D45\u6E7E\u4F1A\u589E\u52A0\u6362\u6C34\u548C\u589E\u6C27\uFF0C\u5FC5\u8981\u65F6\u6682\u505C\u6295\u5582\u3002")}let _=u.web;_&&(i(_),s(_),At("balanceText","\u5E73\u8861\u6307\u6570 "+Rr(_.balance)),At("catchName","\u6355\u98DF "+_.captures.toLocaleString("zh-CN")+" \u5C3E"+(_.lastCatch?" \xB7 \u6700\u8FD1 "+en(_.lastCatch):"")),At("webHint",_.competition>.38?"\u540C\u4E00\u98DF\u7269\u6709\u591A\u4E2A\u53D6\u98DF\u8005\uFF0C\u6BCF\u6761\u9C7C\u5206\u5230\u7684\u98DF\u7269\u4F1A\u51CF\u5C11\u3002":_.recycle>.57?"\u5206\u89E3\u8005\u6B63\u5728\u6D88\u8017\u788E\u5C51\uFF0C\u91CA\u653E\u8425\u517B\u76D0\u3002":u.light<.12?"\u5929\u8272\u6E10\u6697\uFF0C\u730E\u9C7C\u4E0D\u5BB9\u6613\u770B\u6E05\u5C0F\u9C7C\uFF0C\u6355\u98DF\u7684\u673A\u4F1A\u4E5F\u968F\u4E4B\u51CF\u5C11\u3002":"\u5149\u7EBF\u8D8A\u4EAE\uFF0C\u730E\u9C7C\u8D8A\u5BB9\u6613\u53D1\u73B0\u5C0F\u9C7C\u3002\u8302\u5BC6\u7684\u6D77\u8349\u548C\u73CA\u745A\u4E3A\u5C0F\u9C7C\u63D0\u4F9B\u63A9\u62A4\u3002"));let S=u.habitat;S&&(r(S),At("flowLabel",(S.flow<.35?"\u5FAE\u6D41":S.flow<.61?"\u7F13\u6D41":"\u6D8C\u6D41")+" \xB7 "+Rr(S.flow)),At("gardenClock",en(u.lastUpdate)+" \u66F4\u65B0"),At("gardenText",(u.light>.21?"\u9633\u5149\u900F\u8FC7\u6C34\u9762\uFF0C\u6D77\u8349\u968F\u6C34\u6D41\u6447\u6446\u3002":"\u5929\u8272\u6E10\u6697\uFF0C\u7559\u610F\u6C34\u91CC\u4E00\u95EA\u4E00\u95EA\u7684\u84DD\u8272\u5FAE\u5149\u3002")+"\u73CA\u745A\u548C\u6D77\u8349\u6309\u771F\u5B9E\u65F6\u95F4\u7F13\u6162\u751F\u957F\u3002\u8FD9\u91CC\u663E\u793A\u7684\u662F\u7F38\u5185\u6A21\u62DF\u6307\u6570\u3002")),o(u),w();let E=c.filter((M,P)=>M.k<8&&e(P)),C=E.filter(M=>u.fish[M.id].hunger<=.055).length;At("fullFish",C+"/"+E.length),At("totalEaten",u.consumed),At("totalWaste",u.uneaten);let b=u.waste>.42||u.quality<.63||u.oxygen<.52?"\u5EFA\u8BAE\u5148\u6682\u505C\u6295\u5582\u3002\u6B8B\u9975\u5206\u89E3\u4F1A\u6D88\u8017\u6C27\u6C14\uFF0C\u91CA\u653E\u7684\u517B\u5206\u53EF\u4F9B\u85FB\u7C7B\u751F\u957F\u3002":E.length&&C===E.length?"\u5F53\u524D\u753B\u9762\u91CC\u7684\u9C7C\u5DF2\u5403\u9971\u3002\u7B49\u5B83\u4EEC\u518D\u6B21\u89C5\u98DF\u65F6\u518D\u6295\u5582\u5427\u3002":E.length&&C>=E.length*.6?"\u591A\u6570\u9C7C\u5DF2\u5403\u9971\uFF0C\u53EF\u4EE5\u5148\u505C\u4E00\u505C\u3002\u5403\u5269\u7684\u9975\u7C92\u4F1A\u589E\u52A0\u6C34\u4E2D\u5E9F\u7269\u3002":u.light>.26?"\u9633\u5149\u6B63\u8BA9\u85FB\u7C7B\u751F\u957F\u3002\u5C0F\u9C7C\u4F1A\u5543\u98DF\u85FB\u7C7B\u6216\u6355\u6349\u6D6E\u6E38\u52A8\u7269\uFF0C\u6B8B\u9975\u4E5F\u4F1A\u9010\u6E10\u5206\u89E3\u3002":"\u5149\u7EBF\u53D8\u5F31\uFF0C\u85FB\u7C7B\u4EA7\u6C27\u653E\u7F13\u3002\u9C7C\u7FA4\u4F1A\u8F6E\u6D41\u4F11\u606F\uFF0C\u591C\u5149\u866B\u9010\u6E10\u4EAE\u8D77\u3002";At("tip",b),m()}for(let x of document.querySelectorAll("[data-stat]"))x.onclick=()=>{d=Number(x.dataset.stat),w()};return{open(x){Bn("ecoPanel").hidden=!x,Bn("habitat").setAttribute("aria-expanded",String(x)),document.body.classList.toggle("observing",x),x&&(v(),m(!0),t.paint())},initial(x,_,S){c=x,u=_,l=S||{},v(),m(!0),f()},readings(x){u=x,v(),f()},movement(x){Object.assign(l,x),m(),h>=0&&x[c[h]?.id]&&f()},selected(x){x!==h&&(Bn("bioDetails").open=!1),h=x,f()},get states(){return l},get water(){return u}}}function Eg(n,e,t){let i=new Tn(1,1),s=95,r=new kn(new Float32Array(s*3),3);i.setAttribute("styleS",r);let o=new ts(i,new $e({transparent:!0,depthWrite:!1,uniforms:{sun:t,t:e},vertexShader:`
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
   }`}),s);o.frustumCulled=!1,o.renderOrder=1110,o.visible=!1,n.add(o);let a=new dt,{cos:c,sin:l}=Math,u=0,h=0,d=0;return(p,g,y,m,f,w)=>{let v=0,x=(S,E,C,b,M,P,T,A)=>{T<.004||v>=s||(a.makeScale(b,M,1).setPosition(S,E,C),o.setMatrixAt(v,a),r.setXYZ(v++,P,T,A))},_=p/15;g.forEach(({obj:S},E)=>{let{k:C,id:b}=y[E];if(!S.visible||!(C===10||C===12))return;let M=m[b];if(!M)return;let P=S.position,T=S.scale.x,A=1-Math.exp(-w*5.8);if(C===12){if(u+=(M.ink-u)*A,S.material.uniforms.ink&&(S.material.uniforms.ink.value=u),u>.01)for(let L=0;L<(f===0?4:9);L++){let U=L/9,k=L*2.4+_*.26,D=T*(.52+.62*U+.23*u);x(P.x-T*(.22+U*.45)+c(k)*T*.25,P.y+(.02+U*.31)*T+.09*T*l(k),P.z+T*.19,D,D*.9,0,u*(.56-.26*U),k)}}else{if(d+=(M.sand-d)*A,h+=(M.buried-h)*A,S.material.uniforms.buried&&(S.material.uniforms.buried.value=h),h>.01)for(let L=0;L<5;L++){let U=L/4;x(P.x+T*(U-.5)*.56,P.y-T*(.067+.016*c(17*U)),P.z+T*.45,T*.67,T*.34,2,h*.72,L)}if(d>.01){let L=[14,36,67][f];for(let U=0;U<L;U++){let k=(U*.618+_*(.46+.03*(U%7)))%1,D=U%4===0?T*(.17+.27*k):1+U%3;x(P.x+l(27*U)*T*(.38+.46*k),P.y+T*(-.094+.24*k+.08*l(U)),P.z+52,D,D*.75,1,d*l(k*Math.PI)*(U%4===0?.23:.73),k)}}}}),o.visible=v>0,o.count=v,v&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}}var ot=n=>document.getElementById(n),n3=[691200,1179648,2073600],i3=["\u6674\u663C","\u843D\u65E5","\u6708\u591C","\u6668\u66E6"],Rg="tide-012-";function hc(n,e){try{return Number(localStorage.getItem(Rg+n)??e)}catch{return e}}function rc(n,e){try{localStorage.setItem(Rg+n,String(e))}catch{}}var Ag;function qt(n="",e=2400){clearTimeout(Ag),ot("notice").textContent=n,ot("notice").hidden=!n,e&&(Ag=setTimeout(()=>{ot("notice").hidden=!0},e))}var Gu={value:new ct(1,0,0,0)},Xu={value:0},dd={value:0},Cn=hc("pudong",-1),_n=hc("quality",1),Pr=!1,oc;[0,1,2].includes(_n)||(_n=1);[-1,0,1,2,3].includes(Cn)||(Cn=-1);var fd=sd.map((n,e)=>rd(e,hc("fps-"+e,n))),Wo=hc("knock",1)!==0,Lr=()=>_n,Pg=()=>Wo,Xo=hc("adaptive",1)!==0,hs=0,Hu=0,ac=0,cc=0,lc=0,qo=()=>Math.max(0,_n-(hs>0?1:0)),pd=()=>[1,.85,.72][hs];function uc(){hs=Hu=ac=cc=lc=0,ot("perf").textContent="\u6B63\u5728\u6D4B\u91CF\u5E27\u7387\u2026"}function Ig(n){if(!ac)return ac=n,!1;Hu++;let e=n-ac;if(e<4e3)return!1;let t=Hu*1e3/e;if(ac=n,Hu=0,!Xo)return ot("perf").textContent="\u5F53\u524D "+Math.round(t)+" \u5E27/\u79D2",!1;cc=t<Ir()*.92?cc+1:0,lc=t>Ir()*.97?lc+1:0;let i=hs;return(cc>=2||t<Ir()*.79)&&hs<2&&hs++,lc>=12&&hs>0&&hs--,ot("perf").textContent="\u5F53\u524D "+Math.round(t)+" \u5E27/\u79D2 \xB7 \u5206\u8FA8\u7387 "+Math.round(pd()*100)+"%",i===hs?!1:(cc=lc=0,!0)}var Wu={value:new ct},md={value:new We(.5,1)},Ir=()=>fd[_n],Lg=()=>n3[_n],qu=()=>_n===0;function fs(n=!1){ot("settings").hidden=!n,ot("tune").setAttribute("aria-expanded",String(n))}async function Yu(n){if(!n){oc?.pause();return}if(Pr){oc??=new Audio("lagoon.mp3"),oc.loop=!0,oc.volume=.42;try{await oc.play()}catch{!document.hidden&&Pr&&(Pr=!1,ot("sound").setAttribute("aria-checked","false"),qt("\u58F0\u97F3\u672A\u80FD\u64AD\u653E\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F"))}}}function Dg(n,e,t){function i(){ot("auto").setAttribute("aria-pressed",String(Cn===-1)),document.querySelectorAll("[data-sky]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.sky===Cn))),document.querySelectorAll("[data-quality]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.quality===_n))),document.querySelectorAll("[data-fps]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.fps===Ir()))),ot("budget").textContent=dg[_n]+" \u5E38\u4F4F \xB7 \u6700\u591A "+[2,6,12][_n]+" \u5C3E\u5B50\u4EE3"}function s(r){Cn=r,rc("pudong",r),i(),kg(),e()}ot("auto").onclick=()=>s(-1);for(let r of document.querySelectorAll("[data-sky]"))r.onclick=()=>s(+r.dataset.sky);for(let r of document.querySelectorAll("[data-quality]"))r.onclick=()=>{_n=+r.dataset.quality,uc(),rc("quality",_n),i(),n(),e()};for(let r of document.querySelectorAll("[data-fps]"))r.onclick=()=>{fd[_n]=rd(_n,Number(r.dataset.fps)),rc("fps-"+_n,fd[_n]),uc(),i(),n(!1),e()};ot("adaptive").setAttribute("aria-checked",String(Xo)),ot("adaptive").onclick=()=>{Xo=!Xo,rc("adaptive",Number(Xo)),ot("adaptive").setAttribute("aria-checked",String(Xo)),uc(),n(!1),e()},ot("knock").setAttribute("aria-checked",String(Wo)),ot("knock").onclick=()=>{Wo=!Wo,rc("knock",Number(Wo)),ot("knock").setAttribute("aria-checked",String(Wo)),e()},ot("sound").onclick=()=>{Pr=!Pr,ot("sound").setAttribute("aria-checked",String(Pr)),Yu(Pr),e()},ot("tune").onclick=()=>{t(),fs(ot("settings").hidden),e()},i()}var ld=new ct,ud=new ct,hd=new We,Cg=!1,Zu=Eo(Date.now()/1e3,null),Ug=performance.now();function Ng(n){n&&(Zu=n,Ug=performance.now(),kg())}function kg(){let{location:n,rise:e,set:t,weather:i,status:s,stage:r,estimated:o}=Zu,a=s==="cached",c=Cn<0?i?(a?"\u7F13\u5B58 \xB7 ":"")+i.name+" "+Math.round(i.temp)+"\xB0":r:i3[Cn];ot("dayName").textContent=c,ot("skyIcon").setAttribute("href",Cn<0&&i&&i.code>=51?"#rainIcon":Cn===2||Cn===-1&&r==="\u591C\u95F4"?"#moonIcon":Cn<0&&i&&i.cloud>=35?"#cloudIcon":"#sunIcon"),ot("city").textContent=n,ot("wx").textContent=i?i.name+"  "+i.temp.toFixed(1)+" \xB0C":"\u5929\u6C14\u6682\u4E0D\u53EF\u7528",ot("meteo").textContent=i?"\u4E91\u91CF "+Math.round(i.cloud)+"%  \xB7  \u98CE\u901F "+i.wind.toFixed(1)+" m/s  \xB7  "+en(i.observed)+(a?" \u7F13\u5B58":" \u6570\u636E"):"\u7EE7\u7EED\u6309\u4E0A\u6D77\u65F6\u95F4\u5207\u6362\u5149\u5F71",ot("dawn").textContent=(o?"\u7EA6 ":"")+en(e),ot("dusk").textContent=(o?"\u7EA6 ":"")+en(t),ot("auto").textContent=Cn<0?"\u540C\u6B65\u6D66\u4E1C \xB7 "+r:"\u6062\u590D\u6D66\u4E1C\u5B9E\u666F",ot("wxPanel").classList.toggle("manual",Cn>=0),Fg()}function Fg(){let n=en(Zu.now+(performance.now()-Ug)*.001);ot("localTime").textContent!==n&&(ot("localTime").textContent=n)}function Og(n,e,t){ot("settings").hidden||Fg();let{mix:i,cloud:s,rain:r,wind:o,fog:a,x:c,height:l}=Zu;Cn<0?(ld.fromArray(i),ud.set(s,r,o,a),hd.set(c,l)):(ld.set(0,0,0,0).setComponent(Cn,1),ud.set(0,0,0,0),hd.set(.5,1));let u=Cg?1-Math.exp(-n*1.65):1;Gu.value.lerp(ld,u),Wu.value.lerp(ud,u),md.value.lerp(hd,u),Cg=!0;let h=Wu.value,{y:d,z:p,w:g}=Gu.value;Xu.value=p,e.value=1-.082*d-.328*p-.031*g-(.073*h.x+.039*h.y+.03*h.w)*(1-.55*p),dd.value=Math.max(0,Math.log2(t)*.82)}var{PI:Ju,sin:zi,cos:Gs,min:gd,max:Bg,sqrt:s3,abs:xd}=Math,zg=2*Ju,Rn=W,$u=`
uniform vec4 habitat;
uniform vec2 tide;
float current(vec3 p,float seconds){
 float phase=p.x*.005-p.z*.0047+p.y*.002;
 return (.55+.87*tide.x)*(sin(phase+seconds*.76)+.34*sin(phase*1.7+seconds*1.29));
}`,Vg=`
uniform float t;
uniform vec4 conditions;
attribute vec4 bud;
`+$u+`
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
}`,r3=`
attribute vec3 aux,pigment,root;
varying vec3 P,N,C,A;
`+Vg+`
void main(){
 vec3 p=drift(position,root,maturity());
 P=p;N=normal;C=pigment;A=aux;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,o3=`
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
}`,a3=`
attribute vec3 root;
attribute vec2 tint;
uniform float px;
uniform vec4 skyMix;
varying vec3 C;
varying float alpha;
`+Vg+`
void main(){
 float growth=maturity();
 vec3 p=drift(position,root,growth);
 float h=skyMix.z;
 float pulse=.81+.19*sin(t*1.06-p.y*.041+p.x*.022);
 alpha=(.48+.42*pulse)*h*growth;
 C=mix(vec3(.985,.28,.49),vec3(.084,.919,1.),tint.x);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p+vec3(0.,0.,1.),1.);
 gl_PointSize=max(1.,min(64.,px*tint.y*(.68+.32*pulse)*growth));
}`,c3=`
varying vec3 C;
varying float alpha;
void main(){
 vec2 d=gl_PointCoord*2.-1.;
 float r=dot(d,d);
 if(r>1.)discard;
 float falloff=max(0.,1.-r);
 gl_FragColor=vec4(C,alpha*(.31*falloff*falloff*falloff+.29*(1.-smoothstep(0.,.026,r))));
}`;function Hg(n,e,t,i,s,r,o,a,c){let l=new An,u=[],h=[],d=[],p=[],g=[],y=[],m=[],f=[],w=[],v=31523;function x(){return v=Math.imul(v,1664525)+1013904223>>>0,v/4294967296}function _(H){return new Rn((H>>16)/255,(H>>8&255)/255,(H&255)/255)}function S(H,G,J,ne,oe,ue,Z,B,z,K,re=!1,se=-1){let ee=new Ea(G,J,ne),Ne=_(Z[0]),F=_(Z[1]),ke=Z[2],we=.87+.23*x(),xe=new Rn(0,0,1),he=[];for(let Xe=0;Xe<=B;Xe++){let Q=Xe/B,ve=ee.getPoint(Q),Fe=ee.getTangent(Q);xd(xe.dot(Fe))>.978&&(xe=new Rn(1,0,0));let Le=new Rn().crossVectors(Fe,xe).normalize();xe=new Rn().crossVectors(Le,Fe).normalize();let N=gd(1,xd(ve.y-H.y)*H.x),R=re?oe*(.76+.38*zi(Q*Ju)+.24*zi(Ju*Q*2.3))*(1-.956*Q**13):oe+(ue-oe)*Q,X=Ne.clone().lerp(F,gd(.999,.065+.9*N+.14*Q)).multiplyScalar(we);he.push({p:ve,side:Le,front:xe,size:R,tone:X,h:N})}return l.grid(B,z,ke,(Xe,Q)=>{let{p:ve,side:Fe,front:Le,size:N,tone:R,h:X}=he[Math.round(Xe*B)],ie=Q*zg,ce=ve.clone().addScaledVector(Fe,N*Gs(ie)).addScaledVector(Le,N*zi(ie));return u.push(R.x,R.y,R.z),h.push(K.x,H.y,H.z),y.push(G.x,G.y,G.z,se),[ce.x,ce.y,ce.z,re?Xe:ue<1?Bg(X*.77,Xe):X*.77,Q]}),(re||ue<1.12&&x()<.43)&&(d.push(ne.x,ne.y,ne.z),p.push(ke,(re?26:14)*(.75+x()*.5)),g.push(K.x,H.y,H.z),m.push(G.x,G.y,G.z,se)),ee}function E(H,G,J){let{x:ne,y:oe,z:ue}=H;l.grid(4,9,-1,(Z,B)=>{let z=zg*B,K=(Z-.5)*Ju,re=1+.18*Gs(3*z+ne)+.11*zi(5*z+oe+Z*3),se=Gs(K)*re,ee=ne+G*se*Gs(z),Ne=oe+J*(zi(K)-.22+.17*se*Gs(z*4+ne)),F=.29+.17*zi(z*3+ne)+Z*.43;return u.push(.11+.25*F,.14+.16*F,.225+.15*F),h.push(ne,oe,.002),y.push(ne,oe,ue,-1),[ee,Ne,ue+G*.71*se*zi(z),Z,B]})}function C(H,G,J,ne,oe,ue,Z){let B=new Rn(1/ne,900-G,.089),z=new Rn(H,B.y,J);function K(se,ee,Ne,F,ke,we){let xe=(x()-.5)*.39,he=se.clone().add(new Rn(zi(ee)*Ne,Gs(ee)*Ne,(x()-.45)*Ne*.43)),Xe=se.clone().lerp(he,.54).add(new Rn(Gs(ee)*xe*Ne,-zi(ee)*xe*Ne,(x()-.5)*.17*Ne)),Q=ke===0,ve=Q?.86*(xd(he.x*.077+he.y*.119)%1)**2-.18:-1,Fe=S(B,se,Xe,he,F,Q?.63:F*.72,ue,ke>=2?4:3,ke>1?5:4,z,!1,ve);if(Q)return;let Le=we*(.36+x()*.42);K(he,ee*.58+.21*oe+(x()-.52)*.44,Ne*(.68+.14*x()),F*.729,ke-1,-we),K(Fe.getPoint(.5+.24*x()),Bg(-1.41,gd(1.41,ee*.78+Le)),Ne*(.65+.24*x()),F*.67,ke-1,we)}E(z,.145*ne,.075*ne);let re=z.clone().add(new Rn(ne*.115*oe,.137*ne,3));S(B,z,z.clone().lerp(re,.56),re,ne*.061,ne*.029,ue,3,6,z);for(let se=-1;se<=1;se++)K(re,oe+.76*se,ne*(se===0?.315:.286),ne*.024,Z,se<0?-1:1)}function b(H,G,J,ne,oe,ue,Z){let B=new Rn(1/oe,900-G,.11),z=new Rn(H,B.y,J);E(z,ne*.88,ne*.32);for(let K=0;K<ue;K++){let re=K*2.39996,se=s3((K+.33)/ue),ee=Gs(re)*ne*se,Ne=zi(re)*ne*se*.53,F=new Rn(H+.62*ee,B.y-1-.15*Ne,J+Ne),ke=oe*(1.15-.51*se)*(.84+x()*.27),we=new Rn(H+ee+ke*(.25-x()*.39),F.y+ke,F.z+Ne*.59),xe=F.clone().lerp(we,.49).add(new Rn(ke*(.38-x()*.66),0,ke*.083));S(B,F,xe,we,ke*(.071+.064*x()),0,Z,K<8?6:7,6,z,!0,se>.81?(se-.82)*4-.17:-1)}}let M=[8858957,16755841,.04],P=[5580644,16427479,.24],T=[739666,6605997,.97],A=[8208697,16757858,.125];C(1464,595,74,143,-.38,M,3),b(411,715,236,29,57,10,P),b(1458,770,298,37,64,12,T),b(78,793,264,46,83,10,M),f.push(l.ix.length),w.push(d.length/3),C(137,539,93,101,.44,A,3),b(572,772,152,25,46,10,T),b(1247,746,256,25,42,9,M),b(1561,626,212,31,55,10,P),f.push(l.ix.length),w.push(d.length/3),C(38,694,247,112,.59,P,3),b(236,833,314,38,58,14,T),b(1344,836,320,32,60,13,P),b(1545,790,308,37,83,12,M),f.push(l.ix.length),w.push(d.length/3);let L=l.finish();L.setAttribute("pigment",new rt(u,3)),L.setAttribute("root",new rt(h,3)),L.setAttribute("bud",new rt(y,4));let U={t:e,daylight:t,skyMix:i,conditions:s,px:r,habitat:o,tide:a,reef:{value:c}},k=new it(L,new $e({uniforms:U,vertexShader:r3,fragmentShader:o3,side:bt}));k.renderOrder=3,n.add(k);let D=new Pt;D.setAttribute("position",new rt(d,3)),D.setAttribute("root",new rt(g,3)),D.setAttribute("tint",new rt(p,2)),D.setAttribute("bud",new rt(m,4));let O=new yi(D,new $e({uniforms:U,vertexShader:a3,fragmentShader:c3,transparent:!0,depthWrite:!1,blending:is}));return O.renderOrder=1150,n.add(O),(H,G)=>{L.setDrawRange(0,f[H]),O.visible=G>.003,D.setDrawRange(0,w[H])}}var Jo={value:1},dc={value:new W(1,.4,.5)},Wg=dc.value.clone(),bd={value:0},Gg={value:0},yd={value:1},Yo=new ct(.35,.35,.18,.45),fc={value:Yo.clone()},Xg=Yo.clone(),Zo={value:new We(.5,0)},qg=.5,Yg={value:new We(0,.22)},Zg=!1,Jg=yd,_d=n=>{};function $g(n){Jo.value=n===0?0:n===2?2:1,_d(Jo.value)}function jg(n){Zg=[95,96,99].includes(n?.weather?.code)}function Md(n){if(!n)return;let e=(i,s)=>Number.isFinite(i)?Math.max(0,Math.min(1,i)):s;Wg.set(e(n.quality,1),e(n.phyto,.4),e(n.algae,.5));let t=n.habitat;Xg.set(e(t?.coral,Yo.x),e(t?.grass,Yo.y),e(t?.film,Yo.z),e(t?.plankton,Yo.w)),qg=e(t?.flow,.5)}var vd=410228;function Kn(){return vd=Math.imul(vd,1664525)+1013904223>>>0,vd/4294967296}var l3=`
varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,u3=`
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
}`;function h3(){let n=[],e=[];function t(r,o){let a=n.length/3,c=o.map(([l,u])=>new We(l,900-u));for(let l of c)n.push(l.x,l.y,r);for(let l of Pa.triangulateShape(c,[]))e.push(...l.map(u=>u+a))}t(239,[[1117,786],[1148,771],[1154,760],[1170,756],[1172,747],[1188,744],[1200,730],[1218,725],[1220,710],[1241,702],[1261,688],[1297,684],[1326,763],[1326,859],[1226,859],[1213,821],[1173,810],[1144,810],[1144,800],[1116,795]]),t(72,[[0,519],[32,515],[68,512],[113,511],[116,490],[136,480],[174,481],[197,492],[239,490],[264,495],[294,489],[319,495],[348,509],[371,513],[401,525],[362,536],[317,555],[303,565],[334,569],[290,584],[244,590],[251,605],[300,617],[330,633],[313,671],[191,696],[0,696]]),t(168,[[0,655],[45,683],[112,707],[146,724],[163,754],[194,772],[223,798],[245,826],[267,858],[313,891],[316,900],[0,900]]),t(126,[[1220,786],[1264,754],[1284,748],[1324,747],[1344,733],[1368,718],[1438,715],[1393,690],[1481,678],[1530,648],[1581,641],[1600,629],[1600,900],[1250,900]]),t(51,[[1600,0],[1379,0],[1364,16],[1329,23],[1321,65],[1298,79],[1316,106],[1308,131],[1338,164],[1368,158],[1398,139],[1446,164],[1477,217],[1523,239],[1537,243],[1555,317],[1544,344],[1565,378],[1550,402],[1558,459],[1600,483]]);let i=new Pt;i.setAttribute("position",new rt(n,3)),i.setIndex(e);let s=new it(i,new cr({colorWrite:!1,side:bt,depthWrite:!0}));return s.renderOrder=-990,s}async function Kg(n,e,t,i,s,r,o){let a=await new La().loadAsync("reef.png");a.anisotropy=2;let c={image:{value:a},skyMix:i,focus:s,conditions:r,sunArc:o,t:e,daylight:t,quality:Jo,cellDensity:dc,flash:Gg,habitat:fc},l=new it(new Tn(1600.5,900.5),new $e({vertexShader:l3,fragmentShader:u3,uniforms:c,depthWrite:!1}));l.position.set(800,450,-810),l.renderOrder=-1e3,n.add(l,h3());let u=Hg(n,e,t,i,r,yd,fc,Zo,a),h=0,d=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;l.onBeforeRender=()=>{let p=e.value,g=Math.min(.25,Math.max(.001,p-h));h=p;let y=1-Math.exp(-g*.54);dc.value.lerp(Wg,y),fc.value.lerp(Xg,y),Zo.value.set(Zo.value.x+(qg-Zo.value.x)*y,i.value.z),yd.value=Jg.value,Yg.value.set(s.value,.22+.37*(o.value.x-.5)),bd.value=r.value.z*.74+r.value.y*.26;let m=(p+39)%67;Gg.value=!d&&Zg&&Jo.value>0&&m<2?Math.sin(m*Math.PI*.5)**3*r.value.y:0,u(Jo.value,i.value.z)}}function Qg(n,e,t,i){Jg=i;let s=new Pt,r=[],o=[];for(let l=0;l<780;l++){let u=l%10===9,h=Math.floor(l/10)%5;r.push(u?[98,366,1173,1417,1504][h]+48*Kn():1600*Kn(),900*Kn(),u&&h===0?272+Kn()*154:-440+Kn()*830),o.push(Kn(),Kn(),u?1:l%13===0?2:0)}s.setAttribute("position",new rt(r,3)),s.setAttribute("attr",new rt(o,3));let a=new $e({transparent:!0,depthWrite:!1,blending:is,uniforms:{t:e,daylight:t,px:i,cellDensity:dc,swell:bd,optics:Yg,habitat:fc,tide:Zo},vertexShader:`
 ${$u}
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
 }`}),c=new yi(s,a);return c.frustumCulled=!1,c.renderOrder=1200,n.add(c),c}function e1(n,e,t){let i=new An,s=[],r=[],o=[],a=[[46,-10,31,192,95],[143,-7,16,80,58],[460,-12,23,84,80],[1274,-13,22,126,67],[1520,0,31,201,136],[1596,70,8,145,27],[973,-13,13,56,72]];for(let[u,h]of[[0,.55],[.55,.82],[.82,1]]){for(let[d,p,g,y,m]of a)for(let f=Math.floor(u*g);f<Math.floor(h*g);f++){let w=2*Kn()-1,v=d+w*m*.68,x=(.32+Kn()*.78)*y,_=(Kn()-.5)*x*.93,S=(.021+Kn()*.055)*x,E=Kn()*20,C=370+Kn()*32,b=Math.abs(w)**2*1.21-.58+.07*Math.sin(E);i.grid(10,3,E,(M,P)=>{let T=S*(.12+Math.pow(Math.sin(Math.PI*(.07+.925*M)),.56))*(1-.76*M**9);return r.push(x,Math.sin(E)*.38,_/x),o.push(v,p,b),[v+M*_+M*x*.125*Math.sin(E+M*3.75)+(P-.5)*T*(.73+.31*Math.cos(E+M*6)),p+x*M,C+Math.sin(P*Math.PI)*T*.23+M*8]})}s.push(i.ix.length)}let c=i.finish();c.setAttribute("stem",new rt(r,3)),c.setAttribute("runner",new rt(o,3));let l=new it(c,new $e({side:bt,uniforms:{t:e,daylight:t,swell:bd,cellDensity:dc,habitat:fc,tide:Zo},vertexShader:`
 ${$u}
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
 }`}));_d=u=>l.geometry.setDrawRange(0,s[u]),_d(Jo.value),l.renderOrder=1,n.add(l)}var le=n=>document.getElementById(n),Dn=document.body,fn=le("view"),bn=(n,e,t)=>Math.min(Math.max(n,e),t),ci,Xs,ms,Gi={value:0},zn={value:1},mc={value:1},St=0,wt=0,Ed=1,lt=1,Nt=1,li=800,ui=450,Ht=1,hi=800,fi=450,nn=-1,pt=[],Ke=[],xs=new Go,vs=!1,Pn,Qu,t1;It.push(...Cu);var ju=0,ai=0,gs=[],Js="",ps=!1,ds=0,pc=0,th=0,u1,h1,f1,d1,qs=!1,kr,In=!1,Si,Ln=null,Pd,Gt,p1=0,Ko=new gn,Ys=new gn,gc=new gn,m1,$s,Mi=-1;function g1(n){let e=Ke.findIndex(t=>t.id===n);e<0||($t(!1),pt[e].obj.visible||(Mi=e,js()),xc(e))}function f3(n){Nr=0,p1=n.nest.id,$t(!1),Wi(!1),Ys.visible=gc.visible=Ko.visible=!1,Gt.open(n,Ke)}var x1="hunter";function v1(){!Ge.water?.web||Gt.active||(Nr=0,x1=In||"hunter",$t(!1),Wi(!1),Ys.visible=gc.visible=Ko.visible=!1,Gt.openChase(Ge.water.web))}function y1(n){let e=Gt.chasing;Gt.end(),Ys.visible=gc.visible=Ko.visible=!0,$t(),n&&e?Fr(x1):n&&(Ge.open(!0),wi.openAlbum(p1)),Yt()}var Ku=!1;function _1(){if(!ci||!vs||Ku)return;let n=Gt.active?Gt.filename:"\u73CA\u745A\u6D45\u6E7E";Ku=!0,requestAnimationFrame(()=>{try{ci.render(Xs,ms),fn.toBlob(e=>{if(Ku=!1,!e){qt("\u7167\u7247\u672A\u751F\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");return}let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="\u6F6E\u6C50-"+n+"-"+new Date(Date.now()+288e5).toISOString().slice(0,19).replace(/[T:]/g,"-")+".png",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4),qt("\u7167\u7247\u5DF2\u751F\u6210 \xB7 "+fn.width+" \xD7 "+fn.height)},"image/png")}catch{Ku=!1,qt("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u8FD9\u5F20\u7167\u7247")}})}var wi=Sg(ih,qt,f3,(n,e,t,i,s)=>Pd(n,e,t,i,s),g1),Ge=Tg(n=>{Ge.open(!1),xc(n)},n=>pt[n]?.obj.visible,wi),n1=!1,Ad="",Cd=null,Nr=0,Vn=p0({water:()=>Ge.water,animals:()=>Ke,wake:Yt,notify:qt,inspect:n=>$s.launch(String(n)),portrait:n=>Pd(Ge.water?.life.young.find(e=>e.id===n.uid)??n,n.marking,["\u4ED4\u9C7C","\u5E7C\u9C7C"].includes(n.stage),n.genes,Ge.water?.life.now),go(n){let e=Ge.water.life,t=Object.keys(e.fish).find(i=>e.fish[i].uid===n);t?g1(+t):e.young.some(i=>i.id===n)?ih({type:"young",id:n}):qt("\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\u6D45\u6E7E\uFF0C\u53EF\u5728\u65CF\u8C31\u67E5\u770B")},showNest:n=>{$t(!1),Ge.open(!0),wi.openAlbum(n)}});function nh(n=null){Cd=n,le("pressEntry").hidden=Ln?.type==="nest",le("lineButton").hidden=n===null}function b1(){let n=Ge.water?.web;if(!n||!In)return;let e=In==="hunter",t=In+":"+Ge.water.lastUpdate;if(t===Ad)return;Ad=t;let i=a=>Math.round(a*100)+"%";le("name").textContent=e?"\u84DD\u80CC\u91D1\u5C3E\u730E\u9C7C":"\u94F6\u9CDE\u5C0F\u9C7C\u7FA4",le("latin").textContent="\u7901\u95F4\u98DF\u7269\u7F51",le("mood").textContent=e?"\u6355\u98DF\u8005":"\u9975\u9C7C",le("which").textContent="\u8DDF\u968F\u79CD\u7FA4",le("switchShoal").textContent=e?"\u770B\u94F6\u9CDE\u9C7C\u7FA4":"\u770B\u730E\u9C7C";let s=document.createElement("strong");s.textContent=e?"\u730E\u9C7C\u4E30\u5EA6 "+i(n.hunters)+"\u3000\u6355\u98DF\u5F3A\u5EA6 "+i(n.hunt):"\u9975\u9C7C\u4E30\u5EA6 "+i(n.forage)+"\u3000\u8349\u7901\u5E87\u62A4 "+i(n.refuge);let r=e?"\u5B83\u6CBF\u9C7C\u7FA4\u8FB9\u7F18\u8FFD\u9010\u6389\u961F\u7684\u94F6\u9CDE\u5C0F\u9C7C\u3002\u5E38\u9A7B\u9C7C\u3001\u5E7C\u9C7C\u548C\u9C7C\u5375\u90FD\u4E0D\u5728\u5B83\u7684\u98DF\u8C31\u91CC\u3002":"\u5B83\u4EEC\u4EE5\u6D6E\u6E38\u751F\u7269\u4E3A\u98DF\uFF0C\u501F\u6D77\u8349\u548C\u73CA\u745A\u8EB2\u907F\u730E\u9C7C\u3002\u753B\u9762\u4E2D\u7684\u9C7C\u6570\u4F1A\u968F\u753B\u8D28\u8C03\u6574\u3002",o=document.createElement("small");o.textContent="\u6A21\u62DF\u79CD\u7FA4\uFF0C\u65E0\u4E2A\u4F53\u7F16\u53F7"+(n.lastCatch?" \xB7 \u6700\u8FD1\u6355\u98DF "+en(n.lastCatch):""),le("shoalInfo").replaceChildren(s,r,document.createElement("br"),o)}function Fr(n){$t(!1),Wi(!1),In=n,Ad="",Dn.classList.add("tracking"),le("card").classList.remove("lifted"),le("card").classList.add("shoalCard"),le("card").hidden=!1,b1(),Ht=n==="hunter"?St<wt?2.74:3.94:St<wt?1.42:2.93,Yt()}function d3(){if(n1)return;n1=!0;let n=new URLSearchParams(location.search),e=r=>n.getAll(r).length===1?n.get(r):"",t=e("nest"),i=e("fish"),s=e("dive");if(s){if($s.launch(s))return;if(/^-?[1-9][0-9]{0,12}$/.test(s)){Vn.family(+s);return}}if(e("shoal")==="chase")v1();else if(e("shoal")==="hunter"||e("shoal")==="school")Fr(e("shoal"));else if(e("lab")==="1")Vn.compare();else if(e("archive")==="photos")Vn.gallery();else if(i&&/^-?[1-9][0-9]{0,12}$/.test(i))Vn.family(+i);else if(e("archive")==="1")Vn.family();else if(t&&/^[1-9][0-9]{0,14}$/.test(t)){let r=Ge.water.life,o=+t;if(Xa(r).some(a=>a.id===o))Ge.open(!0),wi.openAlbum(o);else{let a=[...r.events].reverse().findIndex(l=>l.nest===o);if(a<0){Vn.family(void 0,o);return}Ge.open(!0),wi.tab(!0);let c=le("lifeEvents").children[a];c&&(c.style.outline="2px solid #8feade",c.scrollIntoView({block:"center"}))}}}function M1(n,e,t){$t(!1),hi=n,fi=e,Ht=t,rh()}le("coralView").onclick=()=>M1(1414,529,St<wt?2.05:2.85);le("grassView").onclick=()=>M1(121,771,St<wt?2.16:2.8);le("watchChase").onclick=v1;le("huntView").onclick=()=>Fr("school");le("seeHunter").onclick=()=>Fr("hunter");le("switchShoal").onclick=()=>Fr(In==="hunter"?"school":"hunter");le("openPedigree").onclick=()=>Vn.family();le("openPhotos").onclick=Vn.gallery;le("testWater").onclick=()=>{Ge.water&&Vn.compare()};le("lineButton").onclick=()=>{Cd!==null&&Vn.family(Cd)};function ih(n){$t(!1),Wi(!1),Dn.classList.add("tracking"),Ln=n,le("card").classList.toggle("eggCard",n.type==="nest"),wi.observe(n),nh(n.type==="young"?n.id:null),le("card").hidden=!1,Ht=n.type==="young"?bn(St/(lt*154),3.2,6.4):bn(St/(lt*209),1.73,5.8),Yt()}function p3(){if(!Ln)return;let n=Si.position(Ln);if(!n){let e=Ge.water?.life?.young?.find(i=>i.nest===Ln.id);if(Ln.type==="nest"&&e){ih({type:"young",id:e.id}),qt("\u9C7C\u5375\u5DF2\u5B75\u5316\uFF0C\u6B63\u5728\u8DDF\u968F\u65B0\u751F\u4ED4\u9C7C");return}let t=Ln.type==="nest"?"\u6C42\u5076\u7ED3\u675F\uFF0C\u4EB2\u9C7C\u6682\u7F13\u7E41\u6B96":"\u8FD9\u6761\u9C7C\u5DF2\u8FC1\u5F80\u5916\u7901";$t(),qt(t);return}hi=n.x,fi=n.y+Math.min(wt*.19,le("card").offsetHeight*.58)/(Ht*lt),le("card").classList.remove("lifted")}function i1(n){if(nn>=0&&Ge.water){let e=Ke[nn]?.id;Ge.water.life.fish[e]?.uid!==n.life.fish[e]?.uid&&($t(),qt("\u6D45\u6E7E\u8FCE\u6765\u65B0\u4E00\u4EE3\uFF0C\u53EF\u5728\u5BB6\u65CF\u76F8\u518C\u67E5\u770B"))}Si.update(n.life,Ke),wi.update(n,qs);for(let e=0;e<Ke.length;e++){let t=Ke[e],i=n.life.fish[t.id];i&&(t.genes=i.genes,os(pt[e],i,n.life.now))}}function s1(n){Ng(n),jg(n)}var S1=n=>n.k>=9?Bo(n,Gi,zn,Xu):n.k===8?Oo(n,Gi,zn):Li(n,Gi,zn);function js(){let n=0,e=Mi>=0&&!zu(Ke[Mi],Mi,Lr())?Ke.findIndex((t,i)=>t.k===Ke[Mi].k&&zu(t,i,Lr())):-1;pt.forEach((t,i)=>{t.obj.visible=i!==e&&(i===Mi||zu(Ke[i],i,Lr())),t.obj.visible&&n++}),Si.setLevel(Lr()),le("count").textContent="18 \u7C7B \xB7 "+n+" \u4E2A"+(Si.count?" + "+Si.count+" \u5C3E\u5B50\u4EE3":""),nn>=0&&(le("next").hidden=qu()||Ke.filter((t,i)=>t.k===Ke[nn].k&&pt[i].obj.visible).length<2),$g(qo()),u1.geometry.setDrawRange(0,[300,540,780][qo()])}function ea(){Js="",qt(),Dn.classList.remove("aiming");for(let n of["feed","tap","wave"])le(n).setAttribute("aria-pressed","false")}function sh(){ps=!1,le("tour").setAttribute("aria-pressed","false"),le("tourCaption").hidden=!0,Hi=-1}function Sd(n){let e=Js===n;Ge.open(!1),fs(),sh(),ea(),!(e||!qs)&&(Js=n,le(n).setAttribute("aria-pressed","true"),Dn.classList.add("aiming"),qt(n==="wave"?"\u70B9\u4E00\u4E0B\u9C7C\u7FA4\u9644\u8FD1\uFF0C\u5411\u5B83\u4EEC\u62DB\u624B":n==="tap"?"\u70B9\u4E00\u4E0B\u6C34\u9762\uFF0C\u8F7B\u6572\u7F38\u58C1":"\u70B9\u4E00\u4E0B\u6C34\u9762\uFF0C\u6492\u4E0B\u9C7C\u98DF",0),Yt())}async function m3(n){let e=Js,t=bn(li+(n.clientX-St/2)/(lt*Nt),0,1600),i=bn(ui+(n.clientY-wt/2)/(lt*Nt),0,900);ea(),e==="tap"&&Pg()&&!xg(n.clientX/St*2-1)&&qt("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u64AD\u653E\u6572\u51FB\u58F0");try{let s=await fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:e,x:t,y:i,tier:Lr()})});if(s.status===429)qt("\u7A0D\u7B49\u7247\u523B\uFF0C\u8BA9\u9C7C\u7FA4\u7F13\u4E00\u7F13");else if(s.status===409&&e==="feed")qt("\u6D45\u6E7E\u6B63\u5728\u6362\u6C34\u589E\u6C27\uFF0C\u6C34\u8D28\u6062\u590D\u540E\u518D\u6295\u5582");else if(!s.ok)qt("\u4E92\u52A8\u672A\u751F\u6548\uFF0C\u8BF7\u68C0\u67E5\u6816\u5C9B\u767B\u5F55\u72B6\u6001");else if(e==="wave"){let{count:r}=await s.json();qt(r?r+" \u6761\u9C7C\u6CE8\u610F\u5230\u4E86\u4F60":"\u9644\u8FD1\u6CA1\u6709\u9C7C\u56DE\u5E94\uFF0C\u8BD5\u8BD5\u9760\u8FD1\u6E38\u52A8\u7684\u9C7C\u7FA4")}}catch{qt("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u4E92\u52A8\u672A\u9001\u8FBE")}}var r1=["nest",9,"silver",1,"fan",8,"pearl",10,"grass",3,11,0,12,6,4,14,2,16,7],Hi=-1,Id=0,Dr=!0;try{Dr=localStorage.getItem("tide-subtitles")!=="0"}catch{}function o1(n){let e=Ge.water?.life,t=(r,o)=>pt[o]?.obj.visible,i=n==="pearl"?Ke.findIndex((r,o)=>t(r,o)&&e?.fish[r.id]?.genes?.rare):-1;if(i>=0)return i;let s=[];for(let r=0;r<Ke.length;r++)t(Ke[r],r)&&Ke[r].k===n&&s.push(r);return s[Id%s.length]??-1}function g3(n){if(!ps||!pt.length)return;ds+=n,ds>22&&(ds=0,pc=(pc+1)%r1.length,Hi=-1,pc||Id++);let e=r1[pc],t=Ge.water?.life,i=t?.nests.find(g=>g.laid<=t.now),s=t?.young[0],r=bn(Math.min(ds/6,(22-ds)/5),0,1),o=r*r*(3-2*r),a=800,c=450,l=1.35,u="",h="";if(e==="nest"&&(i||s)){let g=i||s;a=g.x,c=g.y-(i?10:55),l=St<wt?1.9:3.05,u=i?"\u5B88\u5728\u5375\u65C1":"\u65B0\u751F\u7684\u6D45\u6E7E",h=i?"\u7B2C "+g.id+" \u7A9D \xB7 "+g.count+" \u679A"+It[g.k][0]+"\u5375":"\u7B2C "+g.nest+" \u7A9D \xB7 "+It[g.k][0]+"\u5E7C\u9C7C"}else if(e==="silver")a=kr.x,c=330,l=St<wt?1.28:2.12,u="\u94F6\u9CDE\u6C34\u9053",h="\u7559\u610F\u9C7C\u7FA4\u8FB9\u7F18\u7684\u8FFD\u9010";else if(e==="fan"||e==="grass"){let g=e==="fan";a=g?1414:128,c=g?529:772,l=St<wt?1.77:2.36,a+=Math.sin(ds*.16)*26,u=g?"\u6D77\u6247\u7901":"\u6D77\u8349\u6E7E",h=g?"\u679D\u68A2\u968F\u6D77\u6D41\u8212\u5C55":"\u6C14\u6CE1\u6B63\u4ECE\u6D77\u8349\u95F4\u5347\u8D77"}else{(Hi<0||!pt[Hi]?.obj.visible)&&(Hi=o1(e==="nest"?2:e),Hi<0&&(Hi=o1(6)));let g=pt[Hi],y=Ke[Hi];if(!g||!y)return;let m=t?.fish[y.id],f=g.obj;a=f.position.x,c=900-f.position.y,l=bn(Math.min(St*.37,wt*.34)/(lt*y.L),1.15,2.6),u=Ge.water.names?.[y.id]||It[y.k][0],h=(m?.genes?.rare?"\u73CD\u73E0\u5F02\u8272 \xB7 ":m?"\u7B2C "+m.generation+" \u4EE3 \xB7 ":"")+It[y.k][1]}hi=a,fi=c,Ht=1+(l-1)*o;let d=le("tourCaption"),p=Dr&&ds>4&&ds<12;d.hidden===p&&(d.hidden=!p),p&&le("tourTitle").textContent!==u&&(le("tourTitle").textContent=u),p&&le("tourDesc").textContent!==h&&(le("tourDesc").textContent=h)}function Zs(n=""){le("warning").textContent=n,le("warning").hidden=!n}function Yt(){Dn.classList.remove("quiet"),clearTimeout(t1),t1=setTimeout(()=>{le("catalog").hidden&&le("settings").hidden&&le("ecoPanel").hidden&&!Js&&Dn.classList.add("quiet")},4500)}function Qo(){St=innerWidth,wt=innerHeight,Ed=Math.min(window.devicePixelRatio||1,Math.sqrt(Lg()/(St*wt)),2)*pd(),ci.setDrawingBufferSize(St,wt,Ed),lt=Math.max(St/1600,wt/900)}function x3(){let n=St/(2*Nt*lt),e=wt/(2*Nt*lt);li=bn(li,n,1600-n),ui=bn(ui,e,900-e),ms.left=li-n,ms.right=li+n,ms.top=900-ui+e,ms.bottom=900-ui-e,ms.updateProjectionMatrix(),mc.value=Nt*lt*Ed,Zm(mc.value)}function rh(){let n=St/(2*Ht*lt),e=wt/(2*Ht*lt);hi=bn(hi,n,1600-n),fi=bn(fi,e,900-e)}function $o(n,e=St/2,t=wt/2){sh(),fs();let i=bn(n,1,Ln?8:4.5);nn===-1&&(hi+=(e-St/2)*(1/Ht-1/i)/lt,fi+=(t-wt/2)*(1/Ht-1/i)/lt),Ht=i,rh(),Yt()}function wd(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):Dn.requestFullscreen?Dn.requestFullscreen().catch(()=>Zs("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F")):Dn.webkitRequestFullscreen?Dn.webkitRequestFullscreen():(Zs("\u8BF7\u7528\u6D4F\u89C8\u5668\u7684\u5168\u5C4F\u6A21\u5F0F\u89C2\u770B"),setTimeout(()=>Zs(),3200))}function Wi(n){Ge.open(!1),fs(),ea(),n&&!le("list").childElementCount&&v3(),le("catalog").hidden=!n,Dn.classList.toggle("browsing",n),Yt()}function $t(n=!0){Mi>=0&&(Mi=-1,js()),In=!1,Ln=null,le("card").classList.remove("shoalCard","eggCard"),nh(),wi.end(),Ge.open(!1),Ge.selected(-1),sh(),fs(),ea(),nn=-1,Dn.classList.remove("tracking"),le("card").hidden=!0,n&&(Ht=1,hi=800,fi=450),Yt()}function xc(n){if(n<0||!pt[n])return;Mi>=0&&n!==Mi&&(Mi=-1,js()),In=!1,Ln=null,le("card").classList.remove("shoalCard","eggCard"),nh(),wi.end(),sh(),Wi(!1),nn=n,Dn.classList.add("tracking");let e=Ke[n],t=e.k,i=It[t];le("name").textContent=i[0],le("latin").textContent=i[1],le("desc").textContent=i[2];let s=Ke.filter((r,o)=>r.k===t&&pt[o].obj.visible);le("next").hidden=qu()||s.length===1,le("which").textContent=le("next").hidden?"\u8DDF\u968F\u4E2D":"\u8DDF\u968F\u4E2D  \xB7  "+(s.indexOf(e)+1)+" / "+s.length,Ge.selected(n),nh(Ge.water?.life.fish[e.id]?.uid??null),le("card").hidden=!1,Ht=bn(Math.min(St*.35,wt*.32)/(lt*e.L),1.58,4.35),Yt()}function v3(){ci.setDrawingBufferSize(192,132,1),ci.setClearColor(0,0);for(let i=0;i<It.length;i++){let s=new wn,r=new ni(-.68,.68,.47,-.47,.1,4400);r.position.set(0,0,1900);let a=S1({k:i,L:1,seed:.55});a.pose(0,900,122,0,0,.09,i===10?.65:i===9?.45:i===12?.89:0,.23),a.obj.position.set(i===13?-.14:i===10?.18:0,i===8?.17:i===3?-.09:0,0),a.obj.scale.setScalar({8:.64,3:.94,9:1.03,10:.87,11:.86,13:.81,15:.9}[i]||1.07),s.add(a.obj),ci.render(s,r);let c=new Image;c.alt="",c.src=fn.toDataURL("image/png");let l=document.createElement("button");l.append(c,document.createTextNode(It[i][0])),le("list").appendChild(l),l.onclick=()=>{let u=1/0,h=-1;Ke.forEach((d,p)=>{if(d.k!==i||!pt[p].obj.visible)return;let g=pt[p].obj.position,y=Math.abs(g.x-800)+Math.abs(g.y-450)*.65-g.z*.2;y<u&&(u=y,h=p)}),xc(h)},a.obj.material.dispose()}let n=new wn,e=new ni(-56,56,38.5,-38.5,.1,4e3);e.position.z=1500;let t=Bs({value:1},4);n.add(t.school);for(let[i,s]of[["hunter","\u84DD\u80CC\u91D1\u5C3E\u730E\u9C7C"],["school","\u94F6\u9CDE\u5C0F\u9C7C\u7FA4"]]){let r=document.createElement("button"),o=document.createElement("small");r.className="podLink",o.textContent="\u98DF\u7269\u7F51 \xB7 \u8DDF\u968F\u79CD\u7FA4 \u203A";let a=i==="hunter",c=new Image,l=a?[[0,0,47,.05]]:[[9,24,18,.05],[-27,5,17,-.12],[16,-5,22,.12],[-15,-24,15,.08]];t.mesh.instanceCount=l.length,l.forEach(([u,h,d,p],g)=>{t.coords.setXYZW(g,u,900-h,d,p),t.swim.setXYZW(g,.09,g*2.18,a?1:0,.14)}),t.coords.needsUpdate=t.swim.needsUpdate=!0,ci.render(n,e),c.alt="",c.src=fn.toDataURL("image/png"),r.append(c,s,o),r.onclick=()=>Fr(i),le("list").append(r)}t.school.material.dispose(),t.mesh.dispose(),Qo()}function w1(){if(document.hidden)return;let n=new EventSource("./live");Pn=n,n.addEventListener("lagoon",e=>{if(n!==Pn)return;let t=JSON.parse(e.data);xs=new Go(t.dt*1e3),Ke=t.fish,Hi=-1,ju=t.tickBase||0,s1(t.sky),gs=t.events,qs=t.canTouch,le("feed").hidden=le("tap").hidden=le("wave").hidden=!qs,le("hoverOption").hidden=!qs||!matchMedia("(any-hover: hover)").matches,!qs&&Js&&ea();for(let i of pt)Ko.remove(i.obj),i.obj.material.dispose();pt=Ke.map(i=>{let s=S1(i);return Ko.add(s.obj),s}),i1(t.eco),le("foodLeft").hidden=!0,js(),Ge.initial(Ke,t.eco,t.behavior),Md(t.eco),kr.sync(t.eco,ai,!0)}),n.addEventListener("sky",e=>{n===Pn&&s1(JSON.parse(e.data))}),n.addEventListener("ecology",e=>{if(n!==Pn)return;let t=JSON.parse(e.data),i=Si.count;if(!Gt.active&&!$s?.active&&Ge.water){let s=t.life.events.at(-1);s&&s.at>Ge.water.life.now?Vn.request("\u7B2C "+s.nest+" \u7A9D \xB7 "+s.type+"\u65F6\u7684\u6D45\u6E7E"):t.web.captures>Ge.water.web.captures&&(Nr=performance.now()+1850)}i1(t),Ge.readings(t),Md(t),kr.sync(t,ai),Si.count!==i&&js()}),n.addEventListener("names",e=>{if(n!==Pn||!Ge.water)return;let t={...Ge.water,names:JSON.parse(e.data)};wi.update(t,qs),Ge.readings(t)}),n.addEventListener("behavior",e=>{n===Pn&&Ge.movement(JSON.parse(e.data))}),n.addEventListener("bites",e=>{if(n===Pn)for(let{serial:t,bite:i}of JSON.parse(e.data)){let s=gs.find(r=>r.serial===t);s&&!s.bites.some(r=>r.i===i.i)&&s.bites.push(i)}}),n.addEventListener("wave",e=>{if(n!==Pn||Gt.active||document.hidden)return;Ur=JSON.parse(e.data),Ur.until=performance.now()+1750;let t=le("greeting");t.hidden=!1;for(let i of t.getAnimations({subtree:!0}))i.currentTime=0}),n.addEventListener("action",e=>{if(n!==Pn)return;let t=JSON.parse(e.data);t.type==="feed"&&t.ids.length===0&&qt("\u9644\u8FD1\u7684\u9C7C\u5DF2\u5403\u9971\uFF0C\u6B8B\u9975\u4F1A\u8FDB\u5165\u5206\u89E3\u5FAA\u73AF"),gs=gs.filter(i=>i.expires>t.start&&(t.type==="feed"||i.type!=="tap")).concat(t)}),n.onmessage=e=>{if(n!==Pn)return;let t=atob(e.data),i=new Uint8Array(t.length);for(let r=0;r<i.length;r++)i[r]=t.charCodeAt(r);let s=Array.from(new Float32Array(i.buffer));xs.frames.length&&s[0]+ju<xs.frames.at(-1).packet[0]-4194304&&(ju+=8388608),s[0]+=ju,s.length===1+pt.length*8&&(vs||(vs=!0,Zs(),clearTimeout(Qu),Dn.classList.add("ready"),Yt(),d3()),xs.push(s,performance.now()))},n.onerror=async()=>{if(!(n!==Pn||document.hidden)){vs=!1,Zs("\u6B63\u5728\u91CD\u8FDE\u6816\u5C9B\u2026");try{let e=await fetch("./health",{cache:"no-store"});if(e.status===401||e.status===403){n.close(),location.replace("/");return}}catch{}n.readyState===2&&setTimeout(()=>{Pn===n&&w1()},2400)}}}var eh=0,Td=0,jo=0,Rd=0,Ur=null;function T1(n){if(document.hidden){jo=0;return}jo=requestAnimationFrame(T1);let e=bg(n,th,Ir());if(!e)return;th=e,vs&&Ig(n)&&(Qo(),js());let t=eh?bn((n-eh)/1e3,0,.1):0;if(eh=n,Gi.value=(n-Rd)*.001,xs.frames.length){let r=xs.read(n,Ir());if(ai=r[0],gs.length){gs=gs.filter(c=>c.expires>ai);let o=0;for(let c of gs)if(c.type==="feed"){let l=0;for(let u of c.bites||[])if(ai>=u.at&&l++,ai>=u.at&&ai-u.at<5){let h=pt[Ke.findIndex(d=>d.id===u.by)];h&&(h.lastBite=u.at)}o+=Bu-l}let a=le("foodLeft");a.hidden=!o,o&&a.textContent!==String(o)&&(a.textContent=String(o))}for(let o=0;o<pt.length;o++){if(!pt[o].obj.visible)continue;if(pt[o].lastBite){let c=pt[o],l=bn((ai-c.lastBite)/5,0,1);c.obj.material.uniforms.gulp.value=Math.sin(l*Math.PI),l===1&&(c.lastBite=0)}let a=o*8+1;Ke[o].k===8&&pt[o].quality(Ke[o].L*mc.value),pt[o].pose(r[a],r[a+1],r[a+2],r[a+3]%(2*Math.PI),r[a+4],r[a+5]%(200*Math.PI),r[a+6],r[a+7])}Si.animate(ai,Ln)}if(Gt.active){let r=Gt.draw(t,St,wt,lt);hi=r.x,fi=r.y,Ht=r.z}else{if(kr.move(ai,qo(),t),In){let r=kr.focus(In);if(r){hi=r.x;let o=le("card"),a=r.y>(o.classList.contains("lifted")?638:700);o.classList.toggle("lifted",a),fi=r.y+(a?-1:1)*Math.min(wt*.22,o.offsetHeight*.6)/(Ht*lt)}b1()}p3(),g3(t)}if(nn!==-1&&pt[nn]){let r=pt[nn].obj;hi=r.position.x;let o=le("card"),a=900-r.position.y>(o.classList.contains("lifted")?637:687);o.classList.toggle("lifted",a);let c=Math.min(o.offsetHeight*.58,wt*.21)/(Ht*lt);fi=900-r.position.y+(a?-c:c)+(Ke[nn].k===8?.22*r.scale.x:0)}rh();let i=1-Math.exp(-t*(Gt.active?8:ps?.89:nn===-1?6:3.7));Nt+=(Ht-Nt)*i,li+=(hi-li)*i,ui+=(fi-ui)*i;let s=Math.round(Nt*10)/10+"\xD7";if(le("home").textContent!==s&&(le("home").textContent=s),x3(),Ur){let r=le("greeting");n>=Ur.until||Gt.active?(Ur=null,r.hidden=!0):r.style.transform="translate("+(St*.5+(Ur.x-li)*lt*Nt)+"px,"+(wt*.5+(Ur.y-ui)*lt*Nt)+"px)"}if(xs.frames.length&&(Og(t,zn,Nt),Gt.active?zn.value=Math.max(.88,zn.value):(h1(ai,gs,pt,Ke,qu()),f1(pt,Ke,qo()),d1(ai,pt,Ke,Ge.states,qo(),t))),$s.active){$s.draw(t);return}if(ci.render(Xs,ms),!Gt.active&&vs){if(Nr&&n>Nr&&(Nr=0,Vn.request("\u94F6\u9CDE\u6C34\u9053 \xB7 \u6355\u98DF\u65F6\u7684\u6D45\u6E7E")),!Nr&&n>a1){a1=n+12e4;let o=Object.values(Ge.states).find(a=>/护卵|求偶|结伴并游/.test(a.mode));o&&Vn.request(o.mode+"\u65F6\u7684\u6D45\u6E7E")}Vn.capture(fn)}}var a1=9e3,Vi=new Map,Ws=0;function c1(){let[n,e]=Array.from(Vi.values());return Math.hypot(n.x-e.x,n.y-e.y)}function l1(n){return kr.hit(li+(n.clientX-St/2)/(lt*Nt),ui+(n.clientY-wt/2)/(lt*Nt),(n.pointerType==="touch"?18:11)/(lt*Nt))}function y3(){vg(()=>xs),Dg((o=!0)=>{o&&$t(),th=0,Qo(),js(),fs(!0)},Yt,()=>{Ge.open(!1),ea()}),le("habitat").onclick=()=>{let o=le("ecoPanel").hidden;$t(!1),Wi(!1),Ge.open(o),Yt()},le("familyBack").onclick=()=>{$t(),Ge.open(!0),wi.tab(!0),Yt()},le("closeEco").onclick=()=>{Ge.open(!1),Yt()},le("bioDetails").ontoggle=()=>{Yt()},le("wave").onclick=()=>Sd("wave"),le("feed").onclick=()=>Sd("feed"),le("tap").onclick=()=>Sd("tap");let n=le("titles");n.setAttribute("aria-checked",String(Dr)),n.onclick=()=>{Dr=!Dr,n.setAttribute("aria-checked",String(Dr));try{localStorage.setItem("tide-subtitles",Dr?"1":"0")}catch{}},le("tour").onclick=()=>{let o=!ps;$t(),ps=o,ds=0,pc=0,Id=0,le("tour").setAttribute("aria-pressed",String(ps)),ps&&qt("\u81EA\u52A8\u5DE1\u6E38\u4E2D \xB7 \u8F7B\u89E6\u753B\u9762\u5373\u53EF\u505C\u6B62")},le("album").onclick=()=>{$t(!1),Wi(!0)},le("dismiss").onclick=()=>Wi(!1),le("screen").onclick=wd,le("snapshot").onclick=_1,le("diveEntry").onclick=()=>$s.open(Ke[nn],Ln,In),le("pressEntry").onclick=()=>m1.open(Ge.water,Ke[nn],Ln,In),le("out").onclick=()=>$o(Ht/1.4),le("in").onclick=()=>$o(Ht*1.4),le("home").onclick=()=>$t(),le("next").onclick=()=>{for(let o=1;o<=Ke.length;o++){let a=(o+nn)%Ke.length;if(pt[a].obj.visible&&Ke[a].k===Ke[nn].k){xc(a);return}}},le("stop").onclick=()=>$t(),addEventListener("resize",Qo),addEventListener("keydown",o=>{if(!($s?.active||le("soundings").open||le("rubbing").open)){if(o.target===le("nick")){o.key==="Escape"&&(le("renameForm").hidden=!0);return}if(Gt.active){o.key==="Escape"&&y1(!0),o.key===" "&&!(o.target instanceof HTMLButtonElement)&&(o.preventDefault(),Gt.toggle()),o.key.toLowerCase()==="f"&&wd();return}Yt(),o.key==="Escape"&&(le("ecoPanel").hidden?le("catalog").hidden?le("settings").hidden?$t():fs():Wi(!1):Ge.open(!1)),o.key.toLowerCase()==="f"&&wd(),(o.key==="+"||o.key==="=")&&$o(Ht*1.35),o.key==="-"&&$o(Ht/1.35)}});let e=!1,t,i=-1/0;try{e=localStorage.getItem("tide-curiosity")==="1"}catch{}let s=le("curious");s.setAttribute("aria-checked",String(e)),s.onclick=()=>{e=!e,s.setAttribute("aria-checked",String(e));try{localStorage.setItem("tide-curiosity",e?"1":"0")}catch{}};let r=()=>e&&qs&&vs&&!document.hidden&&!ps&&!Js&&!Gt.active&&nn<0&&!Ln&&!In&&!Vi.size&&le("catalog").hidden&&le("ecoPanel").hidden&&le("settings").hidden;fn.addEventListener("pointermove",o=>{if(clearTimeout(t),o.pointerType!=="mouse"||o.buttons||!r()||performance.now()-i<12e3)return;let{clientX:a,clientY:c}=o;t=setTimeout(()=>{if(!r()||document.elementFromPoint(a,c)!==fn)return;let l=bn(li+(a-St/2)/(lt*Nt),0,1600),u=bn(ui+(c-wt/2)/(lt*Nt),0,900);i=performance.now(),fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"hover",tier:Lr(),x:l,y:u})}).catch(()=>{})},1400)});for(let o of["pointerleave","pointerdown","wheel"])fn.addEventListener(o,()=>clearTimeout(t));fn.addEventListener("wheel",o=>{o.preventDefault(),!Gt.active&&$o(Ht*Math.exp(-.0019*o.deltaY),o.clientX,o.clientY)},{passive:!1}),fn.addEventListener("pointerdown",o=>{if(!Gt.active){if(le("ecoPanel").hidden||(Ge.open(!1),Yt()),!le("settings").hidden){fs(),Yt(),Ws=25;return}if(ps){$t(),Ws=25;return}fn.setPointerCapture(o.pointerId),Vi.set(o.pointerId,{x:o.clientX,y:o.clientY,pod:l1(o)}),Ws=0,Vi.size===2&&(Td=c1(),Ws=20),Yt()}}),addEventListener("pointermove",o=>{Yt();let a=Vi.get(o.pointerId);if(!a)return;let c=o.clientX-a.x,l=o.clientY-a.y;if(a.x=o.clientX,a.y=o.clientY,Ws+=Math.hypot(c,l),Vi.size===2){let u=c1();$o(Ht*u/Math.max(1,Td)),Td=u,Ws=30}else Ws>4&&nn===-1&&!In&&(hi-=c/(lt*Nt),fi-=l/(lt*Nt),rh())}),fn.addEventListener("pointercancel",o=>Vi.delete(o.pointerId)),fn.addEventListener("pointerup",o=>{let a=Vi.get(o.pointerId);if(Vi.delete(o.pointerId),!a||Gt.active||Vi.size||Ws>6)return;if(!le("catalog").hidden){Wi(!1);return}if(Js){m3(o);return}if(!Si)return;let c=Si.hit(li+(o.clientX-St/2)/(lt*Nt),ui+(o.clientY-wt/2)/(lt*Nt),15/(lt*Nt));if(c){ih(c);return}let l=1,u=-1;pt.forEach(({obj:d},p)=>{if(!d.visible)return;let g=(d.position.x-li)*lt*Nt+St/2,y=(900-ui-d.position.y)*lt*Nt+wt/2,m=d.scale.x*lt*Nt,f=Ke[p].k===8?O0(o.clientX-g,o.clientY-y,m,d.rotation.z):Math.hypot((g-o.clientX)/Math.max(17,m*.51),(y-o.clientY)/Math.max(16,m*(Ke[p].k===11?.54:.3)));f<l&&(u=p,l=f)});let h=a.pod||l1(o);h&&h.score<l?Fr(h.kind):u>=0?xc(u):(nn>=0||Ln||In)&&$t()}),fn.addEventListener("webglcontextlost",o=>{o.preventDefault(),Zs("\u753B\u9762\u6062\u590D\u4E2D\u2026")}),fn.addEventListener("webglcontextrestored",()=>location.reload())}async function _3(){ci=new hu({canvas:fn,alpha:!0,antialias:!0,powerPreference:"low-power"}),Xs=new wn,ms=new ni(0,1600,900,0,.1,4e3),ms.position.z=1500;let n=Kg(Xs,Gi,zn,Gu,dd,Wu,md);Qo(),e1(Xs,Gi,zn),u1=Qg(Xs,Gi,zn,mc),Xs.add(Ys,Ko,gc),kr=Mu(Ys,zn),Pd=lg(ci),m1=j0(ci),$s=cg(ci,()=>Ge.water,()=>Ke,Yt),Gt=N0(Xs,zn,y1,_1),h1=mg(Ys,Xu,mc),f1=gg(Ys,Gi,zn),d1=Eg(Ys,Gi,zn),Si=Tu(gc,Gi,zn),y3(),await n;function e(){Pn?.close(),Pn=null,vs=!1,xs=new Go,cancelAnimationFrame(jo),jo=0,Yu(!1),clearTimeout(Qu)}function t(){document.hidden||(Pn||w1(),jo||(performance.now()-Rd>72e5&&(Rd=performance.now()),uc(),Qo(),js(),eh=th=0,jo=requestAnimationFrame(T1)),Yu(!0),clearTimeout(Qu),Qu=setTimeout(()=>{vs||Zs("\u6B63\u5728\u8FDE\u63A5\u5C0F\u4E3B\u673A\u2026")},6100))}document.addEventListener("visibilitychange",()=>document.hidden?e():t()),addEventListener("pagehide",e),addEventListener("pageshow",i=>{i.persisted&&t()}),t()}_3().catch(n=>{console.error(n),Dn.classList.add("ready"),Zs("\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u6216\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
