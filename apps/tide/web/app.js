(()=>{var Zg=Object.defineProperty;var Jg=(n,e,t)=>e in n?Zg(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var mt=(n,e,t)=>Jg(n,typeof e!="symbol"?e+"":e,t);var Of=0,Mh=1,Bf=2;var Sh=1,zf=2,_i=3,Gi=0,pn=1,Et=2,Zi=0,Gs=1,Js=2,wh=3,Th=4,Vf=5,ms=100,Hf=101,Gf=102,Wf=103,Xf=104,qf=200,Yf=201,Zf=202,Jf=203,wc=204,Tc=205,$f=206,jf=207,Kf=208,Qf=209,ep=210,tp=211,np=212,ip=213,sp=214,Zc=0,Jc=1,$c=2,Ws=3,jc=4,Kc=5,Qc=6,el=7,Eh=0,rp=1,op=2,Ji=0,ap=1,cp=2,lp=3,up=4,hp=5,dp=6,fp=7;var Ah=300,$s=301,js=302,tl=303,nl=304,ga=306,Ec=1e3,ps=1001,Ac=1002,Sn=1003,pp=1004;var xa=1005;var ai=1006,il=1007;var vs=1008;var bi=1009,Ch=1010,Rh=1011,$r=1012,sl=1013,_s=1014,ui=1015,jr=1016,rl=1017,ol=1018,Kr=1020,Ph=35902,Ih=35899,Lh=1021,Dh=1022,Jn=1023,Vr=1026,Qr=1027,al=1028,cl=1029,Uh=1030,ll=1031;var ul=1033,ya=33776,va=33777,_a=33778,ba=33779,hl=35840,dl=35841,fl=35842,pl=35843,ml=36196,gl=37492,xl=37496,yl=37808,vl=37809,_l=37810,bl=37811,Ml=37812,Sl=37813,wl=37814,Tl=37815,El=37816,Al=37817,Cl=37818,Rl=37819,Pl=37820,Il=37821,Ll=36492,Dl=36494,Ul=36495,Nl=36283,Fl=36284,kl=36285,Ol=36286;var qo=2300,Cc=2301,Mc=2302,dh=2400,fh=2401,ph=2402;var mp=3200,gp=3201;var xp=0,yp=1,$i="",Nn="srgb",Xs="srgb-linear",Yo="linear",dt="srgb";var Hs=7680;var mh=519,vp=512,_p=513,bp=514,Nh=515,Mp=516,Sp=517,wp=518,Tp=519,gh=35044,Ks=35048;var Fh="300 es",oi=2e3,Zo=2001;var Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ff=1234567,Wo=Math.PI/180,Hr=180/Math.PI;function eo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function kh(n,e){return(n%e+e)%e}function $g(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function jg(n,e,t){return n!==e?(t-n)/(e-n):0}function Xo(n,e,t){return(1-t)*n+t*e}function Kg(n,e,t,i){return Xo(n,e,1-Math.exp(-t*i))}function Qg(n,e=1){return e-Math.abs(kh(n,e*2)-e)}function e1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function t1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function n1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function i1(n,e){return n+Math.random()*(e-n)}function s1(n){return n*(.5-Math.random())}function r1(n){n!==void 0&&(ff=n);let e=ff+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function o1(n){return n*Wo}function a1(n){return n*Hr}function c1(n){return(n&n-1)===0&&n!==0}function l1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function u1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function h1(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),m=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*m,a*l);break;case"YXY":n.set(c*m,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Br(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Bl={DEG2RAD:Wo,RAD2DEG:Hr,generateUUID:eo,clamp:je,euclideanModulo:kh,mapLinear:$g,inverseLerp:jg,lerp:Xo,damp:Kg,pingpong:Qg,smoothstep:e1,smootherstep:t1,randInt:n1,randFloat:i1,randFloatSpread:s1,seededRandom:r1,degToRad:o1,radToDeg:a1,isPowerOfTwo:c1,ceilPowerOfTwo:l1,floorPowerOfTwo:u1,setQuaternionFromProperEuler:h1,normalize:fn,denormalize:Br},Je=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],m=r[o+1],g=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=y;return}if(h!==y||c!==d||l!==m||u!==g){let f=1-a,p=c*d+l*m+u*g+h*y,w=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),S=Math.atan2(M,p*w);f=Math.sin(f*S)/M,a=Math.sin(a*S)/M}let x=a*w;if(c=c*f+d*x,l=l*f+m*x,u=u*f+g*x,h=h*f+y*x,f===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=M,l*=M,u*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],d=r[o+1],m=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*m-l*d,e[t+1]=c*g+u*d+l*h-a*m,e[t+2]=l*g+u*m+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),d=c(i/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"YXZ":this._x=d*u*h+l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"ZXY":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h-d*m*g;break;case"ZYX":this._x=d*u*h-l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h+d*m*g;break;case"YZX":this._x=d*u*h+l*m*g,this._y=l*m*h+d*u*g,this._z=l*u*g-d*m*h,this._w=l*u*h-d*m*g;break;case"XZY":this._x=d*u*h-l*m*g,this._y=l*m*h-d*u*g,this._z=l*u*g+d*m*h,this._w=l*u*h+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vu.copy(this).projectOnVector(e),this.sub(Vu)}reflect(e){return this.sub(Vu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vu=new W,pf=new Xi,qe=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],m=i[5],g=i[8],y=s[0],f=s[3],p=s[6],w=s[1],v=s[4],x=s[7],M=s[2],S=s[5],E=s[8];return r[0]=o*y+a*w+c*M,r[3]=o*f+a*v+c*S,r[6]=o*p+a*x+c*E,r[1]=l*y+u*w+h*M,r[4]=l*f+u*v+h*S,r[7]=l*p+u*x+h*E,r[2]=d*y+m*w+g*M,r[5]=d*f+m*v+g*S,r[8]=d*p+m*x+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,m=l*r-o*c,g=t*h+i*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(s*l-u*i)*y,e[2]=(a*i-s*o)*y,e[3]=d*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=m*y,e[7]=(i*c-l*t)*y,e[8]=(o*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Hu.makeScale(e,t)),this}rotate(e){return this.premultiply(Hu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hu=new qe;function Oh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ep(){let n=Gr("canvas");return n.style.display="block",n}var mf={};function Wr(n){n in mf||(mf[n]=!0,console.warn(n))}function Ap(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var gf=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d1(){let n={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xs]:{primaries:e,whitePoint:i,transfer:Yo,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),n}var st=d1();function Hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Tr,Rc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Tr===void 0&&(Tr=Gr("canvas")),Tr.width=e.width,Tr.height=e.height;let s=Tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hi(t[i]/255)*255):t[i]=Hi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f1=0,Xr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=eo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gu(s[o].image)):r.push(Gu(s[o]))}else r=Gu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Gu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var p1=0,Wu=new W,on=class n extends Wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ps,s=ps,r=ai,o=vs,a=Jn,c=bi,l=n.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=eo(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ec:e.x=e.x-Math.floor(e.x);break;case ps:e.x=e.x<0?0:1;break;case Ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ec:e.y=e.y-Math.floor(e.y);break;case ps:e.y=e.y<0?0:1;break;case Ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Ah;on.DEFAULT_ANISOTROPY=1;var ct=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],m=c[5],g=c[9],y=c[2],f=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+f)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,x=(m+1)/2,M=(p+1)/2,S=(u+d)/4,E=(h+y)/4,R=(g+f)/4;return v>x&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=S/i,r=E/i):x>M?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=S/s,r=R/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=E/r,s=R/r),this.set(i,s,r,t),this}let w=Math.sqrt((f-g)*(f-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(f-g)/w,this.y=(h-y)/w,this.z=(d-u)/w,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends Wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new on(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Pc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Jo=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends on{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(e.matrixWorld),this.expandByPoint(ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ka.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ka.copy(i.boundingBox)),Ka.applyMatrix4(e.matrixWorld),this.union(Ka)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ii),ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),Qa.subVectors(this.max,ko),Er.subVectors(e.a,ko),Ar.subVectors(e.b,ko),Cr.subVectors(e.c,ko),as.subVectors(Ar,Er),cs.subVectors(Cr,Ar),Os.subVectors(Er,Cr);let t=[0,-as.z,as.y,0,-cs.z,cs.y,0,-Os.z,Os.y,as.z,0,-as.x,cs.z,0,-cs.x,Os.z,0,-Os.x,-as.y,as.x,0,-cs.y,cs.x,0,-Os.y,Os.x,0];return!Xu(t,Er,Ar,Cr,Qa)||(t=[1,0,0,0,1,0,0,0,1],!Xu(t,Er,Ar,Cr,Qa))?!1:(ec.crossVectors(as,cs),t=[ec.x,ec.y,ec.z],Xu(t,Er,Ar,Cr,Qa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ki=[new W,new W,new W,new W,new W,new W,new W,new W],ii=new W,Ka=new yi,Er=new W,Ar=new W,Cr=new W,as=new W,cs=new W,Os=new W,ko=new W,Qa=new W,ec=new W,Bs=new W;function Xu(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Bs.fromArray(n,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=e.dot(Bs),l=t.dot(Bs),u=i.dot(Bs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var m1=new yi,Oo=new W,qu=new W,ci=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):m1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);let t=Oo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Oo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(qu)),this.expandByPoint(Oo.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Oi=new W,Yu=new W,tc=new W,ls=new W,Zu=new W,nc=new W,Ju=new W,$o=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Yu.copy(e).add(t).multiplyScalar(.5),tc.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(Yu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(tc),a=ls.dot(this.direction),c=-ls.dot(tc),l=ls.lengthSq(),u=Math.abs(1-o*o),h,d,m,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,m=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Yu).addScaledVector(tc,d),m}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),s=Oi.dot(Oi)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,s,r){Zu.subVectors(t,e),nc.subVectors(i,e),Ju.crossVectors(Zu,nc);let o=this.direction.dot(Ju),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ls.subVectors(this.origin,e);let c=a*this.direction.dot(nc.crossVectors(ls,nc));if(c<0)return null;let l=a*this.direction.dot(Zu.cross(ls));if(l<0||c+l>o)return null;let u=-a*ls.dot(Ju);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,d,m,g,y,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,d,m,g,y,f)}set(e,t,i,s,r,o,a,c,l,u,h,d,m,g,y,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=m,p[7]=g,p[11]=y,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Rr.setFromMatrixColumn(e,0).length(),r=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,m=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=m+g*l,t[5]=d-y*l,t[9]=-a*c,t[2]=y-d*l,t[6]=g+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,m=c*h,g=l*u,y=l*h;t[0]=d+y*a,t[4]=g*a-m,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=y+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,m=c*h,g=l*u,y=l*h;t[0]=d-y*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,m=o*h,g=a*u,y=a*h;t[0]=c*u,t[4]=g*l-m,t[8]=d*l+y,t[1]=c*h,t[5]=y*l+d,t[9]=m*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=y-d*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*h+g,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*c,m=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+y,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g1,e,x1)}lookAt(e,t,i){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),us.crossVectors(i,Dn),us.lengthSq()===0&&(Math.abs(i.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),us.crossVectors(i,Dn)),us.normalize(),ic.crossVectors(Dn,us),s[0]=us.x,s[4]=ic.x,s[8]=Dn.x,s[1]=us.y,s[5]=ic.y,s[9]=Dn.y,s[2]=us.z,s[6]=ic.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],m=i[13],g=i[2],y=i[6],f=i[10],p=i[14],w=i[3],v=i[7],x=i[11],M=i[15],S=s[0],E=s[4],R=s[8],b=s[12],_=s[1],C=s[5],T=s[9],P=s[13],L=s[2],U=s[6],F=s[10],N=s[14],O=s[3],V=s[7],Y=s[11],Z=s[15];return r[0]=o*S+a*_+c*L+l*O,r[4]=o*E+a*C+c*U+l*V,r[8]=o*R+a*T+c*F+l*Y,r[12]=o*b+a*P+c*N+l*Z,r[1]=u*S+h*_+d*L+m*O,r[5]=u*E+h*C+d*U+m*V,r[9]=u*R+h*T+d*F+m*Y,r[13]=u*b+h*P+d*N+m*Z,r[2]=g*S+y*_+f*L+p*O,r[6]=g*E+y*C+f*U+p*V,r[10]=g*R+y*T+f*F+p*Y,r[14]=g*b+y*P+f*N+p*Z,r[3]=w*S+v*_+x*L+M*O,r[7]=w*E+v*C+x*U+M*V,r[11]=w*R+v*T+x*F+M*Y,r[15]=w*b+v*P+x*N+M*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],m=e[14],g=e[3],y=e[7],f=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*d+i*l*d+s*a*m-i*c*m)+y*(+t*c*m-t*l*d+r*o*d-s*o*m+s*l*u-r*c*u)+f*(+t*l*h-t*a*m-r*o*h+i*o*m+r*a*u-i*l*u)+p*(-s*a*u-t*c*h+t*a*d+s*o*h-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],m=e[11],g=e[12],y=e[13],f=e[14],p=e[15],w=h*f*l-y*d*l+y*c*m-a*f*m-h*c*p+a*d*p,v=g*d*l-u*f*l-g*c*m+o*f*m+u*c*p-o*d*p,x=u*y*l-g*h*l+g*a*m-o*y*m-u*a*p+o*h*p,M=g*h*c-u*y*c-g*a*d+o*y*d+u*a*f-o*h*f,S=t*w+i*v+s*x+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=w*E,e[1]=(y*d*r-h*f*r-y*s*m+i*f*m+h*s*p-i*d*p)*E,e[2]=(a*f*r-y*c*r+y*s*l-i*f*l-a*s*p+i*c*p)*E,e[3]=(h*c*r-a*d*r-h*s*l+i*d*l+a*s*m-i*c*m)*E,e[4]=v*E,e[5]=(u*f*r-g*d*r+g*s*m-t*f*m-u*s*p+t*d*p)*E,e[6]=(g*c*r-o*f*r-g*s*l+t*f*l+o*s*p-t*c*p)*E,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*m+t*c*m)*E,e[8]=x*E,e[9]=(g*h*r-u*y*r-g*i*m+t*y*m+u*i*p-t*h*p)*E,e[10]=(o*y*r-g*a*r+g*i*l-t*y*l-o*i*p+t*a*p)*E,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*m-t*a*m)*E,e[12]=M*E,e[13]=(u*y*s-g*h*s+g*i*d-t*y*d-u*i*f+t*h*f)*E,e[14]=(g*a*s-o*y*s-g*i*c+t*y*c+o*i*f-t*a*f)*E,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*d+t*a*d)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,m=r*u,g=r*h,y=o*u,f=o*h,p=a*h,w=c*l,v=c*u,x=c*h,M=i.x,S=i.y,E=i.z;return s[0]=(1-(y+p))*M,s[1]=(m+x)*M,s[2]=(g-v)*M,s[3]=0,s[4]=(m-x)*S,s[5]=(1-(d+p))*S,s[6]=(f+w)*S,s[7]=0,s[8]=(g+v)*E,s[9]=(f-w)*E,s[10]=(1-(d+y))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),a=Rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],si.copy(this);let l=1/r,u=1/o,h=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,t.setFromRotationMatrix(si),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=oi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),m=(i+s)/(i-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===oi)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Zo)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=oi,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),m=-(i+s)/(i-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===oi)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Zo)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rr=new W,si=new ut,g1=new W(0,0,0),x1=new W(1,1,1),us=new W,ic=new W,Dn=new W,yf=new ut,vf=new Xi,vi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vf.setFromEuler(this),this.setFromQuaternion(vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";var jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y1=0,_f=new W,Pr=new Xi,Bi=new ut,sc=new W,Bo=new W,v1=new W,_1=new Xi,bf=new W(1,0,0),Mf=new W(0,1,0),Sf=new W(0,0,1),wf={type:"added"},b1={type:"removed"},Ir={type:"childadded",child:null},$u={type:"childremoved",child:null},kn=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new vi,i=new Xi,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new qe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(e,t){return Pr.setFromAxisAngle(e,t),this.quaternion.premultiply(Pr),this}rotateX(e){return this.rotateOnAxis(bf,e)}rotateY(e){return this.rotateOnAxis(Mf,e)}rotateZ(e){return this.rotateOnAxis(Sf,e)}translateOnAxis(e,t){return _f.copy(e).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bf,e)}translateY(e){return this.translateOnAxis(Mf,e)}translateZ(e){return this.translateOnAxis(Sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?sc.copy(e):sc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Bo,sc,this.up):Bi.lookAt(sc,Bo,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Pr.setFromRotationMatrix(Bi),this.quaternion.premultiply(Pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b1),$u.child=e,this.dispatchEvent($u),$u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,v1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,_1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};kn.DEFAULT_UP=new W(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new W,zi=new W,ju=new W,Vi=new W,Lr=new W,Dr=new W,Tf=new W,Ku=new W,Qu=new W,eh=new W,th=new ct,nh=new ct,ih=new ct,fs=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ri.subVectors(s,t),zi.subVectors(i,t),ju.subVectors(e,t);let o=ri.dot(ri),a=ri.dot(zi),c=ri.dot(ju),l=zi.dot(zi),u=zi.dot(ju),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(o,Vi.y),c.addScaledVector(a,Vi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,i),ih.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(nh,r.y),o.addScaledVector(ih,r.z),o}static isFrontFacing(e,t,i,s){return ri.subVectors(i,t),zi.subVectors(e,t),ri.cross(zi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ri.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,i),Dr.subVectors(r,i),Ku.subVectors(e,i);let c=Lr.dot(Ku),l=Dr.dot(Ku);if(c<=0&&l<=0)return t.copy(i);Qu.subVectors(e,s);let u=Lr.dot(Qu),h=Dr.dot(Qu);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Lr,o);eh.subVectors(e,r);let m=Lr.dot(eh),g=Dr.dot(eh);if(g>=0&&m<=g)return t.copy(r);let y=m*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Dr,a);let f=u*g-m*h;if(f<=0&&h-u>=0&&m-g>=0)return Tf.subVectors(r,s),a=(h-u)/(h-u+(m-g)),t.copy(s).addScaledVector(Tf,a);let p=1/(f+y+d);return o=y*p,a=d*p,t.copy(i).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},rc={h:0,s:0,l:0};function sh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=kh(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=sh(o,r,e+1/3),this.g=sh(o,r,e),this.b=sh(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=Nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let i=Cp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return st.workingToColorSpace(rn.copy(this),e),Math.round(je(rn.r*255,0,255))*65536+Math.round(je(rn.g*255,0,255))*256+Math.round(je(rn.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(rn.copy(this),t);let i=rn.r,s=rn.g,r=rn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Nn){st.workingToColorSpace(rn.copy(this),e);let t=rn.r,i=rn.g,s=rn.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+t,hs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(hs),e.getHSL(rc);let i=Xo(hs.h,rc.h,t),s=Xo(hs.s,rc.s,t),r=Xo(hs.l,rc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Qe;Qe.NAMES=Cp;var M1=0,gs=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=eo(),this.name="",this.type="Material",this.blending=Gs,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wc,this.blendDst=Tc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(i.blending=this.blending),this.side!==Gi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wc&&(i.blendSrc=this.blendSrc),this.blendDst!==Tc&&(i.blendDst=this.blendDst),this.blendEquation!==ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qs=class extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Vt=new W,oc=new Je,S1=0,qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gh,this.updateRanges=[],this.gpuType=ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Br(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Br(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Br(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Br(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Br(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),s=fn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gh&&(e.usage=this.usage),e}};var Ko=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qo=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var at=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},w1=0,Yn=new ut,rh=new kn,Ur=new W,Un=new yi,zo=new yi,$t=new W,Ft=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oh(e)?Qo:Ko)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];zo.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Un.min,zo.min),Un.expandByPoint($t),$t.addVectors(Un.max,zo.max),Un.expandByPoint($t)):(Un.expandByPoint(zo.min),Un.expandByPoint(zo.max))}Un.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)$t.fromBufferAttribute(a,l),c&&(Ur.fromBufferAttribute(e,l),$t.add(Ur)),s=Math.max(s,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new W,c[R]=new W;let l=new W,u=new W,h=new W,d=new Je,m=new Je,g=new Je,y=new W,f=new W;function p(R,b,_){l.fromBufferAttribute(i,R),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,_),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,b),g.fromBufferAttribute(r,_),u.sub(l),h.sub(l),m.sub(d),g.sub(d);let C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(C),f.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(C),a[R].add(y),a[b].add(y),a[_].add(y),c[R].add(f),c[b].add(f),c[_].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,b=w.length;R<b;++R){let _=w[R],C=_.start,T=_.count;for(let P=C,L=C+T;P<L;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let v=new W,x=new W,M=new W,S=new W;function E(R){M.fromBufferAttribute(s,R),S.copy(M);let b=a[R];v.copy(b),v.sub(M.multiplyScalar(M.dot(b))).normalize(),x.crossVectors(S,b);let C=x.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,C)}for(let R=0,b=w.length;R<b;++R){let _=w[R],C=_.start,T=_.count;for(let P=C,L=C+T;P<L;P+=3)E(e.getX(P+0)),E(e.getX(P+1)),E(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,u=new W,h=new W;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,f),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,f),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),m=0,g=0;for(let y=0,f=c.length;y<f;y++){a.isInterleavedBufferAttribute?m=c[y]*a.data.stride+a.offset:m=c[y]*u;for(let p=0;p<u;p++)d[g++]=l[m++]}return new qt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],m=e(d,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let m=l[h];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ef=new ut,zs=new $o,ac=new ci,Af=new W,cc=new W,lc=new W,uc=new W,oh=new W,hc=new W,Cf=new W,dc=new W,ht=class extends kn{constructor(e=new Ft,t=new qs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){hc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(oh.fromBufferAttribute(h,e),o?hc.addScaledVector(oh,u):hc.addScaledVector(oh.sub(t),u))}t.add(hc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ac.copy(i.boundingSphere),ac.applyMatrix4(r),zs.copy(e.ray).recast(e.near),!(ac.containsPoint(zs.origin)===!1&&(zs.intersectSphere(ac,Af)===null||zs.origin.distanceToSquared(Af)>(e.far-e.near)**2))&&(Ef.copy(r).invert(),zs.copy(e.ray).applyMatrix4(Ef),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let f=d[g],p=o[f.materialIndex],w=Math.max(f.start,m.start),v=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let x=w,M=v;x<M;x+=3){let S=a.getX(x),E=a.getX(x+1),R=a.getX(x+2);s=fc(this,p,e,i,l,u,h,S,E,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(a.count,m.start+m.count);for(let f=g,p=y;f<p;f+=3){let w=a.getX(f),v=a.getX(f+1),x=a.getX(f+2);s=fc(this,o,e,i,l,u,h,w,v,x),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=d.length;g<y;g++){let f=d[g],p=o[f.materialIndex],w=Math.max(f.start,m.start),v=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let x=w,M=v;x<M;x+=3){let S=x,E=x+1,R=x+2;s=fc(this,p,e,i,l,u,h,S,E,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let f=g,p=y;f<p;f+=3){let w=f,v=f+1,x=f+2;s=fc(this,o,e,i,l,u,h,w,v,x),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function T1(n,e,t,i,s,r,o,a){let c;if(e.side===pn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Gi,a),c===null)return null;dc.copy(a),dc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(dc);return l<t.near||l>t.far?null:{distance:l,point:dc.clone(),object:n}}function fc(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,cc),n.getVertexPosition(c,lc),n.getVertexPosition(l,uc);let u=T1(n,e,t,i,cc,lc,uc,Cf);if(u){let h=new W;fs.getBarycoord(Cf,cc,lc,uc,h),s&&(u.uv=fs.getInterpolatedAttribute(s,a,c,l,h,new Je)),r&&(u.uv1=fs.getInterpolatedAttribute(r,a,c,l,h,new Je)),o&&(u.normal=fs.getInterpolatedAttribute(o,a,c,l,h,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new W,materialIndex:0};fs.getNormal(cc,lc,uc,d.normal),u.face=d,u.barycoord=h}return u}var qr=class n extends Ft{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,m=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function g(y,f,p,w,v,x,M,S,E,R,b){let _=x/E,C=M/R,T=x/2,P=M/2,L=S/2,U=E+1,F=R+1,N=0,O=0,V=new W;for(let Y=0;Y<F;Y++){let Z=Y*C-P;for(let ne=0;ne<U;ne++){let ie=ne*_-T;V[y]=ie*w,V[f]=Z*v,V[p]=L,l.push(V.x,V.y,V.z),V[y]=0,V[f]=0,V[p]=S>0?1:-1,u.push(V.x,V.y,V.z),h.push(ne/E),h.push(1-Y/R),N+=1}}for(let Y=0;Y<R;Y++)for(let Z=0;Z<E;Z++){let ne=d+Z+U*Y,ie=d+Z+U*(Y+1),Se=d+(Z+1)+U*(Y+1),le=d+(Z+1)+U*Y;c.push(ne,ie,le),c.push(ie,Se,le),O+=6}a.addGroup(m,O,b),m+=O,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=Qs(n[t]);for(let s in i)e[s]=i[s]}return e}function E1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Rp={clone:Qs,merge:an},A1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,et=class extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A1,this.fragmentShader=C1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=E1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ea=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ds=new W,Rf=new Je,Pf=new Je,Mn=class extends ea{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,Rf,Pf),t.subVectors(Pf,Rf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nr=-90,Fr=1,Lc=class extends kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Nr,Fr,e,t);s.layers=this.layers,this.add(s);let r=new Mn(Nr,Fr,e,t);r.layers=this.layers,this.add(r);let o=new Mn(Nr,Fr,e,t);o.layers=this.layers,this.add(o);let a=new Mn(Nr,Fr,e,t);a.layers=this.layers,this.add(a);let c=new Mn(Nr,Fr,e,t);c.layers=this.layers,this.add(c);let l=new Mn(Nr,Fr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ta=class extends on{constructor(e=[],t=$s,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dc=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qr(5,5,5),r=new et({name:"CubemapFromEquirect",uniforms:Qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Zi});r.uniforms.tEquirect.value=t;let o=new ht(s,r),a=t.minFilter;return t.minFilter===vs&&(t.minFilter=ai),new Lc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Fn=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},R1={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,i),p=this._getHandJoint(l,y);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,g=.005;l.inputState.pinching&&d>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(R1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Fn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var li=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Uc=class extends on{constructor(e=null,t=1,i=1,s,r,o,a,c,l=Sn,u=Sn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class extends qt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new ut,If=new ut,pc=[],Lf=new yi,P1=new ut,Vo=new ht,Ho=new ci,qi=class extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,P1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,kr),Lf.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(Lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,kr),Ho.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(Ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Vo.geometry=this.geometry,Vo.material=this.material,Vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(i),e.ray.intersectsSphere(Ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),If.multiplyMatrices(i,kr),Vo.matrixWorld=If,Vo.raycast(e,pc);for(let o=0,a=pc.length;o<a;o++){let c=pc[o];c.instanceId=r,c.object=this,t.push(c)}pc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Uc(new Float32Array(s*this.count),s,this.count,al,ui));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ah=new W,I1=new W,L1=new qe,xi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ah.subVectors(i,t).cross(I1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ah),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||L1.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new ci,D1=new Je(.5,.5),mc=new W,na=class{constructor(e=new xi,t=new xi,i=new xi,s=new xi,r=new xi,o=new xi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=oi,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],m=r[7],g=r[8],y=r[9],f=r[10],p=r[11],w=r[12],v=r[13],x=r[14],M=r[15];if(s[0].setComponents(l-o,m-u,p-g,M-w).normalize(),s[1].setComponents(l+o,m+u,p+g,M+w).normalize(),s[2].setComponents(l+a,m+h,p+y,M+v).normalize(),s[3].setComponents(l-a,m-h,p-y,M-v).normalize(),i)s[4].setComponents(c,d,f,x).normalize(),s[5].setComponents(l-c,m-d,p-f,M-x).normalize();else if(s[4].setComponents(l-c,m-d,p-f,M-x).normalize(),t===oi)s[5].setComponents(l+c,m+d,p+f,M+x).normalize();else if(t===Zo)s[5].setComponents(c,d,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=D1.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(mc.x=s.normal.x>0?e.max.x:e.min.x,mc.y=s.normal.y>0?e.max.y:e.min.y,mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Nc=class extends gs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Df=new ut,xh=new $o,gc=new ci,xc=new W,Yi=class extends kn{constructor(e=new Ft,t=new Nc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,e.ray.intersectsSphere(gc)===!1)return;Df.copy(s).invert(),xh.copy(e.ray).applyMatrix4(Df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let g=d,y=m;g<y;g++){let f=l.getX(g);xc.fromBufferAttribute(h,f),Uf(xc,f,c,s,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,y=m;g<y;g++)xc.fromBufferAttribute(h,g),Uf(xc,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uf(n,e,t,i,s,r,o){let a=xh.distanceSqToPoint(n);if(a<t){let c=new W;xh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ia=class extends on{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},sa=class extends on{constructor(e,t,i=_s,s,r,o,a=Sn,c=Sn,l,u=Vr,h=1){if(u!==Vr&&u!==Qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ra=class extends on{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var oa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,m=(o-u)/d;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Je:new W);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new W,s=[],r=[],o=[],a=new W,c=new ut;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(je(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(je(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function zh(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,m*=u,s(o,a,d,m)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var yc=new W,ch=new zh,lh=new zh,uh=new zh,aa=class extends oa{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new W){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(yc.subVectors(s[0],s[1]).add(s[0]),l=yc);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(yc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=yc),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),m),y=Math.pow(h.distanceToSquared(d),m),f=Math.pow(d.distanceToSquared(u),m);y<1e-4&&(y=1),g<1e-4&&(g=y),f<1e-4&&(f=y),ch.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,y,f),lh.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,y,f),uh.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,y,f)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),lh.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),uh.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(ch.calc(c),lh.calc(c),uh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function U1(n,e){let t=1-n;return t*t*e}function N1(n,e){return 2*(1-n)*n*e}function F1(n,e){return n*n*e}function hh(n,e,t,i){return U1(n,e)+N1(n,t)+F1(n,i)}var ca=class extends oa{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(hh(e,s.x,r.x,o.x),hh(e,s.y,r.y,o.y),hh(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};function k1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Pp(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=H1(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let m=n[d],g=n[d+1];m<a&&(a=m),g<c&&(c=g),m>u&&(u=m),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return la(r,o,t,a,c,l,0),o}function Pp(n,e,t,i,s){let r;if(s===Q1(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Nf(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Nf(o/i|0,n[o],n[o+1],r);return r&&Zr(r,r.next)&&(ha(r),r=r.next),r}function Ys(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Zr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(ha(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function la(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Y1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?B1(n,i,s,r):O1(n)){e.push(c.i,n.i,l.i),ha(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=z1(Ys(n),e),la(n,e,t,i,s,r,2)):o===2&&V1(n,e,t,i,s,r):la(Ys(n),e,t,i,s,r,1);break}}}function O1(n){let e=n.prev,t=n,i=n.next;if(Nt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),m=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=m&&Go(s,a,r,c,o,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function B1(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,m=Math.min(a,c,l),g=Math.min(u,h,d),y=Math.max(a,c,l),f=Math.max(u,h,d),p=yh(m,g,e,t,i),w=yh(y,f,e,t,i),v=n.prevZ,x=n.nextZ;for(;v&&v.z>=p&&x&&x.z<=w;){if(v.x>=m&&v.x<=y&&v.y>=g&&v.y<=f&&v!==s&&v!==o&&Go(a,u,c,h,l,d,v.x,v.y)&&Nt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=m&&x.x<=y&&x.y>=g&&x.y<=f&&x!==s&&x!==o&&Go(a,u,c,h,l,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=m&&v.x<=y&&v.y>=g&&v.y<=f&&v!==s&&v!==o&&Go(a,u,c,h,l,d,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=w;){if(x.x>=m&&x.x<=y&&x.y>=g&&x.y<=f&&x!==s&&x!==o&&Go(a,u,c,h,l,d,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function z1(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Zr(i,s)&&Lp(i,t,t.next,s)&&ua(i,s)&&ua(s,i)&&(e.push(i.i,t.i,s.i),ha(t),ha(t.next),t=n=s),t=t.next}while(t!==n);return Ys(t)}function V1(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$1(o,a)){let c=Dp(o,a);o=Ys(o,o.next),c=Ys(c,c.next),la(o,e,t,i,s,r,0),la(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function H1(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=Pp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(J1(l))}s.sort(G1);for(let r=0;r<s.length;r++)t=W1(s[r],t);return t}function G1(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function W1(n,e){let t=X1(n,e);if(!t)return e;let i=Dp(t,n);return Ys(i,i.next),Ys(t,t.next)}function X1(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(Zr(n,t))return t;do{if(Zr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Ip(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);ua(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&q1(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function q1(n,e){return Nt(n.prev,n,e.prev)<0&&Nt(e.next,n,n.next)<0}function Y1(n,e,t,i){let s=n;do s.z===0&&(s.z=yh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Z1(s)}function Z1(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function yh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function J1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ip(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Go(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&Ip(n,e,t,i,s,r,o,a)}function $1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!j1(n,e)&&(ua(n,e)&&ua(e,n)&&K1(n,e)&&(Nt(n.prev,n,e.prev)||Nt(n,e.prev,e))||Zr(n,e)&&Nt(n.prev,n,n.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Zr(n,e){return n.x===e.x&&n.y===e.y}function Lp(n,e,t,i){let s=_c(Nt(n,e,t)),r=_c(Nt(n,e,i)),o=_c(Nt(t,i,n)),a=_c(Nt(t,i,e));return!!(s!==r&&o!==a||s===0&&vc(n,t,e)||r===0&&vc(n,i,e)||o===0&&vc(t,n,i)||a===0&&vc(t,e,i))}function vc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _c(n){return n>0?1:n<0?-1:0}function j1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Lp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ua(n,e){return Nt(n.prev,n,n.next)<0?Nt(n,e,n.next)>=0&&Nt(n,n.prev,e)>=0:Nt(n,e,n.prev)<0||Nt(n,n.next,e)<0}function K1(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Dp(n,e){let t=vh(n.i,n.x,n.y),i=vh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Nf(n,e,t,i){let s=vh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ha(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Q1(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var _h=class{static triangulate(e,t,i=2){return k1(e,t,i)}},da=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Ff(e),kf(i,e);let o=e.length;t.forEach(Ff);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,kf(i,t[c]);let a=_h.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Ff(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var On=class n extends Ft{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,m=[],g=[],y=[],f=[];for(let p=0;p<u;p++){let w=p*d-o;for(let v=0;v<l;v++){let x=v*h-r;g.push(x,-w,0),y.push(0,0,1),f.push(v/a),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){let v=w+l*p,x=w+l*(p+1),M=w+1+l*(p+1),S=w+1+l*p;m.push(v,x,S),m.push(x,M,S)}this.setIndex(m),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(y,3)),this.setAttribute("uv",new at(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Fc=class extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kc=class extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ex(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oc=class extends Zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fh:r=e,a=2*t-i;break;case ph:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case fh:o=e,c=2*i-t;break;case ph:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-t)/(s-t),y=g*g,f=y*g,p=-d*f+2*d*y-d*g,w=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*g+1,v=(-1-m)*f+(1.5+m)*y+.5*g,x=m*f-m*y;for(let M=0;M!==a;++M)r[M]=p*o[u+M]+w*o[l+M]+v*o[c+M]+x*o[h+M];return r}},Bc=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},zc=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bc(t,this.TimeBufferType),this.values=bc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:bc(e.times,Array),values:bc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qo:t=this.InterpolantFactoryMethodDiscrete;break;case Cc:t=this.InterpolantFactoryMethodLinear;break;case Mc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&ex(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Mc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,d=h-i,m=h+i;for(let g=0;g!==i;++g){let y=t[h+g];if(y!==t[d+g]||y!==t[m+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[h+m]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Cc;var xs=class extends Bn{constructor(e,t,i){super(e,t,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=qo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Vc=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Vc.prototype.ValueTypeName="color";var Hc=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Hc.prototype.ValueTypeName="number";var Gc=class extends Zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Xi.slerpFlat(r,0,o,l-a,o,l,c);return r}},fa=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}};fa.prototype.ValueTypeName="quaternion";fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Bn{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=qo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Wc=class extends Bn{constructor(e,t,i,s){super(e,t,i,s)}};Wc.prototype.ValueTypeName="vector";var Sc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Xc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let m=l[h],g=l[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Up=new Xc,Jr=class{constructor(e){this.manager=e!==void 0?e:Up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=new WeakMap,qc=class extends Jr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Sc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Or.get(o);h===void 0&&(h=[],Or.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Gr("img");function c(){u(),t&&t(this);let h=Or.get(this)||[];for(let d=0;d<h.length;d++){let m=h[d];m.onLoad&&m.onLoad(this)}Or.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Sc.remove(`image:${e}`);let d=Or.get(this)||[];for(let m=0;m<d.length;m++){let g=d[m];g.onError&&g.onError(h)}Or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Sc.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var pa=class extends Jr{constructor(e){super(e)}load(e,t,i,s){let r=new on,o=new qc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var Zn=class extends ea{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ma=class extends Ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Yc=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vh="\\[\\]\\.:\\/",tx=new RegExp("["+Vh+"]","g"),Hh="[^"+Vh+"]",nx="[^"+Vh.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",Hh),sx=/(WCOD+)?/.source.replace("WCOD",nx),rx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),ax=new RegExp("^"+ix+sx+rx+ox+"$"),cx=["material","materials","bones","map"],bh=class{constructor(e,t,i){let s=i||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Tt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=bh;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _2=new Float32Array(1);function Gh(n,e,t,i){let s=lx(i);switch(t){case Lh:return n*e;case al:return n*e/s.components*s.byteLength;case cl:return n*e/s.components*s.byteLength;case Uh:return n*e*2/s.components*s.byteLength;case ll:return n*e*2/s.components*s.byteLength;case Dh:return n*e*3/s.components*s.byteLength;case Jn:return n*e*4/s.components*s.byteLength;case ul:return n*e*4/s.components*s.byteLength;case ya:case va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _a:case ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dl:case pl:return Math.max(n,16)*Math.max(e,8)/4;case hl:case fl:return Math.max(n,8)*Math.max(e,8)/2;case ml:case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ll:case Dl:case Ul:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nl:case Fl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kl:case Ol:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lx(n){switch(n){case bi:case Ch:return{byteLength:1,components:1};case $r:case Rh:case jr:return{byteLength:2,components:1};case rl:case ol:return{byteLength:2,components:4};case _s:case sl:case ui:return{byteLength:4,components:1};case Ph:case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function sm(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function hx(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<h.length;m++){let g=h[d],y=h[m];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++d,h[d]=y)}h.length=d+1;for(let m=0,g=h.length;m<g;m++){let y=h[m];n.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fx=`#ifdef USE_ALPHAHASH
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
#endif`,px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yx=`#ifdef USE_AOMAP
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
#endif`,vx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_x=`#ifdef USE_BATCHING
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
#endif`,bx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tx=`#ifdef USE_IRIDESCENCE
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
#endif`,Ex=`#ifdef USE_BUMPMAP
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
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ix=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ux=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nx=`#define PI 3.141592653589793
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
} // validated`,Fx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ox=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qx=`#ifdef USE_GRADIENTMAP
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
}`,ey=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iy=`uniform bool receiveShadow;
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
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ay=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ly=`PhysicalMaterial material;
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
#endif`,uy=`struct PhysicalMaterial {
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
}`,hy=`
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
#endif`,dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,fy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,my=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,by=`#if defined( USE_POINTS_UV )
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
#endif`,My=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ty=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ey=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`#ifdef USE_MORPHTARGETS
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
#endif`,Cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uy=`#ifdef USE_NORMALMAP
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
#endif`,Ny=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ky=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,By=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$y=`float getShadowMask() {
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
}`,jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ky=`#ifdef USE_SKINNING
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
#endif`,Qy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,tv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rv=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dv=`uniform sampler2D t2D;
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
}`,fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`#include <common>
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
}`,yv=`#if DEPTH_PACKING == 3200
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
}`,vv=`#define DISTANCE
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
}`,_v=`#define DISTANCE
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`uniform float scale;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Av=`#define LAMBERT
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
}`,Cv=`#define LAMBERT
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
}`,Rv=`#define MATCAP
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
}`,Pv=`#define MATCAP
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
}`,Iv=`#define NORMAL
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
}`,Lv=`#define NORMAL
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
}`,Dv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,Nv=`#define STANDARD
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
}`,Fv=`#define STANDARD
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
}`,kv=`#define TOON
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
}`,Ov=`#define TOON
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
}`,Bv=`uniform float size;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Hv=`uniform vec3 color;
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
}`,Gv=`uniform float rotation;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:dx,alphahash_pars_fragment:fx,alphamap_fragment:px,alphamap_pars_fragment:mx,alphatest_fragment:gx,alphatest_pars_fragment:xx,aomap_fragment:yx,aomap_pars_fragment:vx,batching_pars_vertex:_x,batching_vertex:bx,begin_vertex:Mx,beginnormal_vertex:Sx,bsdfs:wx,iridescence_fragment:Tx,bumpmap_pars_fragment:Ex,clipping_planes_fragment:Ax,clipping_planes_pars_fragment:Cx,clipping_planes_pars_vertex:Rx,clipping_planes_vertex:Px,color_fragment:Ix,color_pars_fragment:Lx,color_pars_vertex:Dx,color_vertex:Ux,common:Nx,cube_uv_reflection_fragment:Fx,defaultnormal_vertex:kx,displacementmap_pars_vertex:Ox,displacementmap_vertex:Bx,emissivemap_fragment:zx,emissivemap_pars_fragment:Vx,colorspace_fragment:Hx,colorspace_pars_fragment:Gx,envmap_fragment:Wx,envmap_common_pars_fragment:Xx,envmap_pars_fragment:qx,envmap_pars_vertex:Yx,envmap_physical_pars_fragment:sy,envmap_vertex:Zx,fog_vertex:Jx,fog_pars_vertex:$x,fog_fragment:jx,fog_pars_fragment:Kx,gradientmap_pars_fragment:Qx,lightmap_pars_fragment:ey,lights_lambert_fragment:ty,lights_lambert_pars_fragment:ny,lights_pars_begin:iy,lights_toon_fragment:ry,lights_toon_pars_fragment:oy,lights_phong_fragment:ay,lights_phong_pars_fragment:cy,lights_physical_fragment:ly,lights_physical_pars_fragment:uy,lights_fragment_begin:hy,lights_fragment_maps:dy,lights_fragment_end:fy,logdepthbuf_fragment:py,logdepthbuf_pars_fragment:my,logdepthbuf_pars_vertex:gy,logdepthbuf_vertex:xy,map_fragment:yy,map_pars_fragment:vy,map_particle_fragment:_y,map_particle_pars_fragment:by,metalnessmap_fragment:My,metalnessmap_pars_fragment:Sy,morphinstance_vertex:wy,morphcolor_vertex:Ty,morphnormal_vertex:Ey,morphtarget_pars_vertex:Ay,morphtarget_vertex:Cy,normal_fragment_begin:Ry,normal_fragment_maps:Py,normal_pars_fragment:Iy,normal_pars_vertex:Ly,normal_vertex:Dy,normalmap_pars_fragment:Uy,clearcoat_normal_fragment_begin:Ny,clearcoat_normal_fragment_maps:Fy,clearcoat_pars_fragment:ky,iridescence_pars_fragment:Oy,opaque_fragment:By,packing:zy,premultiplied_alpha_fragment:Vy,project_vertex:Hy,dithering_fragment:Gy,dithering_pars_fragment:Wy,roughnessmap_fragment:Xy,roughnessmap_pars_fragment:qy,shadowmap_pars_fragment:Yy,shadowmap_pars_vertex:Zy,shadowmap_vertex:Jy,shadowmask_pars_fragment:$y,skinbase_vertex:jy,skinning_pars_vertex:Ky,skinning_vertex:Qy,skinnormal_vertex:ev,specularmap_fragment:tv,specularmap_pars_fragment:nv,tonemapping_fragment:iv,tonemapping_pars_fragment:sv,transmission_fragment:rv,transmission_pars_fragment:ov,uv_pars_fragment:av,uv_pars_vertex:cv,uv_vertex:lv,worldpos_vertex:uv,background_vert:hv,background_frag:dv,backgroundCube_vert:fv,backgroundCube_frag:pv,cube_vert:mv,cube_frag:gv,depth_vert:xv,depth_frag:yv,distanceRGBA_vert:vv,distanceRGBA_frag:_v,equirect_vert:bv,equirect_frag:Mv,linedashed_vert:Sv,linedashed_frag:wv,meshbasic_vert:Tv,meshbasic_frag:Ev,meshlambert_vert:Av,meshlambert_frag:Cv,meshmatcap_vert:Rv,meshmatcap_frag:Pv,meshnormal_vert:Iv,meshnormal_frag:Lv,meshphong_vert:Dv,meshphong_frag:Uv,meshphysical_vert:Nv,meshphysical_frag:Fv,meshtoon_vert:kv,meshtoon_frag:Ov,points_vert:Bv,points_frag:zv,shadow_vert:Vv,shadow_frag:Hv,sprite_vert:Gv,sprite_frag:Wv},_e={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Mi={basic:{uniforms:an([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:an([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:an([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:an([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:an([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:an([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:an([_e.points,_e.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:an([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:an([_e.common,_e.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:an([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:an([_e.sprite,_e.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:an([_e.common,_e.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:an([_e.lights,_e.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Mi.physical={uniforms:an([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var zl={r:0,b:0,g:0},er=new vi,Xv=new ut;function qv(n,e,t,i,s,r,o){let a=new Qe(0),c=r===!0?0:1,l,u,h=null,d=0,m=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function y(v){let x=!1,M=g(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),x=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(v,x){let M=g(x);M&&(M.isCubeTexture||M.mapping===ga)?(u===void 0&&(u=new ht(new qr(1,1,1),new et({name:"BackgroundCubeMaterial",uniforms:Qs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),er.copy(x.backgroundRotation),er.x*=-1,er.y*=-1,er.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(er)),u.material.toneMapped=st.getTransfer(M.colorSpace)!==dt,(h!==M||d!==M.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,d=M.version,m=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ht(new On(2,2),new et({name:"BackgroundMaterial",uniforms:Qs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=st.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,m=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,x){v.getRGB(zl,Bh(n)),i.buffers.color.setClear(zl.r,zl.g,zl.b,x,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:y,addToRenderList:f,dispose:w}}function Yv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(_,C,T,P,L){let U=!1,F=h(P,T,C);r!==F&&(r=F,l(r.object)),U=m(_,P,T,L),U&&g(_,P,T,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,x(_,C,T,P),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return n.createVertexArray()}function l(_){return n.bindVertexArray(_)}function u(_){return n.deleteVertexArray(_)}function h(_,C,T){let P=T.wireframe===!0,L=i[_.id];L===void 0&&(L={},i[_.id]=L);let U=L[C.id];U===void 0&&(U={},L[C.id]=U);let F=U[P];return F===void 0&&(F=d(c()),U[P]=F),F}function d(_){let C=[],T=[],P=[];for(let L=0;L<t;L++)C[L]=0,T[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:T,attributeDivisors:P,object:_,attributes:{},index:null}}function m(_,C,T,P){let L=r.attributes,U=C.attributes,F=0,N=T.getAttributes();for(let O in N)if(N[O].location>=0){let Y=L[O],Z=U[O];if(Z===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(Z=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(Z=_.instanceColor)),Y===void 0||Y.attribute!==Z||Z&&Y.data!==Z.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function g(_,C,T,P){let L={},U=C.attributes,F=0,N=T.getAttributes();for(let O in N)if(N[O].location>=0){let Y=U[O];Y===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(Y=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(Y=_.instanceColor));let Z={};Z.attribute=Y,Y&&Y.data&&(Z.data=Y.data),L[O]=Z,F++}r.attributes=L,r.attributesNum=F,r.index=P}function y(){let _=r.newAttributes;for(let C=0,T=_.length;C<T;C++)_[C]=0}function f(_){p(_,0)}function p(_,C){let T=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;T[_]=1,P[_]===0&&(n.enableVertexAttribArray(_),P[_]=1),L[_]!==C&&(n.vertexAttribDivisor(_,C),L[_]=C)}function w(){let _=r.newAttributes,C=r.enabledAttributes;for(let T=0,P=C.length;T<P;T++)C[T]!==_[T]&&(n.disableVertexAttribArray(T),C[T]=0)}function v(_,C,T,P,L,U,F){F===!0?n.vertexAttribIPointer(_,C,T,L,U):n.vertexAttribPointer(_,C,T,P,L,U)}function x(_,C,T,P){y();let L=P.attributes,U=T.getAttributes(),F=C.defaultAttributeValues;for(let N in U){let O=U[N];if(O.location>=0){let V=L[N];if(V===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(V=_.instanceColor)),V!==void 0){let Y=V.normalized,Z=V.itemSize,ne=e.get(V);if(ne===void 0)continue;let ie=ne.buffer,Se=ne.type,le=ne.bytesPerElement,z=Se===n.INT||Se===n.UNSIGNED_INT||V.gpuType===sl;if(V.isInterleavedBufferAttribute){let q=V.data,te=q.stride,ge=V.offset;if(q.isInstancedInterleavedBuffer){for(let J=0;J<O.locationSize;J++)p(O.location+J,q.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let J=0;J<O.locationSize;J++)f(O.location+J);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let J=0;J<O.locationSize;J++)v(O.location+J,Z/O.locationSize,Se,Y,te*le,(ge+Z/O.locationSize*J)*le,z)}else{if(V.isInstancedBufferAttribute){for(let q=0;q<O.locationSize;q++)p(O.location+q,V.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let q=0;q<O.locationSize;q++)f(O.location+q);n.bindBuffer(n.ARRAY_BUFFER,ie);for(let q=0;q<O.locationSize;q++)v(O.location+q,Z/O.locationSize,Se,Y,Z*le,Z/O.locationSize*q*le,z)}}else if(F!==void 0){let Y=F[N];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(O.location,Y);break;case 3:n.vertexAttrib3fv(O.location,Y);break;case 4:n.vertexAttrib4fv(O.location,Y);break;default:n.vertexAttrib1fv(O.location,Y)}}}}w()}function M(){R();for(let _ in i){let C=i[_];for(let T in C){let P=C[T];for(let L in P)u(P[L].object),delete P[L];delete C[T]}delete i[_]}}function S(_){if(i[_.id]===void 0)return;let C=i[_.id];for(let T in C){let P=C[T];for(let L in P)u(P[L].object),delete P[L];delete C[T]}delete i[_.id]}function E(_){for(let C in i){let T=i[C];if(T[_.id]===void 0)continue;let P=T[_.id];for(let L in P)u(P[L].object),delete P[L];delete T[_.id]}}function R(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:f,disableUnusedAttributes:w}}function Zv(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,i,1)}function c(l,u,h,d){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y]*d[y];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Jv(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Jn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let R=E===jr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==bi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ui&&!R)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:M,maxSamples:S}}function $v(n){let e=this,t=null,i=0,s=!1,r=!1,o=new xi,a=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||s;return s=d,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,m){let g=h.clippingPlanes,y=h.clipIntersection,f=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!f)r?u(null):l();else{let w=r?0:i,v=w*4,x=p.clippingState||null;c.value=x,x=u(g,d,v,m);for(let M=0;M!==v;++M)x[M]=t[M];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,m,g){let y=h!==null?h.length:0,f=null;if(y!==0){if(f=c.value,g!==!0||f===null){let p=m+y*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(f===null||f.length<p)&&(f=new Float32Array(p));for(let v=0,x=m;v!==y;++v,x+=4)o.copy(h[v]).applyMatrix4(w,a),o.normal.toArray(f,x),f[x+3]=o.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}function jv(n){let e=new WeakMap;function t(o,a){return a===tl?o.mapping=$s:a===nl&&(o.mapping=js),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===tl||a===nl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Dc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var no=4,Np=[.125,.215,.35,.446,.526,.582],ir=20,Wh=new Zn,Fp=new Qe,Xh=null,qh=0,Yh=0,Zh=!1,nr=(1+Math.sqrt(5))/2,to=1/nr,kp=[new W(-nr,to,0),new W(nr,to,0),new W(-to,0,nr),new W(to,0,nr),new W(0,nr,-to),new W(0,nr,to),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Kv=new W,Gl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Kv}=r;Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xh,qh,Yh),this._renderer.xr.enabled=Zh,e.scissorTest=!1,Vl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xh=this._renderer.getRenderTarget(),qh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),Zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:jr,format:Jn,colorSpace:Xs,depthBuffer:!1},s=Op(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Op(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qv(r)),this._blurMaterial=e_(r,e,t)}return s}_compileMaterial(e){let t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,Wh)}_sceneToCubeUV(e,t,i,s,r){let c=new Mn(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,m=h.toneMapping;h.getClearColor(Fp),h.toneMapping=Ji,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let y=new qs({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),f=new ht(new qr,y),p=!1,w=e.background;w?w.isColor&&(y.color.copy(w),e.background=null,p=!0):(y.color.copy(Fp),p=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[v],r.y,r.z)):x===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[v]));let M=this._cubeSize;Vl(s,x*M,v>2?M:0,M,M),h.setRenderTarget(s),p&&h.render(f,c),h.render(e,c)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=m,h.autoClear=d,e.background=w}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===$s||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Vl(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Wh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=kp[(s-r-1)%kp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ht(this._lodPlanes[s],l),d=l.uniforms,m=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ir-1),y=r/g,f=isFinite(r)?1+Math.floor(u*y):ir;f>ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ir}`);let p=[],w=0;for(let E=0;E<ir;++E){let R=E/y,b=Math.exp(-R*R/2);p.push(b),E===0?w+=b:E<f&&(w+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let x=this._sizeLods[s],M=3*x*(s>v-no?s-v+no:0),S=4*(this._cubeSize-x);Vl(t,M,S,3*x,2*x),c.setRenderTarget(t),c.render(h,Wh)}};function Qv(n){let e=[],t=[],i=[],s=n,r=n-no+1+Np.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-no?c=Np[o-n+no-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,y=3,f=2,p=1,w=new Float32Array(y*g*m),v=new Float32Array(f*g*m),x=new Float32Array(p*g*m);for(let S=0;S<m;S++){let E=S%3*2/3-1,R=S>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];w.set(b,y*g*S),v.set(d,f*g*S);let _=[S,S,S,S,S,S];x.set(_,p*g*S)}let M=new Ft;M.setAttribute("position",new qt(w,y)),M.setAttribute("uv",new qt(v,f)),M.setAttribute("faceIndex",new qt(x,p)),e.push(M),s>no&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Op(n,e,t){let i=new wn(n,e,t);return i.texture.mapping=ga,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vl(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function e_(n,e,t){let i=new Float32Array(ir),s=new W(0,1,0);return new et({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sd(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Bp(){return new et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sd(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function zp(){return new et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function sd(){return`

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
	`}function t_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===tl||c===nl,u=c===$s||c===js;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Gl(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let m=a.image;return l&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new Gl(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function n_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Wr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function i_(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let m=r.get(d);m&&(e.remove(m),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function l(h){let d=[],m=h.index,g=h.attributes.position,y=0;if(m!==null){let w=m.array;y=m.version;for(let v=0,x=w.length;v<x;v+=3){let M=w[v+0],S=w[v+1],E=w[v+2];d.push(M,S,S,E,E,M)}}else if(g!==void 0){let w=g.array;y=g.version;for(let v=0,x=w.length/3-1;v<x;v+=3){let M=v+0,S=v+1,E=v+2;d.push(M,S,S,E,E,M)}}else return;let f=new(Oh(d)?Qo:Ko)(d,1);f.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,f)}function u(h){let d=r.get(h);if(d){let m=h.index;m!==null&&d.version<m.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function s_(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,m){n.drawElements(i,m,r,d*o),t.update(m,i,1)}function l(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,r,d*o,g),t.update(m,i,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,d,0,g);let f=0;for(let p=0;p<g;p++)f+=m[p];t.update(f,i,1)}function h(d,m,g,y){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)l(d[p]/o,m[p],y[p]);else{f.multiDrawElementsInstancedWEBGL(i,m,0,r,d,0,y,0,g);let p=0;for(let w=0;w<g;w++)p+=m[w]*y[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function r_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function o_(n,e,t){let i=new WeakMap,s=new ct;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let b=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),y===!0&&(v=3);let x=a.attributes.position.count*v,M=1;x>e.maxTextureSize&&(M=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*M*4*h),E=new Jo(S,x,M,h);E.type=ui,E.needsUpdate=!0;let R=v*4;for(let _=0;_<h;_++){let C=f[_],T=p[_],P=w[_],L=x*M*4*_;for(let U=0;U<C.count;U++){let F=U*R;m===!0&&(s.fromBufferAttribute(C,U),S[L+F+0]=s.x,S[L+F+1]=s.y,S[L+F+2]=s.z,S[L+F+3]=0),g===!0&&(s.fromBufferAttribute(T,U),S[L+F+4]=s.x,S[L+F+5]=s.y,S[L+F+6]=s.z,S[L+F+7]=0),y===!0&&(s.fromBufferAttribute(P,U),S[L+F+8]=s.x,S[L+F+9]=s.y,S[L+F+10]=s.z,S[L+F+11]=P.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new Je(x,M)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let y=0;y<l.length;y++)m+=l[y];let g=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function a_(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var rm=new on,Vp=new sa(1,1),om=new Jo,am=new Ic,cm=new ta,Hp=[],Gp=[],Wp=new Float32Array(16),Xp=new Float32Array(9),qp=new Float32Array(4);function so(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Hp[s];if(r===void 0&&(r=new Float32Array(s),Hp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xl(n,e){let t=Gp[e];t===void 0&&(t=new Int32Array(e),Gp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function c_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),Zt(t,e)}}function u_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),Zt(t,e)}}function h_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),Zt(t,e)}}function d_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;qp.set(i),n.uniformMatrix2fv(this.addr,!1,qp),Zt(t,i)}}function f_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Xp.set(i),n.uniformMatrix3fv(this.addr,!1,Xp),Zt(t,i)}}function p_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,i))return;Wp.set(i),n.uniformMatrix4fv(this.addr,!1,Wp),Zt(t,i)}}function m_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),Zt(t,e)}}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),Zt(t,e)}}function y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),Zt(t,e)}}function v_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),Zt(t,e)}}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),Zt(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),Zt(t,e)}}function S_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Vp.compareFunction=Nh,r=Vp):r=rm,t.setTexture2D(e||r,s)}function w_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||am,s)}function T_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||cm,s)}function E_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||om,s)}function A_(n){switch(n){case 5126:return c_;case 35664:return l_;case 35665:return u_;case 35666:return h_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return x_;case 35669:case 35673:return y_;case 5125:return v_;case 36294:return __;case 36295:return b_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return E_}}function C_(n,e){n.uniform1fv(this.addr,e)}function R_(n,e){let t=so(e,this.size,2);n.uniform2fv(this.addr,t)}function P_(n,e){let t=so(e,this.size,3);n.uniform3fv(this.addr,t)}function I_(n,e){let t=so(e,this.size,4);n.uniform4fv(this.addr,t)}function L_(n,e){let t=so(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function D_(n,e){let t=so(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function U_(n,e){let t=so(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function N_(n,e){n.uniform1iv(this.addr,e)}function F_(n,e){n.uniform2iv(this.addr,e)}function k_(n,e){n.uniform3iv(this.addr,e)}function O_(n,e){n.uniform4iv(this.addr,e)}function B_(n,e){n.uniform1uiv(this.addr,e)}function z_(n,e){n.uniform2uiv(this.addr,e)}function V_(n,e){n.uniform3uiv(this.addr,e)}function H_(n,e){n.uniform4uiv(this.addr,e)}function G_(n,e,t){let i=this.cache,s=e.length,r=Xl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||rm,r[o])}function W_(n,e,t){let i=this.cache,s=e.length,r=Xl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||am,r[o])}function X_(n,e,t){let i=this.cache,s=e.length,r=Xl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||cm,r[o])}function q_(n,e,t){let i=this.cache,s=e.length,r=Xl(t,s);Yt(i,r)||(n.uniform1iv(this.addr,r),Zt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||om,r[o])}function Y_(n){switch(n){case 5126:return C_;case 35664:return R_;case 35665:return P_;case 35666:return I_;case 35674:return L_;case 35675:return D_;case 35676:return U_;case 5124:case 35670:return N_;case 35667:case 35671:return F_;case 35668:case 35672:return k_;case 35669:case 35673:return O_;case 5125:return B_;case 36294:return z_;case 36295:return V_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}var $h=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=A_(t.type)}},jh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y_(t.type)}},Kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function Yp(n,e){n.seq.push(e),n.map[e.id]=e}function Z_(n,e,t){let i=n.name,s=i.length;for(Jh.lastIndex=0;;){let r=Jh.exec(i),o=Jh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Yp(t,l===void 0?new $h(a,n,e):new jh(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Kh(a),Yp(t,h)),t=h}}}var io=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Z_(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Zp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var J_=37297,$_=0;function j_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Jp=new qe;function K_(n){st._getMatrix(Jp,st.workingColorSpace,n);let e=`mat3( ${Jp.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case Yo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $p(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+j_(n.getShaderSource(e),a)}else return r}function Q_(n,e){let t=K_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function eb(n,e){let t;switch(e){case ap:t="Linear";break;case cp:t="Reinhard";break;case lp:t="Cineon";break;case up:t="ACESFilmic";break;case dp:t="AgX";break;case fp:t="Neutral";break;case hp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Hl=new W;function tb(){st.getLuminanceCoefficients(Hl);let n=Hl.x.toFixed(4),e=Hl.y.toFixed(4),t=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function ib(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function sb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ma(n){return n!==""}function jp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(n){return n.replace(rb,ab)}var ob=new Map;function ab(n,e){let t=Ze[e];if(t===void 0){let i=ob.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Qh(t)}var cb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qp(n){return n.replace(cb,lb)}function lb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function em(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ub(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Sh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function hb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case $s:case js:e="ENVMAP_TYPE_CUBE";break;case ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function db(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===js&&(e="ENVMAP_MODE_REFRACTION"),e}function fb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Eh:e="ENVMAP_BLENDING_MULTIPLY";break;case rp:e="ENVMAP_BLENDING_MIX";break;case op:e="ENVMAP_BLENDING_ADD";break}return e}function pb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function mb(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ub(t),l=hb(t),u=db(t),h=fb(t),d=pb(t),m=nb(t),g=ib(r),y=s.createProgram(),f,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ma).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ma).join(`
`),p.length>0&&(p+=`
`)):(f=[em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),p=[em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ji?eb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Q_("linearToOutputTexel",t.outputColorSpace),tb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),o=Qh(o),o=jp(o,t),o=Kp(o,t),a=Qh(a),a=jp(a,t),a=Kp(a,t),o=Qp(o),a=Qp(a),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=w+f+o,x=w+p+a,M=Zp(s,s.VERTEX_SHADER,v),S=Zp(s,s.FRAGMENT_SHADER,x);s.attachShader(y,M),s.attachShader(y,S),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function E(C){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(y)||"",P=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(S)||"",U=T.trim(),F=P.trim(),N=L.trim(),O=!0,V=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,M,S);else{let Y=$p(s,M,"vertex"),Z=$p(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+Y+`
`+Z)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||N==="")&&(V=!1);V&&(C.diagnostics={runnable:O,programLog:U,vertexShader:{log:F,prefix:f},fragmentShader:{log:N,prefix:p}})}s.deleteShader(M),s.deleteShader(S),R=new io(s,y),b=sb(s,y)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,J_)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$_++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=S,this}var gb=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new td(e),t.set(e,i)),i}},td=class{constructor(e){this.id=gb++,this.code=e,this.usedTimes=0}};function xb(n,e,t,i,s,r,o){let a=new jo,c=new ed,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return l.add(b),b===0?"uv":`uv${b}`}function f(b,_,C,T,P){let L=T.fog,U=P.geometry,F=b.isMeshStandardMaterial?T.environment:null,N=(b.isMeshStandardMaterial?t:e).get(b.envMap||F),O=N&&N.mapping===ga?N.image.height:null,V=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Z=Y!==void 0?Y.length:0,ne=0;U.morphAttributes.position!==void 0&&(ne=1),U.morphAttributes.normal!==void 0&&(ne=2),U.morphAttributes.color!==void 0&&(ne=3);let ie,Se,le,z;if(V){let lt=Mi[V];ie=lt.vertexShader,Se=lt.fragmentShader}else ie=b.vertexShader,Se=b.fragmentShader,c.update(b),le=c.getVertexShaderID(b),z=c.getFragmentShaderID(b);let q=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),ge=P.isInstancedMesh===!0,J=P.isBatchedMesh===!0,ye=!!b.map,ze=!!b.matcap,k=!!N,Le=!!b.aoMap,Te=!!b.lightMap,xe=!!b.bumpMap,ae=!!b.normalMap,We=!!b.displacementMap,K=!!b.emissiveMap,pe=!!b.metalnessMap,Fe=!!b.roughnessMap,De=b.anisotropy>0,D=b.clearcoat>0,A=b.dispersion>0,H=b.iridescence>0,ee=b.sheen>0,re=b.transmission>0,Q=De&&!!b.anisotropyMap,Ue=D&&!!b.clearcoatMap,fe=D&&!!b.clearcoatNormalMap,Ce=D&&!!b.clearcoatRoughnessMap,Ie=H&&!!b.iridescenceMap,ue=H&&!!b.iridescenceThicknessMap,ve=ee&&!!b.sheenColorMap,Oe=ee&&!!b.sheenRoughnessMap,Ne=!!b.specularMap,be=!!b.specularColorMap,Ye=!!b.specularIntensityMap,B=re&&!!b.transmissionMap,de=re&&!!b.thicknessMap,me=!!b.gradientMap,Ae=!!b.alphaMap,ce=b.alphaTest>0,se=!!b.alphaHash,Pe=!!b.extensions,Xe=Ji;b.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Xe=n.toneMapping);let _t={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:ie,fragmentShader:Se,defines:b.defines,customVertexShaderID:le,customFragmentShaderID:z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:J,batchingColor:J&&P._colorsTexture!==null,instancing:ge,instancingColor:ge&&P.instanceColor!==null,instancingMorph:ge&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Xs,alphaToCoverage:!!b.alphaToCoverage,map:ye,matcap:ze,envMap:k,envMapMode:k&&N.mapping,envMapCubeUVHeight:O,aoMap:Le,lightMap:Te,bumpMap:xe,normalMap:ae,displacementMap:d&&We,emissiveMap:K,normalMapObjectSpace:ae&&b.normalMapType===yp,normalMapTangentSpace:ae&&b.normalMapType===xp,metalnessMap:pe,roughnessMap:Fe,anisotropy:De,anisotropyMap:Q,clearcoat:D,clearcoatMap:Ue,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ce,dispersion:A,iridescence:H,iridescenceMap:Ie,iridescenceThicknessMap:ue,sheen:ee,sheenColorMap:ve,sheenRoughnessMap:Oe,specularMap:Ne,specularColorMap:be,specularIntensityMap:Ye,transmission:re,transmissionMap:B,thicknessMap:de,gradientMap:me,opaque:b.transparent===!1&&b.blending===Gs&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ce,alphaHash:se,combine:b.combine,mapUv:ye&&y(b.map.channel),aoMapUv:Le&&y(b.aoMap.channel),lightMapUv:Te&&y(b.lightMap.channel),bumpMapUv:xe&&y(b.bumpMap.channel),normalMapUv:ae&&y(b.normalMap.channel),displacementMapUv:We&&y(b.displacementMap.channel),emissiveMapUv:K&&y(b.emissiveMap.channel),metalnessMapUv:pe&&y(b.metalnessMap.channel),roughnessMapUv:Fe&&y(b.roughnessMap.channel),anisotropyMapUv:Q&&y(b.anisotropyMap.channel),clearcoatMapUv:Ue&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:fe&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&y(b.sheenRoughnessMap.channel),specularMapUv:Ne&&y(b.specularMap.channel),specularColorMapUv:be&&y(b.specularColorMap.channel),specularIntensityMapUv:Ye&&y(b.specularIntensityMap.channel),transmissionMapUv:B&&y(b.transmissionMap.channel),thicknessMapUv:de&&y(b.thicknessMap.channel),alphaMapUv:Ae&&y(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ae||De),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(ye||Ae),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:te,skinning:P.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ne,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xe,decodeVideoTexture:ye&&b.map.isVideoTexture===!0&&st.getTransfer(b.map.colorSpace)===dt,decodeVideoTextureEmissive:K&&b.emissiveMap.isVideoTexture===!0&&st.getTransfer(b.emissiveMap.colorSpace)===dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Et,flipSided:b.side===pn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pe&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&b.extensions.multiDraw===!0||J)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function p(b){let _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)_.push(C),_.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(w(_,b),v(_,b),_.push(n.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function w(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function v(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){let _=g[b.type],C;if(_){let T=Mi[_];C=Rp.clone(T.uniforms)}else C=b.uniforms;return C}function M(b,_){let C;for(let T=0,P=u.length;T<P;T++){let L=u[T];if(L.cacheKey===_){C=L,++C.usedTimes;break}}return C===void 0&&(C=new mb(n,_,b,r),u.push(C)),C}function S(b){if(--b.usedTimes===0){let _=u.indexOf(b);u[_]=u[u.length-1],u.pop(),b.destroy()}}function E(b){c.remove(b)}function R(){c.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:x,acquireProgram:M,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:R}}function yb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function vb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function tm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,m,g,y,f){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:m,groupOrder:g,renderOrder:h.renderOrder,z:y,group:f},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=y,p.group=f),e++,p}function a(h,d,m,g,y,f){let p=o(h,d,m,g,y,f);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):t.push(p)}function c(h,d,m,g,y,f){let p=o(h,d,m,g,y,f);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||vb),i.length>1&&i.sort(d||tm),s.length>1&&s.sort(d||tm)}function u(){for(let h=e,d=n.length;h<d;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function _b(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new nm,n.set(i,[o])):s>=r.length?(o=new nm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function bb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Qe};break;case"SpotLight":t={position:new W,direction:new W,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function Mb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Sb=0;function wb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Tb(n){let e=new bb,t=Mb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new W);let s=new W,r=new ut,o=new ut;function a(l){let u=0,h=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,y=0,f=0,p=0,w=0,v=0,x=0,M=0,S=0,E=0;l.sort(wb);for(let b=0,_=l.length;b<_;b++){let C=l[b],T=C.color,P=C.intensity,L=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=T.r*P,h+=T.g*P,d+=T.b*P;else if(C.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(C.sh.coefficients[F],P);E++}else if(C.isDirectionalLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let N=C.shadow,O=t.get(C);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,i.directionalShadow[m]=O,i.directionalShadowMap[m]=U,i.directionalShadowMatrix[m]=C.shadow.matrix,w++}i.directional[m]=F,m++}else if(C.isSpotLight){let F=e.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(T).multiplyScalar(P),F.distance=L,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,i.spot[y]=F;let N=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,N.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[y]=N.matrix,C.castShadow){let O=t.get(C);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,i.spotShadow[y]=O,i.spotShadowMap[y]=U,x++}y++}else if(C.isRectAreaLight){let F=e.get(C);F.color.copy(T).multiplyScalar(P),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),i.rectArea[f]=F,f++}else if(C.isPointLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let N=C.shadow,O=t.get(C);O.shadowIntensity=N.intensity,O.shadowBias=N.bias,O.shadowNormalBias=N.normalBias,O.shadowRadius=N.radius,O.shadowMapSize=N.mapSize,O.shadowCameraNear=N.camera.near,O.shadowCameraFar=N.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=C.shadow.matrix,v++}i.point[g]=F,g++}else if(C.isHemisphereLight){let F=e.get(C);F.skyColor.copy(C.color).multiplyScalar(P),F.groundColor.copy(C.groundColor).multiplyScalar(P),i.hemi[p]=F,p++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_e.LTC_FLOAT_1,i.rectAreaLTC2=_e.LTC_FLOAT_2):(i.rectAreaLTC1=_e.LTC_HALF_1,i.rectAreaLTC2=_e.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==f||R.hemiLength!==p||R.numDirectionalShadows!==w||R.numPointShadows!==v||R.numSpotShadows!==x||R.numSpotMaps!==M||R.numLightProbes!==E)&&(i.directional.length=m,i.spot.length=y,i.rectArea.length=f,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+M-S,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=f,R.hemiLength=p,R.numDirectionalShadows=w,R.numPointShadows=v,R.numSpotShadows=x,R.numSpotMaps=M,R.numLightProbes=E,i.version=Sb++)}function c(l,u){let h=0,d=0,m=0,g=0,y=0,f=u.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let v=l[p];if(v.isDirectionalLight){let x=i.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(f),h++}else if(v.isSpotLight){let x=i.spot[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(f),m++}else if(v.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),o.identity(),r.copy(v.matrixWorld),r.premultiply(f),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),d++}else if(v.isHemisphereLight){let x=i.hemi[y];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(f),y++}}}return{setup:a,setupView:c,state:i}}function im(n){let e=new Tb(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Eb(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new im(n),e.set(s,[a])):r>=o.length?(a=new im(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cb=`uniform sampler2D shadow_pass;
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
}`;function Rb(n,e,t){let i=new na,s=new Je,r=new Je,o=new ct,a=new Fc({depthPacking:gp}),c=new kc,l={},u=t.maxTextureSize,h={[Gi]:pn,[pn]:Gi,[Et]:Et},d=new et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Ab,fragmentShader:Cb}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ft;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ht(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let p=this.type;this.render=function(S,E,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;let b=n.getRenderTarget(),_=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),T=n.state;T.setBlending(Zi),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let P=p!==_i&&this.type===_i,L=p===_i&&this.type!==_i;for(let U=0,F=S.length;U<F;U++){let N=S[U],O=N.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();if(s.multiply(V),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,O.mapSize.y=r.y)),O.map===null||P===!0||L===!0){let Z=this.type!==_i?{minFilter:Sn,magFilter:Sn}:{};O.map!==null&&O.map.dispose(),O.map=new wn(s.x,s.y,Z),O.map.texture.name=N.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let Y=O.getViewportCount();for(let Z=0;Z<Y;Z++){let ne=O.getViewport(Z);o.set(r.x*ne.x,r.y*ne.y,r.x*ne.z,r.y*ne.w),T.viewport(o),O.updateMatrices(N,Z),i=O.getFrustum(),x(E,R,O.camera,N,this.type)}O.isPointLightShadow!==!0&&this.type===_i&&w(O,R),O.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(b,_,C)};function w(S,E){let R=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new wn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,R,d,y,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value=S.mapSize,m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,R,m,y,null)}function v(S,E,R,b){let _=null,C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)_=C;else if(_=R.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let T=_.uuid,P=E.uuid,L=l[T];L===void 0&&(L={},l[T]=L);let U=L[P];U===void 0&&(U=_.clone(),L[P]=U,E.addEventListener("dispose",M)),_=U}if(_.visible=E.visible,_.wireframe=E.wireframe,b===_i?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:h[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let T=n.properties.get(_);T.light=R}return _}function x(S,E,R,b,_){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===_i)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let P=e.update(S),L=S.material;if(Array.isArray(L)){let U=P.groups;for(let F=0,N=U.length;F<N;F++){let O=U[F],V=L[O.materialIndex];if(V&&V.visible){let Y=v(S,V,b,_);S.onBeforeShadow(n,S,E,R,P,Y,O),n.renderBufferDirect(R,null,P,Y,S,O),S.onAfterShadow(n,S,E,R,P,Y,O)}}}else if(L.visible){let U=v(S,L,b,_);S.onBeforeShadow(n,S,E,R,P,U,null),n.renderBufferDirect(R,null,P,U,S,null),S.onAfterShadow(n,S,E,R,P,U,null)}}let T=S.children;for(let P=0,L=T.length;P<L;P++)x(T[P],E,R,b,_)}function M(S){S.target.removeEventListener("dispose",M);for(let R in l){let b=l[R],_=S.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}var Pb={[Zc]:Jc,[$c]:Qc,[jc]:el,[Ws]:Kc,[Jc]:Zc,[Qc]:$c,[el]:jc,[Kc]:Ws};function Ib(n,e){function t(){let B=!1,de=new ct,me=null,Ae=new ct(0,0,0,0);return{setMask:function(ce){me!==ce&&!B&&(n.colorMask(ce,ce,ce,ce),me=ce)},setLocked:function(ce){B=ce},setClear:function(ce,se,Pe,Xe,_t){_t===!0&&(ce*=Xe,se*=Xe,Pe*=Xe),de.set(ce,se,Pe,Xe),Ae.equals(de)===!1&&(n.clearColor(ce,se,Pe,Xe),Ae.copy(de))},reset:function(){B=!1,me=null,Ae.set(-1,0,0,0)}}}function i(){let B=!1,de=!1,me=null,Ae=null,ce=null;return{setReversed:function(se){if(de!==se){let Pe=e.get("EXT_clip_control");se?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),de=se;let Xe=ce;ce=null,this.setClear(Xe)}},getReversed:function(){return de},setTest:function(se){se?q(n.DEPTH_TEST):te(n.DEPTH_TEST)},setMask:function(se){me!==se&&!B&&(n.depthMask(se),me=se)},setFunc:function(se){if(de&&(se=Pb[se]),Ae!==se){switch(se){case Zc:n.depthFunc(n.NEVER);break;case Jc:n.depthFunc(n.ALWAYS);break;case $c:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case jc:n.depthFunc(n.EQUAL);break;case Kc:n.depthFunc(n.GEQUAL);break;case Qc:n.depthFunc(n.GREATER);break;case el:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=se}},setLocked:function(se){B=se},setClear:function(se){ce!==se&&(de&&(se=1-se),n.clearDepth(se),ce=se)},reset:function(){B=!1,me=null,Ae=null,ce=null,de=!1}}}function s(){let B=!1,de=null,me=null,Ae=null,ce=null,se=null,Pe=null,Xe=null,_t=null;return{setTest:function(lt){B||(lt?q(n.STENCIL_TEST):te(n.STENCIL_TEST))},setMask:function(lt){de!==lt&&!B&&(n.stencilMask(lt),de=lt)},setFunc:function(lt,Fi,gi){(me!==lt||Ae!==Fi||ce!==gi)&&(n.stencilFunc(lt,Fi,gi),me=lt,Ae=Fi,ce=gi)},setOp:function(lt,Fi,gi){(se!==lt||Pe!==Fi||Xe!==gi)&&(n.stencilOp(lt,Fi,gi),se=lt,Pe=Fi,Xe=gi)},setLocked:function(lt){B=lt},setClear:function(lt){_t!==lt&&(n.clearStencil(lt),_t=lt)},reset:function(){B=!1,de=null,me=null,Ae=null,ce=null,se=null,Pe=null,Xe=null,_t=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,m=[],g=null,y=!1,f=null,p=null,w=null,v=null,x=null,M=null,S=null,E=new Qe(0,0,0),R=0,b=!1,_=null,C=null,T=null,P=null,L=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,N=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=N>=1):O.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=N>=2);let V=null,Y={},Z=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),ie=new ct().fromArray(Z),Se=new ct().fromArray(ne);function le(B,de,me,Ae){let ce=new Uint8Array(4),se=n.createTexture();n.bindTexture(B,se),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<me;Pe++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(de+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return se}let z={};z[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),z[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),z[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(Ws),xe(!1),ae(Mh),q(n.CULL_FACE),Le(Zi);function q(B){u[B]!==!0&&(n.enable(B),u[B]=!0)}function te(B){u[B]!==!1&&(n.disable(B),u[B]=!1)}function ge(B,de){return h[B]!==de?(n.bindFramebuffer(B,de),h[B]=de,B===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=de),B===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=de),!0):!1}function J(B,de){let me=m,Ae=!1;if(B){me=d.get(de),me===void 0&&(me=[],d.set(de,me));let ce=B.textures;if(me.length!==ce.length||me[0]!==n.COLOR_ATTACHMENT0){for(let se=0,Pe=ce.length;se<Pe;se++)me[se]=n.COLOR_ATTACHMENT0+se;me.length=ce.length,Ae=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(me)}function ye(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let ze={[ms]:n.FUNC_ADD,[Hf]:n.FUNC_SUBTRACT,[Gf]:n.FUNC_REVERSE_SUBTRACT};ze[Wf]=n.MIN,ze[Xf]=n.MAX;let k={[qf]:n.ZERO,[Yf]:n.ONE,[Zf]:n.SRC_COLOR,[wc]:n.SRC_ALPHA,[ep]:n.SRC_ALPHA_SATURATE,[Kf]:n.DST_COLOR,[$f]:n.DST_ALPHA,[Jf]:n.ONE_MINUS_SRC_COLOR,[Tc]:n.ONE_MINUS_SRC_ALPHA,[Qf]:n.ONE_MINUS_DST_COLOR,[jf]:n.ONE_MINUS_DST_ALPHA,[tp]:n.CONSTANT_COLOR,[np]:n.ONE_MINUS_CONSTANT_COLOR,[ip]:n.CONSTANT_ALPHA,[sp]:n.ONE_MINUS_CONSTANT_ALPHA};function Le(B,de,me,Ae,ce,se,Pe,Xe,_t,lt){if(B===Zi){y===!0&&(te(n.BLEND),y=!1);return}if(y===!1&&(q(n.BLEND),y=!0),B!==Vf){if(B!==f||lt!==b){if((p!==ms||x!==ms)&&(n.blendEquation(n.FUNC_ADD),p=ms,x=ms),lt)switch(B){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Js:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Th:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}w=null,v=null,M=null,S=null,E.set(0,0,0),R=0,f=B,b=lt}return}ce=ce||de,se=se||me,Pe=Pe||Ae,(de!==p||ce!==x)&&(n.blendEquationSeparate(ze[de],ze[ce]),p=de,x=ce),(me!==w||Ae!==v||se!==M||Pe!==S)&&(n.blendFuncSeparate(k[me],k[Ae],k[se],k[Pe]),w=me,v=Ae,M=se,S=Pe),(Xe.equals(E)===!1||_t!==R)&&(n.blendColor(Xe.r,Xe.g,Xe.b,_t),E.copy(Xe),R=_t),f=B,b=!1}function Te(B,de){B.side===Et?te(n.CULL_FACE):q(n.CULL_FACE);let me=B.side===pn;de&&(me=!me),xe(me),B.blending===Gs&&B.transparent===!1?Le(Zi):Le(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ae=B.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),K(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):te(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(B){_!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),_=B)}function ae(B){B!==Of?(q(n.CULL_FACE),B!==C&&(B===Mh?n.cullFace(n.BACK):B===Bf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):te(n.CULL_FACE),C=B}function We(B){B!==T&&(F&&n.lineWidth(B),T=B)}function K(B,de,me){B?(q(n.POLYGON_OFFSET_FILL),(P!==de||L!==me)&&(n.polygonOffset(de,me),P=de,L=me)):te(n.POLYGON_OFFSET_FILL)}function pe(B){B?q(n.SCISSOR_TEST):te(n.SCISSOR_TEST)}function Fe(B){B===void 0&&(B=n.TEXTURE0+U-1),V!==B&&(n.activeTexture(B),V=B)}function De(B,de,me){me===void 0&&(V===null?me=n.TEXTURE0+U-1:me=V);let Ae=Y[me];Ae===void 0&&(Ae={type:void 0,texture:void 0},Y[me]=Ae),(Ae.type!==B||Ae.texture!==de)&&(V!==me&&(n.activeTexture(me),V=me),n.bindTexture(B,de||z[B]),Ae.type=B,Ae.texture=de)}function D(){let B=Y[V];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function re(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ue(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ve(B){ie.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),ie.copy(B))}function Oe(B){Se.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Se.copy(B))}function Ne(B,de){let me=l.get(de);me===void 0&&(me=new WeakMap,l.set(de,me));let Ae=me.get(B);Ae===void 0&&(Ae=n.getUniformBlockIndex(de,B.name),me.set(B,Ae))}function be(B,de){let Ae=l.get(de).get(B);c.get(de)!==Ae&&(n.uniformBlockBinding(de,Ae,B.__bindingPointIndex),c.set(de,Ae))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},V=null,Y={},h={},d=new WeakMap,m=[],g=null,y=!1,f=null,p=null,w=null,v=null,x=null,M=null,S=null,E=new Qe(0,0,0),R=0,b=!1,_=null,C=null,T=null,P=null,L=null,ie.set(0,0,n.canvas.width,n.canvas.height),Se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:te,bindFramebuffer:ge,drawBuffers:J,useProgram:ye,setBlending:Le,setMaterial:Te,setFlipSided:xe,setCullFace:ae,setLineWidth:We,setPolygonOffset:K,setScissorTest:pe,activeTexture:Fe,bindTexture:De,unbindTexture:D,compressedTexImage2D:A,compressedTexImage3D:H,texImage2D:Ie,texImage3D:ue,updateUBOMapping:Ne,uniformBlockBinding:be,texStorage2D:fe,texStorage3D:Ce,texSubImage2D:ee,texSubImage3D:re,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ue,scissor:ve,viewport:Oe,reset:Ye}}function Lb(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,u=new WeakMap,h,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,A){return m?new OffscreenCanvas(D,A):Gr("canvas")}function y(D,A,H){let ee=1,re=De(D);if((re.width>H||re.height>H)&&(ee=H/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Q=Math.floor(ee*re.width),Ue=Math.floor(ee*re.height);h===void 0&&(h=g(Q,Ue));let fe=A?g(Q,Ue):h;return fe.width=Q,fe.height=Ue,fe.getContext("2d").drawImage(D,0,0,Q,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Q+"x"+Ue+")."),fe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function f(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(D,A,H,ee,re=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=A;if(A===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8)),A===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),A===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8)),A===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),A===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),A===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),A===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),A===n.RGBA){let Ue=re?Yo:st.getTransfer(ee);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=Ue===dt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(D,A){let H;return D?A===null||A===_s||A===Kr?H=n.DEPTH24_STENCIL8:A===ui?H=n.DEPTH32F_STENCIL8:A===$r&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===_s||A===Kr?H=n.DEPTH_COMPONENT24:A===ui?H=n.DEPTH_COMPONENT32F:A===$r&&(H=n.DEPTH_COMPONENT16),H}function M(D,A){return f(D)===!0||D.isFramebufferTexture&&D.minFilter!==Sn&&D.minFilter!==ai?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function S(D){let A=D.target;A.removeEventListener("dispose",S),R(A),A.isVideoTexture&&u.delete(A)}function E(D){let A=D.target;A.removeEventListener("dispose",E),_(A)}function R(D){let A=i.get(D);if(A.__webglInit===void 0)return;let H=D.source,ee=d.get(H);if(ee){let re=ee[A.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(D),Object.keys(ee).length===0&&d.delete(H)}i.remove(D)}function b(D){let A=i.get(D);n.deleteTexture(A.__webglTexture);let H=D.source,ee=d.get(H);delete ee[A.__cacheKey],o.memory.textures--}function _(D){let A=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let re=0;re<A.__webglFramebuffer[ee].length;re++)n.deleteFramebuffer(A.__webglFramebuffer[ee][re]);else n.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)n.deleteFramebuffer(A.__webglFramebuffer[ee]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=D.textures;for(let ee=0,re=H.length;ee<re;ee++){let Q=i.get(H[ee]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(H[ee])}i.remove(D)}let C=0;function T(){C=0}function P(){let D=C;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),C+=1,D}function L(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function U(D,A){let H=i.get(D);if(D.isVideoTexture&&pe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&H.__version!==D.version){let ee=D.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(H,D,A);return}}else D.isExternalTexture&&(H.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+A)}function F(D,A){let H=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){z(H,D,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+A)}function N(D,A){let H=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){z(H,D,A);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+A)}function O(D,A){let H=i.get(D);if(D.version>0&&H.__version!==D.version){q(H,D,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+A)}let V={[Ec]:n.REPEAT,[ps]:n.CLAMP_TO_EDGE,[Ac]:n.MIRRORED_REPEAT},Y={[Sn]:n.NEAREST,[pp]:n.NEAREST_MIPMAP_NEAREST,[xa]:n.NEAREST_MIPMAP_LINEAR,[ai]:n.LINEAR,[il]:n.LINEAR_MIPMAP_NEAREST,[vs]:n.LINEAR_MIPMAP_LINEAR},Z={[vp]:n.NEVER,[Tp]:n.ALWAYS,[_p]:n.LESS,[Nh]:n.LEQUAL,[bp]:n.EQUAL,[wp]:n.GEQUAL,[Mp]:n.GREATER,[Sp]:n.NOTEQUAL};function ne(D,A){if(A.type===ui&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ai||A.magFilter===il||A.magFilter===xa||A.magFilter===vs||A.minFilter===ai||A.minFilter===il||A.minFilter===xa||A.minFilter===vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,V[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,V[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,V[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Y[A.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Y[A.minFilter]),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Z[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Sn||A.minFilter!==xa&&A.minFilter!==vs||A.type===ui&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ie(D,A){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",S));let ee=A.source,re=d.get(ee);re===void 0&&(re={},d.set(ee,re));let Q=L(A);if(Q!==D.__cacheKey){re[Q]===void 0&&(re[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),re[Q].usedTimes++;let Ue=re[D.__cacheKey];Ue!==void 0&&(re[D.__cacheKey].usedTimes--,Ue.usedTimes===0&&b(A)),D.__cacheKey=Q,D.__webglTexture=re[Q].texture}return H}function Se(D,A,H){return Math.floor(Math.floor(D/H)/A)}function le(D,A,H,ee){let Q=D.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,H,ee,A.data);else{Q.sort((ue,ve)=>ue.start-ve.start);let Ue=0;for(let ue=1;ue<Q.length;ue++){let ve=Q[Ue],Oe=Q[ue],Ne=ve.start+ve.count,be=Se(Oe.start,A.width,4),Ye=Se(ve.start,A.width,4);Oe.start<=Ne+1&&be===Ye&&Se(Oe.start+Oe.count-1,A.width,4)===be?ve.count=Math.max(ve.count,Oe.start+Oe.count-ve.start):(++Ue,Q[Ue]=Oe)}Q.length=Ue+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ce=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let ue=0,ve=Q.length;ue<ve;ue++){let Oe=Q[ue],Ne=Math.floor(Oe.start/4),be=Math.ceil(Oe.count/4),Ye=Ne%A.width,B=Math.floor(Ne/A.width),de=be,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,Ye,B,de,me,H,ee,A.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function z(D,A,H){let ee=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ee=n.TEXTURE_3D);let re=ie(D,A),Q=A.source;t.bindTexture(ee,D.__webglTexture,n.TEXTURE0+H);let Ue=i.get(Q);if(Q.version!==Ue.__version||re===!0){t.activeTexture(n.TEXTURE0+H);let fe=st.getPrimaries(st.workingColorSpace),Ce=A.colorSpace===$i?null:st.getPrimaries(A.colorSpace),Ie=A.colorSpace===$i||fe===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ue=y(A.image,!1,s.maxTextureSize);ue=Fe(A,ue);let ve=r.convert(A.format,A.colorSpace),Oe=r.convert(A.type),Ne=v(A.internalFormat,ve,Oe,A.colorSpace,A.isVideoTexture);ne(ee,A);let be,Ye=A.mipmaps,B=A.isVideoTexture!==!0,de=Ue.__version===void 0||re===!0,me=Q.dataReady,Ae=M(A,ue);if(A.isDepthTexture)Ne=x(A.format===Qr,A.type),de&&(B?t.texStorage2D(n.TEXTURE_2D,1,Ne,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Ne,ue.width,ue.height,0,ve,Oe,null));else if(A.isDataTexture)if(Ye.length>0){B&&de&&t.texStorage2D(n.TEXTURE_2D,Ae,Ne,Ye[0].width,Ye[0].height);for(let ce=0,se=Ye.length;ce<se;ce++)be=Ye[ce],B?me&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,be.width,be.height,ve,Oe,be.data):t.texImage2D(n.TEXTURE_2D,ce,Ne,be.width,be.height,0,ve,Oe,be.data);A.generateMipmaps=!1}else B?(de&&t.texStorage2D(n.TEXTURE_2D,Ae,Ne,ue.width,ue.height),me&&le(A,ue,ve,Oe)):t.texImage2D(n.TEXTURE_2D,0,Ne,ue.width,ue.height,0,ve,Oe,ue.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){B&&de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ne,Ye[0].width,Ye[0].height,ue.depth);for(let ce=0,se=Ye.length;ce<se;ce++)if(be=Ye[ce],A.format!==Jn)if(ve!==null)if(B){if(me)if(A.layerUpdates.size>0){let Pe=Gh(be.width,be.height,A.format,A.type);for(let Xe of A.layerUpdates){let _t=be.data.subarray(Xe*Pe/be.data.BYTES_PER_ELEMENT,(Xe+1)*Pe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Xe,be.width,be.height,1,ve,_t)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,be.width,be.height,ue.depth,ve,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Ne,be.width,be.height,ue.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,be.width,be.height,ue.depth,ve,Oe,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Ne,be.width,be.height,ue.depth,0,ve,Oe,be.data)}else{B&&de&&t.texStorage2D(n.TEXTURE_2D,Ae,Ne,Ye[0].width,Ye[0].height);for(let ce=0,se=Ye.length;ce<se;ce++)be=Ye[ce],A.format!==Jn?ve!==null?B?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,be.width,be.height,ve,be.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Ne,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?me&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,be.width,be.height,ve,Oe,be.data):t.texImage2D(n.TEXTURE_2D,ce,Ne,be.width,be.height,0,ve,Oe,be.data)}else if(A.isDataArrayTexture)if(B){if(de&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Ne,ue.width,ue.height,ue.depth),me)if(A.layerUpdates.size>0){let ce=Gh(ue.width,ue.height,A.format,A.type);for(let se of A.layerUpdates){let Pe=ue.data.subarray(se*ce/ue.data.BYTES_PER_ELEMENT,(se+1)*ce/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,ue.width,ue.height,1,ve,Oe,Pe)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,ve,Oe,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,ue.width,ue.height,ue.depth,0,ve,Oe,ue.data);else if(A.isData3DTexture)B?(de&&t.texStorage3D(n.TEXTURE_3D,Ae,Ne,ue.width,ue.height,ue.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,ve,Oe,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,ue.width,ue.height,ue.depth,0,ve,Oe,ue.data);else if(A.isFramebufferTexture){if(de)if(B)t.texStorage2D(n.TEXTURE_2D,Ae,Ne,ue.width,ue.height);else{let ce=ue.width,se=ue.height;for(let Pe=0;Pe<Ae;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,Ne,ce,se,0,ve,Oe,null),ce>>=1,se>>=1}}else if(Ye.length>0){if(B&&de){let ce=De(Ye[0]);t.texStorage2D(n.TEXTURE_2D,Ae,Ne,ce.width,ce.height)}for(let ce=0,se=Ye.length;ce<se;ce++)be=Ye[ce],B?me&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ve,Oe,be):t.texImage2D(n.TEXTURE_2D,ce,Ne,ve,Oe,be);A.generateMipmaps=!1}else if(B){if(de){let ce=De(ue);t.texStorage2D(n.TEXTURE_2D,Ae,Ne,ce.width,ce.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Oe,ue)}else t.texImage2D(n.TEXTURE_2D,0,Ne,ve,Oe,ue);f(A)&&p(ee),Ue.__version=Q.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function q(D,A,H){if(A.image.length!==6)return;let ee=ie(D,A),re=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+H);let Q=i.get(re);if(re.version!==Q.__version||ee===!0){t.activeTexture(n.TEXTURE0+H);let Ue=st.getPrimaries(st.workingColorSpace),fe=A.colorSpace===$i?null:st.getPrimaries(A.colorSpace),Ce=A.colorSpace===$i||Ue===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Ie=A.isCompressedTexture||A.image[0].isCompressedTexture,ue=A.image[0]&&A.image[0].isDataTexture,ve=[];for(let se=0;se<6;se++)!Ie&&!ue?ve[se]=y(A.image[se],!0,s.maxCubemapSize):ve[se]=ue?A.image[se].image:A.image[se],ve[se]=Fe(A,ve[se]);let Oe=ve[0],Ne=r.convert(A.format,A.colorSpace),be=r.convert(A.type),Ye=v(A.internalFormat,Ne,be,A.colorSpace),B=A.isVideoTexture!==!0,de=Q.__version===void 0||ee===!0,me=re.dataReady,Ae=M(A,Oe);ne(n.TEXTURE_CUBE_MAP,A);let ce;if(Ie){B&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Ye,Oe.width,Oe.height);for(let se=0;se<6;se++){ce=ve[se].mipmaps;for(let Pe=0;Pe<ce.length;Pe++){let Xe=ce[Pe];A.format!==Jn?Ne!==null?B?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,0,0,Xe.width,Xe.height,Ne,Xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,Ye,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,0,0,Xe.width,Xe.height,Ne,be,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,Ye,Xe.width,Xe.height,0,Ne,be,Xe.data)}}}else{if(ce=A.mipmaps,B&&de){ce.length>0&&Ae++;let se=De(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Ye,se.width,se.height)}for(let se=0;se<6;se++)if(ue){B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ve[se].width,ve[se].height,Ne,be,ve[se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ye,ve[se].width,ve[se].height,0,Ne,be,ve[se].data);for(let Pe=0;Pe<ce.length;Pe++){let _t=ce[Pe].image[se].image;B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,0,0,_t.width,_t.height,Ne,be,_t.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,Ye,_t.width,_t.height,0,Ne,be,_t.data)}}else{B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ne,be,ve[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ye,Ne,be,ve[se]);for(let Pe=0;Pe<ce.length;Pe++){let Xe=ce[Pe];B?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,0,0,Ne,be,Xe.image[se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,Ye,Ne,be,Xe.image[se])}}}f(A)&&p(n.TEXTURE_CUBE_MAP),Q.__version=re.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function te(D,A,H,ee,re,Q){let Ue=r.convert(H.format,H.colorSpace),fe=r.convert(H.type),Ce=v(H.internalFormat,Ue,fe,H.colorSpace),Ie=i.get(A),ue=i.get(H);if(ue.__renderTarget=A,!Ie.__hasExternalTextures){let ve=Math.max(1,A.width>>Q),Oe=Math.max(1,A.height>>Q);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,Q,Ce,ve,Oe,A.depth,0,Ue,fe,null):t.texImage2D(re,Q,Ce,ve,Oe,0,Ue,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),K(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,re,ue.__webglTexture,0,We(A)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,re,ue.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(D,A,H){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer){let ee=A.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,Q=x(A.stencilBuffer,re),Ue=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=We(A);K(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Q,A.width,A.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Q,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Q,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ue,n.RENDERBUFFER,D)}else{let ee=A.textures;for(let re=0;re<ee.length;re++){let Q=ee[re],Ue=r.convert(Q.format,Q.colorSpace),fe=r.convert(Q.type),Ce=v(Q.internalFormat,Ue,fe,Q.colorSpace),Ie=We(A);H&&K(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Ce,A.width,A.height):K(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,Ce,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function J(D,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(A.depthTexture);ee.__renderTarget=A,(!ee.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),U(A.depthTexture,0);let re=ee.__webglTexture,Q=We(A);if(A.depthTexture.format===Vr)K(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(A.depthTexture.format===Qr)K(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ye(D){let A=i.get(D),H=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let ee=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ee){let re=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),A.__depthDisposeCallback=re}A.__boundDepthTexture=ee}if(D.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let ee=D.texture.mipmaps;ee&&ee.length>0?J(A.__webglFramebuffer[0],D):J(A.__webglFramebuffer,D)}else if(H){A.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ee]),A.__webglDepthbuffer[ee]===void 0)A.__webglDepthbuffer[ee]=n.createRenderbuffer(),ge(A.__webglDepthbuffer[ee],D,!1);else{let re=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Q)}}else{let ee=D.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ge(A.__webglDepthbuffer,D,!1);else{let re=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(D,A,H){let ee=i.get(D);A!==void 0&&te(ee.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&ye(D)}function k(D){let A=D.texture,H=i.get(D),ee=i.get(A);D.addEventListener("dispose",E);let re=D.textures,Q=D.isWebGLCubeRenderTarget===!0,Ue=re.length>1;if(Ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=A.version,o.memory.textures++),Q){H.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[fe]=[];for(let Ce=0;Ce<A.mipmaps.length;Ce++)H.__webglFramebuffer[fe][Ce]=n.createFramebuffer()}else H.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let fe=0;fe<A.mipmaps.length;fe++)H.__webglFramebuffer[fe]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ue)for(let fe=0,Ce=re.length;fe<Ce;fe++){let Ie=i.get(re[fe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&K(D)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){let Ce=re[fe];H.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[fe]);let Ie=r.convert(Ce.format,Ce.colorSpace),ue=r.convert(Ce.type),ve=v(Ce.internalFormat,Ie,ue,Ce.colorSpace,D.isXRRenderTarget===!0),Oe=We(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,ve,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,H.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(H.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),ne(n.TEXTURE_CUBE_MAP,A);for(let fe=0;fe<6;fe++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ce=0;Ce<A.mipmaps.length;Ce++)te(H.__webglFramebuffer[fe][Ce],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce);else te(H.__webglFramebuffer[fe],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);f(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let fe=0,Ce=re.length;fe<Ce;fe++){let Ie=re[fe],ue=i.get(Ie),ve=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ve=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,ue.__webglTexture),ne(ve,Ie),te(H.__webglFramebuffer,D,Ie,n.COLOR_ATTACHMENT0+fe,ve,0),f(Ie)&&p(ve)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ee.__webglTexture),ne(fe,A),A.mipmaps&&A.mipmaps.length>0)for(let Ce=0;Ce<A.mipmaps.length;Ce++)te(H.__webglFramebuffer[Ce],D,A,n.COLOR_ATTACHMENT0,fe,Ce);else te(H.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,fe,0);f(A)&&p(fe),t.unbindTexture()}D.depthBuffer&&ye(D)}function Le(D){let A=D.textures;for(let H=0,ee=A.length;H<ee;H++){let re=A[H];if(f(re)){let Q=w(D),Ue=i.get(re).__webglTexture;t.bindTexture(Q,Ue),p(Q),t.unbindTexture()}}}let Te=[],xe=[];function ae(D){if(D.samples>0){if(K(D)===!1){let A=D.textures,H=D.width,ee=D.height,re=n.COLOR_BUFFER_BIT,Q=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ue=i.get(D),fe=A.length>1;if(fe)for(let Ie=0;Ie<A.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Ce=D.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ie=0;Ie<A.length;Ie++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);let ue=i.get(A[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,H,ee,0,0,H,ee,re,n.NEAREST),c===!0&&(Te.length=0,xe.length=0,Te.push(n.COLOR_ATTACHMENT0+Ie),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Te.push(Q),xe.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,xe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let Ie=0;Ie<A.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);let ue=i.get(A[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let A=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function We(D){return Math.min(s.maxSamples,D.samples)}function K(D){let A=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function pe(D){let A=o.render.frame;u.get(D)!==A&&(u.set(D,A),D.update())}function Fe(D,A){let H=D.colorSpace,ee=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==Xs&&H!==$i&&(st.getTransfer(H)===dt?(ee!==Jn||re!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function De(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=T,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=N,this.setTextureCube=O,this.rebindTextures=ze,this.setupRenderTarget=k,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=te,this.useMultisampledRTT=K}function Db(n,e){function t(i,s=$i){let r,o=st.getTransfer(s);if(i===bi)return n.UNSIGNED_BYTE;if(i===rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ol)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ph)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ih)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ch)return n.BYTE;if(i===Rh)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===sl)return n.INT;if(i===_s)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===jr)return n.HALF_FLOAT;if(i===Lh)return n.ALPHA;if(i===Dh)return n.RGB;if(i===Jn)return n.RGBA;if(i===Vr)return n.DEPTH_COMPONENT;if(i===Qr)return n.DEPTH_STENCIL;if(i===al)return n.RED;if(i===cl)return n.RED_INTEGER;if(i===Uh)return n.RG;if(i===ll)return n.RG_INTEGER;if(i===ul)return n.RGBA_INTEGER;if(i===ya||i===va||i===_a||i===ba)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hl||i===dl||i===fl||i===pl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ml||i===gl||i===xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ml||i===gl)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===xl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yl||i===vl||i===_l||i===bl||i===Ml||i===Sl||i===wl||i===Tl||i===El||i===Al||i===Cl||i===Rl||i===Pl||i===Il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_l)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ml)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===El)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ll||i===Dl||i===Ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ll)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nl||i===Fl||i===kl||i===Ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Ub=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nb=`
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

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new et({vertexShader:Ub,fragmentShader:Nb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new On(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends Wi{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,m=null,g=null,y=typeof XRWebGLBinding<"u",f=new nd,p={},w=t.getContextAttributes(),v=null,x=null,M=[],S=[],E=new Je,R=null,b=new Mn;b.viewport=new ct;let _=new Mn;_.viewport=new ct;let C=[b,_],T=new Yc,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let q=M[z];return q===void 0&&(q=new Yr,M[z]=q),q.getTargetRaySpace()},this.getControllerGrip=function(z){let q=M[z];return q===void 0&&(q=new Yr,M[z]=q),q.getGripSpace()},this.getHand=function(z){let q=M[z];return q===void 0&&(q=new Yr,M[z]=q),q.getHandSpace()};function U(z){let q=S.indexOf(z.inputSource);if(q===-1)return;let te=M[q];te!==void 0&&(te.update(z.inputSource,z.frame,l||o),te.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",N);for(let z=0;z<M.length;z++){let q=S[z];q!==null&&(S[z]=null,M[z].disconnect(q))}P=null,L=null,f.reset();for(let z in p)delete p[z];e.setRenderTarget(v),m=null,d=null,h=null,s=null,x=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",N),w.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ge=null,J=null;w.depth&&(J=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=w.stencil?Qr:Vr,ge=w.stencil?Kr:_s);let ye={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new wn(d.textureWidth,d.textureHeight,{format:Jn,type:bi,depthTexture:new sa(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new wn(m.framebufferWidth,m.framebufferHeight,{format:Jn,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),le.setContext(s),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function N(z){for(let q=0;q<z.removed.length;q++){let te=z.removed[q],ge=S.indexOf(te);ge>=0&&(S[ge]=null,M[ge].disconnect(te))}for(let q=0;q<z.added.length;q++){let te=z.added[q],ge=S.indexOf(te);if(ge===-1){for(let ye=0;ye<M.length;ye++)if(ye>=S.length){S.push(te),ge=ye;break}else if(S[ye]===null){S[ye]=te,ge=ye;break}if(ge===-1)break}let J=M[ge];J&&J.connect(te)}}let O=new W,V=new W;function Y(z,q,te){O.setFromMatrixPosition(q.matrixWorld),V.setFromMatrixPosition(te.matrixWorld);let ge=O.distanceTo(V),J=q.projectionMatrix.elements,ye=te.projectionMatrix.elements,ze=J[14]/(J[10]-1),k=J[14]/(J[10]+1),Le=(J[9]+1)/J[5],Te=(J[9]-1)/J[5],xe=(J[8]-1)/J[0],ae=(ye[8]+1)/ye[0],We=ze*xe,K=ze*ae,pe=ge/(-xe+ae),Fe=pe*-xe;if(q.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(Fe),z.translateZ(pe),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),J[10]===-1)z.projectionMatrix.copy(q.projectionMatrix),z.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let De=ze+pe,D=k+pe,A=We-Fe,H=K+(ge-Fe),ee=Le*k/D*De,re=Te*k/D*De;z.projectionMatrix.makePerspective(A,H,ee,re,De,D),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function Z(z,q){q===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(q.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let q=z.near,te=z.far;f.texture!==null&&(f.depthNear>0&&(q=f.depthNear),f.depthFar>0&&(te=f.depthFar)),T.near=_.near=b.near=q,T.far=_.far=b.far=te,(P!==T.near||L!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),P=T.near,L=T.far),T.layers.mask=z.layers.mask|6,b.layers.mask=T.layers.mask&3,_.layers.mask=T.layers.mask&5;let ge=z.parent,J=T.cameras;Z(T,ge);for(let ye=0;ye<J.length;ye++)Z(J[ye],ge);J.length===2?Y(T,b,_):T.projectionMatrix.copy(b.projectionMatrix),ne(z,T,ge)};function ne(z,q,te){te===null?z.matrix.copy(q.matrixWorld):(z.matrix.copy(te.matrixWorld),z.matrix.invert(),z.matrix.multiply(q.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(q.projectionMatrix),z.projectionMatrixInverse.copy(q.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Hr*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(z){c=z,d!==null&&(d.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(T)},this.getCameraTexture=function(z){return p[z]};let ie=null;function Se(z,q){if(u=q.getViewerPose(l||o),g=q,u!==null){let te=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let ge=!1;te.length!==T.cameras.length&&(T.cameras.length=0,ge=!0);for(let k=0;k<te.length;k++){let Le=te[k],Te=null;if(m!==null)Te=m.getViewport(Le);else{let ae=h.getViewSubImage(d,Le);Te=ae.viewport,k===0&&(e.setRenderTargetTextures(x,ae.colorTexture,ae.depthStencilTexture),e.setRenderTarget(x))}let xe=C[k];xe===void 0&&(xe=new Mn,xe.layers.enable(k),xe.viewport=new ct,C[k]=xe),xe.matrix.fromArray(Le.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(Le.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Te.x,Te.y,Te.width,Te.height),k===0&&(T.matrix.copy(xe.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ge===!0&&T.cameras.push(xe)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let k=h.getDepthInformation(te[0]);k&&k.isValid&&k.texture&&f.init(k,s.renderState)}if(J&&J.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let k=0;k<te.length;k++){let Le=te[k].camera;if(Le){let Te=p[Le];Te||(Te=new ra,p[Le]=Te);let xe=h.getCameraImage(Le);Te.sourceTexture=xe}}}}for(let te=0;te<M.length;te++){let ge=S[te],J=M[te];ge!==null&&J!==void 0&&J.update(ge,q,l||o)}ie&&ie(z,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),g=null}let le=new sm;le.setAnimationLoop(Se),this.setAnimationLoop=function(z){ie=z},this.dispose=function(){}}},tr=new vi,Fb=new ut;function kb(n,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,Bh(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,w,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(f,p):p.isMeshToonMaterial?(r(f,p),h(f,p)):p.isMeshPhongMaterial?(r(f,p),u(f,p)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,x)):p.isMeshMatcapMaterial?(r(f,p),g(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),y(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?c(f,p,w,v):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===pn&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===pn&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let w=e.get(p),v=w.envMap,x=w.envMapRotation;v&&(f.envMap.value=v,tr.copy(x),tr.x*=-1,tr.y*=-1,tr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),f.envMapRotation.value.setFromMatrix4(Fb.makeRotationFromEuler(tr)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,w,v){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*w,f.scale.value=v*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function h(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,w){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function y(f,p){let w=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ob(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,v){let x=v.program;i.uniformBlockBinding(w,x)}function l(w,v){let x=s[w.id];x===void 0&&(g(w),x=u(w),s[w.id]=x,w.addEventListener("dispose",f));let M=v.program;i.updateUBOMapping(w,M);let S=e.render.frame;r[w.id]!==S&&(d(w),r[w.id]=S)}function u(w){let v=h();w.__bindingPointIndex=v;let x=n.createBuffer(),M=w.__size,S=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let v=s[w.id],x=w.uniforms,M=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,E=x.length;S<E;S++){let R=Array.isArray(x[S])?x[S]:[x[S]];for(let b=0,_=R.length;b<_;b++){let C=R[b];if(m(C,S,b,M)===!0){let T=C.__offset,P=Array.isArray(C.value)?C.value:[C.value],L=0;for(let U=0;U<P.length;U++){let F=P[U],N=y(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,T+L,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,L),L+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,v,x,M){let S=w.value,E=v+"_"+x;if(M[E]===void 0)return typeof S=="number"||typeof S=="boolean"?M[E]=S:M[E]=S.clone(),!0;{let R=M[E];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return M[E]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(w){let v=w.uniforms,x=0,M=16;for(let E=0,R=v.length;E<R;E++){let b=Array.isArray(v[E])?v[E]:[v[E]];for(let _=0,C=b.length;_<C;_++){let T=b[_],P=Array.isArray(T.value)?T.value:[T.value];for(let L=0,U=P.length;L<U;L++){let F=P[L],N=y(F),O=x%M,V=O%N.boundary,Y=O+V;x+=V,Y!==0&&M-Y<N.storage&&(x+=M-Y),T.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=x,x+=N.storage}}}let S=x%M;return S>0&&(x+=M-S),w.__size=x,w.__cache={},this}function y(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function f(w){let v=w.target;v.removeEventListener("dispose",f);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Wl=class{constructor(e={}){let{canvas:t=Ep(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),y=new Int32Array(4),f=null,p=null,w=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Nn;let S=0,E=0,R=null,b=-1,_=null,C=new ct,T=new ct,P=null,L=new Qe(0),U=0,F=t.width,N=t.height,O=1,V=null,Y=null,Z=new ct(0,0,F,N),ne=new ct(0,0,F,N),ie=!1,Se=new na,le=!1,z=!1,q=new ut,te=new W,ge=new ct,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function ze(){return R===null?O:1}let k=i;function Le(I,G){return t.getContext(I,G)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ce,!1),k===null){let G="webgl2";if(k=Le(G,I),k===null)throw Le(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Te,xe,ae,We,K,pe,Fe,De,D,A,H,ee,re,Q,Ue,fe,Ce,Ie,ue,ve,Oe,Ne,be,Ye;function B(){Te=new n_(k),Te.init(),Ne=new Db(k,Te),xe=new Jv(k,Te,e,Ne),ae=new Ib(k,Te),xe.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),We=new r_(k),K=new yb,pe=new Lb(k,Te,ae,K,xe,Ne,We),Fe=new jv(x),De=new t_(x),D=new hx(k),be=new Yv(k,D),A=new i_(k,D,We,be),H=new a_(k,A,D,We),ue=new o_(k,xe,pe),fe=new $v(K),ee=new xb(x,Fe,De,Te,xe,be,fe),re=new kb(x,K),Q=new _b,Ue=new Eb(Te),Ie=new qv(x,Fe,De,ae,H,m,c),Ce=new Rb(x,H,xe),Ye=new Ob(k,We,xe,ae),ve=new Zv(k,Te,We),Oe=new s_(k,Te,We),We.programs=ee.programs,x.capabilities=xe,x.extensions=Te,x.properties=K,x.renderLists=Q,x.shadowMap=Ce,x.state=ae,x.info=We}B();let de=new id(x,k);this.xr=de,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=Te.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Te.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(I){I!==void 0&&(O=I,this.setSize(F,N,!1))},this.getSize=function(I){return I.set(F,N)},this.setSize=function(I,G,$=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=I,N=G,t.width=Math.floor(I*O),t.height=Math.floor(G*O),$===!0&&(t.style.width=I+"px",t.style.height=G+"px"),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(F*O,N*O).floor()},this.setDrawingBufferSize=function(I,G,$){F=I,N=G,O=$,t.width=Math.floor(I*$),t.height=Math.floor(G*$),this.setViewport(0,0,I,G)},this.getCurrentViewport=function(I){return I.copy(C)},this.getViewport=function(I){return I.copy(Z)},this.setViewport=function(I,G,$,j){I.isVector4?Z.set(I.x,I.y,I.z,I.w):Z.set(I,G,$,j),ae.viewport(C.copy(Z).multiplyScalar(O).round())},this.getScissor=function(I){return I.copy(ne)},this.setScissor=function(I,G,$,j){I.isVector4?ne.set(I.x,I.y,I.z,I.w):ne.set(I,G,$,j),ae.scissor(T.copy(ne).multiplyScalar(O).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(I){ae.setScissorTest(ie=I)},this.setOpaqueSort=function(I){V=I},this.setTransparentSort=function(I){Y=I},this.getClearColor=function(I){return I.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,$=!0){let j=0;if(I){let X=!1;if(R!==null){let he=R.texture.format;X=he===ul||he===ll||he===cl}if(X){let he=R.texture.type,Me=he===bi||he===_s||he===$r||he===Kr||he===rl||he===ol,Re=Ie.getClearColor(),Ee=Ie.getClearAlpha(),Ve=Re.r,He=Re.g,ke=Re.b;Me?(g[0]=Ve,g[1]=He,g[2]=ke,g[3]=Ee,k.clearBufferuiv(k.COLOR,0,g)):(y[0]=Ve,y[1]=He,y[2]=ke,y[3]=Ee,k.clearBufferiv(k.COLOR,0,y))}else j|=k.COLOR_BUFFER_BIT}G&&(j|=k.DEPTH_BUFFER_BIT),$&&(j|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ie.dispose(),Q.dispose(),Ue.dispose(),K.dispose(),Fe.dispose(),De.dispose(),H.dispose(),be.dispose(),Ye.dispose(),ee.dispose(),de.dispose(),de.removeEventListener("sessionstart",gi),de.removeEventListener("sessionend",af),Fs.stop()};function me(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let I=We.autoReset,G=Ce.enabled,$=Ce.autoUpdate,j=Ce.needsUpdate,X=Ce.type;B(),We.autoReset=I,Ce.enabled=G,Ce.autoUpdate=$,Ce.needsUpdate=j,Ce.type=X}function ce(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function se(I){let G=I.target;G.removeEventListener("dispose",se),Pe(G)}function Pe(I){Xe(I),K.remove(I)}function Xe(I){let G=K.get(I).programs;G!==void 0&&(G.forEach(function($){ee.releaseProgram($)}),I.isShaderMaterial&&ee.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,$,j,X,he){G===null&&(G=J);let Me=X.isMesh&&X.matrixWorld.determinant()<0,Re=Hg(I,G,$,j,X);ae.setMaterial(j,Me);let Ee=$.index,Ve=1;if(j.wireframe===!0){if(Ee=A.getWireframeAttribute($),Ee===void 0)return;Ve=2}let He=$.drawRange,ke=$.attributes.position,Ke=He.start*Ve,pt=(He.start+He.count)*Ve;he!==null&&(Ke=Math.max(Ke,he.start*Ve),pt=Math.min(pt,(he.start+he.count)*Ve)),Ee!==null?(Ke=Math.max(Ke,0),pt=Math.min(pt,Ee.count)):ke!=null&&(Ke=Math.max(Ke,0),pt=Math.min(pt,ke.count));let kt=pt-Ke;if(kt<0||kt===1/0)return;be.setup(X,j,Re,$,Ee);let wt,xt=ve;if(Ee!==null&&(wt=D.get(Ee),xt=Oe,xt.setIndex(wt)),X.isMesh)j.wireframe===!0?(ae.setLineWidth(j.wireframeLinewidth*ze()),xt.setMode(k.LINES)):xt.setMode(k.TRIANGLES);else if(X.isLine){let Be=j.linewidth;Be===void 0&&(Be=1),ae.setLineWidth(Be*ze()),X.isLineSegments?xt.setMode(k.LINES):X.isLineLoop?xt.setMode(k.LINE_LOOP):xt.setMode(k.LINE_STRIP)}else X.isPoints?xt.setMode(k.POINTS):X.isSprite&&xt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Be=X._multiDrawStarts,Dt=X._multiDrawCounts,ot=X._multiDrawCount,In=Ee?D.get(Ee).bytesPerElement:1,wr=K.get(j).currentProgram.getUniforms();for(let Ln=0;Ln<ot;Ln++)wr.setValue(k,"_gl_DrawID",Ln),xt.render(Be[Ln]/In,Dt[Ln])}else if(X.isInstancedMesh)xt.renderInstances(Ke,kt,X.count);else if($.isInstancedBufferGeometry){let Be=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Dt=Math.min($.instanceCount,Be);xt.renderInstances(Ke,kt,Dt)}else xt.render(Ke,kt)};function _t(I,G,$){I.transparent===!0&&I.side===Et&&I.forceSinglePass===!1?(I.side=pn,I.needsUpdate=!0,ja(I,G,$),I.side=Gi,I.needsUpdate=!0,ja(I,G,$),I.side=Et):ja(I,G,$)}this.compile=function(I,G,$=null){$===null&&($=I),p=Ue.get($),p.init(G),v.push(p),$.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),I!==$&&I.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let j=new Set;return I.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let he=X.material;if(he)if(Array.isArray(he))for(let Me=0;Me<he.length;Me++){let Re=he[Me];_t(Re,$,X),j.add(Re)}else _t(he,$,X),j.add(he)}),p=v.pop(),j},this.compileAsync=function(I,G,$=null){let j=this.compile(I,G,$);return new Promise(X=>{function he(){if(j.forEach(function(Me){K.get(Me).currentProgram.isReady()&&j.delete(Me)}),j.size===0){X(I);return}setTimeout(he,10)}Te.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let lt=null;function Fi(I){lt&&lt(I)}function gi(){Fs.stop()}function af(){Fs.start()}let Fs=new sm;Fs.setAnimationLoop(Fi),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(I){lt=I,de.setAnimationLoop(I),I===null?Fs.stop():Fs.start()},de.addEventListener("sessionstart",gi),de.addEventListener("sessionend",af),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(G),G=de.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,G,R),p=Ue.get(I,v.length),p.init(G),v.push(p),q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Se.setFromProjectionMatrix(q,oi,G.reversedDepth),z=this.localClippingEnabled,le=fe.init(this.clippingPlanes,z),f=Q.get(I,w.length),f.init(),w.push(f),de.enabled===!0&&de.isPresenting===!0){let he=x.xr.getDepthSensingMesh();he!==null&&Bu(he,G,-1/0,x.sortObjects)}Bu(I,G,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(V,Y),ye=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ye&&Ie.addToRenderList(f,I),this.info.render.frame++,le===!0&&fe.beginShadows();let $=p.state.shadowsArray;Ce.render($,I,G),le===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=f.opaque,X=f.transmissive;if(p.setupLights(),G.isArrayCamera){let he=G.cameras;if(X.length>0)for(let Me=0,Re=he.length;Me<Re;Me++){let Ee=he[Me];lf(j,X,I,Ee)}ye&&Ie.render(I);for(let Me=0,Re=he.length;Me<Re;Me++){let Ee=he[Me];cf(f,I,Ee,Ee.viewport)}}else X.length>0&&lf(j,X,I,G),ye&&Ie.render(I),cf(f,I,G);R!==null&&E===0&&(pe.updateMultisampleRenderTarget(R),pe.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(x,I,G),be.resetDefaultState(),b=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],le===!0&&fe.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?f=w[w.length-1]:f=null};function Bu(I,G,$,j){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Se.intersectsSprite(I)){j&&ge.setFromMatrixPosition(I.matrixWorld).applyMatrix4(q);let Me=H.update(I),Re=I.material;Re.visible&&f.push(I,Me,Re,$,ge.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Se.intersectsObject(I))){let Me=H.update(I),Re=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),ge.copy(I.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),ge.copy(Me.boundingSphere.center)),ge.applyMatrix4(I.matrixWorld).applyMatrix4(q)),Array.isArray(Re)){let Ee=Me.groups;for(let Ve=0,He=Ee.length;Ve<He;Ve++){let ke=Ee[Ve],Ke=Re[ke.materialIndex];Ke&&Ke.visible&&f.push(I,Me,Ke,$,ge.z,ke)}}else Re.visible&&f.push(I,Me,Re,$,ge.z,null)}}let he=I.children;for(let Me=0,Re=he.length;Me<Re;Me++)Bu(he[Me],G,$,j)}function cf(I,G,$,j){let X=I.opaque,he=I.transmissive,Me=I.transparent;p.setupLightsView($),le===!0&&fe.setGlobalState(x.clippingPlanes,$),j&&ae.viewport(C.copy(j)),X.length>0&&$a(X,G,$),he.length>0&&$a(he,G,$),Me.length>0&&$a(Me,G,$),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function lf(I,G,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new wn(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?jr:bi,minFilter:vs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let he=p.state.transmissionRenderTarget[j.id],Me=j.viewport||C;he.setSize(Me.z*x.transmissionResolutionScale,Me.w*x.transmissionResolutionScale);let Re=x.getRenderTarget(),Ee=x.getActiveCubeFace(),Ve=x.getActiveMipmapLevel();x.setRenderTarget(he),x.getClearColor(L),U=x.getClearAlpha(),U<1&&x.setClearColor(16777215,.5),x.clear(),ye&&Ie.render($);let He=x.toneMapping;x.toneMapping=Ji;let ke=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),le===!0&&fe.setGlobalState(x.clippingPlanes,j),$a(I,$,j),pe.updateMultisampleRenderTarget(he),pe.updateRenderTargetMipmap(he),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let pt=0,kt=G.length;pt<kt;pt++){let wt=G[pt],xt=wt.object,Be=wt.geometry,Dt=wt.material,ot=wt.group;if(Dt.side===Et&&xt.layers.test(j.layers)){let In=Dt.side;Dt.side=pn,Dt.needsUpdate=!0,uf(xt,$,j,Be,Dt,ot),Dt.side=In,Dt.needsUpdate=!0,Ke=!0}}Ke===!0&&(pe.updateMultisampleRenderTarget(he),pe.updateRenderTargetMipmap(he))}x.setRenderTarget(Re,Ee,Ve),x.setClearColor(L,U),ke!==void 0&&(j.viewport=ke),x.toneMapping=He}function $a(I,G,$){let j=G.isScene===!0?G.overrideMaterial:null;for(let X=0,he=I.length;X<he;X++){let Me=I[X],Re=Me.object,Ee=Me.geometry,Ve=Me.group,He=Me.material;He.allowOverride===!0&&j!==null&&(He=j),Re.layers.test($.layers)&&uf(Re,G,$,Ee,He,Ve)}}function uf(I,G,$,j,X,he){I.onBeforeRender(x,G,$,j,X,he),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),X.onBeforeRender(x,G,$,j,I,he),X.transparent===!0&&X.side===Et&&X.forceSinglePass===!1?(X.side=pn,X.needsUpdate=!0,x.renderBufferDirect($,G,j,X,I,he),X.side=Gi,X.needsUpdate=!0,x.renderBufferDirect($,G,j,X,I,he),X.side=Et):x.renderBufferDirect($,G,j,X,I,he),I.onAfterRender(x,G,$,j,X,he)}function ja(I,G,$){G.isScene!==!0&&(G=J);let j=K.get(I),X=p.state.lights,he=p.state.shadowsArray,Me=X.state.version,Re=ee.getParameters(I,X.state,he,G,$),Ee=ee.getProgramCacheKey(Re),Ve=j.programs;j.environment=I.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(I.isMeshStandardMaterial?De:Fe).get(I.envMap||j.environment),j.envMapRotation=j.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,Ve===void 0&&(I.addEventListener("dispose",se),Ve=new Map,j.programs=Ve);let He=Ve.get(Ee);if(He!==void 0){if(j.currentProgram===He&&j.lightsStateVersion===Me)return df(I,Re),He}else Re.uniforms=ee.getUniforms(I),I.onBeforeCompile(Re,x),He=ee.acquireProgram(Re,Ee),Ve.set(Ee,He),j.uniforms=Re.uniforms;let ke=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ke.clippingPlanes=fe.uniform),df(I,Re),j.needsLights=Wg(I),j.lightsStateVersion=Me,j.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=He,j.uniformsList=null,He}function hf(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=io.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function df(I,G){let $=K.get(I);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function Hg(I,G,$,j,X){G.isScene!==!0&&(G=J),pe.resetTextureUnits();let he=G.fog,Me=j.isMeshStandardMaterial?G.environment:null,Re=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xs,Ee=(j.isMeshStandardMaterial?De:Fe).get(j.envMap||Me),Ve=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,He=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ke=!!$.morphAttributes.position,Ke=!!$.morphAttributes.normal,pt=!!$.morphAttributes.color,kt=Ji;j.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(kt=x.toneMapping);let wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,xt=wt!==void 0?wt.length:0,Be=K.get(j),Dt=p.state.lights;if(le===!0&&(z===!0||I!==_)){let dn=I===_&&j.id===b;fe.setState(j,I,dn)}let ot=!1;j.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Dt.state.version||Be.outputColorSpace!==Re||X.isBatchedMesh&&Be.batching===!1||!X.isBatchedMesh&&Be.batching===!0||X.isBatchedMesh&&Be.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Be.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Be.instancing===!1||!X.isInstancedMesh&&Be.instancing===!0||X.isSkinnedMesh&&Be.skinning===!1||!X.isSkinnedMesh&&Be.skinning===!0||X.isInstancedMesh&&Be.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Be.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Be.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Be.instancingMorph===!1&&X.morphTexture!==null||Be.envMap!==Ee||j.fog===!0&&Be.fog!==he||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==fe.numPlanes||Be.numIntersection!==fe.numIntersection)||Be.vertexAlphas!==Ve||Be.vertexTangents!==He||Be.morphTargets!==ke||Be.morphNormals!==Ke||Be.morphColors!==pt||Be.toneMapping!==kt||Be.morphTargetsCount!==xt)&&(ot=!0):(ot=!0,Be.__version=j.version);let In=Be.currentProgram;ot===!0&&(In=ja(j,G,X));let wr=!1,Ln=!1,Fo=!1,Ut=In.getUniforms(),Xn=Be.uniforms;if(ae.useProgram(In.program)&&(wr=!0,Ln=!0,Fo=!0),j.id!==b&&(b=j.id,Ln=!0),wr||_!==I){ae.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ut.setValue(k,"projectionMatrix",I.projectionMatrix),Ut.setValue(k,"viewMatrix",I.matrixWorldInverse);let bn=Ut.map.cameraPosition;bn!==void 0&&bn.setValue(k,te.setFromMatrixPosition(I.matrixWorld)),xe.logarithmicDepthBuffer&&Ut.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ut.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,Ln=!0,Fo=!0)}if(X.isSkinnedMesh){Ut.setOptional(k,X,"bindMatrix"),Ut.setOptional(k,X,"bindMatrixInverse");let dn=X.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ut.setValue(k,"boneTexture",dn.boneTexture,pe))}X.isBatchedMesh&&(Ut.setOptional(k,X,"batchingTexture"),Ut.setValue(k,"batchingTexture",X._matricesTexture,pe),Ut.setOptional(k,X,"batchingIdTexture"),Ut.setValue(k,"batchingIdTexture",X._indirectTexture,pe),Ut.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&Ut.setValue(k,"batchingColorTexture",X._colorsTexture,pe));let qn=$.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ue.update(X,$,In),(Ln||Be.receiveShadow!==X.receiveShadow)&&(Be.receiveShadow=X.receiveShadow,Ut.setValue(k,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Xn.envMap.value=Ee,Xn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(Xn.envMapIntensity.value=G.environmentIntensity),Ln&&(Ut.setValue(k,"toneMappingExposure",x.toneMappingExposure),Be.needsLights&&Gg(Xn,Fo),he&&j.fog===!0&&re.refreshFogUniforms(Xn,he),re.refreshMaterialUniforms(Xn,j,O,N,p.state.transmissionRenderTarget[I.id]),io.upload(k,hf(Be),Xn,pe)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(io.upload(k,hf(Be),Xn,pe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ut.setValue(k,"center",X.center),Ut.setValue(k,"modelViewMatrix",X.modelViewMatrix),Ut.setValue(k,"normalMatrix",X.normalMatrix),Ut.setValue(k,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let dn=j.uniformsGroups;for(let bn=0,zu=dn.length;bn<zu;bn++){let ks=dn[bn];Ye.update(ks,In),Ye.bind(ks,In)}}return In}function Gg(I,G){I.ambientLightColor.needsUpdate=G,I.lightProbe.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function Wg(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,G,$){let j=K.get(I);j.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),K.get(I.texture).__webglTexture=G,K.get(I.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){let $=K.get(I);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0};let Xg=k.createFramebuffer();this.setRenderTarget=function(I,G=0,$=0){R=I,S=G,E=$;let j=!0,X=null,he=!1,Me=!1;if(I){let Ee=K.get(I);if(Ee.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(k.FRAMEBUFFER,null),j=!1;else if(Ee.__webglFramebuffer===void 0)pe.setupRenderTarget(I);else if(Ee.__hasExternalTextures)pe.rebindTextures(I,K.get(I.texture).__webglTexture,K.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ke=I.depthTexture;if(Ee.__boundDepthTexture!==ke){if(ke!==null&&K.has(ke)&&(I.width!==ke.image.width||I.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(I)}}let Ve=I.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Me=!0);let He=K.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(He[G])?X=He[G][$]:X=He[G],he=!0):I.samples>0&&pe.useMultisampledRTT(I)===!1?X=K.get(I).__webglMultisampledFramebuffer:Array.isArray(He)?X=He[$]:X=He,C.copy(I.viewport),T.copy(I.scissor),P=I.scissorTest}else C.copy(Z).multiplyScalar(O).floor(),T.copy(ne).multiplyScalar(O).floor(),P=ie;if($!==0&&(X=Xg),ae.bindFramebuffer(k.FRAMEBUFFER,X)&&j&&ae.drawBuffers(I,X),ae.viewport(C),ae.scissor(T),ae.setScissorTest(P),he){let Ee=K.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ee.__webglTexture,$)}else if(Me){let Ee=G;for(let Ve=0;Ve<I.textures.length;Ve++){let He=K.get(I.textures[Ve]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ve,He.__webglTexture,$,Ee)}}else if(I!==null&&$!==0){let Ee=K.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,$)}b=-1},this.readRenderTargetPixels=function(I,G,$,j,X,he,Me,Re=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=K.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me]),Ee){ae.bindFramebuffer(k.FRAMEBUFFER,Ee);try{let Ve=I.textures[Re],He=Ve.format,ke=Ve.type;if(!xe.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-j&&$>=0&&$<=I.height-X&&(I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Re),k.readPixels(G,$,j,X,Ne.convert(He),Ne.convert(ke),he))}finally{let Ve=R!==null?K.get(R).__webglFramebuffer:null;ae.bindFramebuffer(k.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(I,G,$,j,X,he,Me,Re=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=K.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Me!==void 0&&(Ee=Ee[Me]),Ee)if(G>=0&&G<=I.width-j&&$>=0&&$<=I.height-X){ae.bindFramebuffer(k.FRAMEBUFFER,Ee);let Ve=I.textures[Re],He=Ve.format,ke=Ve.type;if(!xe.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ke),k.bufferData(k.PIXEL_PACK_BUFFER,he.byteLength,k.STREAM_READ),I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Re),k.readPixels(G,$,j,X,Ne.convert(He),Ne.convert(ke),0);let pt=R!==null?K.get(R).__webglFramebuffer:null;ae.bindFramebuffer(k.FRAMEBUFFER,pt);let kt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Ap(k,kt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ke),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,he),k.deleteBuffer(Ke),k.deleteSync(kt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,$=0){let j=Math.pow(2,-$),X=Math.floor(I.image.width*j),he=Math.floor(I.image.height*j),Me=G!==null?G.x:0,Re=G!==null?G.y:0;pe.setTexture2D(I,0),k.copyTexSubImage2D(k.TEXTURE_2D,$,0,0,Me,Re,X,he),ae.unbindTexture()};let qg=k.createFramebuffer(),Yg=k.createFramebuffer();this.copyTextureToTexture=function(I,G,$=null,j=null,X=0,he=null){he===null&&(X!==0?(Wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=X,X=0):he=0);let Me,Re,Ee,Ve,He,ke,Ke,pt,kt,wt=I.isCompressedTexture?I.mipmaps[he]:I.image;if($!==null)Me=$.max.x-$.min.x,Re=$.max.y-$.min.y,Ee=$.isBox3?$.max.z-$.min.z:1,Ve=$.min.x,He=$.min.y,ke=$.isBox3?$.min.z:0;else{let qn=Math.pow(2,-X);Me=Math.floor(wt.width*qn),Re=Math.floor(wt.height*qn),I.isDataArrayTexture?Ee=wt.depth:I.isData3DTexture?Ee=Math.floor(wt.depth*qn):Ee=1,Ve=0,He=0,ke=0}j!==null?(Ke=j.x,pt=j.y,kt=j.z):(Ke=0,pt=0,kt=0);let xt=Ne.convert(G.format),Be=Ne.convert(G.type),Dt;G.isData3DTexture?(pe.setTexture3D(G,0),Dt=k.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(pe.setTexture2DArray(G,0),Dt=k.TEXTURE_2D_ARRAY):(pe.setTexture2D(G,0),Dt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,G.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,G.unpackAlignment);let ot=k.getParameter(k.UNPACK_ROW_LENGTH),In=k.getParameter(k.UNPACK_IMAGE_HEIGHT),wr=k.getParameter(k.UNPACK_SKIP_PIXELS),Ln=k.getParameter(k.UNPACK_SKIP_ROWS),Fo=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,wt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,wt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ve),k.pixelStorei(k.UNPACK_SKIP_ROWS,He),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ke);let Ut=I.isDataArrayTexture||I.isData3DTexture,Xn=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){let qn=K.get(I),dn=K.get(G),bn=K.get(qn.__renderTarget),zu=K.get(dn.__renderTarget);ae.bindFramebuffer(k.READ_FRAMEBUFFER,bn.__webglFramebuffer),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,zu.__webglFramebuffer);for(let ks=0;ks<Ee;ks++)Ut&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,K.get(I).__webglTexture,X,ke+ks),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,K.get(G).__webglTexture,he,kt+ks)),k.blitFramebuffer(Ve,He,Me,Re,Ke,pt,Me,Re,k.DEPTH_BUFFER_BIT,k.NEAREST);ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||I.isRenderTargetTexture||K.has(I)){let qn=K.get(I),dn=K.get(G);ae.bindFramebuffer(k.READ_FRAMEBUFFER,qg),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,Yg);for(let bn=0;bn<Ee;bn++)Ut?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qn.__webglTexture,X,ke+bn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qn.__webglTexture,X),Xn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dn.__webglTexture,he,kt+bn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dn.__webglTexture,he),X!==0?k.blitFramebuffer(Ve,He,Me,Re,Ke,pt,Me,Re,k.COLOR_BUFFER_BIT,k.NEAREST):Xn?k.copyTexSubImage3D(Dt,he,Ke,pt,kt+bn,Ve,He,Me,Re):k.copyTexSubImage2D(Dt,he,Ke,pt,Ve,He,Me,Re);ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Xn?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Dt,he,Ke,pt,kt,Me,Re,Ee,xt,Be,wt.data):G.isCompressedArrayTexture?k.compressedTexSubImage3D(Dt,he,Ke,pt,kt,Me,Re,Ee,xt,wt.data):k.texSubImage3D(Dt,he,Ke,pt,kt,Me,Re,Ee,xt,Be,wt):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,he,Ke,pt,Me,Re,xt,Be,wt.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,he,Ke,pt,wt.width,wt.height,xt,wt.data):k.texSubImage2D(k.TEXTURE_2D,he,Ke,pt,Me,Re,xt,Be,wt);k.pixelStorei(k.UNPACK_ROW_LENGTH,ot),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,In),k.pixelStorei(k.UNPACK_SKIP_PIXELS,wr),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ln),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Fo),he===0&&G.generateMipmaps&&k.generateMipmap(Dt),ae.unbindTexture()},this.initRenderTarget=function(I){K.get(I).__webglFramebuffer===void 0&&pe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?pe.setTextureCube(I,0):I.isData3DTexture?pe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?pe.setTexture2DArray(I,0):pe.setTexture2D(I,0),ae.unbindTexture()},this.resetState=function(){S=0,E=0,R=null,ae.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var{PI:bs,cos:lm,sin:ro,sqrt:Bb,abs:ql,max:Yl,min:od}=Math,dm=n=>od(1,Yl(0,n)),zb=[.012,.018,.025,.031,.037,.042,.048,.054,.062,.077,.092,.096,.086,.058,.028,.006],Vb=[.006,.011,.014,.017,.02,.023,.027,.031,.037,.045,.054,.063,.06,.036,.019,.004];function um(n,e){let t=dm(e)*(n.length-1),i=od(Math.floor(t),n.length-2),s=t-i;return n[i]+s*(n[i+1]-n[i])}function rd(n){return{height:um(zb,n),width:um(Vb,n),mid:.007*ro(n*bs)+.004*n}}function hm(n,e){let{height:t,width:i,mid:s}=rd((n+.31)/.81);return i*Bb(Yl(0,1-((e-s)/t)**2))}function Hb(n,e,t,i){let s=i<0?-1:1;switch(n){case 0:{let{height:r,width:o,mid:a}=rd(e);return[e*.81-.31,a+r*ro(2*bs*t),o*lm(2*bs*t)]}case 1:{let r=(t-.5)*2;return[-.271-e*(.221-.069*ql(r)**3.2),r*(.011+.071*e)+.006*e,.004*ro(e*bs)*lm(t*bs)]}case 2:case 3:{let r=.004+e*(n===2?.707:.548),{height:o,mid:a}=rd(r),c=(.034+.035*(1-e))*ro(bs*(.29+.71*e))**.62;return[-.31+.81*r-t*.125*(1-e)**2,a+(n===2?1:-1)*(.93*o+t*c*(n===2?1:.74)),.004*ro(bs*(t+e))]}case 4:return[.234-.113*e-.022*t,-.019+(t-.5)*(.018+.054*e)-e*.028,s*(.057+.016*t+.014*e)];case 5:return[.117-.065*e-.029*t*(1-e),-.051-.031*e-.013*t,s*.016];case 6:return[.344+.052*e,.029+.052*t,s*(hm(.344,.029)-.003)];default:{let r=.501-.079*e,o=.006+(t-.5)*.0035-.0039*ro(bs*e);return[r,o,s*(hm(r,o)+.0014)]}}}function fm(n){let e=n.attributes.position,t=n.attributes.aux,i=new Float32Array(e.count*3),s=1,r=-1;for(let a=0;a<e.count;a++)t.getX(a)===6&&(s=od(s,ql(e.getZ(a))),r=Yl(r,ql(e.getZ(a))));for(let a=0;a<e.count;a++){let c=t.getX(a),l=e.getZ(a),u=c===8?[e.getX(a),e.getY(a),l]:Hb(c,t.getY(a),t.getZ(a),l);c===6&&(u[2]+=(l<0?-1:1)*.035*((ql(l)-s)/Yl(1e-4,r-s)*2-1)),i.set(u,a*3)}let o=new Ft;o.setAttribute("position",new qt(i,3)),o.setIndex(n.index),o.computeVertexNormals(),n.setAttribute("spawn",o.attributes.position),n.setAttribute("spawnNormal",o.attributes.normal)}var Si=(n,e)=>n&&n.grown>n.born?dm((e-n.born)/(n.grown-n.born)):1;function Zl(n){return n<.19?"\u8179\u4FA7\u8FD8\u6709\u4E00\u5C0F\u56E2\u7425\u73C0\u8272\u7684\u5375\u9EC4\u3002":n<.43?"\u900F\u8FC7\u8EAB\u4F53\uFF0C\u8FD8\u80FD\u770B\u5230\u4E00\u8282\u4E00\u8282\u7684\u808C\u8089\u3002":n<.77?"\u5934\u90E8\u5F00\u59CB\u7740\u8272\uFF0C\u82B1\u7EB9\u6B63\u5411\u5C3E\u90E8\u5C55\u5F00\u3002":n<1?"\u5C3E\u67C4\u53D8\u5F97\u7ED3\u5B9E\uFF0C\u9CCD\u6761\u548C\u82B1\u7EB9\u6E10\u6E10\u6E05\u6670\u3002":"\u4F53\u4FA7\u5DF2\u7ECF\u663E\u51FA\u4ECE\u4EB2\u9C7C\u7EE7\u627F\u7684\u82B1\u7EB9\u3002"}var pm=`
 attribute vec3 spawn,spawnNormal;
 uniform float fingerling,hatch;
 varying vec3 larva;
 varying float larval,seeds;
`,mm=`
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
`,gm=`
 uniform float fingerling,hatch;
 varying vec3 larva;
 varying float larval,seeds;
 float cell(float d,float w,float softness){
  return 1.-smoothstep(w,w+softness,abs(d));
 }
`,xm=`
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
`;var{sin:cn,cos:sr,sqrt:Gb,pow:Ms,PI:mn,abs:ym,max:Sa,min:_m}=Math,oo=mn*2,At=[["\u954A\u53E3\u9C7C","Chelmon rostratus","\u94DC\u8272\u7AD6\u5E26\u7A7F\u8FC7\u773C\u775B\uFF0C\u80CC\u9CCD\u4E0A\u8FD8\u85CF\u7740\u4E00\u679A\u5047\u773C\u3002"],["\u84DD\u5012\u540A","Paracanthurus hepatus","\u7559\u610F\u94B4\u84DD\u8272\u7684\u8EAB\u4F53\u3001\u8C03\u8272\u677F\u5F62\u7684\u9ED1\u7EB9\u548C\u660E\u9EC4\u7684\u5C3E\u9CCD\u3002"],["\u773C\u6591\u53CC\u952F\u9C7C","Amphiprion ocellaris","\u4E09\u9053\u767D\u5E26\u914D\u4E0A\u9ED1\u8FB9\u5706\u9CCD\uFF0C\u5E38\u5728\u7901\u533A\u9644\u8FD1\u5C0F\u5E45\u6298\u8FD4\u3002"],["\u89D2\u9570\u9C7C","Zanclus cornutus","\u957F\u957F\u7684\u767D\u8272\u80CC\u9CCD\u50CF\u4E00\u6761\u4E1D\u5E26\uFF0C\u8F6C\u8EAB\u65F6\u4F1A\u987A\u52BF\u5F2F\u66F2\u3002"],["\u9EC4\u9AD8\u9CCD\u523A\u5C3E\u9C7C","Zebrasoma flavescens","\u901A\u4F53\u67E0\u6AAC\u9EC4\uFF0C\u5C3E\u67C4\u4E24\u4FA7\u5404\u6709\u4E00\u679A\u767D\u8272\u5C0F\u68D8\u3002"],["\u4E1D\u5C3E\u62DF\u82B1\u9BA8","Pseudanthias squamipinnis","\u6A59\u7EA2\u8272\u7FA4\u4F53\u5728\u7901\u77F3\u4E0A\u65B9\u5DE1\u6E38\uFF0C\u5C3E\u9CCD\u4E24\u7AEF\u7EC6\u957F\u3002"],["\u9752\u7EFF\u5149\u9CC3\u9C7C","Chromis viridis","\u5C0F\u7FA4\u7A7F\u8FC7\u5149\u675F\u65F6\uFF0C\u9CDE\u7247\u4F1A\u6CDB\u51FA\u94F6\u7EFF\u548C\u6DE1\u84DD\u8272\u3002"],["\u9EC4\u80CC\u6885\u9CB7","Caesio xanthonota","\u80CC\u4E0A\u7684\u9EC4\u8272\u4E00\u76F4\u5EF6\u4F38\u5230\u53C9\u5F62\u5C3E\u9CCD\uFF0C\u5E38\u5728\u5F00\u9614\u6C34\u57DF\u7ED3\u7FA4\u3002"],["\u6D77\u6708\u6C34\u6BCD","Aurelia sp.","\u534A\u900F\u660E\u7684\u4F1E\u4F53\u4E00\u5F20\u4E00\u5408\uFF0C\u4F1E\u4E0B\u6709\u56DB\u679A\u82B1\u74E3\u72B6\u7ED3\u6784\u3002"]],ld=[.244,.197,.178,.272,.25,.134,.153,.094],bm=[.078,.081,.092,.069,.067,.065,.061,.051],Wb=[[.268,.062,.033],[.285,.064,.036],[.307,.044,.042],[.247,.074,.034],[.25,.073,.036],[.302,.029,.035],[.316,.029,.038],[.324,.02,.031]],Xb=[[.995,.706,.305],[.24,.679,.985],[1,.58,.169],[1,.848,.375],[1,.938,.431],[1,.692,.356],[.573,.976,.906],[.458,.828,.958]].map(n=>new W().fromArray(n)),qb=[[.12,.28,.62,.83,.94,1,.98,.85,.64,.29,.105,.042],[.17,.32,.56,.78,.92,1,.99,.93,.78,.54,.27,.061],[.21,.3,.51,.73,.89,.98,1,.95,.81,.62,.34,.092],[.11,.31,.57,.79,.93,1,.98,.9,.65,.35,.117,.058],[.12,.29,.6,.83,.97,1,.98,.86,.68,.35,.15,.055],[.21,.31,.45,.64,.82,.945,1,.976,.856,.64,.34,.049],[.15,.31,.53,.7,.87,.98,1,.95,.83,.63,.35,.083],[.18,.27,.47,.66,.81,.95,1,.99,.88,.66,.34,.055]],Mm=[-.06,-.028,-.012,-.079,-.055,.011,.012,.006];function vm(n,e){let t=Math.min(.999999,Math.max(0,e))*(n.length-1),i=Math.floor(t),s=t-i,r=n[Sa(0,i-1)],o=n[i],a=n[i+1],c=n[_m(i+2,n.length-1)];return o+.5*s*(a-r+s*(2*r-5*o+4*a-c+s*(3*(o-a)+c-r)))}function ad(n,e){let t=ld[n]*vm(qb[n],e),i=Mm[n]*Ms(Sa(0,(e-.58)/.42),2.8)+.006*cn(mn*e),s=bm[n]*vm([.114,.21,.49,.77,.92,.99,1,.97,.84,.61,.255,.054],e);return[t,i,s]}var zn=class{constructor(){mt(this,"pos",[]);mt(this,"aux",[]);mt(this,"ix",[]);mt(this,"joins",[])}grid(e,t,i,s,r=!1){let o=this.pos.length/3,a=(c,l)=>{let u=this.pos;Math.abs(u[3*c]-u[3*l])+Math.abs(u[3*c+1]-u[3*l+1])+Math.abs(u[3*c+2]-u[3*l+2])<1e-5&&this.joins.push([c,l])};for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=c/e,h=l/t,d=s(u,h);this.pos.push(d[0],d[1],d[2]),this.aux.push(i,d[3]??u,d[4]??h);let m=o+c*(t+1)+l;if(l===t&&a(m,m-t),c===e&&a(m,o+l),c&&l){let g=o+c*(t+1)+l,y=g-t-2,f=g-1,p=g,w=y+1;this.ix.push(...r?[y,p,f,y,w,p]:[y,f,p,y,p,w])}}}finish(){let e=new Ft;e.setAttribute("position",new at(this.pos,3)),e.setAttribute("aux",new at(this.aux,3)),e.setIndex(this.ix),e.computeVertexNormals();let t=e.getAttribute("normal");for(let[i,s]of this.joins){let r=t.getX(i)+t.getX(s),o=t.getY(i)+t.getY(s),a=t.getZ(i)+t.getZ(s),c=Math.hypot(r,o,a);c>.001&&(t.setXYZ(i,r/c,o/c,a/c),t.setXYZ(s,r/c,o/c,a/c))}return e}};function cd(n,e=!1,t=!1){let i=new zn,s=n<5,r=e?s?12:8:s?20:11,o=ld[n],a=bm[n],c=n===0||n===3||n===4;i.grid(e?s?19:12:s?29:16,r,0,(f,p)=>{let w=-.31+.81*f,[v,x,M]=ad(n,f);return[w,x+v*cn(p*oo),M*sr(p*oo)]});let l=[.105,.122,.101,.135,.128,.142,.132,.107],u=[.017,.088,-.044,.079,.027,.12,.094,.083];i.grid(e?4:6,e?s?12:8:s?17:10,1,(f,p)=>{let w=p*2-1,v=ym(w),x=-.51+u[n]*(1-v*v)+.017*Ms(v,10);return n===2&&(x=-.512+.071*Ms(v,2.65)),n===5&&(x-=.053*Ms(v,6)),[-.257*(1-f)+f*x,w*(.024*(1-f)+l[n]*f)*(1-.11*Ms(f,7)),.01*cn(f*mn)*sr(p*mn)]});for(let f of[1,-1]){let w=f===1?.84:.68,v=f===1&&n===3;i.grid(e&&!v?s?16:10:s?25:12,e&&!v?3:5,f===1?2:3,(x,M)=>{let S=.075+x*(w-.075),[E,R]=ad(n,S),b=-.31+.81*S,_=(f>0?[.11,.071,.063,.107,.125,.052,.029,.026]:[.099,.052,.047,.086,.121,.035,.023,.023])[n],C=Ms(cn(mn*Ms(x,.65)),.73),T=(1-x)**2;n===2&&f>0&&(C*=1-.38*Math.exp(-((x-.48)**2)/.004));let P=f===1?.0055*(.5+.5*sr(x*mn*30))*M**3:0,L=R+f*(E*.87+M*(_*C+E*.14+P)),U=b-M*(.09*T+.04*C);if(n===3&&f>0){let F=Ms(Sa(0,1-ym(x-.612)/.2),3.2);U-=M*.53*F,L+=M*.215*F+M*F*(1-F)*.15+.09*F*cn(mn*M)}return[U,L,.007*cn(M*mn+x*mn)]})}let[h,d,m]=Wb[n],g=(f,p)=>{let[w,v,x]=ad(n,(f+.31)/.81);return x*Gb(Sa(0,1-((p-v)/w)**2))};for(let f of[-1,1]){let p=g(h,d);i.grid(e?4:s?8:5,e?s?10:8:s?14:8,6,(w,v)=>{let x=cn(w*mn),M=sr(v*oo)*x,S=cn(v*oo)*x;return[h+m*M,d+m*S,f*(p-.002+m*.67*sr(mn*w)),M,S]},f<0),i.grid(8,1,7,(w,v)=>{let x=.502-w*(c?.072:.09),M=Mm[n]+(v-.5)*.005-.007*cn(w*mn)+w*.009;return[x,M,f*(g(x,M)+.002)]}),i.grid(e?4:s?9:5,e?5:8,4,(w,v)=>{let x=.171-(.046*(1-w)+.208*w)*(1-.23*(2*v-1)**2)-.033*v,M=-o*.05+(v-.5)*(.034+w*o*.49)-w*o*.34;return[x,M,f*(a*(.966+.39*w)+.025*cn(mn*w)+.016*v)]},f<0),i.grid(e?3:6,e?2:3,5,(w,v)=>[.139-w*(n===3?.253:.156)-v*.054*(1-w),-o*(.79+.51*w+.15*v)+w*.014,f*(.023+.029*w)],f<0)}t&&i.grid(11,18,8,(f,p)=>{let w=cn(mn*f);return[.115+.126*sr(mn*f),-.051+.061*w*cn(oo*p),.055*w*sr(oo*p)]});let y=i.finish();return t&&fm(y),y.boundingSphere=new ci(new W,.92),y}var Yb=`
 attribute vec3 aux;
 uniform vec4 look;
 uniform float phase, power, bend, clockT, gulp, youth, morphSeed, breath;
 varying vec3 A,P,N,S;
 #ifdef FRY
 ${pm}
 #endif
 void main(){
   vec3 p=position; P=p; A=aux;
   vec3 baseNormal=normal;
   if(aux.x==6.)p.xy+=aux.yz*(.0069*youth);
   // Keep the feeding point and the whole head fixed to the pose.
   p.yz*=1.-.074*youth*(1.-smoothstep(-.24,.16,p.x));
   #ifdef FRY
   ${mm}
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
 }`,Zb=`
 varying vec3 A,P,N,S;
 uniform float clockT, morphSeed, fog, h, daylight, youth, marking, breath;
 uniform vec3 youngTint;
 uniform vec4 look;
 uniform float patina;
 uniform vec2 gaze;
 uniform int kind;
 #ifdef FRY
 ${gm}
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
   ${xm}
   #endif
   c=mix(c,vec3(.029,.50,.695)+vec3(0.,.09,0.)*(S.y/900.),fog);
   gl_FragColor=vec4(c*vec3(daylight,daylight*.8+.2,daylight*.44+.56),alpha);
 }`,Sm=1;function wm(n){Number.isFinite(n)&&n>0&&(Sm=n)}var Jb=[],$b=[],jb=[];function rr(n,e,t){let i=n?.obj?.material?.uniforms;if(!i?.look||!e)return;let s=e.genes;s?i.look.value.set(s.hue-.5,s.density-.5,s.build-.5,Number(s.rare)):i.look.value.set(0,0,0,0),e.marking!=null&&(i.marking.value=e.marking,i.morphSeed.value=e.marking);let{elder:r,end:o}=e;i.patina.value=t!=null&&r!=null&&o!=null&&o>r?Sa(0,_m(1,(t-r)/(o-r))):0}function Ss(n,e,t){let i=n.growing?jb[n.k]??=cd(n.k,!1,!0):Jb[n.k]??=cd(n.k),s=n.L>1&&!n.growing?$b[n.k]??=cd(n.k,!0):i,r={gaze:{value:new Je},gulp:{value:0},phase:{value:0},power:{value:.18},bend:{value:0},clockT:e,daylight:t,kind:{value:n.k},morphSeed:{value:n.seed},fog:{value:0},h:{value:ld[n.k]},look:{value:new ct(0,0,0,0)},patina:{value:0},breath:{value:0},youth:{value:0},marking:{value:n.seed},youngTint:{value:Xb[n.k]}};n.growing&&Object.assign(r,{fingerling:{value:0},hatch:{value:1}});let o=new et({defines:n.growing?{FRY:1}:{},vertexShader:Yb,fragmentShader:Zb,uniforms:r,side:Et,transparent:!0,depthWrite:!0});o.forceSinglePass=!0;let a=new ht(i,o);rr({obj:a},n);let c=-1;return{obj:a,pose(l,u,h,d,m,g,y,f){let p=e.value-c,w=n.growing||c<0||p<0||p>.5?1:1-Math.exp(-p*13.5),v=Math.tanh(y*.58),x=.095+Math.min(.17,f/n.L*.22);w===1?(r.bend.value=v,r.power.value=x):(r.bend.value+=w*(v-r.bend.value),r.power.value+=w*(x-r.power.value)),c=e.value,a.position.set(l,900-u,h),a.rotation.set(-.217*r.bend.value,-d,-m,"YZX"),a.scale.setScalar(n.L*(1+h*85e-5));let M=a.scale.x*Sm;M<102?a.geometry=s:M>126&&(a.geometry=i);let S=e.value+r.morphSeed.value*47;r.gaze.value.set(.057+.095*Math.tanh(3*cn(S*.96)+cn(S*2.41))+.039*v,.084*cn(S*1.52)-.072*m-.036*r.gulp.value),r.phase.value=g,r.breath.value=cn(e.value*3.34+g*.34+r.morphSeed.value*5),r.fog.value=Math.min(.81,Math.max(.015,(118-h)*.00194)),a.renderOrder=600+Math.round(h)}}}var Tm=["hue","density","build","bold","curiosity","activity","aggression"],Kb=n=>Math.max(0,Math.min(1,n));function Qb(n){let e=(Math.imul(n,2654435761)^1919247718)>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function Em(n,e,t){let i=Qb(n),s={};for(let r of Tm){let o=.18+.64*i(),a=o*e[r]+(1-o)*t[r],c=(i()+i()-1)*(i()<.075?.32:.105);s[r]=Kb(a+c)}return s.rare=i()<[.0125,.27,.61][Number(e.rare)+Number(t.rare)],s}function ao(n){return n?[n.rare?"\u73CD\u73E0\u5F02\u8272":n.hue<.36?"\u51B7\u8272\u8C03":n.hue>.64?"\u6696\u8272\u8C03":"\u81EA\u7136\u8272",n.density<.36?"\u758F\u7EB9":n.density>.64?"\u5BC6\u7EB9":"\u4E2D\u7EB9",n.build<.36?"\u4FEE\u957F":n.build>.64?"\u5706\u6DA6":"\u5300\u79F0"].join(" \xB7 "):""}function wa(n,e,t){if(!n||!e||!t)return"";let i=[];n.rare&&i.push(e.rare||t.rare?"\u4E0E\u4EB2\u9C7C\u540C\u4E3A\u73CD\u73E0\u5F02\u8272":"\u51FA\u73B0\u53CC\u4EB2\u672A\u663E\u73B0\u7684\u73CD\u73E0\u5F02\u8272");let s=["\u4F53\u8272","\u82B1\u7EB9","\u4F53\u578B","\u80C6\u91CF","\u597D\u5947\u5FC3","\u6D3B\u8DC3\u5EA6","\u9886\u5730\u6027"],r=Tm.map((o,a)=>{let c=Math.abs(n[o]-e[o]),l=Math.abs(n[o]-t[o]),u=n[o]>Math.max(e[o],t[o])+.085||n[o]<Math.min(e[o],t[o])-.085;return{score:u?1+Math.min(c,l):Math.abs(c-l),text:s[a]+(u?"\u8D85\u51FA\u53CC\u4EB2\u8303\u56F4":c<l?"\u66F4\u50CF\u6BCD\u9C7C":"\u66F4\u50CF\u7236\u9C7C")}});for(let{score:o,text:a}of r.sort((c,l)=>l.score-c.score)){if(i.length>=2||o<.055)break;i.push(a)}return i.join("\uFF0C")||"\u5404\u9879\u7279\u5F81\u63A5\u8FD1\u53CC\u4EB2"}var jt=n=>Math.min(1,Math.max(0,n)),ji=(n,e,t,i)=>n+(e-n)*-Math.expm1(-t*i),eM={forage:.59,hunters:.4,recyclers:.42,refuge:.35,hunt:0,recycle:0,production:0,competition:0,balance:.88};var X3=Object.keys(eM),tM=12e3;var nM=["algae","phyto","zoo","prey","waste"],iM={algae:46e-5,phyto:36e-5,zoo:36e-5,prey:49e-5,waste:.0011};function ud(){return{algae:0,phyto:0,zoo:0,prey:0,waste:0}}function Am(n,e,t){let i=ud(),s=0,r=0;for(let o of nM){let a=n[o],c=e[o]*iM[o];if(!c)continue;let l=c/t/(a+.045),u=a/(a+(o==="waste"?.032:.139)),h=l/(2.6+l),d=Math.min(a/c,u*(1-.31*h));n[o]=Math.max(0,a-d*c),i[o]=d,s+=c*h,r+=c}return n.web.competition=ji(n.web.competition,r?s/r:0,32,t),i}function Cm(n,e,t){let i=n.web,s=n.habitat,r=1-s.flow,o=jt(.4*n.quality+.6*n.oxygen);i.refuge=jt(.44*s.grass+.36*s.coral+.12*s.film+.08*r);let a=e*(.84+.36*s.flow+.82*Math.max(0,.77-n.quality)),c=n.waste*-Math.expm1(-(1.13+n.oxygen*(1.48+4.25*i.recyclers))*t);n.waste-=Math.min(n.waste,c+n.waste*a*t*.77);let l=Math.min(.14*(1-i.recyclers),.113*c),u=.14*i.recyclers*(.32+.46*(1-o))*t;i.recyclers=jt(i.recyclers+(l-u)/.14),i.recyclers=ji(i.recyclers,.32,.26*a,t),i.recycle=jt(c/(t*.56)),n.nutrients=jt(n.nutrients+.72*c+.55*u);let h=n.light*n.nutrients/(.18+n.nutrients)*t,d=4.6*h*n.algae*(1-n.algae),m=9.3*h*n.phyto*(1-n.phyto),g=Math.min(1,n.nutrients/Math.max(1e-20,d+m)),y=d*g,f=m*g;n.nutrients=jt(n.nutrients-y-f),i.production=jt((y+f)/(t*1.62));let p=Math.min(n.phyto,.94*n.zoo*n.phyto*t),w=Math.min(n.zoo,.31*n.prey*n.zoo*t),v=Math.min(n.waste,.48*n.prey*n.waste*t),x=(.16*n.algae+.22*n.phyto+.16*n.zoo+.093*n.prey)*t;n.algae=jt(n.algae+y-.16*n.algae*t),n.phyto=jt(n.phyto+f-.22*n.phyto*t-p),n.zoo=jt(n.zoo+.61*p-.16*n.zoo*t-w),n.prey=jt(n.prey+.6*w+.56*v-.093*n.prey*t),n.waste=jt(n.waste-v+.53*x+.19*(p+w+v)+.28*u),n.algae=ji(n.algae,.55,.32*a,t),n.phyto=ji(n.phyto,.53,.66*a,t),n.zoo=ji(n.zoo,.57,.85*a,t),n.prey=ji(n.prey,.54,.38*a,t),n.nutrients=ji(n.nutrients,.44,1.04*a,t)}function Rm(n,e,t,i){let s=n.web,r=jt(.42*n.quality+.58*n.oxygen),o=(.33+.67*Math.sqrt(n.light))*(1-.72*s.refuge)*(.48+.52*r),a=Math.min(s.forage,.88*o*s.hunters*s.forage*e),c=a/e;s.hunt=jt(c/.18);let l=a*tM,u=s.pending+l,h=Math.floor(u);s.pending=u-h,h&&(s.captures+=h,s.lastCatch=n.lastUpdate+t*(1-s.pending/l));let d=.59*i*(1-s.forage)*r,m=.49*(.62*a)*(1-s.hunters)*r,g=.62*s.forage*(.057+.16*(1-r))*e,y=.35*s.hunters*(.096+.18*(1-r))*e;s.forage=jt(s.forage-a+(d-g)/.62),s.hunters=jt(s.hunters+(m-y)/.35);let f=.15+.46*n.habitat.flow;s.forage=ji(s.forage,.62+.14*s.refuge,f,e),s.hunters=ji(s.hunters,.35,.58*f,e),n.waste=jt(n.waste+.25*(i-d+.62*a-m)+.51*(g+y))}function Pm(n){let e=n.web,t=Math.min(1,e.forage/.36,e.hunters/.25,e.recyclers/.21,n.zoo/.25,n.prey/.27,n.phyto/.3,n.algae/.35);e.balance=jt(.4*n.quality+.27*n.oxygen+.21*t+.12*(1-e.competition))}var ws=n=>Math.min(1,Math.max(0,n));function Im(n){let e=ws(n);return e*e*(3-2*e)}var Lm=n=>Math.floor((n+28800)/86400)*86400-28800;function Jt(n){return new Date((n+28800)*1e3).toISOString().slice(11,16)}function sM(n){let e=Lm(n),t=new Date((e+28800)*1e3).getUTCFullYear(),i=Date.UTC(t,0,1)/1e3,s=Math.PI/180,r=2*Math.PI*(e+28800-i)/(Date.UTC(t+1,0,1)/1e3-i),{sin:o,cos:a,tan:c,acos:l}=Math,u=229.18*(75e-6+.001868*a(r)-.032077*o(r)-.014615*a(2*r)-.040849*o(2*r)),h=.006918-.399912*a(r)+.070257*o(r)-.006758*a(2*r)+907e-6*o(2*r)-.002697*a(3*r)+.00148*o(3*r),d=l(a(90.833*s)/(a(31.221*s)*a(h))-c(31.221*s)*c(h))/s*240,m=e+28800+(720-4*121.545-u)*60;return{date:e,rise:Math.round(m-d),set:Math.round(m+d)}}function rM(n){return n===0?"\u6674":n===1?"\u5C11\u4E91":n===2?"\u591A\u4E91":n===3?"\u9634":n===45||n===48?"\u96FE":n>=95?"\u96F7\u96E8":n===85||n===86?"\u9635\u96EA":n>=80&&n<=82?"\u9635\u96E8":n>=71&&n<=77?"\u96EA":[56,57,66,67].includes(n)?"\u51BB\u96E8":n>=51&&n<=55?"\u6BDB\u6BDB\u96E8":n===61||n===63||n===65?n===61?"\u5C0F\u96E8":n===63?"\u4E2D\u96E8":"\u5927\u96E8":"\u5929\u6C14\u53D8\u5316\u4E2D"}function co(n,e,t=!1){let i=e?.days.find(C=>C.date===Lm(n)),{rise:s,set:r}=i||sM(n),o=n<(s+r)/2,a=(o?n-s:r-n)/60,c=1-Im((a+38)/48),l=Im((a+5)/70),u=(1-c)*(1-l),d=[(1-c)*l,o?0:u,c,o?u:0],m=ws(Math.sin(Math.PI*ws((n-s)/(r-s)))),g=ws((n-s)/(r-s)),y=e?n-e.weather.observed:1/0,f=e&&y>=-300&&y<=7200?e.weather:null,p=f?t||y>2100||n-e.fetched>1500?"cached":"fresh":"offline",w=f?.code??-1,v=w>=71&&w<=77||w===85||w===86,x=w>=51&&w<=67||w>=80&&w<=82||w>=95,M=f?ws(Math.sqrt(f.rain/1.65)+(x?.19:v?.1:0)):0,S=f?ws(f.cloud/100):0,E=f?ws(f.wind/12):0,R=w===45||w===48?1:v?.47:0,b=f?rM(w):null,_=c>.56?"\u591C\u95F4":u>.32?o?"\u6668\u66E6":"\u66AE\u8272":"\u767D\u5929";return{now:n,location:"\u4E0A\u6D77 \xB7 \u6D66\u4E1C",zone:"Asia/Shanghai",rise:s,set:r,estimated:!i,mix:d,stage:_,height:m,x:g,status:p,weather:f?{...f,name:b}:null,cloud:S,wind:E,rain:M,fog:R,rest:ws(c+.27*u+.11*S+.065*M)}}var hd=n=>Math.max(0,Math.min(1,n));function Dm(n,e,t){let i=n.habitat,s=n.lastUpdate+t*.5,r=(u,h,d)=>u+(hd(h)-u)*-Math.expm1(-t/(86400*d)),o=.43+.24*Math.sin(s*2*Math.PI/44714);i.flow=r(i.flow,o+.32*hd(e),.004);let a=hd(1.25*Math.min(n.quality,n.oxygen+.12)-.24),c=n.nutrients/(.12+n.nutrients),l=Math.sqrt(n.light);i.plankton=r(i.plankton,.54*n.phyto+.36*n.zoo+.16*i.flow,.11),i.film=r(i.film,n.algae*(.27+.6*l+.33*c)+n.waste*.32-i.flow*.11,.74),i.grass=r(i.grass,a*(.26+c*(.26+1.52*l)),1.65),i.coral=r(i.coral,a*(.39+.44*l+.34*i.plankton+.14*i.flow-.31*Math.max(0,i.film-.57)),3.8)}var oM=[["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,1],["\u6742\u98DF","\u85FB\u7C7B\u3001\u6D6E\u6E38\u52A8\u7269","algae","zoo",.7,1],["\u6742\u98DF","\u6D6E\u6E38\u52A8\u7269\u3001\u85FB\u7C7B","zoo","algae",.72,1.08],["\u6742\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269\u3001\u85FB\u7C7B","prey","algae",.61,.98],["\u8349\u98DF","\u7901\u9762\u85FB\u7C7B","algae","algae",1,1.04],["\u8089\u98DF","\u5C0F\u578B\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.12],["\u6742\u98DF","\u6D6E\u6E38\u52A8\u7269\u3001\u6D6E\u6E38\u690D\u7269","zoo","phyto",.8,1.13],["\u8089\u98DF","\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.12],["\u6EE4\u98DF","\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,.68],["\u8349\u98DF","\u6D77\u85FB\u4E0E\u6D77\u8349","algae","algae",1,.72],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,.87],["\u8089\u98DF","\u5C0F\u578B\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.18],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,.89,!0],["\u6742\u98DF","\u5C0F\u578B\u5E95\u6816\u52A8\u7269\u3001\u788E\u5C51","prey","waste",.67,.92],["\u8150\u98DF","\u6709\u673A\u788E\u5C51\u3001\u85FB\u7C7B","waste","algae",.76,.83,!0],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269\u3001\u788E\u5C51","prey","waste",.85,.57,!0],["\u6DF7\u5408\u8425\u517B","\u5171\u751F\u85FB\u4F9B\u80FD\u3001\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,.48],["\u6444\u98DF","\u6D6E\u6E38\u690D\u7269\u3001\u6D6E\u6E38\u52A8\u7269","phyto","zoo",.85,.46,!0]],{max:Vn,min:Ta,abs:tT,exp:aM,sin:Um,PI:Nm}=Math,bt=n=>Ta(1,Vn(0,n)),km=n=>Number.isFinite(n)&&n>=0;var cM=n=>Number.isSafeInteger(n)&&n>=0;function lM(n){let e=bt(n.height??1-(n.rest??0)),t=(n.mix?.[0]??e)+.23*((n.mix?.[1]??0)+(n.mix?.[3]??0));return bt((.72*e+.28*t)*(1-.39*bt(n.cloud??0)-.14*bt(n.rain??0)-.09*bt(n.fog??0)))}function Om(n){n.quality=bt(1-.65*n.waste-.44*Vn(0,n.nutrients-.53)-.12*Vn(0,n.phyto-.78)-.78*Vn(0,.81-n.oxygen)),Pm(n)}var Fm=n=>.063+.022*(1-n.activity);function Bm(n,e){if(!cM(e))throw Error("invalid pellet count");let t=n.eco;t.uneaten+=e,t.waste=bt(t.waste+e*.0052),Om(t)}function lo(n,e,t,i){return n+(e-n)*(1-aM(-t*i))}function uM(n){return bt(Vn((.79-n.quality)/.32,(.71-n.oxygen)/.19,(n.waste-.28)/.49))}function zm(n,e,t){let i=n.eco,s=t/86400,r=i.lastUpdate+t*.5,o=i.light=lM(e),a=bt(e.mix?.[2]??e.rest??1-o),c=.84+.16*Um(r*2*Nm/44714);Cm(i,c,s);let l=ud(),u=0,h=0,d=0;for(let M of n.life?.young??[])r<M.born||r>=M.depart||(d+=.14+.86*bt((r-M.born)/(M.mature-M.born)));h+=d,l.zoo=s*d*10.5,l.phyto=s*d*3.5;let m=i.web.forage*(.48+.52*Math.sqrt(o))*s;l.zoo+=m*420,l.phyto+=m*310;let g=[];for(let M of n.animals){let S=i.fish[M.id],[,,E,R,b,_,C]=oM[M.k],T=C?a:1-a,P=(.52+.48*T)*(.76+.48*S.activity),L=_*(.49+.55*P);h+=P,S.ageDays+=s;let U=M.k===16?.78*o:0;S.hunger=bt(S.hunger+Vn(0,L-U)*s);let F=Um(r%3600*2*Nm/3600+M.seed*42+M.id*.94),N=bt((S.hunger-.265+.025*S.curiosity)*4.6),O=bt((F+.22)*1.52+.55*N),V=bt(.135+.76*O+.35*Vn(0,S.hunger-.56)),Y=bt((S.hunger-.6)/.22),Z=.34+.66*Vn(T,.78*Y),ne=s*_*3.65*N*V*Z/Fm(S),ie=ne*b,Se=ne-ie;l[E]+=ie,l[R]+=Se,g.push({p:S,a:E,b:R,first:ie,second:Se,motion:P,foraging:N>.23&&V>.58&&(T>.4||S.hunger>.63)})}let y=Am(i,l,s),f=d*s*(y.zoo*10.5+y.phyto*3.5);i.waste=bt(i.waste+f*14e-5),Rm(i,s,t,m*(y.zoo*420+y.phyto*310)*36e-5);for(let{p:M,a:S,b:E,first:R,second:b,foraging:_,motion:C}of g){let T=y[S]*R+y[E]*b,P=T*Fm(M);M.hunger=bt(M.hunger-P),M.foraging=T>0&&_,u+=T,M.natural+=T;let L=Ta(i.oxygen+.08,i.quality+.11,1),U=bt((M.hunger-.48)*1.88),F=bt(1.02-.128*C-.51*U-.54*(1-L));M.energy=bt(lo(M.energy,F,5.8,s)+.32*P);let N=.65*U+.51*Vn(0,.64-M.energy)+.76*Vn(0,.83-i.quality)+.56*Vn(0,.73-i.oxygen);M.health=bt(lo(M.health,bt(.987-N),N>.2?1.48:.87,s));let O=.86+.26*bt(.622+.93*(.384-M.hunger)-.73*(1-M.health));M.mass=Vn(.86,Ta(1.12,lo(M.mass,O,.39,s)))}i.natural+=u,i.waste=bt(i.waste+u*14e-5);let p=uM(i);p>0&&(i.waste*=Math.exp(-3.5*p*s),i.nutrients=lo(i.nutrients,.4,1.9*p,s),i.oxygen=lo(i.oxygen,.91,14*p,s));let w=.846+.03*(e.wind??0)+.021*c,v=.032*o*i.habitat.grass-.014*i.web.recycle-.008*(i.web.forage+i.web.hunters),x=w+v+.143*o*(i.algae+i.phyto)-.41*i.waste-.042*(1-o)*(i.algae+i.phyto)-.021*h/48;i.oxygen=bt(lo(i.oxygen,bt(x),10.4,s)),Om(i),Dm(i,e.wind??0,t),i.day+=s,i.lastUpdate+=t}function dd(n,e,t=15){if(!km(t))throw Error("invalid ecology duration");if(t>86400)return hM(n,n.eco.lastUpdate+t);for(let i=t;i>0;i-=300)zm(n,e,Ta(i,300))}function hM(n,e,t){let i=n.eco;if(!km(e)||e>253402300799)throw Error("invalid ecology clock");if(e<=i.lastUpdate)return;let s=Vn(0,e-i.lastUpdate-30*86400);if(s){i.day+=s/86400,i.lastUpdate+=s;for(let r of n.animals)i.fish[r.id].ageDays+=s/86400;t?.(i.lastUpdate)}for(;e-i.lastUpdate>1e-6;){let r=Ta(300,e-i.lastUpdate);zm(n,co(i.lastUpdate+r/2,null),r),t?.()}i.lastUpdate=e}function Vm(n,e){let t=()=>{let{eco:c,animals:l}=structuredClone(n);return{version:5,tick:0,animals:l,eco:c,life:{young:c.life.young}}},i=t(),s=t(),r=[];e==="grass"&&(s.eco.habitat.grass*=.4);let o=c=>[c.quality,c.oxygen,c.waste,c.phyto,c.web.refuge,c.web.forage,c.web.captures-a],a=i.eco.web.captures;for(let c=0;c<=864&&(c%36===0&&r.push({t:c/12,a:o(i.eco),b:o(s.eco)}),c!==864);c++){let l=co(i.eco.lastUpdate+150,null);e==="waste"&&c%288===0&&Bm(s,24),dd(i,l,300),dd(s,e==="cloud"?{...l,cloud:1}:l,300)}return r}var Jl=n=>document.getElementById(n),Hm=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0"),fd=n=>new Date((n+28800)*1e3).toISOString().slice(0,16).replace("T"," "),$l=n=>(n*100).toFixed(1)+"%",Ea=n=>"fish:"+n;function tt(n,e="",t=""){let i=document.createElement(n);return i.className=t,i.textContent=e,i}function uo(n,e,t=""){let i=tt("button",n,t);return i.onclick=e,i}function Ts(...n){let e=tt("div","","brRow");return e.append(...n),e}function Gm(n,e,t,i){let s=document.createElement("select");s.setAttribute("aria-label",i);for(let[r,o]of n)s.add(new Option(o,String(r)));return s.value=String(e),s.onchange=()=>t(s.value),s}function Wm({water:n,animals:e,portrait:t,go:i,showNest:s,wake:r,notify:o}){let a=Jl("soundings"),c=Jl("brBody"),l=0,u=new Set,h=()=>{a.close(),r()};Jl("brExit").onclick=h,a.onclose=()=>{l++,r()},a.onclick=S=>{S.target===a&&h()};function d(S){return l++,Jl("brTitle").textContent=S,c.replaceChildren(),c.scrollTop=0,a.open||a.showModal(),l}async function m(S,E){let R=d("\u8DE8\u7A9D\u65CF\u8C31");c.append(tt("p","\u6B63\u5728\u7FFB\u5F00\u5BB6\u65CF\u8BB0\u5F55\u2026"));let b=async F=>{let N=await fetch(F,{cache:"no-store"});if(!N.ok)throw Error();return N.json()},_,C;try{[_,C]=await Promise.all([b("./lineage"),location.pathname.startsWith("/apps/")?b("/api/island").catch(()=>null):null])}catch{R===l&&c.replaceChildren(tt("p","\u672A\u8BFB\u5230\u65CF\u8C31\uFF0C\u539F\u6709\u76F8\u518C\u4ECD\u53EF\u4F7F\u7528\u3002"),uo("\u91CD\u65B0\u8BFB\u53D6",()=>m(S,E)));return}if(R!==l)return;let T=new Map(_.members.map(F=>[F.uid,F])),P=F=>[F.name||(F.k===2?"\u5C0F\u4E11\u9C7C":At[F.k][0]),Hm(F.uid)].join(" "),L=_.members.sort((F,N)=>N.nest-F.nest||F.uid-N.uid);u=new Set(C?.personal.following.filter(F=>F.app==="tide").map(F=>F.target)||[]);let U=F=>{let N=T.get(F);if(!N){c.replaceChildren(tt("p","\u6CA1\u6709\u627E\u5230\u8FD9\u6761\u9C7C\u7684\u8BB0\u5F55\u3002"),uo("\u67E5\u770B\u6700\u8FD1\u4E00\u7A9D",()=>m()));return}c.replaceChildren(),c.append(Gm(L.map(J=>[J.uid,P(J)+" \xB7 "+J.stage]),F,J=>U(+J),"\u9009\u62E9\u9C7C\u7684\u7EC8\u8EAB\u7F16\u53F7"));let O=L.filter(J=>J.nest&&J.nest===N.nest&&J.uid!==F),V=L.filter(J=>J.parents.includes(F)),Y=N.parents.map(J=>T.get(J)).filter(Boolean);function Z(J,ye,ze=!1){let k=ze?tt("div","","brFish focal"):uo("",()=>U(J.uid),"brFish"),Le=new Image;return Le.alt="",Le.src=t(J),k.append(Le,tt("small",ye+" \xB7 "+J.sex),tt("b",P(J)),tt("small","\u7B2C "+J.generation+" \u4EE3 \xB7 "+J.stage)),k}Y.length&&c.append(Ts(...Y.map(J=>Z(J,J.sex==="\u96CC"?"\u6BCD\u9C7C":"\u7236\u9C7C"))),tt("div","","twig"));let ne=Z(N,N.nest?"\u7B2C "+N.nest+" \u7A9D":"\u5BB6\u65CF\u8D77\u70B9",!0);c.append(Ts(ne,...O.map(J=>Z(J,"\u540C\u7A9D"))));let ie=uo("",async()=>{let J=!u.has(Ea(F));ie.disabled=!0;try{if(!(await fetch("/api/island/personal",{method:"POST",headers:{"Content-Type":"application/json","X-Portal":"1"},body:JSON.stringify({op:"follow",app:"tide",target:Ea(F),on:J})})).ok)throw Error();J?u.add(Ea(F)):u.delete(Ea(F))}catch{ie.textContent="\u540C\u6B65\u5931\u8D25\uFF0C\u91CD\u8BD5";return}finally{ie.disabled=!1}Se()},"brHot");function Se(){let J=u.has(Ea(F));ie.textContent=J?"\u5DF2\u5173\u6CE8 \xB7 \u53D6\u6D88":"\u5173\u6CE8 "+Hm(F),ie.setAttribute("aria-pressed",String(J))}Se();let le=Ts();C?.personal&&le.append(ie);let z=n().life;if((Object.keys(z.fish).find(J=>z.fish[J].uid===F)||z.young.some(J=>J.id===F))&&le.append(uo("\u5728\u6D45\u6E7E\u8DDF\u968F",()=>{h(),i(F)})),N.nest&&[...z.young,...z.archive].some(J=>J.nest===N.nest)&&le.append(uo("\u770B\u8FD9\u4E00\u7A9D",()=>{h(),s(N.nest)})),c.append(le),V.length){c.append(tt("h3","\u4E0B\u4E00\u4EE3 \xB7 "+V.length+" \u5C3E"));for(let J of new Set(V.map(ye=>ye.nest)))c.append(Ts(...V.filter(ye=>ye.nest===J).map(ye=>Z(ye,"\u7B2C "+ye.nest+" \u7A9D"))))}let te=N.genes;if(te){c.append(tt("h3","\u82B1\u7EB9\u4E0E\u6027\u683C"),tt("p",ao(te)));for(let[J,ye]of[["bold","\u5927\u80C6"],["curiosity","\u597D\u5947"],["activity","\u6D3B\u8DC3"],["aggression","\u597D\u6597"]]){let ze=tt("span","","brScale"),k=tt("i");k.style.width=$l(te[J]),ze.append(k);for(let Le of Y)if(Le.genes){let Te=tt("b");Te.style.left=$l(Le.genes[J]),Te.style.background=Le.sex==="\u96CC"?"#ffbe89":"#bcdbff",ze.append(Te)}c.append(Ts(tt("small",ye),ze,tt("small",Math.round(te[J]*100)+" / 100")))}Y.length===2&&c.append(tt("p","\u6A59\u70B9\u4E3A\u6BCD\u9C7C\uFF0C\u84DD\u70B9\u4E3A\u7236\u9C7C\u3002"+wa(te,Y[0].genes,Y[1].genes)))}c.append(tt("h3","\u751F\u5E73\u8BB0\u5F55"));let ge=_.history.filter(J=>J.uid===F);for(let J of ge)c.append(Ts(tt("small",fd(J.at)),tt("b",(J.nest?"\u7B2C "+J.nest+" \u7A9D \xB7 ":"")+J.action)));ge.length||c.append(tt("p","\u5C1A\u65E0\u7E41\u80B2\u6216\u8FC1\u5F99\u8BB0\u5F55\u3002")),c.scrollTop=0};U(S??(E?L.find(F=>F.nest===E)?.uid||0:L[0]?.uid))}function g(){d("\u5E73\u884C\u6D45\u6E7E");let S=structuredClone({eco:n(),animals:e()}),E="grass",R=24,b,_=tt("section"),C=document.createElement("input"),T=U=>{E=U,b=Vm(S,E),L()},P=Gm([["grass","\u6D77\u8349\u4E30\u5EA6\u964D\u4F4E\u516D\u6210"],["waste","\u6BCF\u5929\u591A\u51FA 24 \u7C92\u6B8B\u9975"],["cloud","\u8FDE\u7EED\u4E09\u5929\u9634\u4E91\u8986\u76D6"]],E,T,"\u6539\u53D8\u5B9E\u9A8C\u7EC4\u6761\u4EF6");C.type="range",C.min="0",C.max="24",C.value="24",C.setAttribute("aria-label","\u6BCF\u6B65\u4E09\u5C0F\u65F6"),C.oninput=()=>{R=+C.value,L()},c.append(tt("p",fd(S.eco.lastUpdate)+" \xB7 \u4ECE\u5F53\u524D\u6C34\u4F53\u590D\u5236\u4E24\u4EFD\uFF0C\u6309\u76F8\u540C\u7684\u592A\u9633\u9AD8\u5EA6\u63A8\u6F14\u4E09\u5929\u3002\u53EA\u6539\u53D8\u53F3\u7EC4\u7684\u4E00\u4E2A\u6761\u4EF6\u3002"),P,C,_,tt("p","\u91C7\u7528\u6D45\u6E7E\u751F\u6001\u6A21\u578B\uFF0C\u56FA\u5B9A\u8D77\u59CB\u9C7C\u7FA4\u4E0E\u80B2\u5E7C\u540D\u5355\uFF0C\u4E0D\u5199\u56DE\u539F\u7F38\u3002\u6355\u98DF\u5C3E\u6570\u7531\u6A21\u578B\u4E2D\u7684\u751F\u7269\u91CF\u6298\u7B97\u3002"));function L(){let{a:U,b:F,t:N}=b[R];_.replaceChildren(Ts(tt("b",N+" \u5C0F\u65F6"),tt("small","\u5BF9\u7167\u7EC4"),tt("small","\u5B9E\u9A8C\u7EC4"))),["\u6C34\u8D28","\u6EB6\u6C27","\u5E9F\u7269","\u6D6E\u6E38\u690D\u7269","\u8349\u7901\u5E87\u62A4","\u9975\u9C7C\u4E30\u5EA6","\u65B0\u589E\u6355\u98DF"].forEach((O,V)=>{let Y=ie=>V===6?ie+" \u5C3E":$l(ie),Z=Ts(tt("span",O),tt("span",Y(U[V])),tt("span",Y(F[V]))),ne=Math.max(1,U[V],F[V]);for(let ie=1;ie<=2;ie++)Z.children[ie].style.setProperty("--len",$l((ie===1?U[V]:F[V])/ne));_.append(Z)})}T(E)}let y=0,f=!1,p="",w=()=>{try{return JSON.parse(localStorage.getItem("reef-notes-24")||"[]")}catch{return[]}};function v(S){Date.now()-y>18e3&&!f&&(p=S)}function x(S){if(!p||f||a.open)return;let E=p;p="",f=!0,y=Date.now();try{let R=document.createElement("canvas"),b=Math.min(1,800/Math.max(S.width,S.height));R.width=S.width*b,R.height=S.height*b,R.getContext("2d").drawImage(S,0,0,R.width,R.height);let _=R.toDataURL("image/jpeg",.79),C=[{title:E,at:y/1e3,data:_},...w()].slice(0,10);for(;C.length;)try{localStorage.setItem("reef-notes-24",JSON.stringify(C));break}catch{C.pop()}}catch{}finally{f=!1}}function M(){d("\u6C34\u4E0B\u7559\u5F71");let S=w();c.append(tt("p","\u89C2\u8D4F\u65F6\u81EA\u52A8\u8BB0\u5F55\u7ED3\u5BF9\u3001\u5B75\u5316\u3001\u62A4\u5375\u548C\u8FFD\u9010\u53D1\u751F\u65F6\u7684\u955C\u5934\u3002\u672C\u673A\u6700\u591A\u4FDD\u7559\u6700\u8FD1 10 \u5F20\uFF0C\u70B9\u7167\u7247\u53EF\u4FDD\u5B58\u3002")),S.length||c.append(tt("p","\u8FD8\u6CA1\u6709\u81EA\u52A8\u7559\u5F71\u3002\u4E5F\u53EF\u4EE5\u7528\u6D45\u6E7E\u53F3\u4E0A\u89D2\u7684\u76F8\u673A\u624B\u52A8\u62CD\u7167\u3002"));for(let E of S){if(!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(E.data))continue;let R=document.createElement("a"),b=new Image;b.src=E.data,b.alt=E.title,R.href=E.data,R.download="\u6D45\u6E7E-"+Math.floor(E.at)+".jpg",R.append(b,tt("small",fd(E.at)+" \xB7 "+E.title)),c.append(R)}}return{family:m,compare:g,request:v,capture:x,gallery:M}}var fT=Number.isSafeInteger;var Xm=n=>Math.max(n.mother.generation,n.father.generation)+1;var dM=3600,ar=24*dM;var qm=[[473,663,54,8,25,12],[1142,649,42,9,28,14],[320,590,36,7,20,9],[1003,704,60,8,26,13],[1240,590,48,9,27,12],[550,690,30,6,18,8],[437,639,45,6,16,8],[1083,680,33,7,19,10]];var pd=n=>{let e=1e4*Math.sin(n*7.81+1.3);return e-Math.floor(e)};function fM(n,e,t,i){let s=t+qm[n][4]*ar+Math.round((i-.5)*ar);return{sex:e,born:t,mature:s,elder:t+Math.round((216+138*i)*ar),marking:i}}function pM(n,e){return{mother:e.kin?.mother.marking??n.fish[e.mother].marking,father:e.kin?.father.marking??n.fish[e.father].marking,variation:e.variation}}function mM(n,e){let{mother:t,father:i,variation:s}=pM(n,e);return .4*(t+i)+.2*s}function Ym(n,e){let{k:t,x:i,y:s,mother:r,father:o,paired:a,laid:c,hatch:l,count:u}=e,h=[];for(let d=0;d<e.count;d++){let m=1e3+(e.id-1)*2+d,g=pd(m),y=structuredClone(e.kin),f=Xm(y),p=mM(n,{mother:r,father:o,variation:g,kin:y}),w=fM(t,pd(m+19)<.5?"\u96CC":"\u96C4",l,p),v=l+qm[t][3]*ar+Math.round((p-.5)*ar),x=w.mature+ar+Math.round(pd(m+31)*ar),M=Em(m,y.mother.genes,y.father.genes);h.push({id:m,kin:y,genes:M,generation:f,nest:e.id,k:t,x:i,y:s,mother:r,father:o,...w,grown:v,depart:x,variation:g,paired:a,laid:c,count:u})}return h}var ET=Number.isSafeInteger;function Aa(n){let e=[...n.young,...n.archive||[]].sort((i,s)=>i.id-s.id);return[...new Set([...n.nests.map(i=>i.id),...e.map(i=>i.nest)])].sort((i,s)=>s-i).map(i=>{let s=n.nests.find(a=>a.id===i),r=e.filter(a=>a.nest===i),o=s||r[0];return{id:i,nest:s,kids:r,mother:o.mother,father:o.father,k:o.k}})}function md(n,e){let t=Aa(n).find(u=>u.id===e);if(!t)return null;let{nest:i,kids:s}=t,r=s[0];if(i?i.laid>n.now:!r?.laid||r.count!==s.length)return null;let o=i?{...i}:{id:e,k:r.k,x:r.x,y:r.y,mother:r.mother,father:r.father,laid:r.laid,paired:r.paired,hatch:r.born,count:s.length},a=i?Ym(n,i):s.map(u=>({...u})),c=i?o.hatch+12:Math.min(n.now,...a.map(u=>u.depart)),l=c-o.hatch>120?31:10+Math.min(12,c-o.hatch);return{nest:o,young:a,preview:!!i,until:c,length:l}}var Zm=n=>Math.min(1,Math.max(0,n));function Jm(n,e){let{laid:t,hatch:i}=n.nest,s=Math.min(n.length,Math.max(0,e)),r=s<8?t+(i-t-2)*s/8:s<=22?i+(s-10):i+12+(n.until-i-12)*Zm((s-22)/9),o=Zm((r-t)/(i-t)),a=s<8?o<.4?"\u5375\u9EC4\u521D\u73B0":o<.8?"\u80DA\u80CE\u663E\u5F62":"\u5373\u5C06\u7834\u58F3":s<10?"\u5373\u5C06\u7834\u58F3":s<14?"\u7834\u58F3\u800C\u51FA":s<=22?"\u521D\u6B21\u6E38\u52A8":r>=n.young[0].mature?"\u957F\u6210\u6210\u9C7C":r>=n.young[0].grown?"\u5E7C\u9C7C\u6210\u957F":"\u4ED4\u9C7C\u6210\u957F";return{at:r,phase:a,progress:o,elapsed:s}}var{sin:Ht,cos:Ca,sqrt:gM,abs:xM,max:xd,min:$m,PI:Ct}=Math,ho=[.021,.027,.04,.059,.08,.098,.112,.119,.117,.102,.084,.061,.039,.021,.006];function yd(n){let e=$m(.999999,xd(0,n))*(ho.length-1),t=Math.floor(e),i=e-t,[s,r,o,a]=[ho[xd(0,t-1)],ho[t],ho[t+1],ho[$m(ho.length-1,t+2)]],c=r+.5*i*(o-s+i*(2*s-5*r+4*o-a+i*(3*(r-o)+a-s)));return{h:c,w:c*(.432+.227*n),c:.013*Ht(Ct*n)+.005*n*n}}var gd=(n,e)=>{let{h:t,c:i,w:s}=yd((n+.318)/.818);return s*gM(xd(0,1-((e-i)/t)**2))};function yM(){let n=new zn;n.grid(29,16,0,(e,t)=>{let{c:i,h:s,w:r}=yd(e),o=t*2*Ct;return[-.318+e*.818,i+Ht(o)*s,Ca(o)*r]}),n.grid(7,22,1,(e,t)=>{let i=t*2-1,s=xM(i),r=.084+.122*s**1.35-.019*s**12;return[-.297-e*r-.011*Ht(Ct*e),.021*i*(1-e)+e*i*(.154+.007*i)+.009*Ht(Ct*e)*i,.006*i*Ht(Ct*e)]});for(let[e,t,i,s]of[[.45,.726,.082,2],[.066,.468,.056,3],[.076,.437,.046,4]]){let r=s===4?-1:1;n.grid(15,5,s,(o,a)=>{let c=e+o*(t-e),{h:l,c:u}=yd(c),h=Ht(Ct*o)**.61*(.5+.78*o**3+.12*Ca(2*Ct*o)),d=a*(.026+.065*(1-o)+.025*Ht(Ct*o));return[-.318+.818*c-d,u+r*(l*(.88+.135*a)+i*h*a+.0018*a*Ca(Ct*o*18)),.004*Ht(Ct*a+Ct*o)]})}for(let e of[-1,1]){n.grid(10,8,5,(r,o)=>{let a=.197-.205*r-.021*o-.024*Ht(Ct*r),c=-.007+(.024+.045*Ht(Ct*r))*(o-.5)*(1-r**3)-.019*r-.02*Ht(r*Ct);return[a,c,e*(.069+.019*r+.025*Ht(Ct*r))]},e<0),n.grid(5,4,6,(r,o)=>[.133-r*.116-o*(1-r)*.05,-.089-r*.048-.011*Ht(Ct*r)*(1-o),e*(.012+.027*r)],e<0);let t=.352,i=.033,s=.0325;n.grid(8,16,7,(r,o)=>{let a=Ca(o*2*Ct)*Ht(r*Ct),c=Ht(o*2*Ct)*Ht(r*Ct);return[t+a*s,i+c*s,e*(gd(t,i)-.002+.022*Ca(Ct*r)),a,c]},e<0),n.grid(10,2,8,(r,o)=>{let a=.501-.094*r,c=.003+.003*r-.007*Ht(Ct*r)+(.003+.004*Ht(Ct*r))*(o-.5);return[a,c,e*(.0015+gd(a,c))]},e<0),n.grid(10,5,9,(r,o)=>{let a=.246-.026*Ht(r*Ct)+o*.052,c=.07-r*.14;return[a,c,e*(gd(a,c)+(.006-.005*o)*Ht(Ct*r))]},e<0)}return n.finish()}var vM=`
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
 }`,_M=`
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
 }`;function fo(n,e){let t=yM(),i=new ma;for(let[c,l]of Object.entries(t.attributes))i.setAttribute(c,l);i.setIndex(t.index);let s=new Tn(new Float32Array(e*4),4),r=new Tn(new Float32Array(e*4),4);i.setAttribute("pose",s.setUsage(Ks)),i.setAttribute("swim",r.setUsage(Ks));let o={light:n,time:{value:0},gape:{value:0}},a=new ht(i,new et({uniforms:o,vertexShader:vM,fragmentShader:_M,transparent:!0,depthWrite:!0,side:Et}));return a.material.forceSinglePass=!0,a.frustumCulled=!1,a.renderOrder=4,i.instanceCount=0,{school:a,mesh:i,coords:s,swim:r,uniforms:o}}function bM(n,e){let t=e.web;return!!n&&t.since===n.since&&t.captures>n.captures&&t.lastCatch<=e.lastUpdate&&e.lastUpdate-t.lastCatch<=20}var{min:Km,max:Ql,sin:Rt,cos:ln,PI:Ki,atan2:MM,hypot:jm,tanh:jl}=Math,_d=n=>Km(1,Ql(0,n)),Gt=n=>{let e=_d(n);return e*e*(3-2*e)},wi=(n,e,t)=>n+(e-n)*t,Kl=(n,e,t,i,s)=>{let r=_d(s);return wi(n,e,Gt(r))+r*(r-1)*((r-1)*t+r*i)},vd=n=>275*Rt(.064*n+1.4),Ti=2.48;function bd(n,e,t,i,s,r,o){let a=Km(16,Math.round((6+i*10)*[.46,.76,1][r])),c=n*.091,l=808+159*Rt(c)+56*ln(.204*n),u=295+44*ln(.176*n)+17*Rt(.47*n),h=14.47*ln(c)-11.42*Rt(.204*n),d=-7.74*Rt(.176*n)+7.99*ln(.47*n),m=1-Gt((e-4.9)/4.1),g=Gt(e/.78)*m,y=0,f=0,p=0;for(let Y=0;Y<a;Y++){let Z=Y*2.39996,ne=Math.sqrt(Y),ie=ne*29*Rt(Z+.24*Rt(n+Z))+9*Rt(n*.84+Z),Se=ne*12*ln(Z+.16*Rt(.79*n+Z))+6*ln(.93*n+Z),le=e-1.71-.0043*(t*ie+68)-.09*Rt(Z),z=Gt((le+.07)/.78),q=z*(1-Gt((le-.73)/3.6)),te=n-e+2,J=ne*12*ln(Z+.16*Rt(.79*te+Z))+6*ln(.93*te+Z)>0?1:-1,ye=33+21*ln(Z)+ne*6,ze=Gt((le+.19)/.95)*(1-Gt((le-1.08)/3.84)),k=ie+ze*t*(39+ye*.76),Le=Se+q*(Se*.55+J*ye)+J*8.4*Rt(z*Ki),Te=11+2.7*Rt(Z),xe=Math.acos(jl((h+2.1*ln(n+Z))/6.2)),ae=-.24*jl(d*.11)+.14*Rt(n*.93+Z);if(Y===0){if(k=wi(-57,-t*(62-5*Gt((e-2.19)/.37)),g),Le=8+2.9*Rt(n*.87)*(1-g),Te*=1-Gt((e-Ti+.036)/.116)+Gt((e-8)/3),Te<=.45)continue;xe=wi(xe,t<0?Ki:0,g),ae=wi(ae,.065*Rt(n*2.2),g)}else{xe=wi(xe,(t<0?Ki-.12:.12)+.08*ln(Z),q);let K=Gt((le+.17)/.33)*(1-Gt((le-.42)/.38));ae=wi(ae,-J*(.69+.28*Rt(Z))*(1-Gt((le-.3)/.34)),K),ae+=.15*Rt(Z+2*n)*q}let We=n*(8.65+Rt(Z))+Z+2*Ki*(z+Gt((le-.12)/1.43));o(Y,l+k,u+Le,Te,ae,xe,We,q),y+=k,f+=Le,p++}let w=36+7*s,v=117+28*Rt(.32*n),x=vd(n),M=-(60+.95*w),S=e/Ti,E=(e-Ti)/2.42,R=t*vd(n-e),b=117+28*Rt(.32*(n-e)),_=e<=Ti,C=_?Kl(R,M,23,318,S):Kl(M,152,310,68,E),T=_?Kl(b,18,-11,-82,S):Kl(18,91,-80,71,E),P=l+wi(x,t*C,g),L=u+wi(v,T,g),U=Math.acos(jl((h+17.6*ln(.064*n+1.4))/7.5)),F=wi(U,t<0?Ki-.064:.064,g),N=wi(-.23*jl((d+8.96*ln(.32*n))*.09),.31+.166*Rt(Ki*_d(S))-.833*Gt(E*1.57),g),O=Gt((e-.65)/1.67)*(1-Gt((e-2.99)/1.75)),V=n*4.96+.67*Rt(n*1.7)+6*Ki*Gt((e-.48)/4.23);return o(-1,P,L,w,N,F,V,O),{x:l+y/Ql(1,p),y:u+f/Ql(1,p)}}function eu(n,e){let{school:t,mesh:i,coords:s,swim:r,uniforms:o}=fo(e,17);n.add(t);let a=null,c=-1e5,l=1,u={x:800,y:300},h=0,d=0,m=0;function g(M,S,E=!1){M?.web&&(!E&&bM(a,M)&&(c=S/15,l=vd(c)>0?-1:1),a=M.web,E&&(c=-1e5,h=a.forage,d=a.hunters))}let y=(M,S,E,R,b,_,C,T)=>{s.setXYZW(m,S,E,R,b),r.setXYZW(m++,_,C%(2e3*Ki),M===-1?1:0,T)};function f(M,S,E,R){m=0,u=bd(M,S,E,h,d,R,y),o.time.value=M%(200*Ki),o.gape.value=Gt((S-Ti+.26)/.23)*(1-Gt((S-Ti-.017)/.115)),i.instanceCount=m,s.needsUpdate=r.needsUpdate=!0}function p(M,S,E){if(!a)return;let R=M/15,b=1-Math.exp(-E*.72);h+=b*(a.forage-h),d+=b*(a.hunters-d),f(R,R-c,l,S)}function w(M){if(m)return M==="hunter"?{x:s.getX(m-1),y:s.getY(m-1)}:u}function v(M,S,E){let R=null,b=1;for(let _=m-1;_>=0;_--){let C=M-s.getX(_),T=S-s.getY(_),P=s.getZ(_),L=s.getW(_),U=ln(L)*ln(r.getX(_)),F=Rt(L),N=MM(F,U),O=ln(N),V=Rt(N),Y=Ql(.24,jm(U,F))*P,Z=jm((C*O-T*V)/(Y+E*.55),(C*V+T*O)/(.3*P+E));Z<b&&(b=Z,R={kind:_===m-1?"hunter":"school",score:Z})}return R}function x(){n.remove(t),i.dispose(),t.material.dispose()}return{sync:g,move:p,pose:f,focus:w,hit:v,dispose:x,get x(){return u.x}}}var{min:mo,max:go,hypot:SM}=Math,Md=21,e0=55.31,t0=1,Ra=n=>{let e=mo(1,go(0,n));return e*e*(3-2*e)},po=(n,e,t)=>n+(e-n)*t;function wM(n){let e=mo(Md,go(0,n)),t=e>=5.6&&e<14.4,i=e<5.6?e*.375-.3:e<14.4?Ti+(e-12.4)*.1:2.68+(e-14.4)*.375,s=i<.46?"\u5C3E\u968F\u9C7C\u7FA4":i<1.8?"\u4ECE\u4E0B\u65B9\u63A5\u8FD1":i<2.18?"\u60CA\u52A8\u5916\u7F18":i<Ti?"\u9C7C\u7FA4\u5206\u6D41":i<2.79?"\u4E00\u77AC\u4EA4\u4F1A":i<3.81?"\u730E\u9C7C\u8F6C\u5411":"\u91CD\u65B0\u805A\u7FA4";return{time:i,slow:t,phase:s}}function TM(n){let e=[],t=[],i=[],o=Array.from({length:17},()=>[]);for(let h=0;h<=450;h++){let d=-1.3+h*.015;bd(e0+d,d,t0,n.forage,n.hunters,2,(m,g,y)=>{o[m+1].push([g,900-y,d])})}o.forEach((h,d)=>{let m=d===0?.76:d===1?.53:.39,g=d===0?1:d===1?.5:0;for(let y=0;y<h.length;y++){let[f,p,w]=h[y],v=h[go(0,y-1)],x=h[mo(h.length-1,y+1)],M=x[0]-v[0],S=x[1]-v[1],E=m/go(.001,SM(M,S)),R=e.length/3;e.push(f+S*E,p-M*E,40,f-S*E,p+M*E,40),t.push(w,g,-1,w,g,1),y&&i.push(R-2,R-1,R,R,R-1,R+1)}});let a=new Ft;a.setAttribute("position",new at(e,3)),a.setAttribute("trace",new at(t,3)),a.setIndex(i);let c={value:0},l=new et({transparent:!0,side:Et,depthWrite:!1,uniforms:{cursor:c},vertexShader:`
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
  `});l.forceSinglePass=!0;let u=new ht(a,l);return u.renderOrder=3,u.visible=!1,{mesh:u,cursor:c,dispose(){l.dispose(),a.dispose()}}}function n0(n,e,t){let i={...t},s=eu(n,e),r=TM(i);s.sync({web:i},0,!0),n.add(r.mesh);let o=!1,a=!1;return{toggleAngle(){return o=!o,o},toggleTrail(){return a=!a,r.mesh.visible=a,a},dispose(){s.dispose(),n.remove(r.mesh),r.dispose()},frame(c,l,u,h){let{time:d,slow:m,phase:g}=wM(c);s.pose(e0+d,d,t0,2),r.cursor.value=d;let y=s.focus("hunter"),f=s.focus("school"),p=Ra((c-1.13)/3.2),w=Ra((c-13.6)/5.1),v=y.x+23,x=y.y-6,M=o?1:w,S=po(161,295,p)-127*Ra((c-4.25)/6.12),E=po(83,159,p)-65*Ra((c-4.25)/6.12),R=po(S,411+Math.abs(y.x-f.x),M),b=po(E,239+Math.abs(y.y-f.y),M),_=mo(.75,go(.36,1-237/u)),C=go(1,mo(12,l/(R*h),u*_/(b*h))),T=p*(1-Ra((c-4.6)/6.45)),P=po(v+40*T,Qm(y.x,f.x),M),L=po(x-14*T,Qm(y.y,f.y),M)+mo(36,u*.051)/(h*C),U=m?"1/10\xD7 \u6162\u955C":"3/8\xD7 \u6162\u955C",F=d<1.81?"\u7559\u610F\u84DD\u80CC\u4E0A\u95EA\u8FC7\u7684\u94F6\u5149\u548C\u9010\u6E10\u52A0\u5FEB\u7684\u6446\u5C3E\u3002":d<Ti?"\u9760\u8FD1\u730E\u9C7C\u7684\u51E0\u5C3E\u5148\u8F6C\u8EAB\uFF0C\u60CA\u52A8\u4E86\u66F4\u8FDC\u7684\u9C7C\u3002":d<2.84?"\u53EA\u6709\u6389\u961F\u7684\u90A3\u4E00\u5C3E\uFF0C\u7559\u5728\u730E\u9C7C\u6B63\u524D\u65B9\u3002":"\u770B\u4E24\u80A1\u94F6\u9CDE\u7ED5\u8FC7\u730E\u9C7C\uFF0C\u5728\u5B83\u8EAB\u540E\u91CD\u65B0\u5408\u62E2\u3002";return{x:P,y:L,z:C,phase:g,caption:U,note:a?"\u91D1\u8272\u662F\u730E\u9C7C\uFF0C\u767D\u8272\u662F\u843D\u5355\u7684\u5C0F\u9C7C\uFF0C\u9752\u8272\u662F\u9C7C\u7FA4\u3002":F}}}}var Qm=(n,e)=>.41*n+.59*e;var{PI:EM,sin:hi,cos:Ei,abs:i0,max:FT,min:s0,sqrt:AM}=Math,xo=EM*2;function CM(n,e=9){let t=742372,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),s=v=>v[Math.floor(i()*v.length)],r=v=>{n.fillStyle=v,n.fill()},o=(v,x)=>{n.strokeStyle=v,n.lineWidth=x,n.stroke()},a=(v,x,M,S,E,R=0)=>{n.beginPath(),n.ellipse(v,x,M,S,R,0,xo),r(E)},c=(v,x)=>(x.forEach((M,S)=>v.addColorStop(S/(x.length-1),M)),v),l=(v,x,M)=>c(n.createLinearGradient(0,v,0,x),M),u=(v,x,M,S,E="#001420c4")=>{n.save(),n.translate(v,x),n.scale(M,S),a(0,0,1,1,c(n.createRadialGradient(0,0,0,0,0,1),[E,"#01102000"])),n.restore()},h=(v,x,M,S,E,R,b,_)=>{n.beginPath(),n.moveTo(v,x),n.bezierCurveTo(M,S,E,R,b,_)};n.save(),n.scale(e,e),n.translate(70,46),n.lineJoin="round",n.lineCap="round";function d(v,x,M,S,E=!1){n.save(),n.translate(v,x),n.scale(M,M),n.rotate(S);function R(b,_,C){n.save(),n.rotate(_);let T=.083+.023*b*C,P=(.5-i())*b*.31;h(0,0,.05,-b*.44,P*.6,-b*.58,P,-b),o(E?"#743d53":"#194e57",T),o(E?"#f0927d":"#68bea7",T*.49),n.translate(P,-b),C?(R(b*(.59+.39*i()),.17+.56*i(),C-1),R(b*(.56+.38*i()),-.61+.42*i(),C-1),i()<.32&&R(b*.72,.13*i(),C-1)):(a(0,0,.31,.48,E?"#f7a078":"#70d6c4"),a(-.1,-.18,.16,.18,"#ffeab1c4")),n.restore()}R(8.3,0,4),n.restore()}function m(v,x,M,S,E,R){n.save(),n.translate(v,x),n.rotate(E);let b=(i()-.5)*5;h(0,0,b-S,-.5*M,-S-b,-.73*M,b,-M),n.bezierCurveTo(S-b,-M+.7,S+b,-M*.48,0,0),r(l(-M,0,R?["#57a792","#24655d","#062e3e"]:["#caaa69","#3e9475","#083846"])),h(0,0,b,-.44*M,-b,-M*.75,b,-M),o("#fff6ae55",.155),n.restore()}for(let[v,x,M,S]of[[-44,35,1.2,-.29],[40,26,1.4,.34],[36,15,1,.16],[-29,10,.92,-.33]])for(let E=0;E<10;E++)m(v+(i()-.5)*10,x+5*i(),M*(9+22*i()),1+2*i(),S+i()-.5,i()<.7);d(-35,12,1.56,-.26,!0),d(36,17,1.63,.4),d(27,10,1.27,-.1,!0),d(-32,21,1.08,.34);function g(v,x,M,S,E,R=!1){n.save(),n.translate(v,x),n.rotate(E);let b=xo*i(),_=P=>.13*hi(P*9+b)+.076*hi(28*P+b*1.7)+.07*Ei(P*53+b)+.054*hi(P*102+b*3),C=(P,L=1)=>{n.beginPath();for(let U=-110;U<=110;U++){let F=U/110,N=F*M*(.955+.031*Ei(F*18)+.012*hi(F*163)),O=T(F)*L+P*(1+.088*Ei(13*F+P*.04)+.05*Ei(23*F+b))+.19*_(2.8*F);U===-110?n.moveTo(N,O):n.lineTo(N,O)}n.lineTo(.85*M,S),n.lineTo(-.79*M,S),n.closePath()},T=P=>4.1*_(P)+s0(1,S/27)*13*i0(P)**4.4;C(0),r(l(-1,S,R?["#487883","#23465b","#152b47","#0a233e"]:["#e0c695","#aa8076","#365266","#0e3246","#0f354c"])),n.clip();for(let P=12;P>0;P--)C(1.11*P+(i()-.5)),r(s(["#0e345e29","#08304042","#63415c24","#bddfc615"]));for(let P=0;P<26;P++){let L=M*(i()*2-1),U=2+i()*S*.55;h(L,U,L+2,U+4,L-11+i()*10,U+7,L-3+i()*5,U+19),o("#10283c23",.35+1.4*i())}for(let P=0;P<M*14;P++){let L=2*i()-1,U=.07+1.01*i()**2,F=L*M,N=T(L)+i()**1.8*s0(30,S);a(F-.02,N+.13,U,U*(.26+.64*i()),s(["#391f3c38","#1120314a","#f0be9e33","#88b39f38"])),i()<.56&&a(F-.12,N-U*.33,U*.56,.04+U*.14,"#e9f3ce30")}n.restore()}g(-4,41,48,70,.06,!0),g(-33,14,24,85,-.29,!0),g(35,19,24,89,.28,!0),g(-29,11,20,58,-.21),g(25,7,22,59,.11),g(-1,5.35,26,64,.061),g(17,26,22,57,-.16,!0),g(-28,22,22,49,.31,!0);let y=["#783d61","#a34e68","#b56479","#d2747b","#ed9e88","#f8c69e"];function f(v,x,M,S,E=0){n.save(),n.translate(v,x),n.scale(M,S);let R=E?["#10515a","#2b756c","#3a8774","#62ab89","#a7d2a0","#e1e3a5"]:y,b=xo*i();for(let _=0;_<6;_++){let C=1-.126*_;n.beginPath();for(let T=0;T<82;T++){let P=xo*T/81,L=C*(1+.141*hi(5*P+b)+.097*Ei(P*16+b)+.052*hi(32*P+b)+i()*.061),U=Ei(P)*L,F=hi(P)*L;T?n.lineTo(U,F):n.moveTo(U,F)}n.closePath(),r(R[_%2===0?_/2:_<4?4:3]),n.translate(-.025,-.076)}for(let _=0;_<27;_++){let C=xo*i(),T=.86*AM(i());a(Ei(C)*T,hi(C)*T,.015+.019*i(),.034,"#fffacc62")}n.restore()}for(let[v,x,M,S,E]of[[-24,12,7,3,0],[-18,11,6,2.3,0],[-21,15,8,3,0],[23,15,9,3.6,1],[28,12,6,2.5,1],[29,16,6,2,1],[2,17,4,1.8,0],[5,17,3.4,1.5,0],[-1,20,5,2.6,0],[-30,31,8,5,1],[21,30,9,4.6,0]])f(v,x,M,S,E);for(let v=0;v<493;v++){let x=(i()*2-1)*20.1,M=5.64+.07*x+.0094*x*x+i()**1.36*4.7,S=.028+i()**2*.49;a(x,M+.129,S*1.09,S*.72,"#38263a57"),a(x,M,S,S*.6,s(["#7d6358","#baa182","#987578","#f0cca1","#e3b27e","#dac9ae","#8d9177"]),i()-.5),S>.21&&a(x-.08,M-.12,.5*S,.063,"#fffbd1ba")}u(-6.4,5.9,9.1,1.62),u(6.8,6.99,9.1,1.42);for(let v=0;v<32;v++){let x=(i()-.5)*38,M=7.6+i()*6,S=.041+.048*i();a(x,M,S,S*.72,"#fff4c6ae")}function p(v,x,M,S,E){n.save(),n.translate(v,x),n.rotate(S),n.scale(M,M),u(.4,1,3.6,1.2),h(-1.07,.32,-.62,-1.71,-1.38,-2.71,-.79,-4.99),n.lineTo(.83,-4.99),n.quadraticCurveTo(.42,-3.58,1.19,.18),r(c(n.createLinearGradient(-1,0,1,0),["#774853","#eeaf78","#e8d3ae","#654353"]));for(let b=0;b<9;b++){let _=-.5*b-.67;h(-.84,_-.08,-.44,_+.24,.17,_+.26,.86,_-.09),o("#62363b96",.12)}a(0,-4.91,1.09,.36,"#f2d99a"),a(0,-4.98,.83,.23,"#481e2a"),n.translate(0,-5.1);let R=E?"#a9efcc":"#ffbc80";for(let b=-16;b<=16;b++){let _=b/16*1.39;n.save(),n.rotate(_);let C=3.78+1.02*i()+Ei(_)*1.08;h(0,0,.56,-.27*C,.27,-.77*C,.65,-C),o(E?"#28554e":"#8e4248",.25),o(R,.116);for(let T=0;T<11;T++){let P=(T+.72)/12,L=.65*P+.17*hi(P*5.4);n.beginPath(),n.moveTo(L-.168,-C*P-.18),n.lineTo(L,-C*P),n.lineTo(L+.2,-C*P-.17),o(T%3===0?"#fff1b992":R,.1)}a(.65,-C,.122,.205,"#ffefb6"),n.restore()}n.restore()}function w(v,x,M,S){n.save(),n.translate(v,x),n.rotate(S),n.scale(M,M),u(0,1,3.1,2.2),h(-1.67,-1,-2.08,-3,-1.36,-4.1,-1.64,-7.1),n.lineTo(1.64,-7.1),n.bezierCurveTo(1.76,-5.6,2.04,-1.81,1.9,-1.23),n.bezierCurveTo(1.51,.19,-.8,.54,-1.67,-1),r(c(n.createLinearGradient(-1.87,0,1.87,.12),["#23545e","#93c4b2","#427d79","#205560","#092943"]));for(let R=0;R<83;R++){let b=-1.39+3*i(),_=-6.56+5.63*i(),C=.033+.137*i()**2;a(b,_+C*.34,C,C*.74,"#caf7c077"),a(b,_,C,C*.9,"#0d3e4d87")}n.translate(0,-7.22),n.rotate((i()-.5)*.38);let E=c(n.createLinearGradient(-1.51,-.5,1.63,.5),["#b5dfc7","#d6dfae","#91bbab","#357675"]);a(0,0,1.67,.7,E),a(0,-.04,1.37,.503,l(-.54,.42,["#397970","#0b3845","#052337"])),a(0,.07,1.01,.31,"#07253792");for(let R=0;R<18;R++){let b=xo*i();a(1.52*Ei(b),.61*hi(b),.027+.038*i(),.073,s(["#173c46ac","#ffefcab3","#1d6a625e"]))}n.restore()}for(let v of[-1,1]){for(let x=0;x<9;x++){let M=i()*16;w(v*(28+M),15+x*.7,.94+i()**1.2*1.86,(.87*i()-.24)*v)}for(let x=0;x<(v<0?4:3);x++)w(v*(14.8+x*1.8),13.8+i()*2,.35+i()*.77,(i()*.63-.19)*v)}p(21.3,8.5,.91,.31,!1),p(-21.67,10,.73,-.2,!0),p(-13.16,12.61,.56,-.33,!1),p(8.1,18.97,.69,.58,!0),p(12.8,20,.41,.4,!1);for(let v=0;v<73;v++){let x=(v%2?1:-1)*(22+28*i());m(x,32+37*i(),9+14*i(),1.21+2*i(),.87*i()-.44,i()<.72)}for(let v=0;v<23;v++)w(-18+i()*36,41+v,1.14+i()*1.45,(i()-.5)*1.32);for(let[v,x,M]of[[-13,19,1.21],[16,22,.71],[-9,13,.57],[26,26,1.19]]){n.save(),n.translate(v,x),n.scale(M,M),u(.3,.66,3,2.05),n.beginPath(),n.moveTo(-.3,.1);for(let S=0;S<142;S++){let E=S*.129,R=1.71*Math.exp(-E*.137);n.lineTo(R*Ei(E),R*hi(E)*.823)}o("#512948",.72),o("#d4a281",.43),o("#f5dfb7",.23),n.restore()}for(let v=0;v<2340;v++){let x=(i()-.5)*95,M=9+26*i()+i0(x)*.31,S=.017+.13*i()**2;a(x,M,S,.9*S,i()<.54?"#fff8e249":"#0a26355b")}n.restore()}var tu;function r0(){if(!tu&&typeof document<"u"){let n=document.createElement("canvas"),e=9;n.width=140*e,n.height=148*e,CM(n.getContext("2d"),e),tu=new ia(n),tu.anisotropy=2}return tu??null}var o0=`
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
`;var{sin:Qt,cos:a0,hypot:nu,atan2:c0,min:Pa,max:$n}=Math,Ia=n=>$n(0,Pa(1,n)),Es=n=>{let e=Ia(n);return e*e*(3-2*e)},cr=(n,e)=>{let t=Ia((e-n.born)/(n.grown-n.born)),i=Ia((e-n.grown)/(n.mature-n.grown));return .23+.31*t+.46*i},lr=(n,e)=>e>=n.elder?"\u8001\u5E74":e>=n.mature?"\u6210\u5E74":e>=n.grown?"\u5E7C\u9C7C":"\u4ED4\u9C7C",wd=(n,e)=>(n-(e-1)*.5)*13.4,l0=n=>-4+2*n,La=1.18;function Sd(n,e,t,i,s,r,o,a){let c=o?1:-1,l=t*(.265+.043*Qt(r))+r,u=l*3.31+r,h=l+.134*Qt(u)+.045*Qt(2*u),d=45+118*s,m=14+35*s,g=d*Qt(h)+8.2*Qt(l*1.84+r),y=-35-51*s+m*a0(.73*l+r)+8*Qt(h*1.52),f=270+(.44*d+6)*a0(h)+10*Qt(r);if(i>=11)return n.set(e.x+g,e.y+y,f);let p=$n(0,i),w=Es(p/1.04),v=Es((p-.79)/2.3),x=Es((p-2)/9),M=wd(o,a)+c*(6*w+16*v+2.4*p+.87*Qt(2.4*p)),S=l0(o)-12*w-14*v-2.3*p+2.2*Qt(p),E=322+6*v-4*p;return n.set(e.x+M+(g-M)*x,e.y+S+(y-S)*x,E+(f-E)*x)}var yo=new W,vo=new W,_o=new W;function RM(n,e,t,i,s=i.now,r=s-e.born,o=e.count||1){let a=e.id*2.399963%(Math.PI*2),c=cr(e,s),l=e.id%2,u=r-La*l;Sd(yo,e,t,u,c,a,l,o),Sd(_o,e,t+.075,u+.075,c,a,l,o),Sd(vo,e,t-.075,u-.075,c,a,l,o);let h=_o.x-vo.x,d=_o.y-vo.y,m=_o.z-vo.z,g=c0(m,h),f=-.785+(.785+c0(d,nu(h,m)+.92))*Es(u/.414),p=nu(h,d,m)/.15,w=Si(e,s),v=1-w,x=t*(6.95+Qt(a))+a+.92*Qt(t*(.265+.043*Qt(a))*3.31+4*a)+3.2*Es(u/1.14)+v*(1.3*Qt(4.52*t+a)+.41*Qt(8.6*t+a)),M=(m*(_o.x+vo.x-2*yo.x)-h*(_o.z+vo.z-2*yo.z))/(.14+h*h+m*m)*33;n.pose($n(36,Pa(1564,yo.x)),$n(78,Pa(735,yo.y)),yo.z,g,f,x%(Math.PI*200),M,p);let S=n.obj.scale.x*c,E=Pa(11.45,S);n.obj.scale.setScalar(E+(S-E)*Es(u/1.24));let R=n.obj.material.uniforms;R.fingerling&&(R.fingerling.value=w,u<4&&(n.obj.renderOrder=1002+l),R.hatch.value=Es((u+.015)/.107),R.power.value+=v*(.058+.035*Qt(t*4.52+a))),R.youth&&(R.youth.value=1-Ia((c-.23)/.77)),R.marking&&(R.marking.value=e.marking)}function iu(n,e,t){let i=new On(1,1),s=32,r=new Tn(new Float32Array(s*4),4);i.setAttribute("clutch",r);let o=new qi(i,new et({transparent:!0,depthWrite:!1,uniforms:{t:e,sun:t,shelf:{value:r0()}},vertexShader:`
   attribute vec4 clutch;
   varying vec2 st; varying vec4 egg;
   void main(){st=uv*2.-1.;egg=clutch;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
  `,fragmentShader:o0}),s);o.frustumCulled=!1,o.visible=!1,o.renderOrder=994,n.add(o);let a=new Map,c=new ut,l=new W,u=null,h=[],d=[],m=1,g=!1,y=!1;function f(E,R){let b=u;u=E,h=[...u.young].sort((_,C)=>C.born-_.born||_.id-C.id),d=u.nests.map(_=>({..._}));for(let[_,C]of a)h.some(T=>T.id===_)||(n.remove(C.obj),C.obj.material.dispose(),a.delete(_));for(let _ of h){if(!a.has(_.id)){let P=R.find(N=>N.id===_.mother),L=R.find(N=>N.id===_.father),U=(P.L+L.L)/2,F=Ss({k:_.k,L:U,seed:_.marking,genes:_.genes,growing:!0},e,t);F.obj.visible=!1,a.set(_.id,F),n.add(F.obj)}let C=a.get(_.id);rr(C,_,u.now);let T=b?.nests.some(P=>P.id===_.nest)&&u.now-_.born<18;(u.now-_.born>=18||C.start>e.value)&&(C.start=void 0),(T||C.start==null&&u.now-_.born<14)&&(C.start=e.value-(T?0:$n(0,u.now-_.born))),C.count=_.count||h.filter(P=>P.nest===_.nest).length,d.some(P=>P.id===_.nest)||d.push({..._,id:_.nest,laid:_.laid??_.born,hatch:_.born,count:C.count})}w()}function p(E,R){if(R!=null)return R-E.hatch;let b=a.get(1e3+2*(E.id-1))?.start;return b!=null?$n(0,e.value-b):u.now-E.hatch}function w(E){let R=0;g=!1;for(let b of d){let _=p(b,E);if(E==null&&_>=14)continue;g||=_>=0;let C=[1,4,5,7].includes(b.k),T=C?10:0,P=$n(119,(b.k===2?681:760)-b.y)+46;if(c.makeScale(140,P,1).setPosition(b.x,900-b.y+46-T-P*.5,158),o.setMatrixAt(R,c),r.setXYZW(R++,b.id,P,C?2:1,E==null?1-Es((_-7)/7):1),(E??u.now)<b.laid)continue;let L=_>=0?1:Ia(((E??u.now)-b.laid)/(b.hatch-b.laid));for(let U=0;U<b.count;U++){let F=_-La*U;if(F>=3.8)continue;let N=12.7+.58*Qt(U+b.id);c.makeRotationZ(-wd(U,b.count)*.021+.086*Qt(U*7.3+b.id)),c.scale(l.set(N*2,N*2.78,1)),c.setPosition(b.x+wd(U,b.count),900-b.y-l0(U),317+U),o.setMatrixAt(R,c),r.setXYZW(R++,b.id+U,L,.25*U,$n(-1,F))}}o.count=R,o.visible=R>0,R&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}function v(E,R,b){if(!u)return;(b!=null||g||y)&&w(b),y=b!=null;let _=[2,6,12][m],C=R?.type==="young"?h.find(L=>L.id===R.id):null,T=C&&h.find(L=>L.nest===C.nest&&L.id===(C.id%2?C.id-1:C.id+1)),P=_-+!!C-+!!T;h.forEach(L=>{let U=a.get(L.id),F=b!=null?b-L.born:U.start!=null?$n(0,e.value-U.start):u.now-L.born,N=L===C||L===T,O=N||P>0;!N&&O&&P--,U.obj.visible=F>=La*(L.id%2)&&O,(U.obj.visible||R?.type==="young"&&R.id===L.id)&&RM(U,L,E/15,u,b??u.now,F,U.count)})}function x(E){if(!(!E||!u))if(E.type==="young"){let R=a.get(E.id)?.obj;if(R)return{x:R.position.x,y:900-R.position.y,length:R.scale.x,visible:R.visible}}else return u.nests.find(R=>R.id===E.id)}function M(E,R,b){if(u){for(let _ of h){let C=a.get(_.id).obj;if(C.visible&&nu((E-C.position.x)/$n(b,.43*C.scale.x),(R+C.position.y-900)/$n(b,.22*C.scale.x))<1)return{type:"young",id:_.id}}for(let _ of u.nests)if(u.now>=_.laid&&nu(E-_.x,R-_.y+4)<$n(17,b))return{type:"nest",id:_.id}}}function S(){for(let E of a.values())n.remove(E.obj),E.obj.material.dispose();a.clear(),n.remove(o),o.dispose(),i.dispose(),o.material.dispose(),u=null,h=[],d=[]}return{update:f,position:x,hit:M,animate:v,dispose:S,setLevel(E){m=E},get count(){return Pa([2,6,12][m],h.length)}}}var Pt=n=>document.getElementById(n),su=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)},u0=n=>String(Math.floor(n)).padStart(2,"0"),ur=(n,e)=>{Pt(n).textContent!==e&&(Pt(n).textContent=e)};function h0(n,e,t,i){let s=Pt("cinema"),r=Pt("seek"),o=new Fn,a={value:0},c=Pt("play"),l=0,u,h=null,d=!1,m=0,g=!1,y=!1,f=0,p=b=>{d=b,c.setAttribute("aria-label",d?"\u6682\u505C":m>=f?"\u91CD\u65B0\u64AD\u653E":"\u64AD\u653E"),Pt("playIcon").setAttribute("d",d?"M8 5v14m8-14v14":"M7 4l12 8-12 8Z")};function w(){m>=f&&(m=0),p(!d)}c.onclick=w,Pt("photo").appendChild(Pt("snapshot").firstElementChild.cloneNode(!0)),Pt("photo").onclick=i,Pt("exitFilm").onclick=()=>t(!0),Pt("backLive").onclick=()=>t(!1);let v=!1;r.onpointerdown=b=>{v=!0,g=d,p(!1),r.setPointerCapture(b.pointerId)},r.oninput=()=>{m=Number(r.value),p(!1)},r.onpointerup=()=>{m=Number(r.value),v=!1,g&&m<f&&p(!0),g=!1},r.onpointercancel=()=>{v=g=!1},r.onlostpointercapture=()=>{v=g=!1};function x(b){m=0,v=g=!1,f=b,s.hidden=!1,document.body.classList.add("watching"),r.max=String(b),r.value="0",r.style.setProperty("--progress","0%"),Pt("chaseTools").hidden=!y;let _=Pt("fryTools");if(l=0,_.hidden=y,_.replaceChildren(),!y){let C=[0,...u.young.map(T=>T.id)];for(let T of C){let P=document.createElement("button");P.textContent=T?"#"+T:"\u540C\u7A9D",P.setAttribute("aria-pressed",String(T===0)),P.onclick=()=>{l=T,Array.from(_.children).forEach(L=>L.setAttribute("aria-pressed",String(L===P)))},_.append(P)}}p(!0),c.focus({preventScroll:!0})}Pt("showWide").onclick=()=>{y&&Pt("showWide").setAttribute("aria-pressed",String(h.toggleAngle()))},Pt("showTrails").onclick=()=>{y&&Pt("showTrails").setAttribute("aria-pressed",String(h.toggleTrail()))};function M(b){y=!0,h=n0(o,e,b),n.add(o),Pt("filmTitle").textContent="\u94F6\u9CDE\u6C34\u9053 \xB7 \u4E00\u5C3E\u4E4B\u8DDD",Pt("filmType").textContent="\u8FFD\u9010\u6162\u955C\u3000/\u3000\u6A21\u62DF\u753B\u9762",Pt("showWide").setAttribute("aria-pressed","false"),Pt("showTrails").setAttribute("aria-pressed","false"),x(Md)}function S(b,_){u=b,y=!1;let C=b.nest;h=iu(o,a,e),h.update({nests:[C],young:b.young,now:C.laid},_),n.add(o),Pt("filmTitle").textContent=(C.k===2?"\u5C0F\u4E11\u9C7C":At[C.k][0])+" \xB7 \u7B2C "+C.id+" \u7A9D",Pt("filmType").textContent=b.preview?"\u5B75\u5316\u9884\u6F14\u3000/\u3000\u6A21\u62DF\u753B\u9762":"\u6210\u957F\u56DE\u770B\u3000/\u3000\u6839\u636E\u8BB0\u5F55\u91CD\u73B0",Pt("filmHint").textContent=b.preview?"\u4EC5\u5728\u5F53\u524D\u9875\u9762\u9884\u6F14\uFF0C\u9C7C\u7F38\u6309\u4E0A\u6D77\u65F6\u95F4\u8FD0\u884C":"\u91CD\u73B0\u751F\u957F\u8FC7\u7A0B\uFF0C\u9C7C\u7F38\u7EE7\u7EED\u8FD0\u884C",x(b.length)}function E(){h&&(h.dispose(),n.remove(o),h=null,y=!1,s.hidden=!0,document.body.classList.remove("watching"))}function R(b,_,C,T){if(d&&(m=Math.min(m+b,f)),d&&m>=f&&p(!1),ur("filmLength",u0(m)+" / "+u0(f)+"s"),!v&&Math.abs(Number(r.value)-m)>=.004&&(r.value=String(m)),r.style.setProperty("--progress",(m/f*100).toFixed(2)+"%"),a.value=m,y){let ae=h.frame(m,_,C,T);return ur("filmPhase",ae.phase),ur("filmDate",ae.caption),ur("filmHint",ae.note),ae}let{at:P,phase:L,progress:U}=Jm(u,m),F=u.nest,N=new Date((P+28800)*1e3).toISOString().slice(5,10).replace("-","/"),O=P<F.hatch?m<8?"\u5B75\u5316 "+Math.floor(U*100)+"%":"\u7834\u58F3\u524D "+Math.ceil(F.hatch-P)+" \u79D2":P-F.hatch<60?"\u51FA\u751F "+Math.floor(P-F.hatch)+" \u79D2":P-F.hatch<3600?"\u51FA\u751F "+Math.floor((P-F.hatch)/60)+" \u5206\u949F":P-F.hatch<86400?"\u51FA\u751F "+Math.floor((P-F.hatch)/3600)+" \u5C0F\u65F6":"\u51FA\u751F "+Math.floor((P-F.hatch)/86400)+" \u5929";ur("filmDate",N+" "+Jt(P)+" \xB7 "+O),ur("filmPhase",L),h.animate(m*15,null,P);let V=u.young.filter(ae=>l===0||ae.id===l),Y=F.count,Z=1/0,ne=-1/0,ie=1/0,Se=-1/0,le=0,z=su((m-9.56)/2.11);for(let ae of V){let We=ae.id%2,K=h.position({type:"young",id:ae.id}),pe=F.x+(We-(Y-1)*.5)*13.4,Fe=F.y-4+2*We,De=K?.visible?su((P-F.hatch-La*We+.019)/.66):0,D=De?pe+(K.x-pe)*De:pe,A=De?Fe+(K.y-Fe)*De:Fe,H=De?18+(K.length-18)*De:18;Z=Math.min(Z,D-.55*H),ne=Math.max(ne,D+.55*H),ie=Math.min(ie,A-.53*H),Se=Math.max(Se,A+.53*H),le=Math.max(le,H)}let q=l>0,te=ne-Z,ge=Se-ie,J=Math.max(q?43:73,te+(q?.61:.79)*le)+16*(1-su(m/7)),ye=Math.max(q?29:37,ge+le*(q?.19:.27))+(q?6:11)*(1-su(m/7)),ze=Math.max(.41,Math.min(.71,1-232/C)),k=Math.max(1,Math.min(24,_/(T*J),C*ze/(T*ye))),Le=(ie+Se)*.5+Math.min(39,C*(_<=450?.011:.047))/(k*T),Te=Si(V[0],P),xe=m<8?"\u968F\u5B75\u5316\u8FDB\u5EA6\u91CD\u73B0\uFF0C\u7559\u610F\u819C\u5185\u9010\u6E10\u53D8\u6DF1\u7684\u773C\u70B9\u3002":m<10?"\u5375\u819C\u8F7B\u8F7B\u9707\u52A8\uFF0C\u5377\u7740\u7684\u5C3E\u7AEF\u5F00\u59CB\u677E\u5F00\u3002":m<14&&Y>1?"\u4E24\u5C3E\u9519\u5F00\u7EA6\u4E00\u79D2\u7834\u819C\u3002\u8BD5\u7740\u5355\u72EC\u8DDF\u4E00\u5C3E\u3002":Zl(Te);return ur("filmHint",xe),{x:(Z+ne)*.5,y:Le+1.4*(1-z),z:k}}return{get active(){return!!h},get chasing(){return y},open:S,openChase:M,end:E,draw:R,toggle:w,get filename(){return y?"\u4E00\u5C3E\u4E4B\u8DDD-"+m.toFixed(1)+"s":(u.preview?"\u5B75\u5316\u9884\u6F14":"\u6210\u957F\u56DE\u770B")+"-\u7B2C"+u.nest.id+"\u7A9D-"+m.toFixed(1)+"s"}}}var{sin:gn,cos:jn,pow:KT,sqrt:QT,PI:f0}=Math,ru=f0*2;function PM(){let n=new zn;n.grid(36,14,0,(e,t)=>{let i=e*ru,s=t*1.7,r=.45*gn(s)*(1+.019*jn(16*i)*t*t);return[r*jn(i),.33*jn(s)+.022*gn(16*i)*t**5,r*gn(i)]});for(let e=0;e<4;e++){let t=e*f0*.5+.26;n.grid(17,4,1,(i,s)=>{let r=i*ru,o=.118+(.095+.021*jn(ru*s))*gn(r),a=o*jn(t)+.076*jn(r)*gn(t),c=o*gn(t)-.076*jn(r)*jn(t);return[a,.179+.036*jn(r)+s*.02,c]}),n.grid(24,4,2,(i,s)=>{let r=.048+.14*i+.027*gn(i*13+e);return[jn(t)*r+(s-.5)*(.145-.079*i)*gn(i*14+t),.085-i*(.75+.23*jn(t*3))+.061*gn(s*9+i*18)*i,r*gn(t)+.029*gn(i*23+s*8)]})}for(let e=0;e<19;e++){let t=e*ru/19,i=.41+.012*gn(e*4.2);n.grid(14,1,3,(s,r)=>[i*jn(t)*(1-.48*s)+(.5-r)*(.012-.009*s),-.026-s*(.42+.79*(.5+.5*gn(e*7.45))),i*gn(t)*(1-.48*s),s,t])}return n.finish()}var IM=`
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
}`,LM=`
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
}`,d0;function ou(n,e,t){d0??=PM();let i={t:e,beat:{value:0},daylight:t},s=new et({vertexShader:IM,fragmentShader:LM,uniforms:i,side:Et,transparent:!0,depthWrite:!1});s.forceSinglePass=!0;let r=new ht(d0,s);return r.scale.setScalar(n.L),{obj:r,pose(o,a,c,l,u,h){i.beat.value=h,r.rotation.set(.18*gn(e.value*.4+n.seed),n.seed+.124*e.value,l+.08),r.position.set(o,900-a,c),r.renderOrder=600+Math.round(c)}}}var{sin:Mt,cos:It,abs:Td,sqrt:au,pow:nE,PI:Ai}=Math,en=Ai*2,cu=[["\u7EFF\u6D77\u9F9F","Chelonia mydas","\u524D\u80A2\u5212\u8FC7\u4E00\u9053\u5F27\u7EBF\uFF0C\u63A5\u7740\u6ED1\u7FD4\u4E00\u6BB5\u3002\u7B49\u4E00\u7B49\uFF0C\u80FD\u770B\u89C1\u5B83\u5411\u6C34\u9762\u6362\u6C14\u3002"],["\u84DD\u70B9\u9CD0","Taeniura lymma","\u770B\u80F8\u9CCD\u8FB9\u7F18\u8D77\u4F0F\u7684\u6CE2\u7EB9\uFF0C\u4E00\u8DEF\u4F20\u5230\u8EAB\u540E\u7EC6\u957F\u7684\u5C3E\u5DF4\u3002"],["\u6D77\u9A6C","Hippocampus sp.","\u559C\u6B22\u5F85\u5728\u53F3\u4FA7\u7901\u4E1B\u3002\u5C0F\u5C0F\u7684\u80CC\u9CCD\u5FEB\u901F\u6247\u52A8\uFF0C\u5377\u5C3E\u8F7B\u8F7B\u7ED5\u4F4F\u679D\u68A2\u3002"],["\u7901\u7AE0\u9C7C","Octopus sp.","\u4ECE\u53F3\u4FA7\u7901\u6D1E\u91CC\u63A2\u51FA\u8155\u8DB3\uFF0C\u6E38\u5230\u4EAE\u5904\u65F6\uFF0C\u76AE\u80A4\u9010\u6E10\u8F6C\u6210\u73CA\u745A\u7EA2\u3002"],["\u6E05\u6D01\u867E","Lysmata amboinensis","\u767D\u8272\u89E6\u987B\u5728\u6C34\u6D41\u4E2D\u6446\u52A8\uFF0C\u5076\u5C14\u8DC3\u51FA\u5DE6\u8FB9\u7684\u73CA\u745A\u4E1B\u3002"],["\u5BC4\u5C45\u87F9","Paguroidea","\u5728\u6C99\u5730\u4E0A\u6765\u56DE\u8D70\u52A8\uFF0C\u5230\u4E24\u7AEF\u65F6\u4F1A\u505C\u4E0B\u811A\u6B65\u6362\u4E00\u53EA\u58F3\u3002"],["\u6D77\u661F","Asteroidea","\u6CBF\u6C99\u5E95\u7F13\u6162\u79FB\u52A8\uFF0C\u4E94\u6761\u8155\u4E0A\u5E03\u6EE1\u7EC6\u5C0F\u7684\u6D45\u8272\u9897\u7C92\u3002"],["\u5976\u5634\u6D77\u8475","Entacmaea quadricolor","\u89E6\u624B\u672B\u7AEF\u50CF\u4E00\u9897\u9897\u5C0F\u6C34\u73E0\u3002\u5C0F\u4E11\u9C7C\u4F1A\u94BB\u8FDB\u89E6\u624B\u4E4B\u95F4\uFF0C\u53C8\u5F88\u5FEB\u6E38\u51FA\u53BB\u3002"],["\u591C\u5149\u866B","Noctiluca scintillans","\u767D\u5929\u53EA\u6709\u70B9\u70B9\u5FAE\u5149\u3002\u591C\u91CC\u8F7B\u6572\u6C34\u9762\uFF0C\u9644\u8FD1\u4F1A\u6CDB\u8D77\u84DD\u8272\u8367\u5149\u3002"]],Ed=new Map;function DM(n){let e=new zn,t=[],i=W,s=16772027,r=16757575,o=463657,a=15087398,c=16383999,l=9017681;function u(y,f,p,w,v){e.grid(p,w,y,v);for(let x=0;x<(p+1)*(w+1);x++)t.push((f>>16)/255,(f>>8&255)/255,(f&255)/255)}function h(y,f,p,w,v,x,M=x,S=x,E=10,R=7){u(y,f,R,E,(b,_)=>[p+x*Mt(Ai*b)*It(en*_),w+M*It(Ai*b),v+S*Mt(Ai*b)*Mt(en*_)])}function d(y,f,p,w,v,x=10,M=6,S=1){let E=new aa(p.map(_=>new i(..._))),R=[],b=new i(0,0,1);for(let _=0;_<=x;_++){let C=_/x,T=E.getTangent(C);Td(T.dot(b))>.995&&(b=new i(0,1,0));let P=new i().crossVectors(T,b).normalize();b=new i().crossVectors(P,T).normalize(),R.push([E.getPoint(C),b,P])}u(y,f,x,M,(_,C)=>{let[T,P,L]=R[Math.round(_*x)],U=typeof w=="function"?w(_):w*(1-_)+v*_;return T.clone().addScaledVector(P,It(en*C)*U).addScaledVector(L,Mt(en*C)*U*S).toArray()})}function m(y,f,p,w,v){h(2,r,y,f,p,w,w,w*.64),h(2,o,y+w*.06,f,p+v*.28*w,.83*w,.83*w,.59*w),h(2,c,y+w*.26,f+w*.31,p+v*.82*w,.19*w,.19*w,.13*w,6,4)}if(n===9){h(3,s,-.059,-.046,0,.329,.09,.242,28,11),u(1,9658679,28,12,(y,f)=>{let p=Mt(f*1.64)*(1+.018*It(y*en*13)*f**4);return[-.061+.356*p*It(en*y),-.032+.216*It(f*1.64),.272*p*Mt(en*y)*(1+.16*It(en*y))]}),d(3,l,[[.19,0,0],[.296,.005,0],[.389,.041,0]],.086,.064,8,12),h(3,11383905,.423,.055,0,.114,.091,.09,17,12),h(0,s,.455,.018,0,.081,.043,.077,13,7),d(3,l,[[-.32,-.051,0],[-.483,-.088,0]],.038,.003,4);for(let y of[-1,1]){m(.461,.077,y*.078,.023,y),d(0,4796443,[[.538,.037,0],[.519,.031,y*.052],[.484,.025,y*.071],[.455,.035,y*.078]],.0036,.0012,8,4),h(0,o,.523,.085,y*.029,.006);for(let f of[!0,!1])u(f?4:5,11906400,15,8,(p,w)=>{let v=(f?.096:.079)*(.51+.66*Mt(Ai*p))*(1-.96*p**3);return[(f?.202:-.247)-(f?.238:.216)*p**1.75+v*It(en*w),-.042-.089*p+.028*Mt(Ai*p)+v*.32*Mt(en*w),y*((f?.148:.123)+p*(f?.372:.167))]})}}else if(n===10){u(1,3763853,38,26,(y,f)=>{let p=2*y-1,w=Td(p),v=1-w**1.34;return[-.076*w+.339*v*It(f*en),.009*w+(.009+.064*v*v)*Mt(f*en),p*.585]}),d(6,3633297,[[-.23,0,0],[-.46,.014,0],[-.769,-.047,-.06],[-.99,.02,.02]],.031,.003,23,8);for(let y of[-1,1])h(0,3633297,.194,.066,.084*y,.053,.038,.045),m(.209,.081,.108*y,.023,y)}else if(n===11){d(1,16292382,[[.024,.328,0],[-.102,.273,0],[-.109,.163,0],[-.006,.014,0],[.017,-.144,0],[-.077,-.264,0],[-.215,-.365,0],[-.18,-.467,0],[-.084,-.455,0],[-.079,-.396,0],[-.127,-.391,0],[-.131,-.421,0]],f=>.062*(1-f)+.067*Math.exp(-((f-.33)**2)*64)+.009,0,60,10),h(1,16758841,.027,.312,0,.123,.11,.093,16,10),d(1,r,[[.082,.322,0],[.173,.274,0],[.278,.247,0]],f=>.069-.056*f+.028*f**7,0,12,9);for(let f=-2;f<=2;f++)d(0,r,[[-.016,.38,0],[-.041+.039*f,.492-.022*Td(f),0]],.036,.005,4);for(let f=0;f<9;f++)d(0,s,[[-.124+.01*f,.24-.045*f,0],[-.201+.012*f,.272-.045*f,0]],.022,.003,4);u(7,16764502,10,3,(f,p)=>[-.12-.113*p*au(Mt(Ai*f)),.183-.195*f+.044*p,0]);for(let f of[-1,1])m(.073,.336,f*.076,.036,f);d(14,6070900,[[-.116,-.73,.193],[-.12,-.56,.091],[-.128,-.425,.018],[-.21,-.287,-.06]],.033,.008,9,6),d(14,9289828,[[-.135,-.43,.064],[-.056,-.351,.04],[-.02,-.336,.012]],.019,.002,7,6)}else if(n===12){h(1,15231046,-.016,.138,-.018,.194,.239,.174,19,13),h(1,15231046,0,.017,0,.169,.128,.154,16,11);for(let f=0;f<8;f++){let p=en*f/8+.29,w=It(p),v=Mt(p),x=.49+.075*It(f*3);d(8,15231046,[[.068*w,.012,.07*v],[.16*w,-.1,.135*v],[x*.59*w+.052*v,-.2,.268*v],[x*.86*w,-.18-.052*It(3*f),.375*v],[x*w-.072*v,-.12-.116*Mt(f),.43*v],[x*.89*w-.082*v,-.086-.116*Mt(f),.469*v]],M=>.076*(1-M)**1.29+.003,0,23,8)}for(let f of[-1,1])h(1,15231046,.118*f,.089,.118,.078,.094,.065),h(2,16760406,.132*f,.092,.168,.046,.049,.027),h(2,o,.132*f,.096,.188,.038,.014,.011),h(2,c,.132*f-.015,.107,.196,.007)}else if(n===13||n===14){let y=n===13;if(y){d(1,a,[[-.426,-.105,0],[-.295,.049,0],[-.107,.099,0],[.142,.061,0],[.338,.089,0]],f=>.01+.093*Mt(Ai*f)**.7,0,22,10);for(let f=-1;f<2;f++)h(0,a,-.459,-.128,f*.065,.116,.031,.085)}else{h(9,16760698,-.099,.063,0,.322,.301,.275,18,14);for(let f of[-1,1]){let p=Array.from({length:28},(w,v)=>{let x=.012+.0085*v;return[-.126+x*It(v*.454),.099+x*Mt(v*.454),f*(.276-.0033*v)]});d(9,16765841,p,.018,.064,38,7)}h(0,15421738,.142,-.069,0,.17,.113,.135)}for(let f of[-1,1]){let p=y?.226:.215,w=y?.123:.111;d(0,a,[[.166,-.029,.069*f],[p,w,.092*f]],.027,.017,6),m(p,w,.092*f,y?.035:.044,f);for(let v=0;v<4;v++){let x=.153-v*.086;d(10,y?s:a,[[x,.034,.06*f],[x+.04,-.065,.14*f],[x+.086,-.026,.185*f],[x+.072-.04*v,-.243,.269*f]],y?.016:.033,.006,9,5)}for(let v=0;v<2;v++)d(11,y?c:r,[[p,.052,.07*f],[p+.15,.174-v*.093,f*.12],[p+(y?.63:.27),(.373-.36*v)*(y?1:.5),f*.287],[p+(y?.89:.314),.057-.2*v,.33*f]],y?.009:.008,.002,13,4);if(!y){d(10,a,[[.158,-.035,.085*f],[.24,-.164,.171*f],[.35,-.084,.198*f]],.04,.058),h(0,16074017,.347,-.064,.198*f,.102,.076,.061);for(let v of[-1,1])d(0,16741440,[[.404,-.063+v*.032,.198*f],[.502,-.053+v*.036,.206*f]],.042,.003,5)}}}else if(n===15){for(let y=0;y<5;y++){let f=y*en/5+.1;u(1,16537128,12,9,(p,w)=>{let v=.049+.457*p,x=.119*(1-p**.67)+.011;return[v*It(f)+x*It(en*w)*Mt(f),v*Mt(f)-x*It(en*w)*It(f),x*.86*Mt(en*w)+.038*Mt(Ai*p)]})}h(1,16738088,0,0,0,.136,.136,.119)}else if(n===16){h(0,13986907,0,-.106,0,.346,.129,.192,17,8);for(let y=0;y<42;y++){let f=y*2.399963,p=.419*au(y/42),w=p*It(f),v=p*Mt(f)*.79,x=.155+.098*It(y*31.1)-p*.154+.113*(v<0?1:0);d(12,16749443,[[w*.6,-.16,v*.49],[w*.79,-.058,v*.94],[w+.022*Mt(y),x*.68,v],[w,x,v]],M=>{let S=.03+.003*It(y*12.1);if(M>.88)return 5e-4+S*au(Math.max(0,1-((M-.88)/.12)**2));let E=Bl.smoothstep(M,.75,.88);return(.013+.008*Mt(Ai*M)+.001*It(y*31.1))*(1-E)+S*E},0,24,10)}}else for(let y=0;y<42;y++){let f=.45*au(y/42),p=y*2.4;h(13,6422527,f*It(p),f*.68*Mt(p),.13*Mt(13*p),.009+.008*(.5+.5*Mt(y*18)),void 0,void 0,6,4)}let g=e.finish();return g.setAttribute("pigment",new at(t,3)),g}var UM=`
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
 else if(m==12){float s=smoothstep(0.,.898,u);p.x+=s*(.062*sin(t*1.5+p.z*4.+u*1.8)+.014*cos(beat+12.*p.x+3.*u));p.y+=.026*s*sin(beat+p.x*5.);}
 else if(m==13){p.y+=.078*sin(beat+17.*p.z);p.x+=.052*cos(beat+8.*p.y);}
 else if(kind==12)p.y*=1.+.043*cos(beat);
 N=normalMatrix*normalLocal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,NM=`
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
 float diffuse=max(0.,dot(n,normalize(vec3(-.4,.81,.62))));
 float spec=pow(max(0.,dot(n,normalize(vec3(-.23,.55,.87)))),19.);
 float rim=pow(1.-min(1.,n.z),3.);
 if(m!=2)c=c*(.673+.42*diffuse)+.222*spec+rim*vec3(.067,.14,.153);
 c+=max(0.,n.y)*.088*pow(1.-min(1.,abs(sin(21.*q.x+t)+sin(29.*q.y-.7*t))),4.);
 c*=vec3(daylight,daylight*.8+.2,daylight*.48+.52);
 gl_FragColor=vec4(c,1.);
}`;function lu(n,e,t,i){let s=n.k;Ed.has(s)||Ed.set(s,DM(s));let r={buried:{value:0},ink:{value:0},shell:{value:0},beat:{value:0},t:e,kind:{value:s},bank:{value:0},daylight:t,seed:{value:n.seed},glow:i},o=new et({vertexShader:UM,fragmentShader:NM,uniforms:r,side:Et,transparent:s===17,depthWrite:s!==17});o.forceSinglePass=!0;let a=new ht(Ed.get(s),o);return{obj:a,pose(c,l,u,h,d,m,g,y){a.position.set(c,900-l,u),a.rotation.set(s<11?g*It(h):s===15?-1.06:s===16?.24:0,-h,-d,"YZX"),a.scale.setScalar(n.L*(1+u*55e-5)),r.beat.value=m,r.bank.value=g,s===14&&(r.shell.value=Bl.smoothstep(-It(h),-.43,.43)),a.renderOrder=600+Math.round(u)}}}var FM=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0");function p0(n,e,t,i){if(!n?.life)return null;let s=n.life,r=s.now;if(i){let y=i==="hunter";return{k:y?18:19,common:y?"\u84DD\u80CC\u91D1\u5C3E\u730E\u9C7C":"\u94F6\u9CDE\u5C0F\u9C7C\u7FA4",latin:"\u73CA\u745A\u6D45\u6E7E \xB7 \u6A21\u62DF\u79CD\u7FA4",code:y?"\u6355\u98DF\u8005":"\u9975\u9C7C\u7FA4",seed:y?.8:.4,now:r,stage:"\u7901\u95F4\u98DF\u7269\u7F51",young:!1}}let o=t?.type==="young"?s.young.find(y=>y.id===t.id):null,a=o||e;if(!a||t&&!o)return null;let c=a.k,l=o||s.fish[a.id],[u,h]=c>=9?cu[c-9]:At[c],d=l?.uid??a.id,m=o||s.archive?.find(y=>y.id===d),g;if(l){let{born:y,mature:f,elder:p,end:w,sex:v,generation:x,marking:M,genes:S}=l;g={born:y,mature:f,elder:p,end:w,sex:v,generation:x,marking:M,grown:m?.grown,genes:S?{...S}:void 0}}return{k:c,common:u,latin:h,code:FM(d),id:d,now:r,seed:l?.marking??a.seed,stage:l?lr(l,r):c===17?"\u5355\u4F53\u653E\u5927\u793A\u610F":"\u6D45\u6E7E\u5E38\u9A7B",young:!!m,profile:g}}function Da(n,e){let t=n.profile,i=n.young&&e==="early",s=n.young&&e==="adult",r=i?t.born:s?t.mature:n.now,o=new Date((r+28800)*1e3).toISOString().slice(0,10).replaceAll("-","."),a=i?"\u521D\u751F\u7559\u5F71":s?"\u6210\u5E74\u793A\u610F":n.stage,c=t?["\u7B2C "+t.generation+" \u4EE3",t.sex,a].join(" \xB7 "):a;return{moment:r,date:o,tag:c,stage:a}}function kM(n,e){let t=fo({value:1},8),i=e===18?[[0,0,49,.036]]:[[-35,19,13.3,-.06],[-5,26,11.1,.085],[19,14,13.7,.18],[-21,1,14.4,.07],[10,-8,12.6,.05],[-39,-18,10,.071],[-14,-24,12,.09],[36,-2,12.3,.12]];return i.forEach(([s,r,o,a],c)=>{t.coords.setXYZW(c,s,900-r,o,a),t.swim.setXYZW(c,.123,c*2.18+.49,e===18?1:0,.081)}),t.mesh.instanceCount=i.length,t.school.scale.setScalar(.01),n.add(t.school),{obj:t.school,ext:1.164}}function OM(n,e,t){let{k:i,profile:s,seed:r}=e,{moment:o}=Da(e,t),a={value:1.54},c={value:1},l=e.young?Si(s,o):1,u={k:i,seed:r,L:1,genes:s?.genes,marking:r,growing:l<1},h=i<8?Ss(u,a,c):i===8?ou(u,a,c):lu(u,a,c,{value:1}),{obj:d}=h;if(h.pose(0,900,124,0,0,i===9?1.51:.21+.24*r,i===9?.56:i===10?1.21:0,.08),i<8){rr(h,s,o);let p=d.material.uniforms;u.growing&&(p.fingerling.value=l),e.young&&(p.youth.value=Math.max(0,Math.min(1,(1-cr(s,o))/.77)))}else i===15?d.rotation.set(-.12,.11,-.24):i===10?d.rotation.set(1.4,.19,.056):i===9?d.rotation.set(.891,.083,.02):i===13?d.rotation.set(.28,-.16,.027):i===12&&d.rotation.set(.16,-.08,.019);d.position.set(0,0,0),d.scale.setScalar(1),n.add(d),d.updateMatrixWorld(),d.geometry.computeBoundingBox();let m=d.geometry.boundingBox.clone().applyMatrix4(d.matrixWorld),g=m.getCenter(new W),y=m.getSize(new W);d.position.sub(g);let f=Math.max(y.x,y.y)*1.18;return{obj:d,ext:f}}function m0(n,e,t,i=1536){let s=Math.min(i,n.capabilities.maxTextureSize),r=new li,{obj:o,ext:a}=e.k>=18?kM(r,e.k):OM(r,e,t),c=new Zn(-a/2,a/2,a/2,-a/2,.01,10);c.position.z=4;let l=new wn(s,s,{samples:0}),u=n.getRenderTarget(),h=n.getClearColor(new Qe),d=n.getClearAlpha();try{let m=new Uint8Array(s*s*4);n.setRenderTarget(l),n.setClearColor(0,0),n.render(r,c),n.readRenderTargetPixels(l,0,0,s,s,m);let g=s,y=0,f=s,p=0;for(let M=0;M<s;M++)for(let S=0;S<s;S++){let E=(M*s+S)*4;m[E+3]<5||(g=Math.min(S,g),y=Math.max(S,y),f=Math.min(M,f),p=Math.max(M,p))}if(y<=g||p<=f)throw Error("No visible specimen");let w=y-g+7,v=p-f+7,x=new Uint8ClampedArray(w*v*4);for(let M=f;M<=p;M++){let S=4*(M*s+g);x.set(m.subarray(S,S+4*(w-6)),4*((p-M+3)*w+3))}return{rgba:x,w,h:v}}finally{r.remove(o),o.material.dispose(),e.k>=18&&o.geometry.dispose(),n.setRenderTarget(u),n.setClearColor(h,d),l.dispose()}}var So=[{label:"\u82B1\u9752",paper:"#f6efd9",key:"#183c47",tide:"#527f81",sun:"#db6942",rim:"#b58b4d",seal:"#b73e29",black:[12,36,46],middle:[19,93,108],wash:[61,145,137],accent:[202,112,33]},{label:"\u6731\u7802",paper:"#faf0db",key:"#562f31",tide:"#b4543b",sun:"#c79048",rim:"#a8684b",seal:"#ab3924",black:[49,28,38],middle:[152,41,40],wash:[227,95,45],accent:[48,90,104]},{label:"\u6708\u767D",paper:"#0d2d42",key:"#faebbd",tide:"#83d2cd",sun:"#76c2b6",rim:"#daba77",seal:"#d26144",black:[206,234,220],middle:[99,199,197],wash:[36,114,151],accent:[247,191,91]}],{min:fu,max:g0,abs:uu,floor:x0,cos:bo,sin:du,PI:Rd}=Math,hu=2*Rd;function y0(n){let e=n+4915>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var Hn=n=>g0(0,fu(1,n));function v0(n,e,t){let{rgba:i,w:s,h:r}=n,o=So[e],a=e===2,c=new Float32Array(s*r),l=y0(t*171+1021),u=new Uint8ClampedArray(i.length),h=t===8||t===17;for(let m=0;m<c.length;m++){let g=m*4,y=i[g+3];y<4||(c[m]=Hn((.22*i[g]+.63*i[g+1]+.15*i[g+2])/y))}let d=s*4;for(let m=2;m<r-2;m++){let g=0;for(let y=2;y<s-2;y++){let f=m*s+y,p=f*4,w=i[p+3];if(w<4)continue;let v=i[p]/w,x=i[p+1]/w,M=i[p+2]/w,S=c[f],E=.25*(c[f+1]+c[f-1]+c[f+s]+c[f-s]),R=.25*(c[f+2]+c[f-2]+c[f+s*2]+c[f-s*2]),b=uu(c[f+1]-c[f-1])+uu(c[f+s]-c[f-s]),_=Hn((uu(S-E)+uu(S-R)*.7)*2.34+.63*b),C=(5*y+2*m+x0(12*S))%33/33,T=C<.13?.13:C<.27?-.06:0,P=1-(S+(S-E)*1.61+(S-R)*.94),L=g0(v,x,M)-fu(v,x,M),U=i[p-8-d+3]||w,F=Hn((i[p-8-d]-i[p-8-d+2])/U*1.56-.15);e===1&&(F=Hn((M-v)*1.87-.18)),h&&(F=Hn(.16+_*.72));let N=Hn((S-.18)*1.68),O=Hn((S-.52)*2.26),V=l(),Y=l();g=.75*g+.25*(V-.48);let Z=(V-.5)*.25+g*.39+T*(.07+Hn(1-4*_)),ne=Hn((h?.47:.049)+.94*P+.54*L+.63*_+Z+(a?.13:0)),ie=Hn((w-fu(i[p+7],i[p-1],i[p+d+3],i[p-d+3]))/155),Se=Hn(.113+.97*ne+.3*ie)*(Y<.037&&V>.57?.16:.984);u[p+3]=255*Se*(h?BM(w):Hn(w/220));for(let le=0;le<3;le++){let z=o.black[le]*(1-N)+o.middle[le]*N,q=z+(o.wash[le]-z)*O,te=q+(o.accent[le]-q)*F*(.47+.49*S);a&&t===8&&(te+=(o.black[le]-te)*(.34+.38*S));let ge=Hn(ie*.58+.85*_);u[p+le]=te*(1-ge)+o.black[le]*ge+Z*29}}}return{rgba:u,w:s,h:r}}var BM=n=>Math.min(1,Math.sqrt(n/115)),Ad='"STKaiti","Kaiti SC","KaiTi","Songti SC","Songti TC","Noto Serif CJK SC",serif',Cd='"Songti SC","STSong","SimSun","Noto Serif CJK SC",serif';function _0(n,e,t,i,s=2){let r=So[i],o=i===2,a=y0(x0(e.seed*7907)+e.k*71),{date:c,tag:l}=Da(e,t),u=r.key,h=T=>T*(2*a()-1),d=(T,P,L,U)=>{n.beginPath(),n.arc(T,P,L,0,hu),n.fillStyle=U,n.fill()},m=(T,P)=>{n.strokeStyle=T,n.lineWidth=P,n.stroke()},g=(T,P,L,U,F,N="left")=>{n.textAlign=N,n.textBaseline="middle",n.font=U,n.fillStyle=F,n.fillText(T,P,L)};n.save(),n.scale(s,s),n.fillStyle=r.paper,n.fillRect(0,0,1080,720);let y=n.createRadialGradient(432,263,83,523,331,649);y.addColorStop(0,o?"#47b39b22":"#fffbe886"),y.addColorStop(.7,o?"#104f660d":"#ffeaca07"),y.addColorStop(1,o?"#021b3470":"#af74371f"),n.fillStyle=y,n.fillRect(0,0,1080,720);let f=688,p=295,w=179;n.save(),n.beginPath();for(let T=0;T<583;T++){let P=T*hu/582,L=w+.56*h(1)+.43*bo(17*P);n.lineTo(f+bo(P)*L,p+du(P)*L)}n.closePath(),n.clip();let v=n.createLinearGradient(0,p-w,0,p+w);v.addColorStop(0,r.sun+(o?"99":"ab")),v.addColorStop(.58,r.sun+(o?"39":"55")),v.addColorStop(1,r.sun+"04"),n.fillStyle=v,n.fillRect(f-w-3,p-w-3,w*2+6,w*2+6);for(let T=0;T<1936;T++){let P=f+h(w),L=p+h(w);n.fillStyle=a()<.73?r.paper+"43":r.seal+"17",n.fillRect(P,L,1+a()**4*24,h(.91))}for(let T=0;T<19;T++){let P=f+h(w),L=p-w*.82+1.6*w*a();n.beginPath(),n.ellipse(P,L,25+89*a(),.27+a()*1.7,-.035,0,hu),n.fillStyle=r.paper+"b3",n.fill()}n.restore(),n.save();let x=n.createLinearGradient(43,0,1035,0);for(let[T,P]of[[0,"00"],[.12,"58"],[.48,"18"],[.81,"43"],[1,"00"]])x.addColorStop(T,r.tide+P);for(let T=0;T<26;T++){n.beginPath();for(let P=0;P<=128;P++){let L=P/128,U=48+980*L,F=489+T*3.3+19*du(.013*U+T*.082)+7.6*bo(.0251*U-T*.039)+bo(U*.046)*2.6;n.lineTo(U,F)}n.strokeStyle=x,n.lineWidth=T%4===0?1.13:.6,n.stroke()}n.restore();for(let T=0;T<460;T++){let P=a()*hu,L=110+273*a(),U=530+1.16*bo(P)*L,F=342+.64*du(P)*L;d(U,F,.18+1.97*a()**3,r.rim+(a()>.46?"8c":"47"))}for(let T=0;T<3;T++){let P=213+71*T,L=173-19*T;n.beginPath(),n.moveTo(P-68,L),n.bezierCurveTo(P-54,L+3,P-7,L-4,P+8,L-2),n.bezierCurveTo(P+24,L-1,P+46,L-7,P+75,L-5),m(r.rim+"59",.91)}n.strokeStyle=r.rim+"85",n.lineWidth=.83,n.strokeRect(28,28,1024,664),n.strokeStyle=r.rim+"5d",n.lineWidth=.46,n.strokeRect(32,32,1016,656);for(let[T,P]of[[32,32],[1048,32],[1048,688],[32,688]])n.beginPath(),n.moveTo(T,P),n.lineTo(T+(T<50?25:-25),P),n.moveTo(T,P),n.lineTo(T,P+(P<50?25:-25)),m(r.rim,2);n.save(),n.translate(84,82),n.beginPath(),n.arc(0,0,15.5,.27*Rd,2.05*Rd),m(u,2.4);for(let T=0;T<3;T++)n.beginPath(),n.moveTo(-15+T*2,-1+T*6),n.bezierCurveTo(-3,5+T*5,-3,-12+T*5,7,-5+T*5),n.lineTo(15,1+T*5),m(u,1.89);n.restore(),g("\u6E38 \u5149    \xB7    \u73CA \u745A \u6D45 \u6E7E",117,82,"600 18px "+Cd,u);let M=[...e.common],S=M.length,E=S>=6?52:58,R=956,b=107;M.forEach((T,P)=>g(T,R+h(.9),b+E*P,"bold "+(E-9)+"px "+Ad,u,"center"));let _=b+E*(S-1)+46;n.save(),n.translate(R,_),n.rotate(-.039),n.beginPath(),n.roundRect(-21,-1,42,67,3.2),n.fillStyle=r.seal,n.fill(),n.strokeStyle=r.seal,n.lineWidth=1.7,n.strokeRect(-23.7,-3.69,47.4,72);let C=o?"#ffe1ae":"#ffedc7";g("\u6816",0,16,"bold 29px "+Ad,C,"center"),g("\u5C9B",0,47,"bold 29px "+Ad,C,"center");for(let T=0;T<283;T++)n.fillStyle=(a()<.41?r.paper:r.seal)+"a8",n.fillRect(h(21),66*a(),a()*1.81,a()*1.74);n.restore(),n.beginPath(),n.moveTo(67,600),n.lineTo(1014,600),m(r.rim+"9d",.72),g(e.latin,68,638,e.k>=18?"23px "+Cd:'italic 27px Georgia,"Times New Roman",serif',u),g(e.code+"    "+l,624,637,"18px "+Cd,u,"center"),g(c,1012,637,"21px Georgia,serif",u,"right");for(let T=0;T<12438;T++){let P=a()*1080,L=a()*720;n.fillStyle=(a()<.52?r.rim:r.key)+(a()<.9?"12":"18"),n.fillRect(P,L,.38+5.61*a()**7,.25+.81*a())}n.restore()}var Mo=-.041,Ua=510,Na=336;function b0(n,e){let t=bo(Mo),i=du(Mo),s=2*((n-Ua)*t+(e-Na)*i);return[n-t*s,e-i*s]}function M0(n){let e=fu(725/n.w,452/n.h),t=e*n.w,i=e*n.h;return{x:Ua-t/2,y:Na-i/2,w:t,h:i}}function S0(n,e,t){let{PI:i,sin:s,cos:r}=Math,o=i*2,a=e.key,c=e.tide,l=e.rim,u=e.paper,h=t*77131+401>>>0;function d(){return h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296}function m(f,p,w,v){n.beginPath(),n.arc(f,p,w,0,o),n.fillStyle=v,n.fill()}function g(f,p){n.lineWidth=f,n.strokeStyle=p,n.stroke()}function y(f,p,w,v,x=!1){let M=w/145;n.save(),n.translate(f,p),n.rotate(v),n.scale(M,M);let S=()=>{n.beginPath(),n.moveTo(95,25),n.bezierCurveTo(100,6,148,12,144,-31),n.bezierCurveTo(135,-117,27,-168,-57,-131),n.bezierCurveTo(-162,-88,-182,62,-78,128),n.bezierCurveTo(12,181,136,134,138,54),n.bezierCurveTo(140,29,99,48,95,25),n.closePath()};S();let E=n.createRadialGradient(-35,-22,0,0,0,155);for(let[T,P]of[[0,c+"12"],[.36,c+"29"],[.81,c+"6d"],[.93,a+"d5"],[.952,c+"85"],[.996,a+"9c"]])E.addColorStop(T,P);n.fillStyle=E,n.fill(),g(2.1,a+"df"),n.save(),n.clip();for(let T=0;T<8;T++){let P=1-T*.014;n.save(),n.translate(3*d(),-2*d()),n.scale(P,P),S(),g(T===1?2.6:.82,(T%2?u:a)+"ac"),n.restore()}let R=59,b=14;for(let T=0;T<(x?35:85);T++){let P=.23+(T+d())/(x?35:85)*(o-.43),L=148*r(P),U=148*s(P),F=(R+L)*.5+16*s(3*P)+d()*8,N=(b+U)*.5-17*r(P)+16*d();if(n.beginPath(),n.moveTo(R,b),n.bezierCurveTo(R+29*r(P),b+32*s(P),F,N,L,U),g(.47+d()**4*2,a+(T%4?"7d":"dc")),!x){let O=148*r(P+.07+d()*.14),V=148*s(P+.07+d()*.14);n.beginPath(),n.moveTo((F+L)/2,(N+U)/2),n.quadraticCurveTo((F+O)*.57,(N+V)*.57,O,V),g(.59,a+"73")}}for(let T=0;T<(x?130:1213);T++){let P=d()*o,L=148*(1-d()**2),U=2.57*d()**3+.29;m(L*r(P),L*s(P),U,(T%7===0?l:T%3?u:a)+(T%7?"b3":"ea"))}for(let T=0;T<13;T++){let P=d()*o,L=93*d(),U=2+d()**2*16;m(L*r(P)-12,L*s(P),U,c+"71"),g(.76,a+"a4"),m(L*r(P)-13-U*.28,L*s(P)-U*.4,U*.34,u+"cb")}m(R,b,26,a+"72"),g(1.2,a+"bf"),m(R,b,21,u+"b3"),m(R+1,b-1,15.3,l+"f7"),g(1.31,a+"c4"),m(R+2,b,7,a+"e5"),m(R-2,b-6,4.6,u+"d8"),n.beginPath(),n.ellipse(-48,-72,70,33,-.73,i+.29,1.92*i),g(2.9,u+"cb"),n.restore();let _=x?184:265,C=T=>[78+_*T,23+50*T+s(T*6.39)*(9+62*T)+T*T*4+13*s(T*3.4),6.4*(1-T**.83)+.32];n.beginPath();for(let T=0;T<=150;T++){let[P,L,U]=C(T/150);n.lineTo(P,L-U)}for(let T=150;T>=0;T--){let[P,L,U]=C(T/150);n.lineTo(P,L+U)}n.closePath(),n.fillStyle=c+"d9",n.fill(),g(.93,a);for(let T=0;T<125;T++){let[P,L,U]=C(T/125);n.beginPath(),n.moveTo(P,L-U),n.lineTo(P-1.1,L+U),g(.73,T%2?a:u)}n.beginPath(),n.moveTo(97,23),n.bezierCurveTo(121,2,160,39,181,-15),n.bezierCurveTo(207,-73,241,-13,282,-63),g(1.2,a+"dd"),n.restore()}n.save(),n.scale(n.canvas.width/720,n.canvas.height/448),n.lineCap="round",n.lineJoin="round";for(let f=0;f<256;f++){let p=f*o/256,w=d()*39,v=d()*o,x=1.7+d()**4*5.2,M=342+290*r(p)+w*r(v),S=224+179*s(p*2-.44)*(.6+.3*d())+w*s(v);m(M,S,x*2.3,c+"10"),m(M,S,x*.57,(f%4?c:l)+(f%3?"b8":"82"))}y(513,93,50,-.57,!0),y(107,329,32,.42,!0),y(572,341,21,.75,!0),y(263,210,181,-.13),n.restore()}var En=n=>document.getElementById(n),mu=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t},hr=2160,dr=1440;function Pd(){return mu(hr,dr).getContext("2d")}function zM(){let n=mu(312,312).getContext("2d"),e=n.createRadialGradient(156,156,35,156,156,156);for(let[s,r]of[[0,.99],[.38,.91],[.67,.57],[.9,.16],[1,0]])e.addColorStop(s,"rgba(0,0,0,"+r+")");n.fillStyle=e,n.fillRect(0,0,312,312);let t=n.getImageData(0,0,312,312),i=177;for(let s=3;s<t.data.length;s+=4)i=Math.imul(i,1664525)+1013904223>>>0,t.data[s]*=.36+.64*i/4294967296;return n.putImageData(t,0,0),n.canvas}var pu=(n,e)=>En(n).onclick=e;function w0(n){let e=En("rubbing"),t=En("inkPaper"),i=t.getContext("2d"),s=En("handPrint"),r=En("inkSave"),o=En("inkNotice"),a=null,c=null,l="now",u=!1,h=0,d=!1,m=null,g=null,y=null,f=-1,p=[0,0],w=!1,v=0,x=0;function M(){if(a.k===17){let F=mu(1440,896);return S0(F.getContext("2d"),So[h],a.seed),F}let T=v0(c,h,a.k),P=mu(T.w,T.h),L=P.getContext("2d"),U=L.createImageData(T.w,T.h);return U.data.set(T.rgba),L.putImageData(U,0,0),P}function S(){if(!a||!c||!m)return;let T=m,P=M(),L=M0(c);T.clearRect(0,0,hr,dr),T.save(),T.scale(2,2),T.translate(L.x+L.w*.5,L.y+L.h*.5),T.rotate(Mo),u&&T.scale(-1,1),T.imageSmoothingQuality="high",T.globalAlpha=.064,T.drawImage(P,-L.w*.5+1.68,-L.h*.5+.6,L.w,L.h),T.globalAlpha=.99,T.drawImage(P,-L.w*.5,-L.h*.5,L.w,L.h),T.restore(),P.width=P.height=1}function E(){w=!1,!(!c||!a||!m)&&(d?g&&(i.globalCompositeOperation="copy",i.drawImage(m.canvas,0,0),i.globalCompositeOperation="destination-in",i.save(),u&&(i.translate(2*Ua,2*Na),i.rotate(Mo),i.scale(-1,1),i.rotate(-Mo),i.translate(-2*Ua,-2*Na)),i.drawImage(g.canvas,0,0),i.restore(),i.globalCompositeOperation="destination-over",i.globalAlpha=.062,i.drawImage(m.canvas,0,0),i.globalAlpha=1):i.drawImage(m.canvas,0,0),i.globalCompositeOperation="destination-over",i.drawImage(R.canvas,0,0),i.globalCompositeOperation="source-over")}let R=null;function b(T=!1){if(a)try{(T||!c)&&(c=a.k===17?{w:1440,h:896,rgba:new Uint8ClampedArray(0)}:m0(n,a,l)),_(),m||(m=Pd()),R||(R=Pd()),_0(R,a,l,h),S(),i.clearRect(0,0,hr,dr),E(),r.disabled=!1,o.textContent=d?"\u5728\u7EB8\u4E0A\u6765\u56DE\u8F7B\u64E6\uFF0C\u91CD\u53E0\u5904\u7740\u8272\u66F4\u6DF1\u3002":"\u53EF\u76F4\u63A5\u4FDD\u5B58\uFF0C\u4E5F\u53EF\u4EE5\u4EB2\u624B\u62D3\u4E00\u5F20\u3002"}catch(P){o.textContent="\u8FD9\u5F20\u62D3\u7247\u672A\u80FD\u663E\u5F71\uFF0C\u8BF7\u5173\u95ED\u540E\u91CD\u8BD5\u3002",r.disabled=!0,console.warn("Cannot prepare print",P)}}function _(){let T=En("inkColors").children;Array.from(T).forEach((L,U)=>L.setAttribute("aria-pressed",String(U===h)));let P=En("inkAge").children;Array.from(P).forEach(L=>L.setAttribute("aria-pressed",String(L.dataset.view===l))),En("flipPrint").setAttribute("aria-pressed",String(u)),En("inkAge").hidden=!a?.young,s.textContent=d?"\u4E00\u952E\u62D3\u6EE1":"\u4EB2\u624B\u62D3",s.setAttribute("aria-pressed",String(d)),t.classList.toggle("dry",d)}So.forEach((T,P)=>{let L=document.createElement("button"),U=document.createElement("i");U.style.backgroundColor=["#2998a3","#cc5134","#e2edca"][P],L.append(U,T.label),L.onclick=()=>{h!==P&&(h=P,b())},En("inkColors").append(L)});for(let T of Array.from(En("inkAge").children))T.onclick=()=>{l!==T.dataset.view&&(l=T.dataset.view,d=!1,b(!0))};pu("flipPrint",()=>{u=!u,f=-1,b()}),pu("handPrint",()=>{d=!d,d&&(g||(g=Pd()),g.clearRect(0,0,hr,dr),y??=zM(),x=0),_(),i.clearRect(0,0,hr,dr),E(),o.textContent=d?"\u5728\u7EB8\u4E0A\u6765\u56DE\u8F7B\u64E6\uFF0C\u91CD\u53E0\u5904\u7740\u8272\u66F4\u6DF1\u3002":"\u6574\u5F20\u62D3\u7247\u5DF2\u663E\u5F71\u3002"});let C=(T,P=!1)=>{if(!d||!g||!y||f!==T.pointerId)return;let L=t.getBoundingClientRect(),U=(T.clientX-L.x)*(hr/2)/L.width,F=(T.clientY-L.y)*(dr/2)/L.height,[N,O]=u?b0(U,F):[U,F],V=2*N,Y=2*O,Z=T.pointerType==="pen"?86+163*T.pressure:T.pointerType==="touch"?192:146,[ne,ie]=P?[V,Y]:p,Se=Math.max(1,Math.min(75,Math.ceil(Math.hypot(V-ne,Y-ie)/23)));for(let le=1;le<=Se;le++){let z=Z*(1+.046*Math.cos(.371*x++)),q=le/Se;g.drawImage(y,ne+(V-ne)*q-z,ie+(Y-ie)*q-z,2*z,2*z)}p=[V,Y],w||(w=!0,v=requestAnimationFrame(E))};return t.onpointerdown=T=>{!d||f!==-1||T.button!==0||(f=T.pointerId,t.setPointerCapture(f),C(T,!0))},t.onpointermove=T=>C(T),t.onpointerup=t.onpointercancel=t.onlostpointercapture=T=>{f===T.pointerId&&(f=-1)},pu("inkSave",()=>{if(!a||r.disabled)return;let T=a,{date:P,stage:L}=Da(T,l),U=["\u6E38\u5149",T.common,T.code,L,So[h].label,P].join("-");w&&(cancelAnimationFrame(v),E()),r.disabled=!0,o.textContent="\u6B63\u5728\u88C5\u88F1\u2026",t.toBlob(F=>{if(a===T&&(r.disabled=!1),!F){a===T&&(o.textContent="\u672A\u80FD\u751F\u6210\u62D3\u7247\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002");return}let N=document.createElement("a");N.href=URL.createObjectURL(F),N.download=U+".png",document.body.append(N),N.click(),N.remove(),setTimeout(()=>URL.revokeObjectURL(N.href),6e4),a===T&&(o.textContent="\u5DF2\u751F\u6210 2160 \xD7 1440 \u50CF\u7D20\u7684\u62D3\u7247\u3002")},"image/png")}),pu("inkClose",()=>e.close()),e.onclose=()=>{if(!e.open){cancelAnimationFrame(v),f=-1,c=a=null,w=d=!1;for(let T of[g,m,R])T&&(T.canvas.width=T.canvas.height=1);g=m=R=null,y=null,t.width=t.height=1}},{open(T,P,L,U){e.open||(a=p0(T,P,L,U),a&&(c=null,d=u=!1,l="now",r.disabled=!0,t.width=hr,t.height=dr,En("inkTitle").textContent="\u6D45\u6E7E\u62D3\u5370",En("inkSubject").textContent=a.common+"\u3000"+a.code,t.setAttribute("aria-label",a.common+"\u7684\u62D3\u7247"),o.textContent="\u6B63\u5728\u53D6\u5F62\u2026",_(),e.showModal(),v=requestAnimationFrame(()=>{e.open&&b(!0)})))}}}function T0(n){let e=new Map,t=240,i=132,s=new Uint8Array(t*i*4),r=new li,o=new Zn(-.64,.64,.352,-.352,.1,2500);o.position.z=1500;let a=document.createElement("canvas");a.width=t,a.height=i;let c=a.getContext("2d"),l=c.createImageData(t,i);return(u,h,d=!1,m=u.genes,g)=>{let y=d&&g!=null&&u.grown>u.born&&u.mature>u.grown,f=y?Si(u,g):1,p=y?Math.min(1,Math.max(0,(1-cr(u,g))/.77)):d?.74:0,w=f<1,v=[u.k,u.uid??u.id,h,Math.round(400*p),Math.round(400*f),m?.hue,m?.density,m?.build,m?.rare].join("/");if(e.has(v))return e.get(v);let x=new wn(t,i,{samples:2}),M=Ss({k:u.k,L:1,seed:h,marking:h,genes:m,growing:w},{value:1.1},{value:1}),S=n.getRenderTarget(),E=n.getClearColor(new Qe),R=n.getClearAlpha();try{M.pose(0,900,127,0,0,.32,0,.23),M.obj.material.uniforms.youth.value=p,w&&(M.obj.material.uniforms.fingerling.value=f),M.obj.position.y=u.k===3?-.08:0,M.obj.scale.setScalar((u.k===3?.88:1.04)/(1+.18*Math.max(0,(m?.build??.5)-.5))),r.add(M.obj),n.setRenderTarget(x),n.setClearColor(0,0),n.render(r,o),n.readRenderTargetPixels(x,0,0,t,i,s);for(let _=0;_<i;_++)l.data.set(s.subarray(4*t*_,4*t*(_+1)),(i-1-_)*t*4);c.putImageData(l,0,0);let b=a.toDataURL();return e.size>=64&&e.delete(e.keys().next().value),e.set(v,b),b}finally{r.remove(M.obj),M.obj.material.dispose(),n.setRenderTarget(S),n.setClearColor(E,R),x.dispose()}}}var{sin:E0,cos:A0,max:C0,min:gu,hypot:ME}=Math,xu=18,R0=[18,29,48],VM=[1,3,5,14,16,17,37,53];function yu(n,e,t){return t===2||t===1&&e<29||t===0&&(n.k<=7?VM.includes(n.id):[93,96,97,98,99,100,101,102,104,106].includes(n.id))}function P0(n,e,t){let i=C0(0,(t-n.start)/15),s=e*2.39996+n.serial*1.07,r=Math.sqrt(e+.9)*(4.4+gu(i,5)*2.1),o=gu(1567,C0(33,n.x+A0(s)*r+E0(i*.66+e)*gu(17,i))),a=gu(743,n.y-14+i*(6.3+e%5*.57))+E0(s)*r*.64;return{x:o,y:a,z:96+38*A0(s*3.1)}}function I0(n,e,t){let i=new Ft,s=500,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new qt(r,3).setUsage(Ks),c=new qt(o,3).setUsage(Ks);i.setAttribute("position",a),i.setAttribute("stylePt",c);let l=new et({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{px:t},vertexShader:`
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
 }`}),u=new Yi(i,l);return u.frustumCulled=!1,u.renderOrder=2100,n.add(u),(h,d,m,g,y)=>{let f=0,p=(v,x,M,S,E)=>{f>=s||(a.setXYZ(f,v,900-x,366),c.setXYZ(f++,M,S,E))},w=h/15;for(let v of d){let x=Math.max(0,(h-v.start)/15);if(!(h>=v.expires)){if(v.type==="feed")for(let M=0;M<xu;M++){let S=v.bites.find(b=>b.i===M);if(S&&h>=S.at)continue;let{x:E,y:R}=P0(v,M,h);p(E,R,5+M%4,1,Math.min(1,(v.expires-h)/18))}else if(x<1.6)for(let M=0;M<3;M++){let S=(x-.185*M)/1.13;S>=0&&S<1&&p(v.x,v.y,16+168*S,2,.65*(1-S))}if(v.type==="tap"&&x<3.36)for(let M=0;M<(y?28:63);M++){let S=M*2.39996,E=(1-Math.exp(-x*2.9))*(37+89*(M%13)/13);p(v.x+E*Math.cos(S),v.y+E*Math.sin(S)-x*9,12+18*(M%7)/7,0,(.35+e.value)*Math.max(0,1-x*.3))}}}e.value>.01&&m.forEach(({obj:v},x)=>{if(!v.visible)return;let M=g[x].k;if(M===17)for(let S=0;S<(y?29:70);S++){let E=S*2.4+w*.03,R=12+Math.sqrt(S)*11;p(v.position.x+R*Math.cos(E)+12*Math.sin(w+S),900-v.position.y+.58*R*Math.sin(E),10+S%23,0,e.value*(.56+.42*Math.sin(w*1.74+S)))}else if((M<5||M===9||M===10)&&(!y||M>4))for(let S=0;S<8;S++){let E=(w*.56+S*.125)%1,R=v.scale.x*(.34+.6*E);p(v.position.x-R*Math.cos(v.rotation.y),900-v.position.y+Math.sin(S*2.4+w)*E*26,9+S%7,0,e.value*.68*(1-E))}}),i.setDrawRange(0,f),u.visible=f>0,f&&(c.needsUpdate=!0,a.needsUpdate=!0)}}function L0(n,e,t){let s=new On(1,1),r=new Tn(new Float32Array(52),1);s.setAttribute("strength",r);let o=new qi(s,new et({transparent:!0,depthWrite:!1,uniforms:{daylight:t},vertexShader:`attribute float strength;varying vec2 v;varying float alpha;
 void main(){v=uv;alpha=strength;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;varying float alpha;uniform float daylight;
 void main(){vec2 d=2.*v-1.;float k=max(0.,1.-dot(d,d));gl_FragColor=vec4(.003,.048,.09,alpha*k*k*daylight);}`}),52);o.frustumCulled=!1,o.renderOrder=-50,n.add(o);let a=new ut;return(c,l,u)=>{let h=0;c.forEach(({obj:d},m)=>{let g=l[m].k;if(!d.visible||g===8||g===11||g===13||g===17||h>=52)return;let{x:y,y:f,z:p}=d.position,w=d.scale.x;if(g>=12)a.makeScale(w*1.44,w*(g===15?.69:.44),1).setPosition(y,f-w*(g===15?.063:.212),-578),r.setX(h,.58);else{if(u===0&&g<9||u===1&&g>=5&&g<8)return;let v=Math.min(207,Math.max(39,114-.33*p)),x=Math.max(0,f-v),M=Math.min(1,x/600),S=y+(y-527)*22e-5*x;if(S<400||S>1260||x>692)return;let E=Math.max(0,Math.min(1,(S-400)/200,(1260-S)/200)),R=w*(1.44+.93*M);a.makeScale(R*(.55+.45*Math.abs(Math.cos(d.rotation.y))),w*((g===10?.76:.31)+.43*M),1),a.setPosition(S,Math.min(v,f-w*.14),-579),r.setX(h,E*(.29-.225*M))}o.setMatrixAt(h++,a)}),o.count=h,o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0}}var Ci=null;function D0(n){try{Ci??=new AudioContext,Ci.state==="suspended"&&Ci.resume().catch(()=>{});let e=Ci.createBufferSource(),t=Ci.sampleRate,i=Ci.createBuffer(1,Math.ceil(t*.32),t),s=i.getChannelData(0),r=1+Math.random()*.036-.018,o=0;for(let a=0;a<s.length;a++){let c=a/t,l=c*6.2831853*r,u=Math.random()*2-1,h=.29*Math.sin(l*932)*Math.exp(-26*c)+.104*Math.sin(l*1666)*Math.exp(-36*c)+.045*Math.sin(l*2827)*Math.exp(-59*c),d=.183*Math.sin(l*294)*Math.exp(-45*c)+.177*Math.sin(l*513)*Math.exp(-25*c);s[a]=(h+d+.124*(u-o)*Math.exp(-325*c))*Math.min(1,c*2900),o=u}if(e.buffer=i,Ci.createStereoPanner){let a=Ci.createStereoPanner();a.pan.value=Math.max(-.67,Math.min(.67,n)),e.connect(a),a.connect(Ci.destination)}else e.connect(Ci.destination);return e.start(),!0}catch{return!1}}function U0(n){let e=u=>document.getElementById(u),t=e("linkStats"),i=e("settings"),s=(u,h)=>{let d=e("link"+u);d.textContent!==h&&(d.textContent=h)},r=0,o=null,a=u=>Math.round(u)+" \u6BEB\u79D2";async function c(){let u=new AbortController;o=u;let h=performance.now(),d=setTimeout(()=>u.abort(),3e3);r=h+5e3;try{let m=await fetch("./ping?at="+Math.floor(h),{cache:"no-store",signal:u.signal});o===u&&s("Rtt",m.status===204?a(performance.now()-h):"\u65E0\u6CD5\u6D4B\u91CF")}catch{o===u&&s("Rtt","\u672A\u54CD\u5E94")}finally{clearTimeout(d),o===u&&(o=null)}}function l(){let u=!i.hidden&&!document.hidden;if((!u||!t.open)&&(o&&(o.abort(),o=null),r=0,!u))return;let h=n(),d=performance.now(),m=h.lastArrival<0?0:d-h.lastArrival;s("Brief",h.lastArrival<0?"\u8FDE\u63A5\u4E2D":m>700?"\u7B49\u5F85\u6570\u636E":h.predicted?"\u9884\u6D4B\u6E38\u52A8":h.delay>185?"\u7F13\u51B2\u8C03\u8282\u4E2D":"\u5B9E\u65F6\u64AD\u653E"),t.open&&(s("Buffer",a(h.delay)),s("Max",a(Math.max(h.longestGap,m))),s("Gaps",h.gaps+" \u6B21"),s("Coast",h.predictions+" \u6B21"),s("Stops",h.freezes+" \u6B21"),s("Draw",h.slowFrames+" \u6B21"),!o&&d>=r&&c())}t.addEventListener("toggle",l),document.addEventListener("visibilitychange",l),new MutationObserver(l).observe(i,{attributes:!0,attributeFilter:["hidden"]}),setInterval(l,1e3)}var HM=[20,30,45,60],Ld=[20,60,60],Dd=(n,e)=>HM.includes(e)?e:Ld[n];function k0(n,e,t){let i=1e3/t;return n<e-1?0:(n-e>=i?n:e)+i}var Id=2*Math.PI,vu=(n,e)=>e+Id*Math.round((n-e)/Id),fr=(n,e,t)=>Math.max(e,Math.min(n,t)),N0=(n,e)=>n*e<=0?0:2*n*e/(n+e),Fa=152,GM=460,F0=340,WM=240,XM=[22,60,-409],qM=[1578,850,360],wo=class{constructor(e=1e3/15){mt(this,"frames",[]);mt(this,"step");mt(this,"delay",Fa);mt(this,"target",Fa);mt(this,"lastArrival",-1);mt(this,"holdUntil",0);mt(this,"lastDraw",-1);mt(this,"predicted",!1);mt(this,"predictions",0);mt(this,"longestGap",0);mt(this,"gaps",0);mt(this,"freezes",0);mt(this,"slowFrames",0);mt(this,"frozenSince",-1);mt(this,"frozen",!1);mt(this,"lateTicks",0);mt(this,"cursor",-1/0);mt(this,"correcting",-1/0);mt(this,"extrapolatedFrom",-1);mt(this,"output",new Float64Array(0));mt(this,"velocity",new Float64Array(0));mt(this,"error",new Float64Array(0));this.step=e}widen(e,t){e<Fa-22||(this.target=Math.max(this.target,Math.min(GM,e+23)),this.holdUntil=t+6e3)}push(e,t){let i=this.frames,s=i.at(-1),r=t;if(s){let o=e[0]-s.packet[0];if(o<=0||e.length!==s.packet.length)return;let a=t-this.lastArrival;this.longestGap=Math.max(a,this.longestGap),a>150&&this.gaps++,this.widen(a,t);let c=s.at+this.step*o;if(Math.abs(c-t)>1150||o>10)i.length=0;else{let l=t-c;this.lateTicks=l>55&&a>this.step*.55?this.lateTicks+1:0,this.lateTicks>=3&&this.widen(l+this.step,t);let u=l>55?this.lateTicks>=3?this.step*.05:0:1;r=c+fr(l*.035,-this.step*.033,u);for(let h=1;h<e.length;h+=8){e[h+3]=vu(s.packet[h+3],e[h+3]);let d=vu(s.packet[h+5],e[h+5]);e[h+5]=o>1&&d<s.packet[h+5]-.2?d+Id:d}}}i.length||(this.lastDraw=-1,this.delay=this.target=Fa,this.predicted=!1,this.cursor=-1/0,this.lateTicks=0,this.frozenSince=-1,this.frozen=!1,this.correcting=-1/0,this.output=new Float64Array(e.length),this.velocity=new Float64Array(e.length),this.error=new Float64Array(e.length)),this.lastArrival=t,i.push({at:r,packet:e}),i.length>24&&i.shift()}read(e,t=60){let i=this.frames,s=i.at(-1),r=this.lastDraw<0?0:Math.max(0,e-this.lastDraw);r>Math.max(50,1800/t)&&this.slowFrames++,this.lastDraw=e;let o=e-this.lastArrival;this.widen(o,e),e>this.holdUntil&&(this.target=Math.max(Fa,this.target-r*.012)),this.delay+=fr(this.target-this.delay,-r*.03,r*.11);let a=this.cursor===-1/0?1/0:this.cursor+r*1.08,c=this.cursor=Math.min(e-this.delay,s.at+F0,a);for(;i.length>3&&c>=i[2].at;)i.shift();let l=i.length>=3&&c>=i[1].at?1:0,u=i[l],h=i[l+1]??u,d=Math.max(1,h.at-u.at),m=u.packet,g=h.packet,y=i[l-1],f=i[l+2],p=Math.max(0,c-h.at),w=u!==h&&p>0,v=fr((c-u.at)/d,0,1),x=v*(1-v)*(1-v),M=v*v*(v-1),S=y?d/(u.at-y.at):0,E=f?d/(f.at-h.at):0,R=this.output;w&&!this.predicted&&this.predictions++;let b=this.predicted&&(!w||this.extrapolatedFrom!==g[0]);this.extrapolatedFrom=g[0],b&&(this.correcting=e),this.predicted=w;let _=fr((e-this.correcting)/WM,0,1),C=1-_*_*(3-2*_),T=p/d,P=T*(1-.21*p/F0),L=R[0];R[0]=Math.max(L,m[0]+(g[0]-m[0])*(v+T)),r&&R[0]===L&&e-this.frames[0].at>this.delay?(this.frozenSince<0&&(this.frozenSince=e-r),!this.frozen&&e-this.frozenSince>=100&&(this.freezes++,this.frozen=!0)):(this.frozenSince=-1,this.frozen=!1);for(let U=1;U<m.length;U++){let F=g[U]-m[U],N=(U-1)%8,O=m[U]+v*F;if(w)if(N<3){let Y=N===0?65:N===1?48:40;O+=fr(F*P,-Y,Y)}else if(N===3||N===4){let Y=N===3?.6:.2;O+=fr(F*P,-Y,Y)}else N===5&&(O+=F*P);else if(F&&v>0&&v<1){let Y=y?N0((m[U]-y.packet[U])*S,F):F,Z=f?N0((f.packet[U]-g[U])*E,F):F;O+=(Y-F)*x+(Z-F)*M}if(b){let Y=R[U]+this.velocity[U]*Math.min(r,35);this.error[U]=(N===3||N===5?vu(O,Y):Y)-O}C&&(O+=this.error[U]*C),N===7&&C&&(O=Math.max(0,O)),(w||C)&&N<3&&(O=fr(O,Math.min(m[U],g[U],XM[N]),Math.max(m[U],g[U],qM[N])));let V=O-R[U];this.velocity[U]=r>0?((N===3||N===5)&&Math.abs(V)>Math.PI?vu(R[U],O)-R[U]:V)/r:0,R[U]=O}return R}};var $e=n=>document.getElementById(n),As=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0"),Fd=86400,Ud=(n,e)=>e-n.born<Fd?Math.floor((e-n.born)/3600)+" \u5C0F\u65F6":Math.floor((e-n.born)/Fd)+" \u5929";function Pi(n,e=!1){let t=new Date((n+28800)*1e3).toISOString();return e?t.slice(0,10):t.slice(5,10).replace("-","/")+" "+Jt(n)}var O0=(n,e,t)=>Math.max(0,Math.min(100,Math.floor((t-n)*100/(e-n)))),pr=n=>n===2?"\u5C0F\u4E11\u9C7C":At[n][0];function gt(n,e){let t=$e(n);t.textContent!==e&&(t.textContent=e)}function we(n,e="",t=""){let i=document.createElement(n);return t&&(i.className=t),i.textContent=e,i}function Ri(n,e){$e(n).hidden=!e,gt(n,e)}function YM(n){let e=we("div","","incubation"),t=we("i");return t.style.width=n+"%",e.append(t),e}function Nd(n,e){let t=e>=n.laid,i=t?O0(n.laid,n.hatch,e):O0(n.paired,n.laid,e),s=t?n.hatch:n.laid,r=t?"\u5B75\u5316":"\u4EA7\u5375",o=s-e,a=o<3600?"\u7EA6 "+Math.max(1,Math.ceil(o/60))+" \u5206\u949F\u540E"+r:"\u9884\u8BA1 "+Pi(s)+" "+r;return{laid:t,percent:i,eta:a,status:t?"\u5B75\u5316\u4E2D":"\u7ED3\u4F34\u6C42\u5076"}}function B0(n,e,t,i,s){let r,o,a=0,c=!1,l=0,u="",h="water",d="";try{d=localStorage.getItem("tide-last-family-event")||""}catch{}let m=$e("nick"),g=$e("renameForm"),y=$e("submitName"),f=(N,O)=>(O?O+" ":"")+As(N),p=N=>f(r.life.fish[N]?.uid??N,r.names[N]),w=(N,O)=>{let V=N.kin?.[O],Y=N[O];return!V||r.life.fish[Y]?.uid===V.uid?p(Y):f(V.uid,r.life.succession.log.find(Z=>Z.uid===V.uid)?.name||V.name)},v=N=>"\u6BCD "+w(N,"mother")+"  \xB7  \u7236 "+w(N,"father");function x(N){let O=typeof N=="boolean"?N?"life":"water":N;h=O;for(let V of["water","garden","life","family"])$e(V+"Body").hidden=V!==O,$e(V+"Tab").setAttribute("aria-pressed",String(V===O));$e("ecoBody").scrollTop=0,_()}$e("waterTab").onclick=()=>x(!1),$e("gardenTab").onclick=()=>x("garden"),$e("lifeTab").onclick=()=>x(!0),$e("familyTab").onclick=()=>x("family");function M(N){l=N,x("family")}function S(N,O){let V=we("button",O?"\u5B75\u5316\u9884\u6F14":"\u6210\u957F\u56DE\u770B","filmBtn");return V.onclick=()=>{let Y=md(r.life,N);Y?t(Y):e("\u8FD9\u7A9D\u7684\u8BB0\u5F55\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9")},V}function E(){let N=r.life,O=Aa(N),V=$e("portrait"),Y=$e("clutches"),Z=O.find(K=>K.id===l)||O[0];l=Z?.id||0;let ne=JSON.stringify([l,Math.floor(N.now/3600),N.serial,N.hatched,N.departed,N.succession.deaths,N.events.at(-1),r.names]);if(ne===u)return;if(u=ne,V.replaceChildren(),Y.replaceChildren(),gt("albumCount",O.length+" \u7A9D \xB7 "+N.departed+" \u5C3E\u8FC1\u51FA"),!Z){V.append(we("p","\u7B2C\u4E00\u5BF9\u4EB2\u9C7C\u7ED3\u4F34\u540E\uFF0C\u8FD9\u91CC\u4F1A\u8BB0\u4E0B\u5B83\u4EEC\u7684\u6545\u4E8B\u3002","empty"));return}if(O.length>1){let K=we("select");K.setAttribute("aria-label","\u9009\u62E9\u5BB6\u65CF");for(let pe of O){let Fe=we("option","\u7B2C "+pe.id+" \u7A9D \xB7 "+pr(pe.k)+"\u3000"+(pe.nest?Nd(pe.nest,N.now).status:pe.kids.some(De=>N.now<De.depart)?"\u5728\u7F38":"\u5DF2\u8FC1\u51FA"));Fe.value=String(pe.id),Fe.selected=pe.id===l,K.add(Fe)}K.onchange=()=>M(+K.value),Y.append(K)}let{id:ie,k:Se,mother:le,father:z,kids:q,nest:te}=Z,ge=we("div","","albumHead");ge.append(we("b",pr(Se)+" \xB7 \u7B2C "+ie+" \u7A9D"),we("small",At[Se][1])),V.append(ge);function J(K,pe,Fe,De,D){let A=we(De?"button":"div","","profile"),H=we("img");return H.alt="",H.src=i(K,D?.marking??N.fish[K.id]?.marking??K.marking,!!K.born,D?.genes??K.genes,N.now),A.append(H,we("strong",pe),we("small",Fe)),De&&(A.onclick=De),A}let ye=we("div","","relatives pair");for(let K of[le,z]){let pe=K===le?"mother":"father",Fe=te||q[0],De=Fe.kin?.[pe]||N.fish[K],D=N.fish[K].uid===De.uid,A=(K===le?"\u6BCD":"\u7236")+" \xB7 \u7B2C "+De.generation+" \u4EE3";ye.append(J({k:Se,id:De.uid},w(Fe,pe),A+(D?" \xB7 \u8DDF\u968F \u203A":" \xB7 \u7559\u5F71"),D?()=>s(K):null,De))}let ze=we("div","","relatives offspring");if(V.append(ye,we("div","","branch"),ze),te){let K=N.now>=te.laid,pe=we("button","","unborn");if(K)for(let Fe=0;Fe<te.count;Fe++)pe.append(we("i"));pe.append(we("span",K?te.count+" \u679A\u5375 \xB7 \u770B\u5DE2\u4F4D \u203A":"\u7ED3\u4F34\u6C42\u5076 \xB7 \u770B\u5DE2\u4F4D \u203A")),pe.onclick=()=>n({type:"nest",id:ie}),ze.append(pe)}else for(let K of q){let pe=N.now>=K.depart,Fe=Object.keys(N.fish).find(A=>N.fish[A].uid===K.id),De=Fe?"\u5DF2\u56DE\u6E38 \xB7 \u8DDF\u968F \u203A":pe?K.returned?"\u56DE\u6E38\u7559\u5F71":"\u5DF2\u8FC1\u51FA":lr(K,N.now)+" \xB7 \u8DDF\u968F \u203A",D=Fe?()=>s(+Fe):pe?null:()=>n({type:"young",id:K.id});ze.append(J(K,Fe?p(+Fe):pe?f(K.id,K.name):p(K.id),"\u7B2C "+K.generation+" \u4EE3 \xB7 "+De,D))}let k=te||q[0],Le=te?te.hatch:q[0].born,Te=we("div","","milestones"),xe=(K,pe)=>{if(!pe)return;let Fe=we("div","","");Fe.append(we("small",K),we("time",(pe>N.now?"\u9884\u8BA1 ":"")+Pi(pe))),Te.append(Fe)};xe("\u7ED3\u4F34",k.paired),xe("\u4EA7\u5375",k.laid),(!te||N.now>=te.laid)&&xe("\u5B75\u5316",Le);for(let K of q)xe(As(K.id)+" \u6210\u5E74",K.mature),xe(As(K.id)+" \u8FC1\u51FA",K.depart),xe(As(K.id)+" \u56DE\u6E38",K.returned);V.append(Te);let ae=md(N,ie);ae&&V.append(S(ie,!!te));let We=te?ae?.young:q;if(We?.length&&k.kin){let K=we("details","","inheritance");K.append(we("summary",te?"\u5B50\u4EE3\u7279\u5F81\u9884\u89C8":"\u5B50\u4EE3\u7684\u9057\u4F20\u7279\u5F81"));let{mother:pe,father:Fe}=k.kin;for(let De of We){let D=we("div","","traitBio"),A=we("img");A.alt="",A.src=i(De,De.marking,!1,De.genes);let H=we("div");H.append(we("strong",As(De.id)+" \xB7 \u7B2C "+De.generation+" \u4EE3 \xB7 \u6210\u5E74\u793A\u610F"),we("small",ao(De.genes))),D.append(A,H),K.append(D,we("p",wa(De.genes,pe.genes,Fe.genes),"traitSummary"));let ee=we("div","","traitChart"),re=we("div","","traitLegend");re.append(we("span","\u6BCD\u9C7C"),we("span","\u7236\u9C7C"),we("span","\u5B50\u4EE3")),K.append(re);for(let[Q,Ue]of[["hue","\u51B7\u6696"],["density","\u7EB9\u5BC6"],["build","\u4F53\u5BBD"],["bold","\u80C6\u91CF"],["curiosity","\u597D\u5947"],["activity","\u6D3B\u8DC3"],["aggression","\u9886\u5730\u6027"]]){let fe=we("div");fe.append(we("small",Ue));let Ce=we("span");for(let[Ie,ue]of[["\u6BCD\u9C7C",pe.genes],["\u7236\u9C7C",Fe.genes],["\u5B50\u4EE3",De.genes]]){let ve=we("i"),Oe=Math.round(100*ue[Q]);ve.title=Ie+" "+Oe,ve.style.left=Oe+"%",Ce.append(ve)}fe.append(Ce,we("b",String(Math.round(De.genes[Q]*100)))),ee.append(fe)}K.append(ee)}K.append(we("p","\u5404\u9879\u6309 0 \u5230 100 \u663E\u793A\uFF0C\u8D8A\u9760\u53F3\u8272\u8C03\u8D8A\u6696\u3001\u82B1\u7EB9\u8D8A\u5BC6\u3001\u4F53\u578B\u8D8A\u5706\u6DA6\u6216\u76F8\u5E94\u6027\u683C\u8D8A\u660E\u663E\u3002"+(te?"\u9884\u89C8\u4F7F\u7528\u8FD9\u7A9D\u9C7C\u7684\u9884\u5B9A\u7279\u5F81\uFF0C\u4E0D\u63D0\u524D\u5B75\u5316\u3002":""),"albumNote")),V.append(K)}q.length&&V.append(we("p","\u5B50\u4EE3\u753B\u50CF\u968F\u5E74\u9F84\u53D8\u5316\u3002\u70B9\u5F00\u9057\u4F20\u7279\u5F81\uFF0C\u53EF\u770B\u6210\u5E74\u540E\u7684\u82B1\u7EB9\u793A\u610F\uFF0C\u548C\u53CC\u4EB2\u5BF9\u7167\u3002","albumNote"))}function R(){let{now:N,fish:O,succession:V}=r.life,Y=Object.values(O),Z=Y.filter(ie=>ie.elder<=N).length;gt("generation","\u7B2C "+Math.max(...Y.map(ie=>ie.generation))+" \u4EE3"),gt("ageStats",Y.length+" \u5C3E\u5E38\u9A7B\u9C7C \xB7 "+Z+" \u5C3E\u8001\u5E74\u9C7C"),gt("reefStats",V.outer.length+" \u5C3E\u5728\u5916\u7901 \xB7 "+V.returns+" \u5C3E\u56DE\u6E38 \xB7 "+V.immigrants+" \u5C3E\u8FC1\u5165"),gt("turnovers",V.deaths?"\u4E16\u4EE3\u66F4\u66FF \xB7 "+V.deaths+" \u6B21":"\u56DE\u6E38\u4E0E\u66F4\u66FF");let ne=$e("successionLog");ne.replaceChildren(),V.log.length||ne.append(we("p","\u5E38\u9A7B\u9C7C\u81EA\u7136\u7EC8\u8001\u540E\uFF0C\u6D45\u6E7E\u4F1A\u4F18\u5148\u8FCE\u56DE\u540C\u79CD\u7684\u6210\u5E74\u5B50\u4EE3\u3002\u62A4\u5375\u7684\u4EB2\u9C7C\u4F1A\u7B49\u5230\u8FD9\u4E00\u7A9D\u5B75\u5316\u3002","albumNote"));for(let ie of[...V.log].reverse()){let Se=we("div","","replacement"),le=f(ie.uid,ie.name),z=f(ie.successor,ie.successorName);Se.append(we("small",Pi(ie.at,!0)+" \xB7 "+pr(ie.k)),we("span",le+" \u81EA\u7136\u7EC8\u8001\uFF0C\u4EAB\u5E74 "+Math.floor((ie.at-ie.born)/Fd)+" \u5929"));let q=O[ie.slot].uid===ie.successor,te=we(q?"button":"span","\u7B2C "+ie.nextGeneration+" \u4EE3 \xB7 "+z+" "+ie.origin+(q?"\u3000\u8DDF\u968F \u203A":""));q&&(te.onclick=()=>s(ie.slot)),Se.append(te),ne.append(Se)}}function b(){let N=r?.life?.events?.at(-1),O=$e("lifeTab").querySelector("i"),V=r?.life?.succession?.log.at(-1),Y=V&&(!N||V.at>N.at)?"succession-"+V.uid:N?[N.at,N.nest,N.type,N.child].join("-"):"";if((h==="life"||h==="family")&&!$e("ecoPanel").hidden&&Y!==d){d=Y;try{localStorage.setItem("tide-last-family-event",Y)}catch{}}O.hidden=!(Y&&Y!==d),$e("habitat").classList.toggle("news",!O.hidden)}function _(){if(!r||(b(),$e("ecoPanel").hidden))return;if(h==="family"){R(),E();return}if($e("lifeBody").hidden)return;let{now:N,nests:O,young:V,events:Y,hatched:Z,departed:ne}=r.life;gt("nurseryCount",O.length+" \u7A9D \xB7 "+V.length+" \u5C3E\u5728\u7F38"),gt("historyCount","\u7D2F\u8BA1\u5B75\u5316 "+Z+" \u5C3E \xB7 \u8FC1\u51FA "+ne+" \u5C3E");let ie=$e("nests"),Se=$e("children"),le=$e("lifeEvents");O.length?ie.replaceChildren(...O.map(z=>{let{laid:q,percent:te,eta:ge,status:J}=Nd(z,N),ye=we("button","","nest"),ze=we("div","","nestTitle"),k=we("span",J);ze.append(we("b",pr(z.k)+" \xB7 \u7B2C "+z.id+" \u7A9D"),k);let Le=we("div","","nestFoot");Le.append(we("small",ge),we("span","\u770B\u5DE2\u4F4D \u203A")),ye.append(ze,we("small",v(z)+(q?"  \xB7  "+z.count+" \u679A\u5375":"")),YM(te),Le),ye.onclick=()=>n({type:"nest",id:z.id});let Te=we("section","","nestBlock"),xe=we("div","","nestActions"),ae=we("button","\u67E5\u770B\u5BB6\u8C31");return ae.onclick=()=>M(z.id),xe.append(ae),q&&xe.append(S(z.id,!0)),Te.append(ye,xe),Te})):ie.replaceChildren(we("p","\u76EE\u524D\u6CA1\u6709\u65B0\u7A9D\u3002\u914D\u5BF9\u4F1A\u5728\u6668\u95F4\u548C\u508D\u665A\u8FDB\u884C\uFF0C\u826F\u597D\u7684\u6C34\u8D28\u548C\u5145\u8DB3\u7684\u98DF\u7269\u6709\u5229\u4E8E\u7E41\u80B2\u3002","empty")),$e("youngHead").hidden=!V.length,Se.replaceChildren(...[...V].reverse().map(z=>{let q=we("button","","fry");q.append(we("span",r.names[z.id]||pr(z.k)+" "+As(z.id)),we("small",lr(z,N)+" \xB7 "+Ud(z,N)+" \u203A")),q.onclick=()=>n({type:"young",id:z.id});let te=we("div","","kidRow"),ge=we("button","\u5BB6\u8C31");return ge.onclick=()=>M(z.nest),te.append(q,ge),te})),le.replaceChildren(...[...Y].reverse().map(z=>{let q=we("li"),te=z.child&&r.life.archive?.find(ye=>ye.id===z.child)?.name,ge=z.child?te?te+" "+As(z.child):p(z.child):"\u7B2C "+z.nest+" \u7A9D",J=z.type==="\u5B75\u5316"?" "+z.count+" \u5C3E":z.type==="\u4EA7\u5375"?" "+z.count+" \u679A":"";return q.append(we("time",Pi(z.at)),we("span",pr(z.k)+" \xB7 "+ge+" "+z.type+J)),q}))}function C(N){a=N,$e("rename").hidden=!c||!N,gt("rename",r.names[N]?"\u6539\u540D":"\u53D6\u540D")}function T(N,O){gt("name",r.names[O]||At[N][0]),gt("latin",r.names[O]?At[N][0]:At[N][1]),gt("desc",At[N][2]),C(O)}function P(N,O){if(!r||!N)return;let{now:V,fish:Y,nests:Z}=r.life,ne=Y[N.id];T(N.k,N.id),$e("vitals").hidden=!1,$e("familyBack").hidden=!0;let ie=ne&&Z.find(z=>z.mother===N.id||z.father===N.id);Ri("lifeLine",ne?ne.sex+" \xB7 "+ne.origin+" \xB7 "+lr(ne,V)+" \xB7 \u6A21\u62DF\u5E74\u9F84 "+Ud(ne,V)+" \xB7 \u751F\u4E8E "+Pi(ne.born,!0)+(ie?" \xB7 \u7B2C "+ie.id+" \u7A9D"+(V<ie.laid?"\u6C42\u5076\u4E2D":"\u62A4\u5375\u4E2D"):""):""),Ri("traitsLine",ao(ne?.genes));let Se=!!ne&&Number.isFinite(O?.trust);if($e("socialBar").hidden=!Se,Se){gt("rapport","\u719F\u6089\u5EA6 "+Math.round(O.trust*100)+"%"+(O.home?" \xB7 "+O.home:""));let z=$e("bestFriend"),q=O.friend;z.hidden=!q,q&&(gt("bestFriend","\u540C\u4F34 "+p(q)+" \u203A"),z.onclick=()=>s(q));let te=[q?"\u4E0E "+p(q)+" \u7684\u4EB2\u5BC6\u5EA6 "+Math.round(100*O.bond)+"%":"",O.rival?"\u6700\u8FD1\u4E0E "+p(O.rival)+" \u4E89\u8FC7\u9886\u5730":""];Ri("socialLine",te.filter(Boolean).join("\u3002")||"\u5403\u4E0B\u9C7C\u98DF\u3001\u56DE\u5E94\u62DB\u624B\u540E\u9760\u8FD1\uFF0C\u90FD\u80FD\u589E\u52A0\u5BF9\u6295\u5582\u8005\u7684\u719F\u6089\u5EA6\u3002")}else Ri("socialLine","");let le=[];if(O?.foodMemory>.07){let z=O.foodX<565?"\u5DE6\u4FA7":O.foodX>1035?"\u53F3\u4FA7":"\u4E2D\u90E8",q=O.foodY<290?"\u4E0A\u5C42":O.foodY>590?"\u4E0B\u5C42":"\u4E2D\u5C42";le.push("\u8BB0\u5F97"+z+q+"\u7684\u6295\u5582\u70B9")}O?.fearMemory>.09&&le.push("\u4ECD\u5728\u907F\u5F00\u53D7\u60CA\u533A\u57DF"),Ri("memoryLine",le.join("\uFF0C"))}function L(){if(!o||!r)return;let{now:N,nests:O,young:V}=r.life,Y=o.type==="nest"?O.find(ne=>ne.id===o.id):null,Z=o.type==="young"?V.find(ne=>ne.id===o.id):null;if(!(!Y&&!Z))if($e("socialBar").hidden=$e("socialLine").hidden=!0,Ri("traitsLine",Z?.genes?ao(Z.genes)+"\u3002"+wa(Z.genes,Z.kin?.mother?.genes,Z.kin?.father?.genes):""),$e("vitals").hidden=!0,$e("next").hidden=!0,$e("familyBack").hidden=!1,Y){let{laid:ne,status:ie,percent:Se,eta:le}=Nd(Y,N);C(0),gt("name",pr(Y.k)),gt("latin","\u7B2C "+Y.id+" \u7A9D"),gt("mood",ie+" "+(Se||"\u4E0D\u8DB3 1")+"%"),gt("bioLine",le),gt("which","\u89C2\u5BDF\u5DE2\u4F4D"),Ri("lifeLine",v(Y)),Ri("memoryLine",ne?"\u5DF2\u4EA7 "+Y.count+" \u679A\u5375 \xB7 "+Pi(Y.laid):"\u914D\u5BF9\u4E8E "+Pi(Y.paired)),gt("desc",ne?"\u4EB2\u9C7C\u4F1A\u8F6E\u6D41\u9760\u8FD1\u5DE2\u4F4D\uFF0C\u5375\u5185\u7684\u80DA\u80CE\u9010\u6E10\u663E\u5F62\u3002":"\u7559\u610F\u4EB2\u9C7C\u76F8\u5411\u6E38\u52A8\u7684\u5F27\u7EBF\u3002\u4FDD\u6301\u6C34\u8D28\u7A33\u5B9A\uFF0C\u7B49\u5F85\u5B83\u4EEC\u4EA7\u5375\u3002"),gt("personality",""),gt("mealLog","")}else T(Z.k,Z.id),gt("mood",lr(Z,N)+" \xB7 "+Z.sex),gt("bioLine","\u7B2C "+Z.nest+" \u7A9D \xB7 \u51FA\u751F "+Ud(Z,N)+" \xB7 \u4F53\u957F "+Math.round(100*cr(Z,N))+"%"),gt("which",As(Z.id)),Ri("lifeLine",v(Z)),Ri("memoryLine","\u5B75\u5316\u4E8E "+Pi(Z.born,!0)+" "+Jt(Z.born)),gt("desc",Zl(Si(Z,N))),gt("personality","\u4F53\u957F\u4EE5\u53CC\u4EB2\u5E73\u5747\u4F53\u957F\u4E3A\u57FA\u51C6\u3002"),gt("mealLog",N<Z.mature?"\u9884\u8BA1 "+Pi(Z.mature,!0)+" \u6027\u6210\u719F":"\u9884\u8BA1 "+Pi(Z.depart,!0)+" \u8FC1\u5F80\u5916\u7901")}function U(){g.hidden=!0,o=null,a=0,$e("vitals").hidden=!1,$e("familyBack").hidden=!0}let F=0;return $e("rename").onclick=()=>{F=r.life.fish[a]?.uid??a,g.hidden=!1,m.value=r.names[a]||"",m.focus(),m.select()},$e("cancelName").onclick=()=>{g.hidden=!0},g.onsubmit=async N=>{N.preventDefault();let O=a,V=m.value.trim();if(!(!c||!O||y.disabled)){if(!/^[\p{L}\p{N}\p{M} ·_-]*$/u.test(V)||[...V].length>12){e("\u540D\u5B57\u9650 12 \u4E2A\u5B57\uFF0C\u53EF\u7528\u4E2D\u82F1\u6587\u3001\u6570\u5B57\u3001\u7A7A\u683C\u548C\u95F4\u9694\u53F7");return}y.disabled=!0;try{let Y=await fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"name",id:O,name:V,uid:F})});if(!Y.ok){e(Y.status===409?"\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9":Y.status===429?"\u64CD\u4F5C\u592A\u5FEB\uFF0C\u8BF7\u7A0D\u7B49\u4E00\u4E0B":"\u540D\u5B57\u6CA1\u6709\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650\u6216\u540D\u5B57");return}a===O&&(g.hidden=!0),e(V?"\u5DF2\u4FDD\u5B58\u540D\u5B57":"\u5DF2\u6062\u590D\u7269\u79CD\u540D")}catch{e("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u540D\u5B57\u6CA1\u6709\u4FDD\u5B58")}finally{y.disabled=!1}}},{paint:_,tab:x,adult:P,end:U,openAlbum:M,update(N,O){!g.hidden&&F!==(N.life.fish[a]?.uid??a)&&(g.hidden=!0,e("\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\uFF0C\u5DF2\u53D6\u6D88\u6539\u540D")),r=N,c=O,_(),L()},observe(N){U(),o=N,L(),$e("bioDetails").open=!0}}}var An=n=>document.getElementById(n),mr=n=>Math.round(n*100)+"%",ZM=n=>Number(n.toFixed(1)).toLocaleString("zh-CN"),JM=["","quality","oxygen","waste","algae"],$M=["","\u6C34\u8D28\u6307\u6570","\u6EB6\u6C27\u6307\u6570","\u5E9F\u7269\u8D1F\u8377","\u9644\u7740\u85FB\u7C7B"],jM=[["phyto","\u6D6E\u6E38\u690D\u7269","#75e1c6"],["zoo","\u6D6E\u6E38\u52A8\u7269","#b7ddfc"],["prey","\u5C0F\u578B\u730E\u7269","#f7c68e"],["nutrients","\u8425\u517B\u76D0","#afa7f8"]],KM=[["hunger","\u9971\u8179","#f4cf95"],["energy","\u4F53\u529B","#77ddff"],["health","\u5065\u5EB7","#84eac8"]],z0=n=>{let e=Math.floor(n*1440);return e<60?e+" \u5206\u949F":e<1440?Math.floor(e/60)+" \u5C0F\u65F6 "+e%60+" \u5206\u949F":Math.floor(e/1440)+" \u5929 "+Math.floor(e/60)%24+" \u5C0F\u65F6"};function ka(n,e){let t=e.map(([i,s,r])=>{let o=document.createElement("div"),a=document.createElement("span"),c=document.createElement("b"),l=document.createElement("i"),u=document.createElement("u");return o.className="measure",o.style.setProperty("--paint",r),a.append(document.createTextNode(s),c),l.append(u),o.append(a,l),An(n).append(o),h=>{let d=i==="hunger"?1-h[i]:h[i];u.style.width=c.textContent=mr(d)}});return i=>t.forEach(s=>s(i))}function St(n,e){let t=An(n);t.textContent!==String(e)&&(t.textContent=String(e))}function QM(n){return[[n.bold,"\u5927\u80C6","\u8C28\u614E"],[n.curiosity,"\u597D\u5947","\u5B89\u9759"],[n.activity,"\u6D3B\u6CFC","\u6C89\u7A33"],[n.aggression,"\u597D\u6597","\u6E29\u548C"]].sort((t,i)=>Math.abs(i[0]-.5)-Math.abs(t[0]-.5)).slice(0,2).map(([t,i,s])=>t>.5?i:s).join("\u3001")}function V0(n,e,t){let i=ka("foodFlux",[["forage","\u9975\u9C7C\u7FA4","#80f5ec"],["hunters","\u730E\u9C7C\u7FA4","#f8cb8c"],["recyclers","\u5206\u89E3\u8005","#ace0b0"],["competition","\u7ADE\u4E89\u5F3A\u5EA6","#e5a1bc"]]),s=ka("energyFlux",[["refuge","\u8349\u7901\u5E87\u62A4","#83e7d4"],["hunt","\u6355\u98DF\u5F3A\u5EA6","#facb8d"],["production","\u5149\u5408\u5F3A\u5EA6","#c8ef9c"],["recycle","\u5206\u89E3\u5F3A\u5EA6","#bad2eb"]]),r=ka("gardenMeters",[["coral","\u73CA\u745A\u751F\u957F","#ffa59b"],["grass","\u6D77\u8349\u4E30\u5EA6","#80eac3"],["film","\u7901\u9762\u85FB\u819C","#d5e598"],["plankton","\u6D6E\u6E38\u751F\u7269","#8be2ff"]]),o=ka("foodWeb",jM),a=ka("vitals",KM),c=[],l={},u,h=-1,d=1,m=0,g=x=>l[x]?.mode||"\u89C2\u5BDF\u4E2D",y=Array.from({length:3},()=>{let x=document.createElement("button"),M=document.createElement("span"),S=document.createElement("small"),E=document.createElement("i");return E.textContent="\u203A",x.append(M,S,E),An("highlights").appendChild(x),x.onclick=()=>n(Number(x.dataset.index)),{b:x,name:M,tag:S}});function f(x=!1){if(!u||An("ecoPanel").hidden)return;let M=performance.now();if(x||M-m>7500){m=M;let S=new Set,E=c.map((b,_)=>{let C=g(b.id),T=/喷墨|扬沙|更换贝壳|追食|啄食|回应招手|结伴并游|好奇靠近|巡守领地|追逐同伴|潜入沙地|拂沙起游|换壳|清洁|换气|追赶|驱赶|进食|潜沙|求偶|躲避|逃|抢食|争/.test(C)?4:/啃|采|埋|回巢|护|觅|共生|摆动|休息|捕|探索/.test(C)?2:0;return{i:_,f:b,score:T+Math.sin(b.id*4.941+Math.floor(M/7500))*.42}}).filter(({i:b})=>e(b)).sort((b,_)=>_.score-b.score),R=0;for(let{i:b,f:_}of E){if(S.has(_.k))continue;S.add(_.k);let{name:C,b:T}=y[R++];if(T.dataset.index=String(b),C.textContent=u.names?.[_.id]||At[_.k][0],R===y.length)break}}for(let{b:S,tag:E}of y){let R=c[Number(S.dataset.index)];S.hidden=!R,R&&E.textContent!==g(R.id)&&(E.textContent=g(R.id))}}function p(){let x=c[h],M=u?.fish[x?.id];if(!M||h<0)return;let S=c.find((_,C)=>_.id===l[x.id]?.target&&e(C));t.adult(x,l[x.id]),St("mood",g(x.id)),a(M);let E=u.life.fish[x.id],R=E?.uid??x.id,b=R<0?"\u5916\u7901 "+-R:"\u4E2A\u4F53 "+String(R).padStart(3,"0");St("bioLine",b+(E?" \xB7 \u7B2C "+E.generation+" \u4EE3":"")+" \xB7 "+M.kind+" \xB7 "+QM(M)),St("personality","\u5165\u7F38\u7EA6 "+z0(M.ageDays)+"\uFF0C\u4E3B\u8981\u98DF\u7269\u4E3A"+M.diet+"\u3002"+(S?"\u6B63\u5728\u4E0E"+At[S.k][0]+"\u4E92\u52A8\u3002":"")),St("mealLog","\u4EBA\u5DE5\u9975\u6599 "+(M.fed-(E?.fedBase||0))+" \u7C92 \xB7 \u81EA\u7136\u6444\u98DF\u7EA6\u5408 "+ZM(Math.max(0,M.natural-(E?.naturalBase||0)))+" \u7C92 \xB7 \u4F53\u51B5 "+mr(M.mass))}function w(){if(!u||An("ecoPanel").hidden)return;let x=JM[d],M=u[x];St("statName",$M[d]),St("statVal",mr(M));let S=["",M>.77?"\u6E05\u6F88":M>.55?"\u8F7B\u5FAE\u6D51\u6D4A":"\u51CF\u5C11\u6295\u5582",M>.68?"\u6C27\u6C14\u5145\u8DB3":M>.46?"\u6EB6\u6C27\u4E00\u822C":"\u6EB6\u6C27\u504F\u4F4E",M<.25?"\u8D1F\u8377\u8F83\u4F4E":M<.57?"\u5206\u89E3\u4E2D":"\u8D1F\u8377\u504F\u9AD8",M>.7?"\u751F\u957F\u65FA\u76DB":M>.24?"\u53EF\u4F9B\u5543\u98DF":"\u85FB\u91CF\u504F\u5C11"];St("statText",S[d]);let R=(u.history?.filter(P=>P[0]>=u.lastUpdate-86400&&P[0]<u.lastUpdate)??[]).map(P=>[P[0],P[d]]);R.push([u.lastUpdate,M]);let b=u.lastUpdate-R[0][0],_=b>=900;An("noTrend").hidden=_,St("timeStart",_?Jt(R[0][0]):"\u5F00\u59CB\u8BB0\u5F55"),St("timeEnd",Jt(u.lastUpdate));let C=P=>52-44*P;An("latest").setAttribute("cx","296"),An("latest").setAttribute("cy",String(C(M)));let T=_?R.map(([P,L],U)=>{let F=4+292*(P-R[0][0])/b;return(!U||P-R[U-1][0]>1850?"M":"L")+F.toFixed(1)+" "+C(L).toFixed(2)}).join(" "):"";An("curve").setAttribute("d",T),An("area").setAttribute("d",_&&T.lastIndexOf("M")===0?T+" L296 58 L4 58 Z":""),document.querySelectorAll("[data-stat]").forEach(P=>P.setAttribute("aria-pressed",String(Number(P.dataset.stat)===d)))}function v(){if(!u||An("ecoPanel").hidden)return;St("ecoTime","\u6D66\u4E1C \xB7 "+Jt(u.lastUpdate)+" \u66F4\u65B0"),St("ecoDay","\u7B2C "+(Math.floor(u.day)+1)+" \u5929");let x=u.system;if(x){let _=u.web,C=x.regulation>.01?"\u6362\u6C34\u589E\u6C27\u4E2D":_.balance<.78?"\u9010\u6B65\u6062\u590D":"\u6C34\u4F53\u7A33\u5B9A";St("equilibrium",mr(_.balance)),St("healthTitle",C),St("serverPulse",x.health==="error"?"\u4E3B\u5B58\u6863\u5199\u5165\u5931\u8D25":x.health==="archive"?"\u8F6E\u6362\u5907\u4EFD\u672A\u5B8C\u6210":(x.recovered?"\u4ECE\u5907\u4EFD\u6062\u590D \xB7 ":"")+Jt(x.lastSave/1e3)+" \u5DF2\u4FDD\u5B58"),St("serverMeta","\u5DF2\u8FD0\u884C "+z0(x.age/86400)+" \xB7 \u5185\u5B58 "+x.MB+" MB \xB7 "+x.snapshots+" \u4EFD\u5907\u4EFD"),St("reefStatus",x.regulation>.01?"\u81EA\u52A8\u6362\u6C34\u4E0E\u589E\u6C27\u5F3A\u5EA6 "+mr(x.regulation)+"\u3002\u6B8B\u9975\u51CF\u5C11\u3001\u6EB6\u6C27\u6062\u590D\u540E\u4F1A\u9010\u6E10\u51CF\u5F31\u3002":"\u6D77\u6C34\u81EA\u7136\u4EA4\u6362\u3002\u5E9F\u7269\u8FC7\u591A\u6216\u7F3A\u6C27\u65F6\uFF0C\u6D45\u6E7E\u4F1A\u589E\u52A0\u6362\u6C34\u548C\u589E\u6C27\uFF0C\u5FC5\u8981\u65F6\u6682\u505C\u6295\u5582\u3002")}let M=u.web;M&&(i(M),s(M),St("balanceText","\u5E73\u8861\u6307\u6570 "+mr(M.balance)),St("catchName","\u6355\u98DF "+M.captures.toLocaleString("zh-CN")+" \u5C3E"+(M.lastCatch?" \xB7 \u6700\u8FD1 "+Jt(M.lastCatch):"")),St("webHint",M.competition>.38?"\u540C\u4E00\u98DF\u7269\u6709\u591A\u4E2A\u53D6\u98DF\u8005\uFF0C\u6BCF\u6761\u9C7C\u5206\u5230\u7684\u98DF\u7269\u4F1A\u51CF\u5C11\u3002":M.recycle>.57?"\u5206\u89E3\u8005\u6B63\u5728\u6D88\u8017\u788E\u5C51\uFF0C\u91CA\u653E\u8425\u517B\u76D0\u3002":u.light<.12?"\u5929\u8272\u6E10\u6697\uFF0C\u730E\u9C7C\u4E0D\u5BB9\u6613\u770B\u6E05\u5C0F\u9C7C\uFF0C\u6355\u98DF\u7684\u673A\u4F1A\u4E5F\u968F\u4E4B\u51CF\u5C11\u3002":"\u5149\u7EBF\u8D8A\u4EAE\uFF0C\u730E\u9C7C\u8D8A\u5BB9\u6613\u53D1\u73B0\u5C0F\u9C7C\u3002\u8302\u5BC6\u7684\u6D77\u8349\u548C\u73CA\u745A\u4E3A\u5C0F\u9C7C\u63D0\u4F9B\u63A9\u62A4\u3002"));let S=u.habitat;S&&(r(S),St("flowLabel",(S.flow<.35?"\u5FAE\u6D41":S.flow<.61?"\u7F13\u6D41":"\u6D8C\u6D41")+" \xB7 "+mr(S.flow)),St("gardenClock",Jt(u.lastUpdate)+" \u66F4\u65B0"),St("gardenText",(u.light>.21?"\u9633\u5149\u900F\u8FC7\u6C34\u9762\uFF0C\u6D77\u8349\u968F\u6C34\u6D41\u6447\u6446\u3002":"\u5929\u8272\u6E10\u6697\uFF0C\u7559\u610F\u6C34\u91CC\u4E00\u95EA\u4E00\u95EA\u7684\u84DD\u8272\u5FAE\u5149\u3002")+"\u73CA\u745A\u548C\u6D77\u8349\u6309\u771F\u5B9E\u65F6\u95F4\u7F13\u6162\u751F\u957F\u3002\u8FD9\u91CC\u663E\u793A\u7684\u662F\u7F38\u5185\u6A21\u62DF\u6307\u6570\u3002")),o(u),w();let E=c.filter((_,C)=>_.k<8&&e(C)),R=E.filter(_=>u.fish[_.id].hunger<=.055).length;St("fullFish",R+"/"+E.length),St("totalEaten",u.consumed),St("totalWaste",u.uneaten);let b=u.waste>.42||u.quality<.63||u.oxygen<.52?"\u5EFA\u8BAE\u5148\u6682\u505C\u6295\u5582\u3002\u6B8B\u9975\u5206\u89E3\u4F1A\u6D88\u8017\u6C27\u6C14\uFF0C\u91CA\u653E\u7684\u517B\u5206\u53EF\u4F9B\u85FB\u7C7B\u751F\u957F\u3002":E.length&&R===E.length?"\u5F53\u524D\u753B\u9762\u91CC\u7684\u9C7C\u5DF2\u5403\u9971\u3002\u7B49\u5B83\u4EEC\u518D\u6B21\u89C5\u98DF\u65F6\u518D\u6295\u5582\u5427\u3002":E.length&&R>=E.length*.6?"\u591A\u6570\u9C7C\u5DF2\u5403\u9971\uFF0C\u53EF\u4EE5\u5148\u505C\u4E00\u505C\u3002\u5403\u5269\u7684\u9975\u7C92\u4F1A\u589E\u52A0\u6C34\u4E2D\u5E9F\u7269\u3002":u.light>.26?"\u9633\u5149\u6B63\u8BA9\u85FB\u7C7B\u751F\u957F\u3002\u5C0F\u9C7C\u4F1A\u5543\u98DF\u85FB\u7C7B\u6216\u6355\u6349\u6D6E\u6E38\u52A8\u7269\uFF0C\u6B8B\u9975\u4E5F\u4F1A\u9010\u6E10\u5206\u89E3\u3002":"\u5149\u7EBF\u53D8\u5F31\uFF0C\u85FB\u7C7B\u4EA7\u6C27\u653E\u7F13\u3002\u9C7C\u7FA4\u4F1A\u8F6E\u6D41\u4F11\u606F\uFF0C\u591C\u5149\u866B\u9010\u6E10\u4EAE\u8D77\u3002";St("tip",b),f()}for(let x of document.querySelectorAll("[data-stat]"))x.onclick=()=>{d=Number(x.dataset.stat),w()};return{open(x){An("ecoPanel").hidden=!x,An("habitat").setAttribute("aria-expanded",String(x)),document.body.classList.toggle("observing",x),x&&(v(),f(!0),t.paint())},initial(x,M,S){c=x,u=M,l=S||{},v(),f(!0),p()},readings(x){u=x,v(),p()},movement(x){Object.assign(l,x),f(),h>=0&&x[c[h]?.id]&&p()},selected(x){x!==h&&(An("bioDetails").open=!1),h=x,p()},get states(){return l},get water(){return u}}}function H0(n,e,t){let i=new On(1,1),s=95,r=new Tn(new Float32Array(s*3),3);i.setAttribute("styleS",r);let o=new qi(i,new et({transparent:!0,depthWrite:!1,uniforms:{sun:t,t:e},vertexShader:`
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
   }`}),s);o.frustumCulled=!1,o.renderOrder=1110,o.visible=!1,n.add(o);let a=new ut,{cos:c,sin:l}=Math,u=0,h=0,d=0;return(m,g,y,f,p,w)=>{let v=0,x=(S,E,R,b,_,C,T,P)=>{T<.004||v>=s||(a.makeScale(b,_,1).setPosition(S,E,R),o.setMatrixAt(v,a),r.setXYZ(v++,C,T,P))},M=m/15;g.forEach(({obj:S},E)=>{let{k:R,id:b}=y[E];if(!S.visible||!(R===10||R===12))return;let _=f[b];if(!_)return;let C=S.position,T=S.scale.x,P=1-Math.exp(-w*5.8);if(R===12){if(u+=(_.ink-u)*P,S.material.uniforms.ink&&(S.material.uniforms.ink.value=u),u>.01)for(let L=0;L<(p===0?4:9);L++){let U=L/9,F=L*2.4+M*.26,N=T*(.52+.62*U+.23*u);x(C.x-T*(.22+U*.45)+c(F)*T*.25,C.y+(.02+U*.31)*T+.09*T*l(F),C.z+T*.19,N,N*.9,0,u*(.56-.26*U),F)}}else{if(d+=(_.sand-d)*P,h+=(_.buried-h)*P,S.material.uniforms.buried&&(S.material.uniforms.buried.value=h),h>.01)for(let L=0;L<5;L++){let U=L/4;x(C.x+T*(U-.5)*.56,C.y-T*(.067+.016*c(17*U)),C.z+T*.45,T*.67,T*.34,2,h*.72,L)}if(d>.01){let L=[14,36,67][p];for(let U=0;U<L;U++){let F=(U*.618+M*(.46+.03*(U%7)))%1,N=U%4===0?T*(.17+.27*F):1+U%3;x(C.x+l(27*U)*T*(.38+.46*F),C.y+T*(-.094+.24*F+.08*l(U)),C.z+52,N,N*.75,1,d*l(F*Math.PI)*(U%4===0?.23:.73),F)}}}}),o.visible=v>0,o.count=v,v&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}}var it=n=>document.getElementById(n),e2=[691200,1179648,2073600],t2=["\u6674\u663C","\u843D\u65E5","\u6708\u591C","\u6668\u66E6"],X0="tide-012-";function Wa(n,e){try{return Number(localStorage.getItem(X0+n)??e)}catch{return e}}function Oa(n,e){try{localStorage.setItem(X0+n,String(e))}catch{}}var G0;function zt(n="",e=2400){clearTimeout(G0),it("notice").textContent=n,it("notice").hidden=!n,e&&(G0=setTimeout(()=>{it("notice").hidden=!0},e))}var bu={value:new ct(1,0,0,0)},Su={value:0},Vd={value:0},xn=Wa("pudong",-1),un=Wa("quality",1),gr=!1,Ba;[0,1,2].includes(un)||(un=1);[-1,0,1,2,3].includes(xn)||(xn=-1);var zd=Ld.map((n,e)=>Dd(e,Wa("fps-"+e,n))),To=Wa("knock",1)!==0,yr=()=>un,q0=()=>To,Eo=Wa("adaptive",1)!==0,Qi=0,_u=0,za=0,Va=0,Ha=0,Ao=()=>Math.max(0,un-(Qi>0?1:0)),Hd=()=>[1,.85,.72][Qi];function Ga(){Qi=_u=za=Va=Ha=0,it("perf").textContent="\u6B63\u5728\u6D4B\u91CF\u5E27\u7387\u2026"}function Y0(n){if(!za)return za=n,!1;_u++;let e=n-za;if(e<4e3)return!1;let t=_u*1e3/e;if(za=n,_u=0,!Eo)return it("perf").textContent="\u5F53\u524D "+Math.round(t)+" \u5E27/\u79D2",!1;Va=t<xr()*.92?Va+1:0,Ha=t>xr()*.97?Ha+1:0;let i=Qi;return(Va>=2||t<xr()*.79)&&Qi<2&&Qi++,Ha>=12&&Qi>0&&Qi--,it("perf").textContent="\u5F53\u524D "+Math.round(t)+" \u5E27/\u79D2 \xB7 \u5206\u8FA8\u7387 "+Math.round(Hd()*100)+"%",i===Qi?!1:(Va=Ha=0,!0)}var Mu={value:new ct},Gd={value:new Je(.5,1)},xr=()=>zd[un],Z0=()=>e2[un],wu=()=>un===0;function es(n=!1){it("settings").hidden=!n,it("tune").setAttribute("aria-expanded",String(n))}async function Tu(n){if(!n){Ba?.pause();return}if(gr){Ba??=new Audio("lagoon.mp3"),Ba.loop=!0,Ba.volume=.42;try{await Ba.play()}catch{!document.hidden&&gr&&(gr=!1,it("sound").setAttribute("aria-checked","false"),zt("\u58F0\u97F3\u672A\u80FD\u64AD\u653E\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F"))}}}function J0(n,e,t){function i(){it("auto").setAttribute("aria-pressed",String(xn===-1)),document.querySelectorAll("[data-sky]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.sky===xn))),document.querySelectorAll("[data-quality]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.quality===un))),document.querySelectorAll("[data-fps]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.fps===xr()))),it("budget").textContent=R0[un]+" \u5E38\u4F4F \xB7 \u6700\u591A "+[2,6,12][un]+" \u5C3E\u5B50\u4EE3"}function s(r){xn=r,Oa("pudong",r),i(),K0(),e()}it("auto").onclick=()=>s(-1);for(let r of document.querySelectorAll("[data-sky]"))r.onclick=()=>s(+r.dataset.sky);for(let r of document.querySelectorAll("[data-quality]"))r.onclick=()=>{un=+r.dataset.quality,Ga(),Oa("quality",un),i(),n(),e()};for(let r of document.querySelectorAll("[data-fps]"))r.onclick=()=>{zd[un]=Dd(un,Number(r.dataset.fps)),Oa("fps-"+un,zd[un]),Ga(),i(),n(!1),e()};it("adaptive").setAttribute("aria-checked",String(Eo)),it("adaptive").onclick=()=>{Eo=!Eo,Oa("adaptive",Number(Eo)),it("adaptive").setAttribute("aria-checked",String(Eo)),Ga(),n(!1),e()},it("knock").setAttribute("aria-checked",String(To)),it("knock").onclick=()=>{To=!To,Oa("knock",Number(To)),it("knock").setAttribute("aria-checked",String(To)),e()},it("sound").onclick=()=>{gr=!gr,it("sound").setAttribute("aria-checked",String(gr)),Tu(gr),e()},it("tune").onclick=()=>{t(),es(it("settings").hidden),e()},i()}var kd=new ct,Od=new ct,Bd=new Je,W0=!1,Eu=co(Date.now()/1e3,null),$0=performance.now();function j0(n){n&&(Eu=n,$0=performance.now(),K0())}function K0(){let{location:n,rise:e,set:t,weather:i,status:s,stage:r,estimated:o}=Eu,a=s==="cached",c=xn<0?i?(a?"\u7F13\u5B58 \xB7 ":"")+i.name+" "+Math.round(i.temp)+"\xB0":r:t2[xn];it("dayName").textContent=c,it("skyIcon").setAttribute("href",xn<0&&i&&i.code>=51?"#rainIcon":xn===2||xn===-1&&r==="\u591C\u95F4"?"#moonIcon":xn<0&&i&&i.cloud>=35?"#cloudIcon":"#sunIcon"),it("city").textContent=n,it("wx").textContent=i?i.name+"  "+i.temp.toFixed(1)+" \xB0C":"\u5929\u6C14\u6682\u4E0D\u53EF\u7528",it("meteo").textContent=i?"\u4E91\u91CF "+Math.round(i.cloud)+"%  \xB7  \u98CE\u901F "+i.wind.toFixed(1)+" m/s  \xB7  "+Jt(i.observed)+(a?" \u7F13\u5B58":" \u6570\u636E"):"\u7EE7\u7EED\u6309\u4E0A\u6D77\u65F6\u95F4\u5207\u6362\u5149\u5F71",it("dawn").textContent=(o?"\u7EA6 ":"")+Jt(e),it("dusk").textContent=(o?"\u7EA6 ":"")+Jt(t),it("auto").textContent=xn<0?"\u540C\u6B65\u6D66\u4E1C \xB7 "+r:"\u6062\u590D\u6D66\u4E1C\u5B9E\u666F",it("wxPanel").classList.toggle("manual",xn>=0),Q0()}function Q0(){let n=Jt(Eu.now+(performance.now()-$0)*.001);it("localTime").textContent!==n&&(it("localTime").textContent=n)}function eg(n,e,t){it("settings").hidden||Q0();let{mix:i,cloud:s,rain:r,wind:o,fog:a,x:c,height:l}=Eu;xn<0?(kd.fromArray(i),Od.set(s,r,o,a),Bd.set(c,l)):(kd.set(0,0,0,0).setComponent(xn,1),Od.set(0,0,0,0),Bd.set(.5,1));let u=W0?1-Math.exp(-n*1.65):1;bu.value.lerp(kd,u),Mu.value.lerp(Od,u),Gd.value.lerp(Bd,u),W0=!0;let h=Mu.value,{y:d,z:m,w:g}=bu.value;Su.value=m,e.value=1-.082*d-.328*m-.031*g-(.073*h.x+.039*h.y+.03*h.w)*(1-.55*m),Vd.value=Math.max(0,Math.log2(t)*.82)}var{PI:Au,sin:Ii,cos:Cs,min:Wd,max:tg,sqrt:n2,abs:Xd}=Math,ng=2*Au,yn=W,Cu=`
uniform vec4 habitat;
uniform vec2 tide;
float current(vec3 p,float seconds){
 float phase=p.x*.005-p.z*.0047+p.y*.002;
 return (.55+.87*tide.x)*(sin(phase+seconds*.76)+.34*sin(phase*1.7+seconds*1.29));
}`,ig=`
uniform float t;
uniform vec4 conditions;
attribute vec4 bud;
`+Cu+`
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
}`,i2=`
attribute vec3 aux,pigment,root;
varying vec3 P,N,C,A;
`+ig+`
void main(){
 vec3 p=drift(position,root,maturity());
 P=p;N=normal;C=pigment;A=aux;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,s2=`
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
}`,r2=`
attribute vec3 root;
attribute vec2 tint;
uniform float px;
uniform vec4 skyMix;
varying vec3 C;
varying float alpha;
`+ig+`
void main(){
 float growth=maturity();
 vec3 p=drift(position,root,growth);
 float h=skyMix.z;
 float pulse=.81+.19*sin(t*1.06-p.y*.041+p.x*.022);
 alpha=(.48+.42*pulse)*h*growth;
 C=mix(vec3(.985,.28,.49),vec3(.084,.919,1.),tint.x);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p+vec3(0.,0.,1.),1.);
 gl_PointSize=max(1.,min(64.,px*tint.y*(.68+.32*pulse)*growth));
}`,o2=`
varying vec3 C;
varying float alpha;
void main(){
 vec2 d=gl_PointCoord*2.-1.;
 float r=dot(d,d);
 if(r>1.)discard;
 float falloff=max(0.,1.-r);
 gl_FragColor=vec4(C,alpha*(.31*falloff*falloff*falloff+.29*(1.-smoothstep(0.,.026,r))));
}`;function sg(n,e,t,i,s,r,o,a,c){let l=new zn,u=[],h=[],d=[],m=[],g=[],y=[],f=[],p=[],w=[],v=31523;function x(){return v=Math.imul(v,1664525)+1013904223>>>0,v/4294967296}function M(V){return new yn((V>>16)/255,(V>>8&255)/255,(V&255)/255)}function S(V,Y,Z,ne,ie,Se,le,z,q,te,ge=!1,J=-1){let ye=new ca(Y,Z,ne),ze=M(le[0]),k=M(le[1]),Le=le[2],Te=.87+.23*x(),xe=new yn(0,0,1),ae=[];for(let We=0;We<=z;We++){let K=We/z,pe=ye.getPoint(K),Fe=ye.getTangent(K);Xd(xe.dot(Fe))>.978&&(xe=new yn(1,0,0));let De=new yn().crossVectors(Fe,xe).normalize();xe=new yn().crossVectors(De,Fe).normalize();let D=Wd(1,Xd(pe.y-V.y)*V.x),A=ge?ie*(.76+.38*Ii(K*Au)+.24*Ii(Au*K*2.3))*(1-.956*K**13):ie+(Se-ie)*K,H=ze.clone().lerp(k,Wd(.999,.065+.9*D+.14*K)).multiplyScalar(Te);ae.push({p:pe,side:De,front:xe,size:A,tone:H,h:D})}return l.grid(z,q,Le,(We,K)=>{let{p:pe,side:Fe,front:De,size:D,tone:A,h:H}=ae[Math.round(We*z)],ee=K*ng,re=pe.clone().addScaledVector(Fe,D*Cs(ee)).addScaledVector(De,D*Ii(ee));return u.push(A.x,A.y,A.z),h.push(te.x,V.y,V.z),y.push(Y.x,Y.y,Y.z,J),[re.x,re.y,re.z,ge?We:Se<1?tg(H*.77,We):H*.77,K]}),(ge||Se<1.12&&x()<.43)&&(d.push(ne.x,ne.y,ne.z),m.push(Le,(ge?26:14)*(.75+x()*.5)),g.push(te.x,V.y,V.z),f.push(Y.x,Y.y,Y.z,J)),ye}function E(V,Y,Z){let{x:ne,y:ie,z:Se}=V;l.grid(4,9,-1,(le,z)=>{let q=ng*z,te=(le-.5)*Au,ge=1+.18*Cs(3*q+ne)+.11*Ii(5*q+ie+le*3),J=Cs(te)*ge,ye=ne+Y*J*Cs(q),ze=ie+Z*(Ii(te)-.22+.17*J*Cs(q*4+ne)),k=.29+.17*Ii(q*3+ne)+le*.43;return u.push(.11+.25*k,.14+.16*k,.225+.15*k),h.push(ne,ie,.002),y.push(ne,ie,Se,-1),[ye,ze,Se+Y*.71*J*Ii(q),le,z]})}function R(V,Y,Z,ne,ie,Se,le){let z=new yn(1/ne,900-Y,.089),q=new yn(V,z.y,Z);function te(J,ye,ze,k,Le,Te){let xe=(x()-.5)*.39,ae=J.clone().add(new yn(Ii(ye)*ze,Cs(ye)*ze,(x()-.45)*ze*.43)),We=J.clone().lerp(ae,.54).add(new yn(Cs(ye)*xe*ze,-Ii(ye)*xe*ze,(x()-.5)*.17*ze)),K=Le===0,pe=K?.86*(Xd(ae.x*.077+ae.y*.119)%1)**2-.18:-1,Fe=S(z,J,We,ae,k,K?.63:k*.72,Se,Le>=2?4:3,Le>1?5:4,q,!1,pe);if(K)return;let De=Te*(.36+x()*.42);te(ae,ye*.58+.21*ie+(x()-.52)*.44,ze*(.68+.14*x()),k*.729,Le-1,-Te),te(Fe.getPoint(.5+.24*x()),tg(-1.41,Wd(1.41,ye*.78+De)),ze*(.65+.24*x()),k*.67,Le-1,Te)}E(q,.145*ne,.075*ne);let ge=q.clone().add(new yn(ne*.115*ie,.137*ne,3));S(z,q,q.clone().lerp(ge,.56),ge,ne*.061,ne*.029,Se,3,6,q);for(let J=-1;J<=1;J++)te(ge,ie+.76*J,ne*(J===0?.315:.286),ne*.024,le,J<0?-1:1)}function b(V,Y,Z,ne,ie,Se,le){let z=new yn(1/ie,900-Y,.11),q=new yn(V,z.y,Z);E(q,ne*.88,ne*.32);for(let te=0;te<Se;te++){let ge=te*2.39996,J=n2((te+.33)/Se),ye=Cs(ge)*ne*J,ze=Ii(ge)*ne*J*.53,k=new yn(V+.62*ye,z.y-1-.15*ze,Z+ze),Le=ie*(1.15-.51*J)*(.84+x()*.27),Te=new yn(V+ye+Le*(.25-x()*.39),k.y+Le,k.z+ze*.59),xe=k.clone().lerp(Te,.49).add(new yn(Le*(.38-x()*.66),0,Le*.083));S(z,k,xe,Te,Le*(.071+.064*x()),0,le,te<8?6:7,6,q,!0,J>.81?(J-.82)*4-.17:-1)}}let _=[8858957,16755841,.04],C=[5580644,16427479,.24],T=[739666,6605997,.97],P=[8208697,16757858,.125];R(1464,595,74,143,-.38,_,3),b(411,715,236,29,57,10,C),b(1458,770,298,37,64,12,T),b(78,793,264,46,83,10,_),p.push(l.ix.length),w.push(d.length/3),R(137,539,93,101,.44,P,3),b(572,772,152,25,46,10,T),b(1247,746,256,25,42,9,_),b(1561,626,212,31,55,10,C),p.push(l.ix.length),w.push(d.length/3),R(38,694,247,112,.59,C,3),b(236,833,314,38,58,14,T),b(1344,836,320,32,60,13,C),b(1545,790,308,37,83,12,_),p.push(l.ix.length),w.push(d.length/3);let L=l.finish();L.setAttribute("pigment",new at(u,3)),L.setAttribute("root",new at(h,3)),L.setAttribute("bud",new at(y,4));let U={t:e,daylight:t,skyMix:i,conditions:s,px:r,habitat:o,tide:a,reef:{value:c}},F=new ht(L,new et({uniforms:U,vertexShader:i2,fragmentShader:s2,side:Et}));F.renderOrder=3,n.add(F);let N=new Ft;N.setAttribute("position",new at(d,3)),N.setAttribute("root",new at(g,3)),N.setAttribute("tint",new at(m,2)),N.setAttribute("bud",new at(f,4));let O=new Yi(N,new et({uniforms:U,vertexShader:r2,fragmentShader:o2,transparent:!0,depthWrite:!1,blending:Js}));return O.renderOrder=1150,n.add(O),(V,Y)=>{L.setDrawRange(0,p[V]),O.visible=Y>.003,N.setDrawRange(0,w[V])}}var Po={value:1},qa={value:new W(1,.4,.5)},og=qa.value.clone(),Jd={value:0},rg={value:0},Yd={value:1},Co=new ct(.35,.35,.18,.45),Xa={value:Co.clone()},ag=Co.clone(),Ro={value:new Je(.5,0)},cg=.5,lg={value:new Je(0,.22)},ug=!1,hg=Yd,Zd=n=>{};function dg(n){Po.value=n===0?0:n===2?2:1,Zd(Po.value)}function fg(n){ug=[95,96,99].includes(n?.weather?.code)}function $d(n){if(!n)return;let e=(i,s)=>Number.isFinite(i)?Math.max(0,Math.min(1,i)):s;og.set(e(n.quality,1),e(n.phyto,.4),e(n.algae,.5));let t=n.habitat;ag.set(e(t?.coral,Co.x),e(t?.grass,Co.y),e(t?.film,Co.z),e(t?.plankton,Co.w)),cg=e(t?.flow,.5)}var qd=410228;function Gn(){return qd=Math.imul(qd,1664525)+1013904223>>>0,qd/4294967296}var a2=`
varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,c2=`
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
}`;function l2(){let n=[],e=[];function t(r,o){let a=n.length/3,c=o.map(([l,u])=>new Je(l,900-u));for(let l of c)n.push(l.x,l.y,r);for(let l of da.triangulateShape(c,[]))e.push(...l.map(u=>u+a))}t(239,[[1117,786],[1148,771],[1154,760],[1170,756],[1172,747],[1188,744],[1200,730],[1218,725],[1220,710],[1241,702],[1261,688],[1297,684],[1326,763],[1326,859],[1226,859],[1213,821],[1173,810],[1144,810],[1144,800],[1116,795]]),t(72,[[0,519],[32,515],[68,512],[113,511],[116,490],[136,480],[174,481],[197,492],[239,490],[264,495],[294,489],[319,495],[348,509],[371,513],[401,525],[362,536],[317,555],[303,565],[334,569],[290,584],[244,590],[251,605],[300,617],[330,633],[313,671],[191,696],[0,696]]),t(168,[[0,655],[45,683],[112,707],[146,724],[163,754],[194,772],[223,798],[245,826],[267,858],[313,891],[316,900],[0,900]]),t(126,[[1220,786],[1264,754],[1284,748],[1324,747],[1344,733],[1368,718],[1438,715],[1393,690],[1481,678],[1530,648],[1581,641],[1600,629],[1600,900],[1250,900]]),t(51,[[1600,0],[1379,0],[1364,16],[1329,23],[1321,65],[1298,79],[1316,106],[1308,131],[1338,164],[1368,158],[1398,139],[1446,164],[1477,217],[1523,239],[1537,243],[1555,317],[1544,344],[1565,378],[1550,402],[1558,459],[1600,483]]);let i=new Ft;i.setAttribute("position",new at(n,3)),i.setIndex(e);let s=new ht(i,new qs({colorWrite:!1,side:Et,depthWrite:!0}));return s.renderOrder=-990,s}async function pg(n,e,t,i,s,r,o){let a=await new pa().loadAsync("reef.png");a.anisotropy=2;let c={image:{value:a},skyMix:i,focus:s,conditions:r,sunArc:o,t:e,daylight:t,quality:Po,cellDensity:qa,flash:rg,habitat:Xa},l=new ht(new On(1600.5,900.5),new et({vertexShader:a2,fragmentShader:c2,uniforms:c,depthWrite:!1}));l.position.set(800,450,-810),l.renderOrder=-1e3,n.add(l,l2());let u=sg(n,e,t,i,r,Yd,Xa,Ro,a),h=0,d=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;l.onBeforeRender=()=>{let m=e.value,g=Math.min(.25,Math.max(.001,m-h));h=m;let y=1-Math.exp(-g*.54);qa.value.lerp(og,y),Xa.value.lerp(ag,y),Ro.value.set(Ro.value.x+(cg-Ro.value.x)*y,i.value.z),Yd.value=hg.value,lg.value.set(s.value,.22+.37*(o.value.x-.5)),Jd.value=r.value.z*.74+r.value.y*.26;let f=(m+39)%67;rg.value=!d&&ug&&Po.value>0&&f<2?Math.sin(f*Math.PI*.5)**3*r.value.y:0,u(Po.value,i.value.z)}}function mg(n,e,t,i){hg=i;let s=new Ft,r=[],o=[];for(let l=0;l<780;l++){let u=l%10===9,h=Math.floor(l/10)%5;r.push(u?[98,366,1173,1417,1504][h]+48*Gn():1600*Gn(),900*Gn(),u&&h===0?272+Gn()*154:-440+Gn()*830),o.push(Gn(),Gn(),u?1:l%13===0?2:0)}s.setAttribute("position",new at(r,3)),s.setAttribute("attr",new at(o,3));let a=new et({transparent:!0,depthWrite:!1,blending:Js,uniforms:{t:e,daylight:t,px:i,cellDensity:qa,swell:Jd,optics:lg,habitat:Xa,tide:Ro},vertexShader:`
 ${Cu}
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
 }`}),c=new Yi(s,a);return c.frustumCulled=!1,c.renderOrder=1200,n.add(c),c}function gg(n,e,t){let i=new zn,s=[],r=[],o=[],a=[[46,-10,31,192,95],[143,-7,16,80,58],[460,-12,23,84,80],[1274,-13,22,126,67],[1520,0,31,201,136],[1596,70,8,145,27],[973,-13,13,56,72]];for(let[u,h]of[[0,.55],[.55,.82],[.82,1]]){for(let[d,m,g,y,f]of a)for(let p=Math.floor(u*g);p<Math.floor(h*g);p++){let w=2*Gn()-1,v=d+w*f*.68,x=(.32+Gn()*.78)*y,M=(Gn()-.5)*x*.93,S=(.021+Gn()*.055)*x,E=Gn()*20,R=370+Gn()*32,b=Math.abs(w)**2*1.21-.58+.07*Math.sin(E);i.grid(10,3,E,(_,C)=>{let T=S*(.12+Math.pow(Math.sin(Math.PI*(.07+.925*_)),.56))*(1-.76*_**9);return r.push(x,Math.sin(E)*.38,M/x),o.push(v,m,b),[v+_*M+_*x*.125*Math.sin(E+_*3.75)+(C-.5)*T*(.73+.31*Math.cos(E+_*6)),m+x*_,R+Math.sin(C*Math.PI)*T*.23+_*8]})}s.push(i.ix.length)}let c=i.finish();c.setAttribute("stem",new at(r,3)),c.setAttribute("runner",new at(o,3));let l=new ht(c,new et({side:Et,uniforms:{t:e,daylight:t,swell:Jd,cellDensity:qa,habitat:Xa,tide:Ro},vertexShader:`
 ${Cu}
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
 }`}));Zd=u=>l.geometry.setDrawRange(0,s[u]),Zd(Po.value),l.renderOrder=1,n.add(l)}var oe=n=>document.getElementById(n),_n=document.body,tn=oe("view"),hn=(n,e,t)=>Math.min(Math.max(n,e),t),fi,Ps,is,Ui={value:0},Cn={value:1},Du={value:1},yt=0,vt=0,ef=1,rt=1,Lt=1,Qn=800,ei=450,Ot=1,ti=800,ni=450,nn=-1,ft=[],nt=[],rs=new wo,os=!1,vn,Iu,xg;At.push(...cu);var Ru=0,Kn=0,ss=[],Us="",ns=!1,ts=0,Ya=0,Uu=0,Eg,Ag,Cg,Rg,Is=!1,Mr,Pn=!1,pi,Rn=null,rf,Bt,Pg=0,Do=new Fn,Ls=new Fn,Za=new Fn,Ig,di=-1;function Lg(n){let e=nt.findIndex(t=>t.id===n);e<0||(Xt(!1),ft[e].obj.visible||(di=e,Ns()),Ja(e))}function u2(n){br=0,Pg=n.nest.id,Xt(!1),Ni(!1),Ls.visible=Za.visible=Do.visible=!1,Bt.open(n,nt)}var Dg="hunter";function Ug(){!Ge.water?.web||Bt.active||(br=0,Dg=Pn||"hunter",Xt(!1),Ni(!1),Ls.visible=Za.visible=Do.visible=!1,Bt.openChase(Ge.water.web))}function Ng(n){let e=Bt.chasing;Bt.end(),Ls.visible=Za.visible=Do.visible=!0,Xt(),n&&e?Sr(Dg):n&&(Ge.open(!0),mi.openAlbum(Pg)),Wt()}var Pu=!1;function Fg(){if(!fi||!os||Pu)return;let n=Bt.active?Bt.filename:"\u73CA\u745A\u6D45\u6E7E";Pu=!0,requestAnimationFrame(()=>{try{fi.render(Ps,is),tn.toBlob(e=>{if(Pu=!1,!e){zt("\u7167\u7247\u672A\u751F\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");return}let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="\u6F6E\u6C50-"+n+"-"+new Date(Date.now()+288e5).toISOString().slice(0,19).replace(/[T:]/g,"-")+".png",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4),zt("\u7167\u7247\u5DF2\u751F\u6210 \xB7 "+tn.width+" \xD7 "+tn.height)},"image/png")}catch{Pu=!1,zt("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u8FD9\u5F20\u7167\u7247")}})}var mi=B0(Fu,zt,u2,(n,e,t,i,s)=>rf(n,e,t,i,s),Lg),Ge=V0(n=>{Ge.open(!1),Ja(n)},n=>ft[n]?.obj.visible,mi),yg=!1,tf="",nf=null,br=0,Wn=Wm({water:()=>Ge.water,animals:()=>nt,wake:Wt,notify:zt,portrait:n=>rf(Ge.water?.life.young.find(e=>e.id===n.uid)??n,n.marking,["\u4ED4\u9C7C","\u5E7C\u9C7C"].includes(n.stage),n.genes,Ge.water?.life.now),go(n){let e=Ge.water.life,t=Object.keys(e.fish).find(i=>e.fish[i].uid===n);t?Lg(+t):e.young.some(i=>i.id===n)?Fu({type:"young",id:n}):zt("\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\u6D45\u6E7E\uFF0C\u53EF\u5728\u65CF\u8C31\u67E5\u770B")},showNest:n=>{Xt(!1),Ge.open(!0),mi.openAlbum(n)}});function Nu(n=null){nf=n,oe("pressEntry").hidden=Rn?.type==="nest",oe("lineButton").hidden=n===null}function kg(){let n=Ge.water?.web;if(!n||!Pn)return;let e=Pn==="hunter",t=Pn+":"+Ge.water.lastUpdate;if(t===tf)return;tf=t;let i=a=>Math.round(a*100)+"%";oe("name").textContent=e?"\u84DD\u80CC\u91D1\u5C3E\u730E\u9C7C":"\u94F6\u9CDE\u5C0F\u9C7C\u7FA4",oe("latin").textContent="\u7901\u95F4\u98DF\u7269\u7F51",oe("mood").textContent=e?"\u6355\u98DF\u8005":"\u9975\u9C7C",oe("which").textContent="\u8DDF\u968F\u79CD\u7FA4",oe("switchShoal").textContent=e?"\u770B\u94F6\u9CDE\u9C7C\u7FA4":"\u770B\u730E\u9C7C";let s=document.createElement("strong");s.textContent=e?"\u730E\u9C7C\u4E30\u5EA6 "+i(n.hunters)+"\u3000\u6355\u98DF\u5F3A\u5EA6 "+i(n.hunt):"\u9975\u9C7C\u4E30\u5EA6 "+i(n.forage)+"\u3000\u8349\u7901\u5E87\u62A4 "+i(n.refuge);let r=e?"\u5B83\u6CBF\u9C7C\u7FA4\u8FB9\u7F18\u8FFD\u9010\u6389\u961F\u7684\u94F6\u9CDE\u5C0F\u9C7C\u3002\u5E38\u9A7B\u9C7C\u3001\u5E7C\u9C7C\u548C\u9C7C\u5375\u90FD\u4E0D\u5728\u5B83\u7684\u98DF\u8C31\u91CC\u3002":"\u5B83\u4EEC\u4EE5\u6D6E\u6E38\u751F\u7269\u4E3A\u98DF\uFF0C\u501F\u6D77\u8349\u548C\u73CA\u745A\u8EB2\u907F\u730E\u9C7C\u3002\u753B\u9762\u4E2D\u7684\u9C7C\u6570\u4F1A\u968F\u753B\u8D28\u8C03\u6574\u3002",o=document.createElement("small");o.textContent="\u6A21\u62DF\u79CD\u7FA4\uFF0C\u65E0\u4E2A\u4F53\u7F16\u53F7"+(n.lastCatch?" \xB7 \u6700\u8FD1\u6355\u98DF "+Jt(n.lastCatch):""),oe("shoalInfo").replaceChildren(s,r,document.createElement("br"),o)}function Sr(n){Xt(!1),Ni(!1),Pn=n,tf="",_n.classList.add("tracking"),oe("card").classList.remove("lifted"),oe("card").classList.add("shoalCard"),oe("card").hidden=!1,kg(),Ot=n==="hunter"?yt<vt?2.74:3.94:yt<vt?1.42:2.93,Wt()}function h2(){if(yg)return;yg=!0;let n=new URLSearchParams(location.search),e=s=>n.getAll(s).length===1?n.get(s):"",t=e("nest"),i=e("fish");if(e("shoal")==="chase")Ug();else if(e("shoal")==="hunter"||e("shoal")==="school")Sr(e("shoal"));else if(e("lab")==="1")Wn.compare();else if(e("archive")==="photos")Wn.gallery();else if(i&&/^-?[1-9][0-9]{0,12}$/.test(i))Wn.family(+i);else if(e("archive")==="1")Wn.family();else if(t&&/^[1-9][0-9]{0,14}$/.test(t)){let s=Ge.water.life,r=+t;if(Aa(s).some(o=>o.id===r))Ge.open(!0),mi.openAlbum(r);else{let o=[...s.events].reverse().findIndex(c=>c.nest===r);if(o<0){Wn.family(void 0,r);return}Ge.open(!0),mi.tab(!0);let a=oe("lifeEvents").children[o];a&&(a.style.outline="2px solid #8feade",a.scrollIntoView({block:"center"}))}}}function Og(n,e,t){Xt(!1),ti=n,ni=e,Ot=t,Ou()}oe("coralView").onclick=()=>Og(1414,529,yt<vt?2.05:2.85);oe("grassView").onclick=()=>Og(121,771,yt<vt?2.16:2.8);oe("watchChase").onclick=Ug;oe("huntView").onclick=()=>Sr("school");oe("seeHunter").onclick=()=>Sr("hunter");oe("switchShoal").onclick=()=>Sr(Pn==="hunter"?"school":"hunter");oe("openPedigree").onclick=()=>Wn.family();oe("openPhotos").onclick=Wn.gallery;oe("testWater").onclick=()=>{Ge.water&&Wn.compare()};oe("lineButton").onclick=()=>{nf!==null&&Wn.family(nf)};function Fu(n){Xt(!1),Ni(!1),_n.classList.add("tracking"),Rn=n,mi.observe(n),Nu(n.type==="young"?n.id:null),oe("card").hidden=!1,Ot=n.type==="young"?hn(yt/(rt*154),3.2,6.4):hn(yt/(rt*209),1.73,5.8),Wt()}function d2(){if(!Rn)return;let n=pi.position(Rn);if(!n){let e=Ge.water?.life?.young?.find(i=>i.nest===Rn.id);if(Rn.type==="nest"&&e){Fu({type:"young",id:e.id}),zt("\u9C7C\u5375\u5DF2\u5B75\u5316\uFF0C\u6B63\u5728\u8DDF\u968F\u65B0\u751F\u4ED4\u9C7C");return}let t=Rn.type==="nest"?"\u6C42\u5076\u7ED3\u675F\uFF0C\u4EB2\u9C7C\u6682\u7F13\u7E41\u6B96":"\u8FD9\u6761\u9C7C\u5DF2\u8FC1\u5F80\u5916\u7901";Xt(),zt(t);return}ti=n.x,ni=n.y+Math.min(vt*.19,oe("card").offsetHeight*.58)/(Ot*rt),oe("card").classList.remove("lifted")}function vg(n){if(nn>=0&&Ge.water){let e=nt[nn]?.id;Ge.water.life.fish[e]?.uid!==n.life.fish[e]?.uid&&(Xt(),zt("\u6D45\u6E7E\u8FCE\u6765\u65B0\u4E00\u4EE3\uFF0C\u53EF\u5728\u5BB6\u65CF\u76F8\u518C\u67E5\u770B"))}pi.update(n.life,nt),mi.update(n,Is);for(let e=0;e<nt.length;e++){let t=nt[e],i=n.life.fish[t.id];i&&(t.genes=i.genes,rr(ft[e],i,n.life.now))}}function _g(n){j0(n),fg(n)}var Bg=n=>n.k>=9?lu(n,Ui,Cn,Su):n.k===8?ou(n,Ui,Cn):Ss(n,Ui,Cn);function Ns(){let n=0,e=di>=0&&!yu(nt[di],di,yr())?nt.findIndex((t,i)=>t.k===nt[di].k&&yu(t,i,yr())):-1;ft.forEach((t,i)=>{t.obj.visible=i!==e&&(i===di||yu(nt[i],i,yr())),t.obj.visible&&n++}),pi.setLevel(yr()),oe("count").textContent="18 \u7C7B \xB7 "+n+" \u4E2A"+(pi.count?" + "+pi.count+" \u5C3E\u5B50\u4EE3":""),nn>=0&&(oe("next").hidden=wu()||nt.filter((t,i)=>t.k===nt[nn].k&&ft[i].obj.visible).length<2),dg(Ao()),Eg.geometry.setDrawRange(0,[300,540,780][Ao()])}function No(){Us="",zt(),_n.classList.remove("aiming");for(let n of["feed","tap","wave"])oe(n).setAttribute("aria-pressed","false")}function ku(){ns=!1,oe("tour").setAttribute("aria-pressed","false"),oe("tourCaption").hidden=!0,Di=-1}function jd(n){let e=Us===n;Ge.open(!1),es(),ku(),No(),!(e||!Is)&&(Us=n,oe(n).setAttribute("aria-pressed","true"),_n.classList.add("aiming"),zt(n==="wave"?"\u70B9\u4E00\u4E0B\u9C7C\u7FA4\u9644\u8FD1\uFF0C\u5411\u5B83\u4EEC\u62DB\u624B":n==="tap"?"\u70B9\u4E00\u4E0B\u6C34\u9762\uFF0C\u8F7B\u6572\u7F38\u58C1":"\u70B9\u4E00\u4E0B\u6C34\u9762\uFF0C\u6492\u4E0B\u9C7C\u98DF",0),Wt())}async function f2(n){let e=Us,t=hn(Qn+(n.clientX-yt/2)/(rt*Lt),0,1600),i=hn(ei+(n.clientY-vt/2)/(rt*Lt),0,900);No(),e==="tap"&&q0()&&!D0(n.clientX/yt*2-1)&&zt("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u64AD\u653E\u6572\u51FB\u58F0");try{let s=await fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:e,x:t,y:i,tier:yr()})});if(s.status===429)zt("\u7A0D\u7B49\u7247\u523B\uFF0C\u8BA9\u9C7C\u7FA4\u7F13\u4E00\u7F13");else if(s.status===409&&e==="feed")zt("\u6D45\u6E7E\u6B63\u5728\u6362\u6C34\u589E\u6C27\uFF0C\u6C34\u8D28\u6062\u590D\u540E\u518D\u6295\u5582");else if(!s.ok)zt("\u4E92\u52A8\u672A\u751F\u6548\uFF0C\u8BF7\u68C0\u67E5\u6816\u5C9B\u767B\u5F55\u72B6\u6001");else if(e==="wave"){let{count:r}=await s.json();zt(r?r+" \u6761\u9C7C\u6CE8\u610F\u5230\u4E86\u4F60":"\u9644\u8FD1\u6CA1\u6709\u9C7C\u56DE\u5E94\uFF0C\u8BD5\u8BD5\u9760\u8FD1\u6E38\u52A8\u7684\u9C7C\u7FA4")}}catch{zt("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u4E92\u52A8\u672A\u9001\u8FBE")}}var bg=["nest",9,"silver",1,"fan",8,"pearl",10,"grass",3,11,0,12,6,4,14,2,16,7],Di=-1,of=0,vr=!0;try{vr=localStorage.getItem("tide-subtitles")!=="0"}catch{}function Mg(n){let e=Ge.water?.life,t=(r,o)=>ft[o]?.obj.visible,i=n==="pearl"?nt.findIndex((r,o)=>t(r,o)&&e?.fish[r.id]?.genes?.rare):-1;if(i>=0)return i;let s=[];for(let r=0;r<nt.length;r++)t(nt[r],r)&&nt[r].k===n&&s.push(r);return s[of%s.length]??-1}function p2(n){if(!ns||!ft.length)return;ts+=n,ts>22&&(ts=0,Ya=(Ya+1)%bg.length,Di=-1,Ya||of++);let e=bg[Ya],t=Ge.water?.life,i=t?.nests.find(g=>g.laid<=t.now),s=t?.young[0],r=hn(Math.min(ts/6,(22-ts)/5),0,1),o=r*r*(3-2*r),a=800,c=450,l=1.35,u="",h="";if(e==="nest"&&(i||s)){let g=i||s;a=g.x,c=g.y-(i?10:55),l=yt<vt?1.9:3.05,u=i?"\u5B88\u5728\u5375\u65C1":"\u65B0\u751F\u7684\u6D45\u6E7E",h=i?"\u7B2C "+g.id+" \u7A9D \xB7 "+g.count+" \u679A"+At[g.k][0]+"\u5375":"\u7B2C "+g.nest+" \u7A9D \xB7 "+At[g.k][0]+"\u5E7C\u9C7C"}else if(e==="silver")a=Mr.x,c=330,l=yt<vt?1.28:2.12,u="\u94F6\u9CDE\u6C34\u9053",h="\u7559\u610F\u9C7C\u7FA4\u8FB9\u7F18\u7684\u8FFD\u9010";else if(e==="fan"||e==="grass"){let g=e==="fan";a=g?1414:128,c=g?529:772,l=yt<vt?1.77:2.36,a+=Math.sin(ts*.16)*26,u=g?"\u6D77\u6247\u7901":"\u6D77\u8349\u6E7E",h=g?"\u679D\u68A2\u968F\u6D77\u6D41\u8212\u5C55":"\u6C14\u6CE1\u6B63\u4ECE\u6D77\u8349\u95F4\u5347\u8D77"}else{(Di<0||!ft[Di]?.obj.visible)&&(Di=Mg(e==="nest"?2:e),Di<0&&(Di=Mg(6)));let g=ft[Di],y=nt[Di];if(!g||!y)return;let f=t?.fish[y.id],p=g.obj;a=p.position.x,c=900-p.position.y,l=hn(Math.min(yt*.37,vt*.34)/(rt*y.L),1.15,2.6),u=Ge.water.names?.[y.id]||At[y.k][0],h=(f?.genes?.rare?"\u73CD\u73E0\u5F02\u8272 \xB7 ":f?"\u7B2C "+f.generation+" \u4EE3 \xB7 ":"")+At[y.k][1]}ti=a,ni=c,Ot=1+(l-1)*o;let d=oe("tourCaption"),m=vr&&ts>4&&ts<12;d.hidden===m&&(d.hidden=!m),m&&oe("tourTitle").textContent!==u&&(oe("tourTitle").textContent=u),m&&oe("tourDesc").textContent!==h&&(oe("tourDesc").textContent=h)}function Ds(n=""){oe("warning").textContent=n,oe("warning").hidden=!n}function Wt(){_n.classList.remove("quiet"),clearTimeout(xg),xg=setTimeout(()=>{oe("catalog").hidden&&oe("settings").hidden&&oe("ecoPanel").hidden&&!Us&&_n.classList.add("quiet")},4500)}function Uo(){yt=innerWidth,vt=innerHeight,ef=Math.min(window.devicePixelRatio||1,Math.sqrt(Z0()/(yt*vt)),2)*Hd(),fi.setDrawingBufferSize(yt,vt,ef),rt=Math.max(yt/1600,vt/900)}function m2(){let n=yt/(2*Lt*rt),e=vt/(2*Lt*rt);Qn=hn(Qn,n,1600-n),ei=hn(ei,e,900-e),is.left=Qn-n,is.right=Qn+n,is.top=900-ei+e,is.bottom=900-ei-e,is.updateProjectionMatrix(),Du.value=Lt*rt*ef,wm(Du.value)}function Ou(){let n=yt/(2*Ot*rt),e=vt/(2*Ot*rt);ti=hn(ti,n,1600-n),ni=hn(ni,e,900-e)}function Io(n,e=yt/2,t=vt/2){ku(),es();let i=hn(n,1,Rn?8:4.5);nn===-1&&(ti+=(e-yt/2)*(1/Ot-1/i)/rt,ni+=(t-vt/2)*(1/Ot-1/i)/rt),Ot=i,Ou(),Wt()}function Kd(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):_n.requestFullscreen?_n.requestFullscreen().catch(()=>Ds("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F")):_n.webkitRequestFullscreen?_n.webkitRequestFullscreen():(Ds("\u8BF7\u7528\u6D4F\u89C8\u5668\u7684\u5168\u5C4F\u6A21\u5F0F\u89C2\u770B"),setTimeout(()=>Ds(),3200))}function Ni(n){Ge.open(!1),es(),No(),n&&!oe("list").childElementCount&&g2(),oe("catalog").hidden=!n,_n.classList.toggle("browsing",n),Wt()}function Xt(n=!0){di>=0&&(di=-1,Ns()),Pn=!1,Rn=null,oe("card").classList.remove("shoalCard"),Nu(),mi.end(),Ge.open(!1),Ge.selected(-1),ku(),es(),No(),nn=-1,_n.classList.remove("tracking"),oe("card").hidden=!0,n&&(Ot=1,ti=800,ni=450),Wt()}function Ja(n){if(n<0||!ft[n])return;di>=0&&n!==di&&(di=-1,Ns()),Pn=!1,Rn=null,oe("card").classList.remove("shoalCard"),Nu(),mi.end(),ku(),Ni(!1),nn=n,_n.classList.add("tracking");let e=nt[n],t=e.k,i=At[t];oe("name").textContent=i[0],oe("latin").textContent=i[1],oe("desc").textContent=i[2];let s=nt.filter((r,o)=>r.k===t&&ft[o].obj.visible);oe("next").hidden=wu()||s.length===1,oe("which").textContent=oe("next").hidden?"\u8DDF\u968F\u4E2D":"\u8DDF\u968F\u4E2D  \xB7  "+(s.indexOf(e)+1)+" / "+s.length,Ge.selected(n),Nu(Ge.water?.life.fish[e.id]?.uid??null),oe("card").hidden=!1,Ot=hn(Math.min(yt*.35,vt*.32)/(rt*e.L),1.58,4.35),Wt()}function g2(){fi.setDrawingBufferSize(192,132,1),fi.setClearColor(0,0);for(let i=0;i<At.length;i++){let s=new li,r=new Zn(-.68,.68,.47,-.47,.1,4400);r.position.set(0,0,1900);let a=Bg({k:i,L:1,seed:.55});a.pose(0,900,122,0,0,.09,i===10?.65:i===9?.45:i===12?.89:0,.23),a.obj.position.set(i===13?-.14:i===10?.18:0,i===8?.17:i===3?-.09:0,0),a.obj.scale.setScalar({8:.64,3:.94,9:1.03,10:.87,11:.86,13:.81,15:.9}[i]||1.07),s.add(a.obj),fi.render(s,r);let c=new Image;c.alt="",c.src=tn.toDataURL("image/png");let l=document.createElement("button");l.append(c,document.createTextNode(At[i][0])),oe("list").appendChild(l),l.onclick=()=>{let u=1/0,h=-1;nt.forEach((d,m)=>{if(d.k!==i||!ft[m].obj.visible)return;let g=ft[m].obj.position,y=Math.abs(g.x-800)+Math.abs(g.y-450)*.65-g.z*.2;y<u&&(u=y,h=m)}),Ja(h)},a.obj.material.dispose()}let n=new li,e=new Zn(-56,56,38.5,-38.5,.1,4e3);e.position.z=1500;let t=fo({value:1},4);n.add(t.school);for(let[i,s]of[["hunter","\u84DD\u80CC\u91D1\u5C3E\u730E\u9C7C"],["school","\u94F6\u9CDE\u5C0F\u9C7C\u7FA4"]]){let r=document.createElement("button"),o=document.createElement("small");r.className="podLink",o.textContent="\u98DF\u7269\u7F51 \xB7 \u8DDF\u968F\u79CD\u7FA4 \u203A";let a=i==="hunter",c=new Image,l=a?[[0,0,47,.05]]:[[9,24,18,.05],[-27,5,17,-.12],[16,-5,22,.12],[-15,-24,15,.08]];t.mesh.instanceCount=l.length,l.forEach(([u,h,d,m],g)=>{t.coords.setXYZW(g,u,900-h,d,m),t.swim.setXYZW(g,.09,g*2.18,a?1:0,.14)}),t.coords.needsUpdate=t.swim.needsUpdate=!0,fi.render(n,e),c.alt="",c.src=tn.toDataURL("image/png"),r.append(c,s,o),r.onclick=()=>Sr(i),oe("list").append(r)}t.school.material.dispose(),t.mesh.dispose(),Uo()}function zg(){if(document.hidden)return;let n=new EventSource("./live");vn=n,n.addEventListener("lagoon",e=>{if(n!==vn)return;let t=JSON.parse(e.data);rs=new wo(t.dt*1e3),nt=t.fish,Di=-1,Ru=t.tickBase||0,_g(t.sky),ss=t.events,Is=t.canTouch,oe("feed").hidden=oe("tap").hidden=oe("wave").hidden=!Is,oe("hoverOption").hidden=!Is||!matchMedia("(any-hover: hover)").matches,!Is&&Us&&No();for(let i of ft)Do.remove(i.obj),i.obj.material.dispose();ft=nt.map(i=>{let s=Bg(i);return Do.add(s.obj),s}),vg(t.eco),oe("foodLeft").hidden=!0,Ns(),Ge.initial(nt,t.eco,t.behavior),$d(t.eco),Mr.sync(t.eco,Kn,!0)}),n.addEventListener("sky",e=>{n===vn&&_g(JSON.parse(e.data))}),n.addEventListener("ecology",e=>{if(n!==vn)return;let t=JSON.parse(e.data),i=pi.count;if(!Bt.active&&Ge.water){let s=t.life.events.at(-1);s&&s.at>Ge.water.life.now?Wn.request("\u7B2C "+s.nest+" \u7A9D \xB7 "+s.type+"\u65F6\u7684\u6D45\u6E7E"):t.web.captures>Ge.water.web.captures&&(br=performance.now()+1850)}vg(t),Ge.readings(t),$d(t),Mr.sync(t,Kn),pi.count!==i&&Ns()}),n.addEventListener("names",e=>{if(n!==vn||!Ge.water)return;let t={...Ge.water,names:JSON.parse(e.data)};mi.update(t,Is),Ge.readings(t)}),n.addEventListener("behavior",e=>{n===vn&&Ge.movement(JSON.parse(e.data))}),n.addEventListener("bites",e=>{if(n===vn)for(let{serial:t,bite:i}of JSON.parse(e.data)){let s=ss.find(r=>r.serial===t);s&&!s.bites.some(r=>r.i===i.i)&&s.bites.push(i)}}),n.addEventListener("wave",e=>{if(n!==vn||Bt.active||document.hidden)return;_r=JSON.parse(e.data),_r.until=performance.now()+1750;let t=oe("greeting");t.hidden=!1;for(let i of t.getAnimations({subtree:!0}))i.currentTime=0}),n.addEventListener("action",e=>{if(n!==vn)return;let t=JSON.parse(e.data);t.type==="feed"&&t.ids.length===0&&zt("\u9644\u8FD1\u7684\u9C7C\u5DF2\u5403\u9971\uFF0C\u6B8B\u9975\u4F1A\u8FDB\u5165\u5206\u89E3\u5FAA\u73AF"),ss=ss.filter(i=>i.expires>t.start&&(t.type==="feed"||i.type!=="tap")).concat(t)}),n.onmessage=e=>{if(n!==vn)return;let t=atob(e.data),i=new Uint8Array(t.length);for(let r=0;r<i.length;r++)i[r]=t.charCodeAt(r);let s=Array.from(new Float32Array(i.buffer));rs.frames.length&&s[0]+Ru<rs.frames.at(-1).packet[0]-4194304&&(Ru+=8388608),s[0]+=Ru,s.length===1+ft.length*8&&(os||(os=!0,Ds(),clearTimeout(Iu),_n.classList.add("ready"),Wt(),h2()),rs.push(s,performance.now()))},n.onerror=async()=>{if(!(n!==vn||document.hidden)){os=!1,Ds("\u6B63\u5728\u91CD\u8FDE\u6816\u5C9B\u2026");try{let e=await fetch("./health",{cache:"no-store"});if(e.status===401||e.status===403){n.close(),location.replace("/");return}}catch{}n.readyState===2&&setTimeout(()=>{vn===n&&zg()},2400)}}}var Lu=0,Qd=0,Lo=0,sf=0,_r=null;function Vg(n){if(document.hidden){Lo=0;return}Lo=requestAnimationFrame(Vg);let e=k0(n,Uu,xr());if(!e)return;Uu=e,os&&Y0(n)&&(Uo(),Ns());let t=Lu?hn((n-Lu)/1e3,0,.1):0;if(Lu=n,Ui.value=(n-sf)*.001,rs.frames.length){let r=rs.read(n,xr());if(Kn=r[0],ss.length){ss=ss.filter(c=>c.expires>Kn);let o=0;for(let c of ss)if(c.type==="feed"){let l=0;for(let u of c.bites||[])if(Kn>=u.at&&l++,Kn>=u.at&&Kn-u.at<5){let h=ft[nt.findIndex(d=>d.id===u.by)];h&&(h.lastBite=u.at)}o+=xu-l}let a=oe("foodLeft");a.hidden=!o,o&&a.textContent!==String(o)&&(a.textContent=String(o))}for(let o=0;o<ft.length;o++){if(!ft[o].obj.visible)continue;if(ft[o].lastBite){let c=ft[o],l=hn((Kn-c.lastBite)/5,0,1);c.obj.material.uniforms.gulp.value=Math.sin(l*Math.PI),l===1&&(c.lastBite=0)}let a=o*8+1;ft[o].pose(r[a],r[a+1],r[a+2],r[a+3]%(2*Math.PI),r[a+4],r[a+5]%(200*Math.PI),r[a+6],r[a+7])}pi.animate(Kn,Rn)}if(Bt.active){let r=Bt.draw(t,yt,vt,rt);ti=r.x,ni=r.y,Ot=r.z}else{if(Mr.move(Kn,Ao(),t),Pn){let r=Mr.focus(Pn);r&&(ti=r.x,ni=r.y+Math.min(vt*.22,oe("card").offsetHeight*.6)/(Ot*rt)),kg()}d2(),p2(t)}if(nn!==-1&&ft[nn]){let r=ft[nn].obj;ti=r.position.x;let o=oe("card"),a=900-r.position.y>(o.classList.contains("lifted")?637:687);o.classList.toggle("lifted",a);let c=Math.min(o.offsetHeight*.58,vt*.21)/(Ot*rt);ni=900-r.position.y+(a?-c:c)}Ou();let i=1-Math.exp(-t*(Bt.active?8:ns?.89:nn===-1?6:3.7));Lt+=(Ot-Lt)*i,Qn+=(ti-Qn)*i,ei+=(ni-ei)*i;let s=Math.round(Lt*10)/10+"\xD7";if(oe("home").textContent!==s&&(oe("home").textContent=s),m2(),_r){let r=oe("greeting");n>=_r.until||Bt.active?(_r=null,r.hidden=!0):r.style.transform="translate("+(yt*.5+(_r.x-Qn)*rt*Lt)+"px,"+(vt*.5+(_r.y-ei)*rt*Lt)+"px)"}if(rs.frames.length&&(eg(t,Cn,Lt),Bt.active?Cn.value=Math.max(.88,Cn.value):(Ag(Kn,ss,ft,nt,wu()),Cg(ft,nt,Ao()),Rg(Kn,ft,nt,Ge.states,Ao(),t))),fi.render(Ps,is),!Bt.active&&os){if(br&&n>br&&(br=0,Wn.request("\u94F6\u9CDE\u6C34\u9053 \xB7 \u6355\u98DF\u65F6\u7684\u6D45\u6E7E")),!br&&n>Sg){Sg=n+12e4;let o=Object.values(Ge.states).find(a=>/护卵|求偶|结伴并游/.test(a.mode));o&&Wn.request(o.mode+"\u65F6\u7684\u6D45\u6E7E")}Wn.capture(tn)}}var Sg=9e3,Li=new Map,Rs=0;function wg(){let[n,e]=Array.from(Li.values());return Math.hypot(n.x-e.x,n.y-e.y)}function Tg(n){return Mr.hit(Qn+(n.clientX-yt/2)/(rt*Lt),ei+(n.clientY-vt/2)/(rt*Lt),(n.pointerType==="touch"?18:11)/(rt*Lt))}function x2(){U0(()=>rs),J0((o=!0)=>{o&&Xt(),Uu=0,Uo(),Ns(),es(!0)},Wt,()=>{Ge.open(!1),No()}),oe("habitat").onclick=()=>{let o=oe("ecoPanel").hidden;Xt(!1),Ni(!1),Ge.open(o),Wt()},oe("familyBack").onclick=()=>{Xt(),Ge.open(!0),mi.tab(!0),Wt()},oe("closeEco").onclick=()=>{Ge.open(!1),Wt()},oe("bioDetails").ontoggle=()=>{Wt()},oe("wave").onclick=()=>jd("wave"),oe("feed").onclick=()=>jd("feed"),oe("tap").onclick=()=>jd("tap");let n=oe("titles");n.setAttribute("aria-checked",String(vr)),n.onclick=()=>{vr=!vr,n.setAttribute("aria-checked",String(vr));try{localStorage.setItem("tide-subtitles",vr?"1":"0")}catch{}},oe("tour").onclick=()=>{let o=!ns;Xt(),ns=o,ts=0,Ya=0,of=0,oe("tour").setAttribute("aria-pressed",String(ns)),ns&&zt("\u81EA\u52A8\u5DE1\u6E38\u4E2D \xB7 \u8F7B\u89E6\u753B\u9762\u5373\u53EF\u505C\u6B62")},oe("album").onclick=()=>{Xt(!1),Ni(!0)},oe("dismiss").onclick=()=>Ni(!1),oe("screen").onclick=Kd,oe("snapshot").onclick=Fg,oe("pressEntry").onclick=()=>Ig.open(Ge.water,nt[nn],Rn,Pn),oe("out").onclick=()=>Io(Ot/1.4),oe("in").onclick=()=>Io(Ot*1.4),oe("home").onclick=()=>Xt(),oe("next").onclick=()=>{for(let o=1;o<=nt.length;o++){let a=(o+nn)%nt.length;if(ft[a].obj.visible&&nt[a].k===nt[nn].k){Ja(a);return}}},oe("stop").onclick=()=>Xt(),addEventListener("resize",Uo),addEventListener("keydown",o=>{if(!(oe("soundings").open||oe("rubbing").open)){if(o.target===oe("nick")){o.key==="Escape"&&(oe("renameForm").hidden=!0);return}if(Bt.active){o.key==="Escape"&&Ng(!0),o.key===" "&&!(o.target instanceof HTMLButtonElement)&&(o.preventDefault(),Bt.toggle()),o.key.toLowerCase()==="f"&&Kd();return}Wt(),o.key==="Escape"&&(oe("ecoPanel").hidden?oe("catalog").hidden?oe("settings").hidden?Xt():es():Ni(!1):Ge.open(!1)),o.key.toLowerCase()==="f"&&Kd(),(o.key==="+"||o.key==="=")&&Io(Ot*1.35),o.key==="-"&&Io(Ot/1.35)}});let e=!1,t,i=-1/0;try{e=localStorage.getItem("tide-curiosity")==="1"}catch{}let s=oe("curious");s.setAttribute("aria-checked",String(e)),s.onclick=()=>{e=!e,s.setAttribute("aria-checked",String(e));try{localStorage.setItem("tide-curiosity",e?"1":"0")}catch{}};let r=()=>e&&Is&&os&&!document.hidden&&!ns&&!Us&&!Bt.active&&nn<0&&!Rn&&!Pn&&!Li.size&&oe("catalog").hidden&&oe("ecoPanel").hidden&&oe("settings").hidden;tn.addEventListener("pointermove",o=>{if(clearTimeout(t),o.pointerType!=="mouse"||o.buttons||!r()||performance.now()-i<12e3)return;let{clientX:a,clientY:c}=o;t=setTimeout(()=>{if(!r()||document.elementFromPoint(a,c)!==tn)return;let l=hn(Qn+(a-yt/2)/(rt*Lt),0,1600),u=hn(ei+(c-vt/2)/(rt*Lt),0,900);i=performance.now(),fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"hover",tier:yr(),x:l,y:u})}).catch(()=>{})},1400)});for(let o of["pointerleave","pointerdown","wheel"])tn.addEventListener(o,()=>clearTimeout(t));tn.addEventListener("wheel",o=>{o.preventDefault(),!Bt.active&&Io(Ot*Math.exp(-.0019*o.deltaY),o.clientX,o.clientY)},{passive:!1}),tn.addEventListener("pointerdown",o=>{if(!Bt.active){if(oe("ecoPanel").hidden||(Ge.open(!1),Wt()),!oe("settings").hidden){es(),Wt(),Rs=25;return}if(ns){Xt(),Rs=25;return}tn.setPointerCapture(o.pointerId),Li.set(o.pointerId,{x:o.clientX,y:o.clientY,pod:Tg(o)}),Rs=0,Li.size===2&&(Qd=wg(),Rs=20),Wt()}}),addEventListener("pointermove",o=>{Wt();let a=Li.get(o.pointerId);if(!a)return;let c=o.clientX-a.x,l=o.clientY-a.y;if(a.x=o.clientX,a.y=o.clientY,Rs+=Math.hypot(c,l),Li.size===2){let u=wg();Io(Ot*u/Math.max(1,Qd)),Qd=u,Rs=30}else Rs>4&&nn===-1&&!Pn&&(ti-=c/(rt*Lt),ni-=l/(rt*Lt),Ou())}),tn.addEventListener("pointercancel",o=>Li.delete(o.pointerId)),tn.addEventListener("pointerup",o=>{let a=Li.get(o.pointerId);if(Li.delete(o.pointerId),!a||Bt.active||Li.size||Rs>6)return;if(!oe("catalog").hidden){Ni(!1);return}if(Us){f2(o);return}if(!pi)return;let c=pi.hit(Qn+(o.clientX-yt/2)/(rt*Lt),ei+(o.clientY-vt/2)/(rt*Lt),15/(rt*Lt));if(c){Fu(c);return}let l=1,u=-1;ft.forEach(({obj:d},m)=>{if(!d.visible)return;let g=(d.position.x-Qn)*rt*Lt+yt/2,y=(900-ei-d.position.y)*rt*Lt+vt/2,f=d.scale.x*rt*Lt,p=Math.hypot((g-o.clientX)/Math.max(17,f*.51),(y-o.clientY)/Math.max(16,f*(nt[m].k===8?.69:nt[m].k===11?.54:.3)));p<l&&(u=m,l=p)});let h=a.pod||Tg(o);h&&h.score<l?Sr(h.kind):u>=0?Ja(u):(nn>=0||Rn||Pn)&&Xt()}),tn.addEventListener("webglcontextlost",o=>{o.preventDefault(),Ds("\u753B\u9762\u6062\u590D\u4E2D\u2026")}),tn.addEventListener("webglcontextrestored",()=>location.reload())}async function y2(){fi=new Wl({canvas:tn,alpha:!0,antialias:!0,powerPreference:"low-power"}),Ps=new li,is=new Zn(0,1600,900,0,.1,4e3),is.position.z=1500;let n=pg(Ps,Ui,Cn,bu,Vd,Mu,Gd);Uo(),gg(Ps,Ui,Cn),Eg=mg(Ps,Ui,Cn,Du),Ps.add(Ls,Do,Za),Mr=eu(Ls,Cn),rf=T0(fi),Ig=w0(fi),Bt=h0(Ps,Cn,Ng,Fg),Ag=I0(Ls,Su,Du),Cg=L0(Ls,Ui,Cn),Rg=H0(Ls,Ui,Cn),pi=iu(Za,Ui,Cn),x2(),await n;function e(){vn?.close(),vn=null,os=!1,rs=new wo,cancelAnimationFrame(Lo),Lo=0,Tu(!1),clearTimeout(Iu)}function t(){document.hidden||(vn||zg(),Lo||(performance.now()-sf>72e5&&(sf=performance.now()),Ga(),Uo(),Ns(),Lu=Uu=0,Lo=requestAnimationFrame(Vg)),Tu(!0),clearTimeout(Iu),Iu=setTimeout(()=>{os||Ds("\u6B63\u5728\u8FDE\u63A5\u5C0F\u4E3B\u673A\u2026")},6100))}document.addEventListener("visibilitychange",()=>document.hidden?e():t()),addEventListener("pagehide",e),addEventListener("pageshow",i=>{i.persisted&&t()}),t()}y2().catch(n=>{console.error(n),_n.classList.add("ready"),Ds("\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u6216\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
