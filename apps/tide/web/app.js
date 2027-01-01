(()=>{var Yy=Object.defineProperty;var Zy=(n,e,t)=>e in n?Yy(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var xt=(n,e,t)=>Zy(n,typeof e!="symbol"?e+"":e,t);var l0=0,yd=1,u0=2;var bd=1,h0=2,cs=3,$i=0,Xn=1,vt=2,Vs=0,Xr=1,Hs=2,_d=3,Md=4,f0=5,fr=100,d0=101,p0=102,m0=103,g0=104,x0=200,v0=201,y0=202,b0=203,pu=204,mu=205,_0=206,M0=207,w0=208,S0=209,T0=210,E0=211,A0=212,C0=213,R0=214,Nu=0,Fu=1,zu=2,Yr=3,Ou=4,Bu=5,Vu=6,Hu=7,wd=0,P0=1,I0=2,Gs=0,L0=1,D0=2,k0=3,U0=4,N0=5,F0=6,z0=7;var Sd=300,Kr=301,Qr=302,Gu=303,Wu=304,Yc=306,ta=1e3,hr=1001,gu=1002,ti=1003,O0=1004;var Zc=1005;var vi=1006,qu=1007;var ls=1008;var us=1009,Td=1010,Ed=1011,pa=1012,Xu=1013,Li=1014,Ki=1015,ma=1016,Yu=1017,Zu=1018,ga=1020,Ad=35902,Cd=35899,Rd=1021,Pd=1022,ni=1023,na=1026,xa=1027,ju=1028,$u=1029,Id=1030,Ju=1031;var Ku=1033,jc=33776,$c=33777,Jc=33778,Kc=33779,Qu=35840,eh=35841,th=35842,nh=35843,ih=36196,sh=37492,rh=37496,oh=37808,ah=37809,ch=37810,lh=37811,uh=37812,hh=37813,fh=37814,dh=37815,ph=37816,mh=37817,gh=37818,xh=37819,vh=37820,yh=37821,bh=36492,_h=36494,Mh=36495,wh=36283,Sh=36284,Th=36285,Eh=36286;var Tc=2300,xu=2301,fu=2302,cd=2400,ld=2401,ud=2402;var B0=3200,V0=3201;var H0=0,G0=1,Ws="",xi="srgb",Zr="srgb-linear",Ec="linear",Pt="srgb";var qr=7680;var hd=519,W0=512,q0=513,X0=514,Ld=515,Y0=516,Z0=517,j0=518,$0=519,fd=35044,gr=35048;var Dd="300 es",ji=2e3,Ac=2001;var Us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nm=1234567,wc=Math.PI/180,ia=180/Math.PI;function va(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function kd(n,e){return(n%e+e)%e}function jy(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function $y(n,e,t){return n!==e?(t-n)/(e-n):0}function Sc(n,e,t){return(1-t)*n+t*e}function Jy(n,e,t,i){return Sc(n,e,1-Math.exp(-t*i))}function Ky(n,e=1){return e-Math.abs(kd(n,e*2)-e)}function Qy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function e2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function t2(n,e){return n+Math.floor(Math.random()*(e-n+1))}function n2(n,e){return n+Math.random()*(e-n)}function i2(n){return n*(.5-Math.random())}function s2(n){n!==void 0&&(Nm=n);let e=Nm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function r2(n){return n*wc}function o2(n){return n*ia}function a2(n){return(n&n-1)===0&&n!==0}function c2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function l2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function u2(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),d=o((e-i)/2),p=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,c*h,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*p,a*l);break;case"YXY":n.set(c*p,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xr={DEG2RAD:wc,RAD2DEG:ia,generateUUID:va,clamp:ht,euclideanModulo:kd,mapLinear:jy,inverseLerp:$y,lerp:Sc,damp:Jy,pingpong:Ky,smoothstep:Qy,smootherstep:e2,randInt:t2,randFloat:n2,randFloatSpread:i2,seededRandom:s2,degToRad:r2,radToDeg:o2,isPowerOfTwo:a2,ceilPowerOfTwo:c2,floorPowerOfTwo:l2,setQuaternionFromProperEuler:u2,normalize:qn,denormalize:Qo},Ge=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ns=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==d||l!==p||u!==g){let m=1-a,f=c*d+l*p+u*g+h*v,_=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let b=Math.sqrt(x),S=Math.atan2(b,f*_);m=Math.sin(m*S)/b,a=Math.sin(a*S)/b}let y=a*_;if(c=c*m+d*y,l=l*m+p*y,u=u*m+g*y,h=h*m+v*y,m===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*p-l*d,e[t+1]=c*g+u*d+l*h-a*p,e[t+2]=l*g+u*p+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h+d*p*g;break;case"YZX":this._x=d*u*h+l*p*g,this._y=l*p*h+d*u*g,this._z=l*u*g-d*p*h,this._w=l*u*h-d*p*g;break;case"XZY":this._x=d*u*h-l*p*g,this._y=l*p*h-d*u*g,this._z=l*u*g+d*p*h,this._w=l*u*h+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=i*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ff.copy(this).projectOnVector(e),this.sub(Ff)}reflect(e){return this.sub(Ff.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ff=new B,Fm=new Ns,rt=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],v=s[0],m=s[3],f=s[6],_=s[1],x=s[4],y=s[7],b=s[2],S=s[5],E=s[8];return r[0]=o*v+a*_+c*b,r[3]=o*m+a*x+c*S,r[6]=o*f+a*y+c*E,r[1]=l*v+u*_+h*b,r[4]=l*m+u*x+h*S,r[7]=l*f+u*y+h*E,r[2]=d*v+p*_+g*b,r[5]=d*m+p*x+g*S,r[8]=d*f+p*y+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,p=l*r-o*c,g=t*h+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*l-u*i)*v,e[2]=(a*i-s*o)*v,e[3]=d*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(zf.makeScale(e,t)),this}rotate(e){return this.premultiply(zf.makeRotation(-e)),this}translate(e,t){return this.premultiply(zf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zf=new rt;function Ud(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function J0(){let n=sa("canvas");return n.style.display="block",n}var zm={};function ra(n){n in zm||(zm[n]=!0,console.warn(n))}function K0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Om=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bm=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h2(){let n={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=ea(s.r),s.g=ea(s.g),s.b=ea(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ws?Ec:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ra("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ra("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zr]:{primaries:e,whitePoint:i,transfer:Ec,toXYZ:Om,fromXYZ:Bm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:Om,fromXYZ:Bm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),n}var Mt=h2();function ks(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ea(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Oo,vu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Oo===void 0&&(Oo=sa("canvas")),Oo.width=e.width,Oo.height=e.height;let s=Oo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Oo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=sa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ks(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ks(t[i]/255)*255):t[i]=ks(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f2=0,oa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:f2++}),this.uuid=va(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Of(s[o].image)):r.push(Of(s[o]))}else r=Of(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Of(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var d2=0,Bf=new B,Fn=class n extends Us{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hr,s=hr,r=vi,o=ls,a=ni,c=us,l=n.DEFAULT_ANISOTROPY,u=Ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d2++}),this.uuid=va(),this.name="",this.source=new oa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Bf).x}get height(){return this.source.getSize(Bf).y}get depth(){return this.source.getSize(Bf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ta:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case gu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ta:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case gu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Sd;Fn.DEFAULT_ANISOTROPY=1;var wt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],p=c[5],g=c[9],v=c[2],m=c[6],f=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(p+1)/2,b=(f+1)/2,S=(u+d)/4,E=(h+v)/4,A=(g+m)/4;return x>y&&x>b?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=S/i,r=E/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=A/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=E/r,s=A/r),this.set(i,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-v)/_,this.z=(d-u)/_,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yu=class extends Us{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Fn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new oa(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends yu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Cc=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var bu=class extends Fn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ti,this.minFilter=ti,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xi):Xi.fromBufferAttribute(r,o),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hl.copy(i.boundingBox)),Hl.applyMatrix4(e.matrixWorld),this.union(Hl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gc),Gl.subVectors(this.max,gc),Bo.subVectors(e.a,gc),Vo.subVectors(e.b,gc),Ho.subVectors(e.c,gc),sr.subVectors(Vo,Bo),rr.subVectors(Ho,Vo),Vr.subVectors(Bo,Ho);let t=[0,-sr.z,sr.y,0,-rr.z,rr.y,0,-Vr.z,Vr.y,sr.z,0,-sr.x,rr.z,0,-rr.x,Vr.z,0,-Vr.x,-sr.y,sr.x,0,-rr.y,rr.x,0,-Vr.y,Vr.x,0];return!Vf(t,Bo,Vo,Ho,Gl)||(t=[1,0,0,0,1,0,0,0,1],!Vf(t,Bo,Vo,Ho,Gl))?!1:(Wl.crossVectors(sr,rr),t=[Wl.x,Wl.y,Wl.z],Vf(t,Bo,Vo,Ho,Gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rs=[new B,new B,new B,new B,new B,new B,new B,new B],Xi=new B,Hl=new os,Bo=new B,Vo=new B,Ho=new B,sr=new B,rr=new B,Vr=new B,gc=new B,Gl=new B,Wl=new B,Hr=new B;function Vf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Hr.fromArray(n,r);let a=s.x*Math.abs(Hr.x)+s.y*Math.abs(Hr.y)+s.z*Math.abs(Hr.z),c=e.dot(Hr),l=t.dot(Hr),u=i.dot(Hr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var p2=new os,xc=new B,Hf=new B,Ji=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):p2.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xc.subVectors(e,this.center);let t=xc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(xc,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xc.copy(e.center).add(Hf)),this.expandByPoint(xc.copy(e.center).sub(Hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ps=new B,Gf=new B,ql=new B,or=new B,Wf=new B,Xl=new B,qf=new B,aa=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ps.copy(this.origin).addScaledVector(this.direction,t),Ps.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Gf.copy(e).add(t).multiplyScalar(.5),ql.copy(t).sub(e).normalize(),or.copy(this.origin).sub(Gf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ql),a=or.dot(this.direction),c=-or.dot(ql),l=or.lengthSq(),u=Math.abs(1-o*o),h,d,p,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let v=1/u;h*=v,d*=v,p=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gf).addScaledVector(ql,d),p}intersectSphere(e,t){Ps.subVectors(e.center,this.origin);let i=Ps.dot(this.direction),s=Ps.dot(Ps)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ps)!==null}intersectTriangle(e,t,i,s,r){Wf.subVectors(t,e),Xl.subVectors(i,e),qf.crossVectors(Wf,Xl);let o=this.direction.dot(qf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;or.subVectors(this.origin,e);let c=a*this.direction.dot(Xl.crossVectors(or,Xl));if(c<0)return null;let l=a*this.direction.dot(Wf.cross(or));if(l<0||c+l>o)return null;let u=-a*or.dot(qf);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class n{constructor(e,t,i,s,r,o,a,c,l,u,h,d,p,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,u,h,d,p,g,v,m)}set(e,t,i,s,r,o,a,c,l,u,h,d,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Go.setFromMatrixColumn(e,0).length(),r=1/Go.setFromMatrixColumn(e,1).length(),o=1/Go.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,p=c*h,g=l*u,v=l*h;t[0]=d+v*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,p=c*h,g=l*u,v=l*h;t[0]=d-v*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,p=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=d*l+v,t[1]=c*h,t[5]=v*l+d,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-d*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+v,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m2,e,g2)}lookAt(e,t,i){let s=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),ar.crossVectors(i,mi),ar.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),ar.crossVectors(i,mi)),ar.normalize(),Yl.crossVectors(mi,ar),s[0]=ar.x,s[4]=Yl.x,s[8]=mi.x,s[1]=ar.y,s[5]=Yl.y,s[9]=mi.y,s[2]=ar.z,s[6]=Yl.z,s[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],v=i[6],m=i[10],f=i[14],_=i[3],x=i[7],y=i[11],b=i[15],S=s[0],E=s[4],A=s[8],w=s[12],M=s[1],C=s[5],T=s[9],R=s[13],P=s[2],L=s[6],U=s[10],k=s[14],F=s[3],V=s[7],W=s[11],Y=s[15];return r[0]=o*S+a*M+c*P+l*F,r[4]=o*E+a*C+c*L+l*V,r[8]=o*A+a*T+c*U+l*W,r[12]=o*w+a*R+c*k+l*Y,r[1]=u*S+h*M+d*P+p*F,r[5]=u*E+h*C+d*L+p*V,r[9]=u*A+h*T+d*U+p*W,r[13]=u*w+h*R+d*k+p*Y,r[2]=g*S+v*M+m*P+f*F,r[6]=g*E+v*C+m*L+f*V,r[10]=g*A+v*T+m*U+f*W,r[14]=g*w+v*R+m*k+f*Y,r[3]=_*S+x*M+y*P+b*F,r[7]=_*E+x*C+y*L+b*V,r[11]=_*A+x*T+y*U+b*W,r[15]=_*w+x*R+y*k+b*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*c*h-s*l*h-r*a*d+i*l*d+s*a*p-i*c*p)+v*(+t*c*p-t*l*d+r*o*d-s*o*p+s*l*u-r*c*u)+m*(+t*l*h-t*a*p-r*o*h+i*o*p+r*a*u-i*l*u)+f*(-s*a*u-t*c*h+t*a*d+s*o*h-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],_=h*m*l-v*d*l+v*c*p-a*m*p-h*c*f+a*d*f,x=g*d*l-u*m*l-g*c*p+o*m*p+u*c*f-o*d*f,y=u*v*l-g*h*l+g*a*p-o*v*p-u*a*f+o*h*f,b=g*h*c-u*v*c-g*a*d+o*v*d+u*a*m-o*h*m,S=t*_+i*x+s*y+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return e[0]=_*E,e[1]=(v*d*r-h*m*r-v*s*p+i*m*p+h*s*f-i*d*f)*E,e[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*f+i*c*f)*E,e[3]=(h*c*r-a*d*r-h*s*l+i*d*l+a*s*p-i*c*p)*E,e[4]=x*E,e[5]=(u*m*r-g*d*r+g*s*p-t*m*p-u*s*f+t*d*f)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*f-t*c*f)*E,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*p+t*c*p)*E,e[8]=y*E,e[9]=(g*h*r-u*v*r-g*i*p+t*v*p+u*i*f-t*h*f)*E,e[10]=(o*v*r-g*a*r+g*i*l-t*v*l-o*i*f+t*a*f)*E,e[11]=(u*a*r-o*h*r-u*i*l+t*h*l+o*i*p-t*a*p)*E,e[12]=b*E,e[13]=(u*v*s-g*h*s+g*i*d-t*v*d-u*i*m+t*h*m)*E,e[14]=(g*a*s-o*v*s-g*i*c+t*v*c+o*i*m-t*a*m)*E,e[15]=(o*h*s-u*a*s+u*i*c-t*h*c-o*i*d+t*a*d)*E,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,p=r*u,g=r*h,v=o*u,m=o*h,f=a*h,_=c*l,x=c*u,y=c*h,b=i.x,S=i.y,E=i.z;return s[0]=(1-(v+f))*b,s[1]=(p+y)*b,s[2]=(g-x)*b,s[3]=0,s[4]=(p-y)*S,s[5]=(1-(d+f))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+x)*E,s[9]=(m-_)*E,s[10]=(1-(d+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Go.set(s[0],s[1],s[2]).length(),o=Go.set(s[4],s[5],s[6]).length(),a=Go.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Yi.copy(this);let l=1/r,u=1/o,h=1/a;return Yi.elements[0]*=l,Yi.elements[1]*=l,Yi.elements[2]*=l,Yi.elements[4]*=u,Yi.elements[5]*=u,Yi.elements[6]*=u,Yi.elements[8]*=h,Yi.elements[9]*=h,Yi.elements[10]*=h,t.setFromRotationMatrix(Yi),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=ji,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),g,v;if(c)g=r/(o-r),v=o*r/(o-r);else if(a===ji)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ac)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=ji,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),g,v;if(c)g=1/(o-r),v=o/(o-r);else if(a===ji)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ac)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Go=new B,Yi=new ft,m2=new B(0,0,0),g2=new B(1,1,1),ar=new B,Yl=new B,mi=new B,Vm=new ft,Hm=new Ns,as=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hm.setFromEuler(this),this.setFromQuaternion(Hm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x2=0,Gm=new B,Wo=new Ns,Is=new ft,Zl=new B,vc=new B,v2=new B,y2=new Ns,Wm=new B(1,0,0),qm=new B(0,1,0),Xm=new B(0,0,1),Ym={type:"added"},b2={type:"removed"},qo={type:"childadded",child:null},Xf={type:"childremoved",child:null},yi=class n extends Us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x2++}),this.uuid=va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new as,i=new Ns,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new rt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wo.setFromAxisAngle(e,t),this.quaternion.multiply(Wo),this}rotateOnWorldAxis(e,t){return Wo.setFromAxisAngle(e,t),this.quaternion.premultiply(Wo),this}rotateX(e){return this.rotateOnAxis(Wm,e)}rotateY(e){return this.rotateOnAxis(qm,e)}rotateZ(e){return this.rotateOnAxis(Xm,e)}translateOnAxis(e,t){return Gm.copy(e).applyQuaternion(this.quaternion),this.position.add(Gm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wm,e)}translateY(e){return this.translateOnAxis(qm,e)}translateZ(e){return this.translateOnAxis(Xm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Is.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zl.copy(e):Zl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Is.lookAt(vc,Zl,this.up):Is.lookAt(Zl,vc,this.up),this.quaternion.setFromRotationMatrix(Is),s&&(Is.extractRotation(s.matrixWorld),Wo.setFromRotationMatrix(Is),this.quaternion.premultiply(Wo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ym),qo.child=e,this.dispatchEvent(qo),qo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b2),Xf.child=e,this.dispatchEvent(Xf),Xf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Is.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Is.multiply(e.parent.matrixWorld)),e.applyMatrix4(Is),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ym),qo.child=e,this.dispatchEvent(qo),qo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vc,e,v2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vc,y2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};yi.DEFAULT_UP=new B(0,1,0);yi.DEFAULT_MATRIX_AUTO_UPDATE=!0;yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zi=new B,Ls=new B,Yf=new B,Ds=new B,Xo=new B,Yo=new B,Zm=new B,Zf=new B,jf=new B,$f=new B,Jf=new wt,Kf=new wt,Qf=new wt,ur=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zi.subVectors(e,t),s.cross(Zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Zi.subVectors(s,t),Ls.subVectors(i,t),Yf.subVectors(e,t);let o=Zi.dot(Zi),a=Zi.dot(Ls),c=Zi.dot(Yf),l=Ls.dot(Ls),u=Ls.dot(Yf),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ds)===null?!1:Ds.x>=0&&Ds.y>=0&&Ds.x+Ds.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Ds)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ds.x),c.addScaledVector(o,Ds.y),c.addScaledVector(a,Ds.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return Jf.setScalar(0),Kf.setScalar(0),Qf.setScalar(0),Jf.fromBufferAttribute(e,t),Kf.fromBufferAttribute(e,i),Qf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jf,r.x),o.addScaledVector(Kf,r.y),o.addScaledVector(Qf,r.z),o}static isFrontFacing(e,t,i,s){return Zi.subVectors(i,t),Ls.subVectors(e,t),Zi.cross(Ls).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),Ls.subVectors(this.a,this.b),Zi.cross(Ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Xo.subVectors(s,i),Yo.subVectors(r,i),Zf.subVectors(e,i);let c=Xo.dot(Zf),l=Yo.dot(Zf);if(c<=0&&l<=0)return t.copy(i);jf.subVectors(e,s);let u=Xo.dot(jf),h=Yo.dot(jf);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Xo,o);$f.subVectors(e,r);let p=Xo.dot($f),g=Yo.dot($f);if(g>=0&&p<=g)return t.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Yo,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Zm.subVectors(r,s),a=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Zm,a);let f=1/(m+v+d);return o=v*f,a=d*f,t.copy(i).addScaledVector(Xo,o).addScaledVector(Yo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},jl={h:0,s:0,l:0};function ed(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var mt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Mt.workingColorSpace){if(e=kd(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ed(o,r,e+1/3),this.g=ed(o,r,e),this.b=ed(o,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=xi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xi){let i=Q0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return Mt.workingToColorSpace(Nn.copy(this),e),Math.round(ht(Nn.r*255,0,255))*65536+Math.round(ht(Nn.g*255,0,255))*256+Math.round(ht(Nn.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Nn.copy(this),t);let i=Nn.r,s=Nn.g,r=Nn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=xi){Mt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,i=Nn.g,s=Nn.b;return e!==xi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+t,cr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cr),e.getHSL(jl);let i=Sc(cr.h,jl.h,t),s=Sc(cr.s,jl.s,t),r=Sc(cr.l,jl.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new mt;mt.NAMES=Q0;var _2=0,dr=class extends Us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_2++}),this.uuid=va(),this.name="",this.type="Material",this.blending=Xr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=mu,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xr&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pu&&(i.blendSrc=this.blendSrc),this.blendDst!==mu&&(i.blendDst=this.blendDst),this.blendEquation!==fr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fs=class extends dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var fn=new B,$l=new Ge,M2=0,dn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:M2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fd,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$l.fromBufferAttribute(this,t),$l.applyMatrix3(e),this.setXY(t,$l.x,$l.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qo(t,this.array)),t}setX(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qo(t,this.array)),t}setY(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qo(t,this.array)),t}setW(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array),s=qn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array),s=qn(s,this.array),r=qn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fd&&(e.usage=this.usage),e}};var Rc=class extends dn{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var Pc=class extends dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ic=class extends dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var it=class extends dn{constructor(e,t,i){super(new Float32Array(e),t,i)}},w2=0,Ii=new ft,td=new yi,Zo=new B,gi=new os,yc=new os,bn=new B,Ct=class n extends Us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w2++}),this.uuid=va(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ud(e)?Ic:Pc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,i){return Ii.makeTranslation(e,t,i),this.applyMatrix4(Ii),this}scale(e,t,i){return Ii.makeScale(e,t,i),this.applyMatrix4(Ii),this}lookAt(e){return td.lookAt(e),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zo).negate(),this.translate(Zo.x,Zo.y,Zo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];gi.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];yc.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(gi.min,yc.min),gi.expandByPoint(bn),bn.addVectors(gi.max,yc.max),gi.expandByPoint(bn)):(gi.expandByPoint(yc.min),gi.expandByPoint(yc.max))}gi.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)bn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(bn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)bn.fromBufferAttribute(a,l),c&&(Zo.fromBufferAttribute(e,l),bn.add(Zo)),s=Math.max(s,i.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new dn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new B,c[A]=new B;let l=new B,u=new B,h=new B,d=new Ge,p=new Ge,g=new Ge,v=new B,m=new B;function f(A,w,M){l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(C),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(C),a[A].add(v),a[w].add(v),a[M].add(v),c[A].add(m),c[w].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,w=_.length;A<w;++A){let M=_[A],C=M.start,T=M.count;for(let R=C,P=C+T;R<P;R+=3)f(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let x=new B,y=new B,b=new B,S=new B;function E(A){b.fromBufferAttribute(s,A),S.copy(b);let w=a[A];x.copy(w),x.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(S,w);let C=y.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,C)}for(let A=0,w=_.length;A<w;++A){let M=_[A],C=M.start,T=M.count;for(let R=C,P=C+T;R<P;R+=3)E(e.getX(R+0)),E(e.getX(R+1)),E(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,u=new B,h=new B;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)bn.fromBufferAttribute(e,t),bn.normalize(),e.setXYZ(t,bn.x,bn.y,bn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let f=0;f<u;f++)d[g++]=l[p++]}return new dn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jm=new ft,Gr=new aa,Jl=new Ji,$m=new B,Kl=new B,Ql=new B,eu=new B,nd=new B,tu=new B,Jm=new B,nu=new B,tt=class extends yi{constructor(e=new Ct,t=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){tu.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(nd.fromBufferAttribute(h,e),o?tu.addScaledVector(nd,u):tu.addScaledVector(nd.sub(t),u))}t.add(tu)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(r),Gr.copy(e.ray).recast(e.near),!(Jl.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(Jl,$m)===null||Gr.origin.distanceToSquared($m)>(e.far-e.near)**2))&&(jm.copy(r).invert(),Gr.copy(e.ray).applyMatrix4(jm),!(i.boundingBox!==null&&Gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=o[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,b=x;y<b;y+=3){let S=a.getX(y),E=a.getX(y+1),A=a.getX(y+2);s=iu(this,f,e,i,l,u,h,S,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let _=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=iu(this,o,e,i,l,u,h,_,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=o[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,b=x;y<b;y+=3){let S=y,E=y+1,A=y+2;s=iu(this,f,e,i,l,u,h,S,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let _=m,x=m+1,y=m+2;s=iu(this,o,e,i,l,u,h,_,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function S2(n,e,t,i,s,r,o,a){let c;if(e.side===Xn?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===$i,a),c===null)return null;nu.copy(a),nu.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(nu);return l<t.near||l>t.far?null:{distance:l,point:nu.clone(),object:n}}function iu(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Kl),n.getVertexPosition(c,Ql),n.getVertexPosition(l,eu);let u=S2(n,e,t,i,Kl,Ql,eu,Jm);if(u){let h=new B;ur.getBarycoord(Jm,Kl,Ql,eu,h),s&&(u.uv=ur.getInterpolatedAttribute(s,a,c,l,h,new Ge)),r&&(u.uv1=ur.getInterpolatedAttribute(r,a,c,l,h,new Ge)),o&&(u.normal=ur.getInterpolatedAttribute(o,a,c,l,h,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new B,materialIndex:0};ur.getNormal(Kl,Ql,eu,d.normal),u.face=d,u.barycoord=h}return u}var la=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2));function g(v,m,f,_,x,y,b,S,E,A,w){let M=y/E,C=b/A,T=y/2,R=b/2,P=S/2,L=E+1,U=A+1,k=0,F=0,V=new B;for(let W=0;W<U;W++){let Y=W*C-R;for(let Q=0;Q<L;Q++){let ae=Q*M-T;V[v]=ae*_,V[m]=Y*x,V[f]=P,l.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[f]=S>0?1:-1,u.push(V.x,V.y,V.z),h.push(Q/E),h.push(1-W/A),k+=1}}for(let W=0;W<A;W++)for(let Y=0;Y<E;Y++){let Q=d+Y+L*W,ae=d+Y+L*(W+1),de=d+(Y+1)+L*(W+1),Z=d+(Y+1)+L*W;c.push(Q,ae,Z),c.push(ae,de,Z),F+=6}a.addGroup(p,F,w),p+=F,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function eo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function On(n){let e={};for(let t=0;t<n.length;t++){let i=eo(n[t]);for(let s in i)e[s]=i[s]}return e}function T2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Nd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var e1={clone:eo,merge:On},E2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends dr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=E2,this.fragmentShader=A2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eo(e.uniforms),this.uniformsGroups=T2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},jr=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},lr=new B,Km=new Ge,Qm=new Ge,_n=class extends jr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){lr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(lr.x,lr.y).multiplyScalar(-e/lr.z),lr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(lr.x,lr.y).multiplyScalar(-e/lr.z)}getViewSize(e,t){return this.getViewBounds(e,Km,Qm),t.subVectors(Qm,Km)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wc*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jo=-90,$o=1,_u=class extends yi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(jo,$o,e,t);s.layers=this.layers,this.add(s);let r=new _n(jo,$o,e,t);r.layers=this.layers,this.add(r);let o=new _n(jo,$o,e,t);o.layers=this.layers,this.add(o);let a=new _n(jo,$o,e,t);a.layers=this.layers,this.add(a);let c=new _n(jo,$o,e,t);c.layers=this.layers,this.add(c);let l=new _n(jo,$o,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===ji)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ac)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Lc=class extends Fn{constructor(e=[],t=Kr,i,s,r,o,a,c,l,u){super(e,t,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mu=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Lc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new la(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:Vs});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===ls&&(t.minFilter=vi),new _u(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},rn=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},C2={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),f=this._getHandJoint(l,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Xt=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ha=class extends Fn{constructor(e=null,t=1,i=1,s,r,o,a,c,l=ti,u=ti,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class extends dn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Jo=new ft,e0=new ft,su=[],t0=new os,R2=new ft,bc=new tt,_c=new Ji,zs=class extends tt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,R2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new os),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jo),t0.copy(e.boundingBox).applyMatrix4(Jo),this.boundingBox.union(t0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Jo),_c.copy(e.boundingSphere).applyMatrix4(Jo),this.boundingSphere.union(_c)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(bc.geometry=this.geometry,bc.material=this.material,bc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_c.copy(this.boundingSphere),_c.applyMatrix4(i),e.ray.intersectsSphere(_c)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Jo),e0.multiplyMatrices(i,Jo),bc.matrixWorld=e0,bc.raycast(e,su);for(let o=0,a=su.length;o<a;o++){let c=su[o];c.instanceId=r,c.object=this,t.push(c)}su.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(s*this.count),s,this.count,ju,Ki));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},id=new B,P2=new B,I2=new rt,rs=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=id.subVectors(i,t).cross(P2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(id),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||I2.getNormalMatrix(e),s=this.coplanarPoint(id).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wr=new Ji,L2=new Ge(.5,.5),ru=new B,Dc=class{constructor(e=new rs,t=new rs,i=new rs,s=new rs,r=new rs,o=new rs){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ji,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],p=r[7],g=r[8],v=r[9],m=r[10],f=r[11],_=r[12],x=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,p-u,f-g,b-_).normalize(),s[1].setComponents(l+o,p+u,f+g,b+_).normalize(),s[2].setComponents(l+a,p+h,f+v,b+x).normalize(),s[3].setComponents(l-a,p-h,f-v,b-x).normalize(),i)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,p-d,f-m,b-y).normalize();else if(s[4].setComponents(l-c,p-d,f-m,b-y).normalize(),t===ji)s[5].setComponents(l+c,p+d,f+m,b+y).normalize();else if(t===Ac)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){Wr.center.set(0,0,0);let t=L2.distanceTo(e.center);return Wr.radius=.7071067811865476+t,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ru.x=s.normal.x>0?e.max.x:e.min.x,ru.y=s.normal.y>0?e.max.y:e.min.y,ru.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ru)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wu=class extends dr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},n0=new ft,dd=new aa,ou=new Ji,au=new B,bi=class extends yi{constructor(e=new Ct,t=new wu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ou.copy(i.boundingSphere),ou.applyMatrix4(s),ou.radius+=r,e.ray.intersectsSphere(ou)===!1)return;n0.copy(s).invert(),dd.copy(e.ray).applyMatrix4(n0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=d,v=p;g<v;g++){let m=l.getX(g);au.fromBufferAttribute(h,m),i0(au,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=d,v=p;g<v;g++)au.fromBufferAttribute(h,g),i0(au,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function i0(n,e,t,i,s,r,o){let a=dd.distanceSqToPoint(n);if(a<t){let c=new B;dd.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var kc=class extends Fn{constructor(e,t,i,s,r,o,a,c,l){super(e,t,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Os=class extends Fn{constructor(e,t,i=Li,s,r,o,a=ti,c=ti,l,u=na,h=1){if(u!==na&&u!==xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Uc=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Nc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],d=i[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ge:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,s=[],r=[],o=[],a=new B,c=new ft;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ht(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ht(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Fd(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var cu=new B,sd=new Fd,rd=new Fd,od=new Fd,Bs=class extends Nc{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(cu.subVectors(s[0],s[1]).add(s[0]),l=cu);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(cu.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=cu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),sd.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,v,m),rd.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,v,m),od.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(sd.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),rd.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),od.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return i.set(sd.calc(c),rd.calc(c),od.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function D2(n,e){let t=1-n;return t*t*e}function k2(n,e){return 2*(1-n)*n*e}function U2(n,e){return n*n*e}function ad(n,e,t,i){return D2(n,e)+k2(n,t)+U2(n,i)}var Fc=class extends Nc{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(ad(e,s.x,r.x,o.x),ad(e,s.y,r.y,o.y),ad(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}};function N2(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=t1(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=V2(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let p=n[d],g=n[d+1];p<a&&(a=p),g<c&&(c=g),p>u&&(u=p),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return zc(r,o,t,a,c,l,0),o}function t1(n,e,t,i,s){let r;if(s===K2(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=s0(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=s0(o/i|0,n[o],n[o+1],r);return r&&fa(r,r.next)&&(Bc(r),r=r.next),r}function $r(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(fa(t,t.next)||Qt(t.prev,t,t.next)===0)){if(Bc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function zc(n,e,t,i,s,r,o){if(!n)return;!o&&r&&X2(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?z2(n,i,s,r):F2(n)){e.push(c.i,n.i,l.i),Bc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=O2($r(n),e),zc(n,e,t,i,s,r,2)):o===2&&B2(n,e,t,i,s,r):zc($r(n),e,t,i,s,r,1);break}}}function F2(n){let e=n.prev,t=n,i=n.next;if(Qt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),p=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&Mc(s,a,r,c,o,l,g.x,g.y)&&Qt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function z2(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Qt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,c,l),g=Math.min(u,h,d),v=Math.max(a,c,l),m=Math.max(u,h,d),f=pd(p,g,e,t,i),_=pd(v,m,e,t,i),x=n.prevZ,y=n.nextZ;for(;x&&x.z>=f&&y&&y.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Mc(a,u,c,h,l,d,x.x,x.y)&&Qt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Mc(a,u,c,h,l,d,y.x,y.y)&&Qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&Mc(a,u,c,h,l,d,x.x,x.y)&&Qt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Mc(a,u,c,h,l,d,y.x,y.y)&&Qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function O2(n,e){let t=n;do{let i=t.prev,s=t.next.next;!fa(i,s)&&i1(i,t,t.next,s)&&Oc(i,s)&&Oc(s,i)&&(e.push(i.i,t.i,s.i),Bc(t),Bc(t.next),t=n=s),t=t.next}while(t!==n);return $r(t)}function B2(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&j2(o,a)){let c=s1(o,a);o=$r(o,o.next),c=$r(c,c.next),zc(o,e,t,i,s,r,0),zc(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function V2(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=t1(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Z2(l))}s.sort(H2);for(let r=0;r<s.length;r++)t=G2(s[r],t);return t}function H2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function G2(n,e){let t=W2(n,e);if(!t)return e;let i=s1(t,n);return $r(i,i.next),$r(t,t.next)}function W2(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(fa(n,t))return t;do{if(fa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&n1(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Oc(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&q2(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function q2(n,e){return Qt(n.prev,n,e.prev)<0&&Qt(e.next,n,n.next)<0}function X2(n,e,t,i){let s=n;do s.z===0&&(s.z=pd(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Y2(s)}function Y2(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function pd(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Z2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function n1(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Mc(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&n1(n,e,t,i,s,r,o,a)}function j2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!$2(n,e)&&(Oc(n,e)&&Oc(e,n)&&J2(n,e)&&(Qt(n.prev,n,e.prev)||Qt(n,e.prev,e))||fa(n,e)&&Qt(n.prev,n,n.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function fa(n,e){return n.x===e.x&&n.y===e.y}function i1(n,e,t,i){let s=uu(Qt(n,e,t)),r=uu(Qt(n,e,i)),o=uu(Qt(t,i,n)),a=uu(Qt(t,i,e));return!!(s!==r&&o!==a||s===0&&lu(n,t,e)||r===0&&lu(n,i,e)||o===0&&lu(t,n,i)||a===0&&lu(t,e,i))}function lu(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function uu(n){return n>0?1:n<0?-1:0}function $2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&i1(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Oc(n,e){return Qt(n.prev,n,n.next)<0?Qt(n,e,n.next)>=0&&Qt(n,n.prev,e)>=0:Qt(n,e,n.prev)<0||Qt(n,n.next,e)<0}function J2(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function s1(n,e){let t=md(n.i,n.x,n.y),i=md(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function s0(n,e,t,i){let s=md(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Bc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function md(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K2(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var gd=class{static triangulate(e,t,i=2){return N2(e,t,i)}},Vc=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];r0(e),o0(i,e);let o=e.length;t.forEach(r0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,o0(i,t[c]);let a=gd.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function r0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function o0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Rn=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,p=[],g=[],v=[],m=[];for(let f=0;f<u;f++){let _=f*d-o;for(let x=0;x<l;x++){let y=x*h-r;g.push(y,-_,0),v.push(0,0,1),m.push(x/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<a;_++){let x=_+l*f,y=_+l*(f+1),b=_+1+l*(f+1),S=_+1+l*f;p.push(x,y,S),p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hc=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new B,d=new B,p=[],g=[],v=[],m=[];for(let f=0;f<=i;f++){let _=[],x=f/i,y=0;f===0&&o===0?y=.5/t:f===i&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let S=b/t;h.x=-e*Math.cos(s+S*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(s+S*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(S+y,1-x),_.push(l++)}u.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){let x=u[f][_+1],y=u[f][_],b=u[f+1][_],S=u[f+1][_+1];(f!==0||o>0)&&p.push(x,y,S),(f!==i-1||c<Math.PI)&&p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(v,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Su=class extends dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=B0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tu=class extends dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hu(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Q2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Jr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Eu=class extends Jr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cd,endingEnd:cd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ld:r=e,a=2*t-i;break;case ud:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ld:o=e,c=2*i-t;break;case ud:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,x=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let b=0;b!==a;++b)r[b]=f*o[u+b]+_*o[l+b]+x*o[c+b]+y*o[h+b];return r}},Au=class extends Jr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},Cu=class extends Jr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_i=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hu(t,this.TimeBufferType),this.values=hu(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hu(e.times,Array),values:hu(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Tc:t=this.InterpolantFactoryMethodDiscrete;break;case xu:t=this.InterpolantFactoryMethodLinear;break;case fu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tc;case this.InterpolantFactoryMethodLinear:return xu;case this.InterpolantFactoryMethodSmooth:return fu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Q2(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fu,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*i,d=h-i,p=h+i;for(let g=0;g!==i;++g){let v=t[h+g];if(v!==t[d+g]||v!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=xu;var pr=class extends _i{constructor(e,t,i){super(e,t,i)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Tc;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ru=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};Ru.prototype.ValueTypeName="color";var Pu=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};Pu.prototype.ValueTypeName="number";var Iu=class extends Jr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ns.slerpFlat(r,0,o,l-a,o,l,c);return r}},Gc=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Iu(this.times,this.values,this.getValueSize(),e)}};Gc.prototype.ValueTypeName="quaternion";Gc.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends _i{constructor(e,t,i){super(e,t,i)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Tc;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Lu=class extends _i{constructor(e,t,i,s){super(e,t,i,s)}};Lu.prototype.ValueTypeName="vector";var du={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Du=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},r1=new Du,da=class{constructor(e){this.manager=e!==void 0?e:r1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};da.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=new WeakMap,ku=class extends da{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=du.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ko.get(o);h===void 0&&(h=[],Ko.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=sa("img");function c(){u(),t&&t(this);let h=Ko.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}Ko.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),du.remove(`image:${e}`);let d=Ko.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(h)}Ko.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),du.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Wc=class extends da{constructor(e){super(e)}load(e,t,i,s){let r=new Fn,o=new ku(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}};var Mn=class extends jr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var qc=class extends Ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Uu=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zd="\\[\\]\\.:\\/",eb=new RegExp("["+zd+"]","g"),Od="[^"+zd+"]",tb="[^"+zd.replace("\\.","")+"]",nb=/((?:WC+[\/:])*)/.source.replace("WC",Od),ib=/(WCOD+)?/.source.replace("WCOD",tb),sb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Od),rb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Od),ob=new RegExp("^"+nb+ib+sb+rb+"$"),ab=["material","materials","bones","map"],xd=class{constructor(e,t,i){let s=i||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},qt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(eb,"")}static parseTrackName(e){let t=ob.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ab.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=xd;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L4=new Float32Array(1);var a0=new ft,Xc=class{constructor(e,t,i=0,s=1/0){this.ray=new aa(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return a0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(a0),this}intersectObject(e,t=!0,i=[]){return vd(e,this,i,t),i.sort(c0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)vd(e[s],this,i,t);return i.sort(c0),i}};function c0(n,e){return n.distance-e.distance}function vd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)vd(r[o],e,t,!0)}}function Bd(n,e,t,i){let s=cb(i);switch(t){case Rd:return n*e;case ju:return n*e/s.components*s.byteLength;case $u:return n*e/s.components*s.byteLength;case Id:return n*e*2/s.components*s.byteLength;case Ju:return n*e*2/s.components*s.byteLength;case Pd:return n*e*3/s.components*s.byteLength;case ni:return n*e*4/s.components*s.byteLength;case Ku:return n*e*4/s.components*s.byteLength;case jc:case $c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jc:case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eh:case nh:return Math.max(n,16)*Math.max(e,8)/4;case Qu:case th:return Math.max(n,8)*Math.max(e,8)/2;case ih:case sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ch:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case lh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case uh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case fh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case dh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ph:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case gh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case xh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bh:case _h:case Mh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wh:case Sh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Th:case Eh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cb(n){switch(n){case us:case Td:return{byteLength:1,components:1};case pa:case Ed:case ma:return{byteLength:2,components:1};case Yu:case Zu:return{byteLength:2,components:4};case Li:case Xu:case Ki:return{byteLength:4,components:1};case Ad:case Cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function R1(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ub(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<h.length;p++){let g=h[d],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,h[d]=v)}h.length=d+1;for(let p=0,g=h.length;p<g;p++){let v=h[p];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var hb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fb=`#ifdef USE_ALPHAHASH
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
#endif`,db=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xb=`#ifdef USE_AOMAP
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
#endif`,vb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yb=`#ifdef USE_BATCHING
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
#endif`,bb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_b=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sb=`#ifdef USE_IRIDESCENCE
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
#endif`,Tb=`#ifdef USE_BUMPMAP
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
#endif`,Eb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ib=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Db=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kb=`#define PI 3.141592653589793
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
} // validated`,Ub=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Nb=`vec3 transformedNormal = objectNormal;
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
#endif`,Fb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ob=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gb=`#ifdef USE_ENVMAP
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
#endif`,Wb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qb=`#ifdef USE_ENVMAP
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
#endif`,Xb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yb=`#ifdef USE_ENVMAP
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
#endif`,Zb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$b=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kb=`#ifdef USE_GRADIENTMAP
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
}`,Qb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n3=`uniform bool receiveShadow;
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
#endif`,i3=`#ifdef USE_ENVMAP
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
#endif`,s3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c3=`PhysicalMaterial material;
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
#endif`,l3=`struct PhysicalMaterial {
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
}`,u3=`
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
#endif`,h3=`#if defined( RE_IndirectDiffuse )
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
#endif`,f3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b3=`#if defined( USE_POINTS_UV )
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
#endif`,_3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E3=`#ifdef USE_MORPHTARGETS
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
#endif`,A3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D3=`#ifdef USE_NORMALMAP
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
#endif`,k3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j3=`float getShadowMask() {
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
}`,$3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J3=`#ifdef USE_SKINNING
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
#endif`,K3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q3=`#ifdef USE_SKINNING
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
#endif`,e_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`#include <common>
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
}`,x_=`#if DEPTH_PACKING == 3200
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
}`,v_=`#define DISTANCE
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
}`,y_=`#define DISTANCE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,__=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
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
}`,w_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,T_=`uniform vec3 diffuse;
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
}`,E_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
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
}`,C_=`#define MATCAP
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
}`,R_=`#define MATCAP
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
}`,P_=`#define NORMAL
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
}`,I_=`#define NORMAL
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
}`,L_=`#define PHONG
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
}`,D_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,U_=`#define STANDARD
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
}`,N_=`#define TOON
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
}`,F_=`#define TOON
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
}`,z_=`uniform float size;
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,H_=`uniform float rotation;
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
}`,G_=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:hb,alphahash_pars_fragment:fb,alphamap_fragment:db,alphamap_pars_fragment:pb,alphatest_fragment:mb,alphatest_pars_fragment:gb,aomap_fragment:xb,aomap_pars_fragment:vb,batching_pars_vertex:yb,batching_vertex:bb,begin_vertex:_b,beginnormal_vertex:Mb,bsdfs:wb,iridescence_fragment:Sb,bumpmap_pars_fragment:Tb,clipping_planes_fragment:Eb,clipping_planes_pars_fragment:Ab,clipping_planes_pars_vertex:Cb,clipping_planes_vertex:Rb,color_fragment:Pb,color_pars_fragment:Ib,color_pars_vertex:Lb,color_vertex:Db,common:kb,cube_uv_reflection_fragment:Ub,defaultnormal_vertex:Nb,displacementmap_pars_vertex:Fb,displacementmap_vertex:zb,emissivemap_fragment:Ob,emissivemap_pars_fragment:Bb,colorspace_fragment:Vb,colorspace_pars_fragment:Hb,envmap_fragment:Gb,envmap_common_pars_fragment:Wb,envmap_pars_fragment:qb,envmap_pars_vertex:Xb,envmap_physical_pars_fragment:i3,envmap_vertex:Yb,fog_vertex:Zb,fog_pars_vertex:jb,fog_fragment:$b,fog_pars_fragment:Jb,gradientmap_pars_fragment:Kb,lightmap_pars_fragment:Qb,lights_lambert_fragment:e3,lights_lambert_pars_fragment:t3,lights_pars_begin:n3,lights_toon_fragment:s3,lights_toon_pars_fragment:r3,lights_phong_fragment:o3,lights_phong_pars_fragment:a3,lights_physical_fragment:c3,lights_physical_pars_fragment:l3,lights_fragment_begin:u3,lights_fragment_maps:h3,lights_fragment_end:f3,logdepthbuf_fragment:d3,logdepthbuf_pars_fragment:p3,logdepthbuf_pars_vertex:m3,logdepthbuf_vertex:g3,map_fragment:x3,map_pars_fragment:v3,map_particle_fragment:y3,map_particle_pars_fragment:b3,metalnessmap_fragment:_3,metalnessmap_pars_fragment:M3,morphinstance_vertex:w3,morphcolor_vertex:S3,morphnormal_vertex:T3,morphtarget_pars_vertex:E3,morphtarget_vertex:A3,normal_fragment_begin:C3,normal_fragment_maps:R3,normal_pars_fragment:P3,normal_pars_vertex:I3,normal_vertex:L3,normalmap_pars_fragment:D3,clearcoat_normal_fragment_begin:k3,clearcoat_normal_fragment_maps:U3,clearcoat_pars_fragment:N3,iridescence_pars_fragment:F3,opaque_fragment:z3,packing:O3,premultiplied_alpha_fragment:B3,project_vertex:V3,dithering_fragment:H3,dithering_pars_fragment:G3,roughnessmap_fragment:W3,roughnessmap_pars_fragment:q3,shadowmap_pars_fragment:X3,shadowmap_pars_vertex:Y3,shadowmap_vertex:Z3,shadowmask_pars_fragment:j3,skinbase_vertex:$3,skinning_pars_vertex:J3,skinning_vertex:K3,skinnormal_vertex:Q3,specularmap_fragment:e_,specularmap_pars_fragment:t_,tonemapping_fragment:n_,tonemapping_pars_fragment:i_,transmission_fragment:s_,transmission_pars_fragment:r_,uv_pars_fragment:o_,uv_pars_vertex:a_,uv_vertex:c_,worldpos_vertex:l_,background_vert:u_,background_frag:h_,backgroundCube_vert:f_,backgroundCube_frag:d_,cube_vert:p_,cube_frag:m_,depth_vert:g_,depth_frag:x_,distanceRGBA_vert:v_,distanceRGBA_frag:y_,equirect_vert:b_,equirect_frag:__,linedashed_vert:M_,linedashed_frag:w_,meshbasic_vert:S_,meshbasic_frag:T_,meshlambert_vert:E_,meshlambert_frag:A_,meshmatcap_vert:C_,meshmatcap_frag:R_,meshnormal_vert:P_,meshnormal_frag:I_,meshphong_vert:L_,meshphong_frag:D_,meshphysical_vert:k_,meshphysical_frag:U_,meshtoon_vert:N_,meshtoon_frag:F_,points_vert:z_,points_frag:O_,shadow_vert:B_,shadow_frag:V_,sprite_vert:H_,sprite_frag:G_},Ae={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},hs={basic:{uniforms:On([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:On([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new mt(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:On([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:On([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:On([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new mt(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:On([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:On([Ae.points,Ae.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:On([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:On([Ae.common,Ae.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:On([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:On([Ae.sprite,Ae.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:On([Ae.common,Ae.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:On([Ae.lights,Ae.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};hs.physical={uniforms:On([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Ah={r:0,b:0,g:0},to=new as,W_=new ft;function q_(n,e,t,i,s,r,o){let a=new mt(0),c=r===!0?0:1,l,u,h=null,d=0,p=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function v(x){let y=!1,b=g(x);b===null?f(a,c):b&&b.isColor&&(f(b,1),y=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,y){let b=g(y);b&&(b.isCubeTexture||b.mapping===Yc)?(u===void 0&&(u=new tt(new la(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:eo(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),to.copy(y.backgroundRotation),to.x*=-1,to.y*=-1,to.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(to.y*=-1,to.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(W_.makeRotationFromEuler(to)),u.material.toneMapped=Mt.getTransfer(b.colorSpace)!==Pt,(h!==b||d!==b.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,p=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new tt(new Rn(2,2),new Ye({name:"BackgroundMaterial",uniforms:eo(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(b.colorSpace)!==Pt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,p=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,y){x.getRGB(Ah,Nd(n)),i.buffers.color.setClear(Ah.r,Ah.g,Ah.b,y,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,f(a,c)},render:v,addToRenderList:m,dispose:_}}function X_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(M,C,T,R,P){let L=!1,U=h(R,T,C);r!==U&&(r=U,l(r.object)),L=p(M,R,T,P),L&&g(M,R,T,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(M,C,T,R),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,C,T){let R=T.wireframe===!0,P=i[M.id];P===void 0&&(P={},i[M.id]=P);let L=P[C.id];L===void 0&&(L={},P[C.id]=L);let U=L[R];return U===void 0&&(U=d(c()),L[R]=U),U}function d(M){let C=[],T=[],R=[];for(let P=0;P<t;P++)C[P]=0,T[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:T,attributeDivisors:R,object:M,attributes:{},index:null}}function p(M,C,T,R){let P=r.attributes,L=C.attributes,U=0,k=T.getAttributes();for(let F in k)if(k[F].location>=0){let W=P[F],Y=L[F];if(Y===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),W===void 0||W.attribute!==Y||Y&&W.data!==Y.data)return!0;U++}return r.attributesNum!==U||r.index!==R}function g(M,C,T,R){let P={},L=C.attributes,U=0,k=T.getAttributes();for(let F in k)if(k[F].location>=0){let W=L[F];W===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(W=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(W=M.instanceColor));let Y={};Y.attribute=W,W&&W.data&&(Y.data=W.data),P[F]=Y,U++}r.attributes=P,r.attributesNum=U,r.index=R}function v(){let M=r.newAttributes;for(let C=0,T=M.length;C<T;C++)M[C]=0}function m(M){f(M,0)}function f(M,C){let T=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;T[M]=1,R[M]===0&&(n.enableVertexAttribArray(M),R[M]=1),P[M]!==C&&(n.vertexAttribDivisor(M,C),P[M]=C)}function _(){let M=r.newAttributes,C=r.enabledAttributes;for(let T=0,R=C.length;T<R;T++)C[T]!==M[T]&&(n.disableVertexAttribArray(T),C[T]=0)}function x(M,C,T,R,P,L,U){U===!0?n.vertexAttribIPointer(M,C,T,P,L):n.vertexAttribPointer(M,C,T,R,P,L)}function y(M,C,T,R){v();let P=R.attributes,L=T.getAttributes(),U=C.defaultAttributeValues;for(let k in L){let F=L[k];if(F.location>=0){let V=P[k];if(V===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(V=M.instanceColor)),V!==void 0){let W=V.normalized,Y=V.itemSize,Q=e.get(V);if(Q===void 0)continue;let ae=Q.buffer,de=Q.type,Z=Q.bytesPerElement,O=de===n.INT||de===n.UNSIGNED_INT||V.gpuType===Xu;if(V.isInterleavedBufferAttribute){let q=V.data,ee=q.stride,oe=V.offset;if(q.isInstancedInterleavedBuffer){for(let ce=0;ce<F.locationSize;ce++)f(F.location+ce,q.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ce=0;ce<F.locationSize;ce++)m(F.location+ce);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let ce=0;ce<F.locationSize;ce++)x(F.location+ce,Y/F.locationSize,de,W,ee*Z,(oe+Y/F.locationSize*ce)*Z,O)}else{if(V.isInstancedBufferAttribute){for(let q=0;q<F.locationSize;q++)f(F.location+q,V.meshPerAttribute);M.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let q=0;q<F.locationSize;q++)m(F.location+q);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let q=0;q<F.locationSize;q++)x(F.location+q,Y/F.locationSize,de,W,Y*Z,Y/F.locationSize*q*Z,O)}}else if(U!==void 0){let W=U[k];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(F.location,W);break;case 3:n.vertexAttrib3fv(F.location,W);break;case 4:n.vertexAttrib4fv(F.location,W);break;default:n.vertexAttrib1fv(F.location,W)}}}}_()}function b(){A();for(let M in i){let C=i[M];for(let T in C){let R=C[T];for(let P in R)u(R[P].object),delete R[P];delete C[T]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let T in C){let R=C[T];for(let P in R)u(R[P].object),delete R[P];delete C[T]}delete i[M.id]}function E(M){for(let C in i){let T=i[C];if(T[M.id]===void 0)continue;let R=T[M.id];for(let P in R)u(R[P].object),delete R[P];delete T[M.id]}}function A(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Y_(n,e,t){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function c(l,u,h,d){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*d[v];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Z_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==ni&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==us&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ki&&!A)}function c(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:b,maxSamples:S}}function j_(n){let e=this,t=null,i=0,s=!1,r=!1,o=new rs,a=new rt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||i!==0||s;return s=d,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let _=r?0:i,x=_*4,y=f.clippingState||null;c.value=y,y=u(g,d,x,p);for(let b=0;b!==x;++b)y[b]=t[b];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,p,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let f=p+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,y=p;x!==v;++x,y+=4)o.copy(h[x]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function $_(n){let e=new WeakMap;function t(o,a){return a===Gu?o.mapping=Kr:a===Wu&&(o.mapping=Qr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gu||a===Wu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Mu(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var ba=4,o1=[.125,.215,.35,.446,.526,.582],so=20,Vd=new Mn,a1=new mt,Hd=null,Gd=0,Wd=0,qd=!1,io=(1+Math.sqrt(5))/2,ya=1/io,c1=[new B(-io,ya,0),new B(io,ya,0),new B(-ya,0,io),new B(ya,0,io),new B(0,io,-ya),new B(0,io,ya),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],J_=new B,Ph=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=J_}=r;Hd=this._renderer.getRenderTarget(),Gd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=h1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=u1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hd,Gd,Wd),this._renderer.xr.enabled=qd,e.scissorTest=!1,Ch(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kr||e.mapping===Qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hd=this._renderer.getRenderTarget(),Gd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:ma,format:ni,colorSpace:Zr,depthBuffer:!1},s=l1(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=l1(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K_(r)),this._blurMaterial=Q_(r,e,t)}return s}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Vd)}_sceneToCubeUV(e,t,i,s,r){let c=new _n(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(a1),h.toneMapping=Gs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let v=new Fs({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),m=new tt(new la,v),f=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,f=!0):(v.color.copy(a1),f=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[x],r.y,r.z)):y===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[x]));let b=this._cubeSize;Ch(s,y*b,x>2?b:0,b,b),h.setRenderTarget(s),f&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Kr||e.mapping===Qr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=h1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=u1());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ch(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Vd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=c1[(s-r-1)%c1.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new tt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*so-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):so;m>so&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${so}`);let f=[],_=0;for(let E=0;E<so;++E){let A=E/v,w=Math.exp(-A*A/2);f.push(w),E===0?_+=w:E<m&&(_+=2*w)}for(let E=0;E<f.length;E++)f[E]=f[E]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;let y=this._sizeLods[s],b=3*y*(s>x-ba?s-x+ba:0),S=4*(this._cubeSize-y);Ch(t,b,S,3*y,2*y),c.setRenderTarget(t),c.render(h,Vd)}};function K_(n){let e=[],t=[],i=[],s=n,r=n-ba+1+o1.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-ba?c=o1[o-n+ba-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,f=1,_=new Float32Array(v*g*p),x=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let S=0;S<p;S++){let E=S%3*2/3-1,A=S>2?0:-1,w=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];_.set(w,v*g*S),x.set(d,m*g*S);let M=[S,S,S,S,S,S];y.set(M,f*g*S)}let b=new Ct;b.setAttribute("position",new dn(_,v)),b.setAttribute("uv",new dn(x,m)),b.setAttribute("faceIndex",new dn(y,f)),e.push(b),s>ba&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function l1(n,e,t){let i=new on(n,e,t);return i.texture.mapping=Yc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ch(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Q_(n,e,t){let i=new Float32Array(so),s=new B(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:so,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tp(),fragmentShader:`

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
		`,blending:Vs,depthTest:!1,depthWrite:!1})}function u1(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tp(),fragmentShader:`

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
		`,blending:Vs,depthTest:!1,depthWrite:!1})}function h1(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vs,depthTest:!1,depthWrite:!1})}function tp(){return`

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
	`}function eM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Gu||c===Wu,u=c===Kr||c===Qr;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ph(n)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Ph(n)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function tM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ra("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function nM(n,e,t,i){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(h){let d=[],p=h.index,g=h.attributes.position,v=0;if(p!==null){let _=p.array;v=p.version;for(let x=0,y=_.length;x<y;x+=3){let b=_[x+0],S=_[x+1],E=_[x+2];d.push(b,S,S,E,E,b)}}else if(g!==void 0){let _=g.array;v=g.version;for(let x=0,y=_.length/3-1;x<y;x+=3){let b=x+0,S=x+1,E=x+2;d.push(b,S,S,E,E,b)}}else return;let m=new(Ud(d)?Ic:Pc)(d,1);m.version=v;let f=r.get(h);f&&e.remove(f),r.set(h,m)}function u(h){let d=r.get(h);if(d){let p=h.index;p!==null&&d.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function iM(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*o),t.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),t.update(p,i,g))}function u(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,i,1)}function h(d,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,v,0,g);let f=0;for(let _=0;_<g;_++)f+=p[_]*v[_];t.update(f,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function sM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function rM(n,e,t){let i=new WeakMap,s=new wt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let w=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*b*4*h),E=new Cc(S,y,b,h);E.type=Ki,E.needsUpdate=!0;let A=x*4;for(let M=0;M<h;M++){let C=m[M],T=f[M],R=_[M],P=y*b*4*M;for(let L=0;L<C.count;L++){let U=L*A;p===!0&&(s.fromBufferAttribute(C,L),S[P+U+0]=s.x,S[P+U+1]=s.y,S[P+U+2]=s.z,S[P+U+3]=0),g===!0&&(s.fromBufferAttribute(T,L),S[P+U+4]=s.x,S[P+U+5]=s.y,S[P+U+6]=s.z,S[P+U+7]=0),v===!0&&(s.fromBufferAttribute(R,L),S[P+U+8]=s.x,S[P+U+9]=s.y,S[P+U+10]=s.z,S[P+U+11]=R.itemSize===4?s.w:1)}}d={count:h,texture:E,size:new Ge(y,b)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function oM(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var P1=new Fn,f1=new Os(1,1),I1=new Cc,L1=new bu,D1=new Lc,d1=[],p1=[],m1=new Float32Array(16),g1=new Float32Array(9),x1=new Float32Array(4);function Ma(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=d1[s];if(r===void 0&&(r=new Float32Array(s),d1[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Lh(n,e){let t=p1[e];t===void 0&&(t=new Int32Array(e),p1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function aM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2fv(this.addr,e),gn(t,e)}}function lM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;n.uniform3fv(this.addr,e),gn(t,e)}}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4fv(this.addr,e),gn(t,e)}}function hM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;x1.set(i),n.uniformMatrix2fv(this.addr,!1,x1),gn(t,i)}}function fM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;g1.set(i),n.uniformMatrix3fv(this.addr,!1,g1),gn(t,i)}}function dM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,i))return;m1.set(i),n.uniformMatrix4fv(this.addr,!1,m1),gn(t,i)}}function pM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2iv(this.addr,e),gn(t,e)}}function gM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3iv(this.addr,e),gn(t,e)}}function xM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4iv(this.addr,e),gn(t,e)}}function vM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;n.uniform2uiv(this.addr,e),gn(t,e)}}function bM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;n.uniform3uiv(this.addr,e),gn(t,e)}}function _M(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;n.uniform4uiv(this.addr,e),gn(t,e)}}function MM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(f1.compareFunction=Ld,r=f1):r=P1,t.setTexture2D(e||r,s)}function wM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||L1,s)}function SM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||D1,s)}function TM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||I1,s)}function EM(n){switch(n){case 5126:return aM;case 35664:return cM;case 35665:return lM;case 35666:return uM;case 35674:return hM;case 35675:return fM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return xM;case 5125:return vM;case 36294:return yM;case 36295:return bM;case 36296:return _M;case 35678:case 36198:case 36298:case 36306:case 35682:return MM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return TM}}function AM(n,e){n.uniform1fv(this.addr,e)}function CM(n,e){let t=Ma(e,this.size,2);n.uniform2fv(this.addr,t)}function RM(n,e){let t=Ma(e,this.size,3);n.uniform3fv(this.addr,t)}function PM(n,e){let t=Ma(e,this.size,4);n.uniform4fv(this.addr,t)}function IM(n,e){let t=Ma(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function LM(n,e){let t=Ma(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function DM(n,e){let t=Ma(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kM(n,e){n.uniform1iv(this.addr,e)}function UM(n,e){n.uniform2iv(this.addr,e)}function NM(n,e){n.uniform3iv(this.addr,e)}function FM(n,e){n.uniform4iv(this.addr,e)}function zM(n,e){n.uniform1uiv(this.addr,e)}function OM(n,e){n.uniform2uiv(this.addr,e)}function BM(n,e){n.uniform3uiv(this.addr,e)}function VM(n,e){n.uniform4uiv(this.addr,e)}function HM(n,e,t){let i=this.cache,s=e.length,r=Lh(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||P1,r[o])}function GM(n,e,t){let i=this.cache,s=e.length,r=Lh(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||L1,r[o])}function WM(n,e,t){let i=this.cache,s=e.length,r=Lh(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||D1,r[o])}function qM(n,e,t){let i=this.cache,s=e.length,r=Lh(t,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||I1,r[o])}function XM(n){switch(n){case 5126:return AM;case 35664:return CM;case 35665:return RM;case 35666:return PM;case 35674:return IM;case 35675:return LM;case 35676:return DM;case 5124:case 35670:return kM;case 35667:case 35671:return UM;case 35668:case 35672:return NM;case 35669:case 35673:return FM;case 5125:return zM;case 36294:return OM;case 36295:return BM;case 36296:return VM;case 35678:case 36198:case 36298:case 36306:case 35682:return HM;case 35679:case 36299:case 36307:return GM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return qM}}var Yd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=EM(t.type)}},Zd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=XM(t.type)}},jd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Xd=/(\w+)(\])?(\[|\.)?/g;function v1(n,e){n.seq.push(e),n.map[e.id]=e}function YM(n,e,t){let i=n.name,s=i.length;for(Xd.lastIndex=0;;){let r=Xd.exec(i),o=Xd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){v1(t,l===void 0?new Yd(a,n,e):new Zd(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new jd(a),v1(t,h)),t=h}}}var _a=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);YM(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function y1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ZM=37297,jM=0;function $M(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var b1=new rt;function JM(n){Mt._getMatrix(b1,Mt.workingColorSpace,n);let e=`mat3( ${b1.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case Ec:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$M(n.getShaderSource(e),a)}else return r}function KM(n,e){let t=JM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function QM(n,e){let t;switch(e){case L0:t="Linear";break;case D0:t="Reinhard";break;case k0:t="Cineon";break;case U0:t="ACESFilmic";break;case F0:t="AgX";break;case z0:t="Neutral";break;case N0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rh=new B;function ew(){Mt.getLuminanceCoefficients(Rh);let n=Rh.x.toFixed(4),e=Rh.y.toFixed(4),t=Rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qc).join(`
`)}function nw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function iw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Qc(n){return n!==""}function M1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function w1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sw=/^[ \t]*#include +<([\w\d./]+)>/gm;function $d(n){return n.replace(sw,ow)}var rw=new Map;function ow(n,e){let t=lt[e];if(t===void 0){let i=rw.get(e);if(i!==void 0)t=lt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return $d(t)}var aw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S1(n){return n.replace(aw,cw)}function cw(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function T1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function lw(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===h0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===cs&&(e="SHADOWMAP_TYPE_VSM"),e}function uw(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Kr:case Qr:e="ENVMAP_TYPE_CUBE";break;case Yc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hw(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Qr&&(e="ENVMAP_MODE_REFRACTION"),e}function fw(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wd:e="ENVMAP_BLENDING_MULTIPLY";break;case P0:e="ENVMAP_BLENDING_MIX";break;case I0:e="ENVMAP_BLENDING_ADD";break}return e}function dw(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function pw(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=lw(t),l=uw(t),u=hw(t),h=fw(t),d=dw(t),p=tw(t),g=nw(r),v=s.createProgram(),m,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qc).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Qc).join(`
`),f.length>0&&(f+=`
`)):(m=[T1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qc).join(`
`),f=[T1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gs?"#define TONE_MAPPING":"",t.toneMapping!==Gs?lt.tonemapping_pars_fragment:"",t.toneMapping!==Gs?QM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,KM("linearToOutputTexel",t.outputColorSpace),ew(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qc).join(`
`)),o=$d(o),o=M1(o,t),o=w1(o,t),a=$d(a),a=M1(a,t),a=w1(a,t),o=S1(o),a=S1(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Dd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=_+m+o,y=_+f+a,b=y1(s,s.VERTEX_SHADER,x),S=y1(s,s.FRAGMENT_SHADER,y);s.attachShader(v,b),s.attachShader(v,S),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(C){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(v)||"",R=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(S)||"",L=T.trim(),U=R.trim(),k=P.trim(),F=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,b,S);else{let W=_1(s,b,"vertex"),Y=_1(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+W+`
`+Y)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||k==="")&&(V=!1);V&&(C.diagnostics={runnable:F,programLog:L,vertexShader:{log:U,prefix:m},fragmentShader:{log:k,prefix:f}})}s.deleteShader(b),s.deleteShader(S),A=new _a(s,v),w=iw(s,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,ZM)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=S,this}var mw=0,Jd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kd(e),t.set(e,i)),i}},Kd=class{constructor(e){this.id=mw++,this.code=e,this.usedTimes=0}};function gw(n,e,t,i,s,r,o){let a=new ca,c=new Jd,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,C,T,R){let P=T.fog,L=R.geometry,U=w.isMeshStandardMaterial?T.environment:null,k=(w.isMeshStandardMaterial?t:e).get(w.envMap||U),F=k&&k.mapping===Yc?k.image.height:null,V=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Y=W!==void 0?W.length:0,Q=0;L.morphAttributes.position!==void 0&&(Q=1),L.morphAttributes.normal!==void 0&&(Q=2),L.morphAttributes.color!==void 0&&(Q=3);let ae,de,Z,O;if(V){let bt=hs[V];ae=bt.vertexShader,de=bt.fragmentShader}else ae=w.vertexShader,de=w.fragmentShader,c.update(w),Z=c.getVertexShaderID(w),O=c.getFragmentShaderID(w);let q=n.getRenderTarget(),ee=n.state.buffers.depth.getReversed(),oe=R.isInstancedMesh===!0,ce=R.isBatchedMesh===!0,ie=!!w.map,Ve=!!w.matcap,z=!!k,ze=!!w.aoMap,Ee=!!w.lightMap,ge=!!w.bumpMap,pe=!!w.normalMap,He=!!w.displacementMap,ne=!!w.emissiveMap,_e=!!w.metalnessMap,Oe=!!w.roughnessMap,De=w.anisotropy>0,N=w.clearcoat>0,I=w.dispersion>0,$=w.iridescence>0,re=w.sheen>0,ue=w.transmission>0,se=De&&!!w.anisotropyMap,Ie=N&&!!w.clearcoatMap,ye=N&&!!w.clearcoatNormalMap,Ne=N&&!!w.clearcoatRoughnessMap,ke=$&&!!w.iridescenceMap,ve=$&&!!w.iridescenceThicknessMap,Me=re&&!!w.sheenColorMap,We=re&&!!w.sheenRoughnessMap,Fe=!!w.specularMap,Te=!!w.specularColorMap,je=!!w.specularIntensityMap,X=ue&&!!w.transmissionMap,be=ue&&!!w.thicknessMap,we=!!w.gradientMap,Re=!!w.alphaMap,xe=w.alphaTest>0,le=!!w.alphaHash,Le=!!w.extensions,et=Gs;w.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(et=n.toneMapping);let kt={shaderID:V,shaderType:w.type,shaderName:w.name,vertexShader:ae,fragmentShader:de,defines:w.defines,customVertexShaderID:Z,customFragmentShaderID:O,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:ce,batchingColor:ce&&R._colorsTexture!==null,instancing:oe,instancingColor:oe&&R.instanceColor!==null,instancingMorph:oe&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Zr,alphaToCoverage:!!w.alphaToCoverage,map:ie,matcap:Ve,envMap:z,envMapMode:z&&k.mapping,envMapCubeUVHeight:F,aoMap:ze,lightMap:Ee,bumpMap:ge,normalMap:pe,displacementMap:d&&He,emissiveMap:ne,normalMapObjectSpace:pe&&w.normalMapType===G0,normalMapTangentSpace:pe&&w.normalMapType===H0,metalnessMap:_e,roughnessMap:Oe,anisotropy:De,anisotropyMap:se,clearcoat:N,clearcoatMap:Ie,clearcoatNormalMap:ye,clearcoatRoughnessMap:Ne,dispersion:I,iridescence:$,iridescenceMap:ke,iridescenceThicknessMap:ve,sheen:re,sheenColorMap:Me,sheenRoughnessMap:We,specularMap:Fe,specularColorMap:Te,specularIntensityMap:je,transmission:ue,transmissionMap:X,thicknessMap:be,gradientMap:we,opaque:w.transparent===!1&&w.blending===Xr&&w.alphaToCoverage===!1,alphaMap:Re,alphaTest:xe,alphaHash:le,combine:w.combine,mapUv:ie&&v(w.map.channel),aoMapUv:ze&&v(w.aoMap.channel),lightMapUv:Ee&&v(w.lightMap.channel),bumpMapUv:ge&&v(w.bumpMap.channel),normalMapUv:pe&&v(w.normalMap.channel),displacementMapUv:He&&v(w.displacementMap.channel),emissiveMapUv:ne&&v(w.emissiveMap.channel),metalnessMapUv:_e&&v(w.metalnessMap.channel),roughnessMapUv:Oe&&v(w.roughnessMap.channel),anisotropyMapUv:se&&v(w.anisotropyMap.channel),clearcoatMapUv:Ie&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ye&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ke&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:We&&v(w.sheenRoughnessMap.channel),specularMapUv:Fe&&v(w.specularMap.channel),specularColorMapUv:Te&&v(w.specularColorMap.channel),specularIntensityMapUv:je&&v(w.specularIntensityMap.channel),transmissionMapUv:X&&v(w.transmissionMap.channel),thicknessMapUv:be&&v(w.thicknessMap.channel),alphaMapUv:Re&&v(w.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(pe||De),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(ie||Re),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ee,skinning:R.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:Q,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:et,decodeVideoTexture:ie&&w.map.isVideoTexture===!0&&Mt.getTransfer(w.map.colorSpace)===Pt,decodeVideoTextureEmissive:ne&&w.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(w.emissiveMap.colorSpace)===Pt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===vt,flipSided:w.side===Xn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Le&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&w.extensions.multiDraw===!0||ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function f(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)M.push(C),M.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(_(M,w),x(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function x(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let M=g[w.type],C;if(M){let T=hs[M];C=e1.clone(T.uniforms)}else C=w.uniforms;return C}function b(w,M){let C;for(let T=0,R=u.length;T<R;T++){let P=u[T];if(P.cacheKey===M){C=P,++C.usedTimes;break}}return C===void 0&&(C=new pw(n,M,w,r),u.push(C)),C}function S(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function E(w){c.remove(w)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:u,dispose:A}}function xw(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function vw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function E1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function A1(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,d,p,g,v,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=v,f.group=m),e++,f}function a(h,d,p,g,v,m){let f=o(h,d,p,g,v,m);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(h,d,p,g,v,m){let f=o(h,d,p,g,v,m);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function l(h,d){t.length>1&&t.sort(h||vw),i.length>1&&i.sort(d||E1),s.length>1&&s.sort(d||E1)}function u(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function yw(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new A1,n.set(i,[o])):s>=r.length?(o=new A1,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function bw(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new mt};break;case"SpotLight":t={position:new B,direction:new B,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function _w(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Mw=0;function ww(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Sw(n){let e=new bw,t=_w(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let s=new B,r=new ft,o=new ft;function a(l){let u=0,h=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,_=0,x=0,y=0,b=0,S=0,E=0;l.sort(ww);for(let w=0,M=l.length;w<M;w++){let C=l[w],T=C.color,R=C.intensity,P=C.distance,L=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=T.r*R,h+=T.g*R,d+=T.b*R;else if(C.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(C.sh.coefficients[U],R);E++}else if(C.isDirectionalLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,F=t.get(C);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=L,i.directionalShadowMatrix[p]=C.shadow.matrix,_++}i.directional[p]=U,p++}else if(C.isSpotLight){let U=e.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(T).multiplyScalar(R),U.distance=P,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,i.spot[v]=U;let k=C.shadow;if(C.map&&(i.spotLightMap[b]=C.map,b++,k.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[v]=k.matrix,C.castShadow){let F=t.get(C);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,i.spotShadow[v]=F,i.spotShadowMap[v]=L,y++}v++}else if(C.isRectAreaLight){let U=e.get(C);U.color.copy(T).multiplyScalar(R),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=U,m++}else if(C.isPointLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let k=C.shadow,F=t.get(C);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,F.shadowCameraNear=k.camera.near,F.shadowCameraFar=k.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=C.shadow.matrix,x++}i.point[g]=U,g++}else if(C.isHemisphereLight){let U=e.get(C);U.skyColor.copy(C.color).multiplyScalar(R),U.groundColor.copy(C.groundColor).multiplyScalar(R),i.hemi[f]=U,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==_||A.numPointShadows!==x||A.numSpotShadows!==y||A.numSpotMaps!==b||A.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+b-S,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,A.directionalLength=p,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=_,A.numPointShadows=x,A.numSpotShadows=y,A.numSpotMaps=b,A.numLightProbes=E,i.version=Mw++)}function c(l,u){let h=0,d=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let x=l[f];if(x.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(x.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function C1(n){let e=new Sw(n),t=[],i=[];function s(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Tw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new C1(n),e.set(s,[a])):r>=o.length?(a=new C1(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ew=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Aw=`uniform sampler2D shadow_pass;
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
}`;function Cw(n,e,t){let i=new Dc,s=new Ge,r=new Ge,o=new wt,a=new Su({depthPacking:V0}),c=new Tu,l={},u=t.maxTextureSize,h={[$i]:Xn,[Xn]:$i,[vt]:vt},d=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Ew,fragmentShader:Aw}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new tt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bd;let f=this.type;this.render=function(S,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),T=n.state;T.setBlending(Vs),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let R=f!==cs&&this.type===cs,P=f===cs&&this.type!==cs;for(let L=0,U=S.length;L<U;L++){let k=S[L],F=k.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let V=F.getFrameExtents();if(s.multiply(V),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/V.x),s.x=r.x*V.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/V.y),s.y=r.y*V.y,F.mapSize.y=r.y)),F.map===null||R===!0||P===!0){let Y=this.type!==cs?{minFilter:ti,magFilter:ti}:{};F.map!==null&&F.map.dispose(),F.map=new on(s.x,s.y,Y),F.map.texture.name=k.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let W=F.getViewportCount();for(let Y=0;Y<W;Y++){let Q=F.getViewport(Y);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),T.viewport(o),F.updateMatrices(k,Y),i=F.getFrustum(),y(E,A,F.camera,k,this.type)}F.isPointLightShadow!==!0&&this.type===cs&&_(F,A),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,C)};function _(S,E){let A=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new on(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,A,d,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,A,p,v,null)}function x(S,E,A,w){let M=null,C=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?c:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let T=M.uuid,R=E.uuid,P=l[T];P===void 0&&(P={},l[T]=P);let L=P[R];L===void 0&&(L=M.clone(),P[R]=L,E.addEventListener("dispose",b)),M=L}if(M.visible=E.visible,M.wireframe=E.wireframe,w===cs?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let T=n.properties.get(M);T.light=A}return M}function y(S,E,A,w,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===cs)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let R=e.update(S),P=S.material;if(Array.isArray(P)){let L=R.groups;for(let U=0,k=L.length;U<k;U++){let F=L[U],V=P[F.materialIndex];if(V&&V.visible){let W=x(S,V,w,M);S.onBeforeShadow(n,S,E,A,R,W,F),n.renderBufferDirect(A,null,R,W,S,F),S.onAfterShadow(n,S,E,A,R,W,F)}}}else if(P.visible){let L=x(S,P,w,M);S.onBeforeShadow(n,S,E,A,R,L,null),n.renderBufferDirect(A,null,R,L,S,null),S.onAfterShadow(n,S,E,A,R,L,null)}}let T=S.children;for(let R=0,P=T.length;R<P;R++)y(T[R],E,A,w,M)}function b(S){S.target.removeEventListener("dispose",b);for(let A in l){let w=l[A],M=S.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Rw={[Nu]:Fu,[zu]:Vu,[Ou]:Hu,[Yr]:Bu,[Fu]:Nu,[Vu]:zu,[Hu]:Ou,[Bu]:Yr};function Pw(n,e){function t(){let X=!1,be=new wt,we=null,Re=new wt(0,0,0,0);return{setMask:function(xe){we!==xe&&!X&&(n.colorMask(xe,xe,xe,xe),we=xe)},setLocked:function(xe){X=xe},setClear:function(xe,le,Le,et,kt){kt===!0&&(xe*=et,le*=et,Le*=et),be.set(xe,le,Le,et),Re.equals(be)===!1&&(n.clearColor(xe,le,Le,et),Re.copy(be))},reset:function(){X=!1,we=null,Re.set(-1,0,0,0)}}}function i(){let X=!1,be=!1,we=null,Re=null,xe=null;return{setReversed:function(le){if(be!==le){let Le=e.get("EXT_clip_control");le?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),be=le;let et=xe;xe=null,this.setClear(et)}},getReversed:function(){return be},setTest:function(le){le?q(n.DEPTH_TEST):ee(n.DEPTH_TEST)},setMask:function(le){we!==le&&!X&&(n.depthMask(le),we=le)},setFunc:function(le){if(be&&(le=Rw[le]),Re!==le){switch(le){case Nu:n.depthFunc(n.NEVER);break;case Fu:n.depthFunc(n.ALWAYS);break;case zu:n.depthFunc(n.LESS);break;case Yr:n.depthFunc(n.LEQUAL);break;case Ou:n.depthFunc(n.EQUAL);break;case Bu:n.depthFunc(n.GEQUAL);break;case Vu:n.depthFunc(n.GREATER);break;case Hu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=le}},setLocked:function(le){X=le},setClear:function(le){xe!==le&&(be&&(le=1-le),n.clearDepth(le),xe=le)},reset:function(){X=!1,we=null,Re=null,xe=null,be=!1}}}function s(){let X=!1,be=null,we=null,Re=null,xe=null,le=null,Le=null,et=null,kt=null;return{setTest:function(bt){X||(bt?q(n.STENCIL_TEST):ee(n.STENCIL_TEST))},setMask:function(bt){be!==bt&&!X&&(n.stencilMask(bt),be=bt)},setFunc:function(bt,ui,hi){(we!==bt||Re!==ui||xe!==hi)&&(n.stencilFunc(bt,ui,hi),we=bt,Re=ui,xe=hi)},setOp:function(bt,ui,hi){(le!==bt||Le!==ui||et!==hi)&&(n.stencilOp(bt,ui,hi),le=bt,Le=ui,et=hi)},setLocked:function(bt){X=bt},setClear:function(bt){kt!==bt&&(n.clearStencil(bt),kt=bt)},reset:function(){X=!1,be=null,we=null,Re=null,xe=null,le=null,Le=null,et=null,kt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,_=null,x=null,y=null,b=null,S=null,E=new mt(0,0,0),A=0,w=!1,M=null,C=null,T=null,R=null,P=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=k>=2);let V=null,W={},Y=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),ae=new wt().fromArray(Y),de=new wt().fromArray(Q);function Z(X,be,we,Re){let xe=new Uint8Array(4),le=n.createTexture();n.bindTexture(X,le),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<we;Le++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(be+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return le}let O={};O[n.TEXTURE_2D]=Z(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=Z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=Z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=Z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(Yr),ge(!1),pe(yd),q(n.CULL_FACE),ze(Vs);function q(X){u[X]!==!0&&(n.enable(X),u[X]=!0)}function ee(X){u[X]!==!1&&(n.disable(X),u[X]=!1)}function oe(X,be){return h[X]!==be?(n.bindFramebuffer(X,be),h[X]=be,X===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=be),X===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=be),!0):!1}function ce(X,be){let we=p,Re=!1;if(X){we=d.get(be),we===void 0&&(we=[],d.set(be,we));let xe=X.textures;if(we.length!==xe.length||we[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Le=xe.length;le<Le;le++)we[le]=n.COLOR_ATTACHMENT0+le;we.length=xe.length,Re=!0}}else we[0]!==n.BACK&&(we[0]=n.BACK,Re=!0);Re&&n.drawBuffers(we)}function ie(X){return g!==X?(n.useProgram(X),g=X,!0):!1}let Ve={[fr]:n.FUNC_ADD,[d0]:n.FUNC_SUBTRACT,[p0]:n.FUNC_REVERSE_SUBTRACT};Ve[m0]=n.MIN,Ve[g0]=n.MAX;let z={[x0]:n.ZERO,[v0]:n.ONE,[y0]:n.SRC_COLOR,[pu]:n.SRC_ALPHA,[T0]:n.SRC_ALPHA_SATURATE,[w0]:n.DST_COLOR,[_0]:n.DST_ALPHA,[b0]:n.ONE_MINUS_SRC_COLOR,[mu]:n.ONE_MINUS_SRC_ALPHA,[S0]:n.ONE_MINUS_DST_COLOR,[M0]:n.ONE_MINUS_DST_ALPHA,[E0]:n.CONSTANT_COLOR,[A0]:n.ONE_MINUS_CONSTANT_COLOR,[C0]:n.CONSTANT_ALPHA,[R0]:n.ONE_MINUS_CONSTANT_ALPHA};function ze(X,be,we,Re,xe,le,Le,et,kt,bt){if(X===Vs){v===!0&&(ee(n.BLEND),v=!1);return}if(v===!1&&(q(n.BLEND),v=!0),X!==f0){if(X!==m||bt!==w){if((f!==fr||y!==fr)&&(n.blendEquation(n.FUNC_ADD),f=fr,y=fr),bt)switch(X){case Xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hs:n.blendFunc(n.ONE,n.ONE);break;case _d:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Md:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _d:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Md:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}_=null,x=null,b=null,S=null,E.set(0,0,0),A=0,m=X,w=bt}return}xe=xe||be,le=le||we,Le=Le||Re,(be!==f||xe!==y)&&(n.blendEquationSeparate(Ve[be],Ve[xe]),f=be,y=xe),(we!==_||Re!==x||le!==b||Le!==S)&&(n.blendFuncSeparate(z[we],z[Re],z[le],z[Le]),_=we,x=Re,b=le,S=Le),(et.equals(E)===!1||kt!==A)&&(n.blendColor(et.r,et.g,et.b,kt),E.copy(et),A=kt),m=X,w=!1}function Ee(X,be){X.side===vt?ee(n.CULL_FACE):q(n.CULL_FACE);let we=X.side===Xn;be&&(we=!we),ge(we),X.blending===Xr&&X.transparent===!1?ze(Vs):ze(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Re=X.stencilWrite;a.setTest(Re),Re&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ne(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(X){M!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),M=X)}function pe(X){X!==l0?(q(n.CULL_FACE),X!==C&&(X===yd?n.cullFace(n.BACK):X===u0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ee(n.CULL_FACE),C=X}function He(X){X!==T&&(U&&n.lineWidth(X),T=X)}function ne(X,be,we){X?(q(n.POLYGON_OFFSET_FILL),(R!==be||P!==we)&&(n.polygonOffset(be,we),R=be,P=we)):ee(n.POLYGON_OFFSET_FILL)}function _e(X){X?q(n.SCISSOR_TEST):ee(n.SCISSOR_TEST)}function Oe(X){X===void 0&&(X=n.TEXTURE0+L-1),V!==X&&(n.activeTexture(X),V=X)}function De(X,be,we){we===void 0&&(V===null?we=n.TEXTURE0+L-1:we=V);let Re=W[we];Re===void 0&&(Re={type:void 0,texture:void 0},W[we]=Re),(Re.type!==X||Re.texture!==be)&&(V!==we&&(n.activeTexture(we),V=we),n.bindTexture(X,be||O[X]),Re.type=X,Re.texture=be)}function N(){let X=W[V];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function re(){try{n.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ue(){try{n.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function se(){try{n.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ie(){try{n.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ye(){try{n.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ne(){try{n.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ke(){try{n.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ve(){try{n.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(X){ae.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),ae.copy(X))}function We(X){de.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),de.copy(X))}function Fe(X,be){let we=l.get(be);we===void 0&&(we=new WeakMap,l.set(be,we));let Re=we.get(X);Re===void 0&&(Re=n.getUniformBlockIndex(be,X.name),we.set(X,Re))}function Te(X,be){let Re=l.get(be).get(X);c.get(be)!==Re&&(n.uniformBlockBinding(be,Re,X.__bindingPointIndex),c.set(be,Re))}function je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},V=null,W={},h={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,_=null,x=null,y=null,b=null,S=null,E=new mt(0,0,0),A=0,w=!1,M=null,C=null,T=null,R=null,P=null,ae.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:ee,bindFramebuffer:oe,drawBuffers:ce,useProgram:ie,setBlending:ze,setMaterial:Ee,setFlipSided:ge,setCullFace:pe,setLineWidth:He,setPolygonOffset:ne,setScissorTest:_e,activeTexture:Oe,bindTexture:De,unbindTexture:N,compressedTexImage2D:I,compressedTexImage3D:$,texImage2D:ke,texImage3D:ve,updateUBOMapping:Fe,uniformBlockBinding:Te,texStorage2D:ye,texStorage3D:Ne,texSubImage2D:re,texSubImage3D:ue,compressedTexSubImage2D:se,compressedTexSubImage3D:Ie,scissor:Me,viewport:We,reset:je}}function Iw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,I){return p?new OffscreenCanvas(N,I):sa("canvas")}function v(N,I,$){let re=1,ue=De(N);if((ue.width>$||ue.height>$)&&(re=$/Math.max(ue.width,ue.height)),re<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let se=Math.floor(re*ue.width),Ie=Math.floor(re*ue.height);h===void 0&&(h=g(se,Ie));let ye=I?g(se,Ie):h;return ye.width=se,ye.height=Ie,ye.getContext("2d").drawImage(N,0,0,se,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+se+"x"+Ie+")."),ye}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),N;return N}function m(N){return N.generateMipmaps}function f(N){n.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(N,I,$,re,ue=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let se=I;if(I===n.RED&&($===n.FLOAT&&(se=n.R32F),$===n.HALF_FLOAT&&(se=n.R16F),$===n.UNSIGNED_BYTE&&(se=n.R8)),I===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.R8UI),$===n.UNSIGNED_SHORT&&(se=n.R16UI),$===n.UNSIGNED_INT&&(se=n.R32UI),$===n.BYTE&&(se=n.R8I),$===n.SHORT&&(se=n.R16I),$===n.INT&&(se=n.R32I)),I===n.RG&&($===n.FLOAT&&(se=n.RG32F),$===n.HALF_FLOAT&&(se=n.RG16F),$===n.UNSIGNED_BYTE&&(se=n.RG8)),I===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RG8UI),$===n.UNSIGNED_SHORT&&(se=n.RG16UI),$===n.UNSIGNED_INT&&(se=n.RG32UI),$===n.BYTE&&(se=n.RG8I),$===n.SHORT&&(se=n.RG16I),$===n.INT&&(se=n.RG32I)),I===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RGB8UI),$===n.UNSIGNED_SHORT&&(se=n.RGB16UI),$===n.UNSIGNED_INT&&(se=n.RGB32UI),$===n.BYTE&&(se=n.RGB8I),$===n.SHORT&&(se=n.RGB16I),$===n.INT&&(se=n.RGB32I)),I===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),$===n.UNSIGNED_INT&&(se=n.RGBA32UI),$===n.BYTE&&(se=n.RGBA8I),$===n.SHORT&&(se=n.RGBA16I),$===n.INT&&(se=n.RGBA32I)),I===n.RGB&&($===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),I===n.RGBA){let Ie=ue?Ec:Mt.getTransfer(re);$===n.FLOAT&&(se=n.RGBA32F),$===n.HALF_FLOAT&&(se=n.RGBA16F),$===n.UNSIGNED_BYTE&&(se=Ie===Pt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(N,I){let $;return N?I===null||I===Li||I===ga?$=n.DEPTH24_STENCIL8:I===Ki?$=n.DEPTH32F_STENCIL8:I===pa&&($=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Li||I===ga?$=n.DEPTH_COMPONENT24:I===Ki?$=n.DEPTH_COMPONENT32F:I===pa&&($=n.DEPTH_COMPONENT16),$}function b(N,I){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==ti&&N.minFilter!==vi?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function S(N){let I=N.target;I.removeEventListener("dispose",S),A(I),I.isVideoTexture&&u.delete(I)}function E(N){let I=N.target;I.removeEventListener("dispose",E),M(I)}function A(N){let I=i.get(N);if(I.__webglInit===void 0)return;let $=N.source,re=d.get($);if(re){let ue=re[I.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&w(N),Object.keys(re).length===0&&d.delete($)}i.remove(N)}function w(N){let I=i.get(N);n.deleteTexture(I.__webglTexture);let $=N.source,re=d.get($);delete re[I.__cacheKey],o.memory.textures--}function M(N){let I=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(I.__webglFramebuffer[re]))for(let ue=0;ue<I.__webglFramebuffer[re].length;ue++)n.deleteFramebuffer(I.__webglFramebuffer[re][ue]);else n.deleteFramebuffer(I.__webglFramebuffer[re]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[re])}else{if(Array.isArray(I.__webglFramebuffer))for(let re=0;re<I.__webglFramebuffer.length;re++)n.deleteFramebuffer(I.__webglFramebuffer[re]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let re=0;re<I.__webglColorRenderbuffer.length;re++)I.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[re]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let $=N.textures;for(let re=0,ue=$.length;re<ue;re++){let se=i.get($[re]);se.__webglTexture&&(n.deleteTexture(se.__webglTexture),o.memory.textures--),i.remove($[re])}i.remove(N)}let C=0;function T(){C=0}function R(){let N=C;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),C+=1,N}function P(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function L(N,I){let $=i.get(N);if(N.isVideoTexture&&_e(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){let re=N.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O($,N,I);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+I)}function U(N,I){let $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){O($,N,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+I)}function k(N,I){let $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){O($,N,I);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+I)}function F(N,I){let $=i.get(N);if(N.version>0&&$.__version!==N.version){q($,N,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+I)}let V={[ta]:n.REPEAT,[hr]:n.CLAMP_TO_EDGE,[gu]:n.MIRRORED_REPEAT},W={[ti]:n.NEAREST,[O0]:n.NEAREST_MIPMAP_NEAREST,[Zc]:n.NEAREST_MIPMAP_LINEAR,[vi]:n.LINEAR,[qu]:n.LINEAR_MIPMAP_NEAREST,[ls]:n.LINEAR_MIPMAP_LINEAR},Y={[W0]:n.NEVER,[$0]:n.ALWAYS,[q0]:n.LESS,[Ld]:n.LEQUAL,[X0]:n.EQUAL,[j0]:n.GEQUAL,[Y0]:n.GREATER,[Z0]:n.NOTEQUAL};function Q(N,I){if(I.type===Ki&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===vi||I.magFilter===qu||I.magFilter===Zc||I.magFilter===ls||I.minFilter===vi||I.minFilter===qu||I.minFilter===Zc||I.minFilter===ls)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,V[I.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,V[I.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,V[I.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,W[I.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,W[I.minFilter]),I.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Y[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===ti||I.minFilter!==Zc&&I.minFilter!==ls||I.type===Ki&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function ae(N,I){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",S));let re=I.source,ue=d.get(re);ue===void 0&&(ue={},d.set(re,ue));let se=P(I);if(se!==N.__cacheKey){ue[se]===void 0&&(ue[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ue[se].usedTimes++;let Ie=ue[N.__cacheKey];Ie!==void 0&&(ue[N.__cacheKey].usedTimes--,Ie.usedTimes===0&&w(I)),N.__cacheKey=se,N.__webglTexture=ue[se].texture}return $}function de(N,I,$){return Math.floor(Math.floor(N/$)/I)}function Z(N,I,$,re){let se=N.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,$,re,I.data);else{se.sort((ve,Me)=>ve.start-Me.start);let Ie=0;for(let ve=1;ve<se.length;ve++){let Me=se[Ie],We=se[ve],Fe=Me.start+Me.count,Te=de(We.start,I.width,4),je=de(Me.start,I.width,4);We.start<=Fe+1&&Te===je&&de(We.start+We.count-1,I.width,4)===Te?Me.count=Math.max(Me.count,We.start+We.count-Me.start):(++Ie,se[Ie]=We)}se.length=Ie+1;let ye=n.getParameter(n.UNPACK_ROW_LENGTH),Ne=n.getParameter(n.UNPACK_SKIP_PIXELS),ke=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let ve=0,Me=se.length;ve<Me;ve++){let We=se[ve],Fe=Math.floor(We.start/4),Te=Math.ceil(We.count/4),je=Fe%I.width,X=Math.floor(Fe/I.width),be=Te,we=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,je),n.pixelStorei(n.UNPACK_SKIP_ROWS,X),t.texSubImage2D(n.TEXTURE_2D,0,je,X,be,we,$,re,I.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ye),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,ke)}}function O(N,I,$){let re=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(re=n.TEXTURE_3D);let ue=ae(N,I),se=I.source;t.bindTexture(re,N.__webglTexture,n.TEXTURE0+$);let Ie=i.get(se);if(se.version!==Ie.__version||ue===!0){t.activeTexture(n.TEXTURE0+$);let ye=Mt.getPrimaries(Mt.workingColorSpace),Ne=I.colorSpace===Ws?null:Mt.getPrimaries(I.colorSpace),ke=I.colorSpace===Ws||ye===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let ve=v(I.image,!1,s.maxTextureSize);ve=Oe(I,ve);let Me=r.convert(I.format,I.colorSpace),We=r.convert(I.type),Fe=x(I.internalFormat,Me,We,I.colorSpace,I.isVideoTexture);Q(re,I);let Te,je=I.mipmaps,X=I.isVideoTexture!==!0,be=Ie.__version===void 0||ue===!0,we=se.dataReady,Re=b(I,ve);if(I.isDepthTexture)Fe=y(I.format===xa,I.type),be&&(X?t.texStorage2D(n.TEXTURE_2D,1,Fe,ve.width,ve.height):t.texImage2D(n.TEXTURE_2D,0,Fe,ve.width,ve.height,0,Me,We,null));else if(I.isDataTexture)if(je.length>0){X&&be&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,je[0].width,je[0].height);for(let xe=0,le=je.length;xe<le;xe++)Te=je[xe],X?we&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Te.width,Te.height,Me,We,Te.data):t.texImage2D(n.TEXTURE_2D,xe,Fe,Te.width,Te.height,0,Me,We,Te.data);I.generateMipmaps=!1}else X?(be&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,ve.width,ve.height),we&&Z(I,ve,Me,We)):t.texImage2D(n.TEXTURE_2D,0,Fe,ve.width,ve.height,0,Me,We,ve.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){X&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Fe,je[0].width,je[0].height,ve.depth);for(let xe=0,le=je.length;xe<le;xe++)if(Te=je[xe],I.format!==ni)if(Me!==null)if(X){if(we)if(I.layerUpdates.size>0){let Le=Bd(Te.width,Te.height,I.format,I.type);for(let et of I.layerUpdates){let kt=Te.data.subarray(et*Le/Te.data.BYTES_PER_ELEMENT,(et+1)*Le/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,et,Te.width,Te.height,1,Me,kt)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,Te.width,Te.height,ve.depth,Me,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xe,Fe,Te.width,Te.height,ve.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,xe,0,0,0,Te.width,Te.height,ve.depth,Me,We,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,xe,Fe,Te.width,Te.height,ve.depth,0,Me,We,Te.data)}else{X&&be&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,je[0].width,je[0].height);for(let xe=0,le=je.length;xe<le;xe++)Te=je[xe],I.format!==ni?Me!==null?X?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,xe,0,0,Te.width,Te.height,Me,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,xe,Fe,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?we&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Te.width,Te.height,Me,We,Te.data):t.texImage2D(n.TEXTURE_2D,xe,Fe,Te.width,Te.height,0,Me,We,Te.data)}else if(I.isDataArrayTexture)if(X){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Fe,ve.width,ve.height,ve.depth),we)if(I.layerUpdates.size>0){let xe=Bd(ve.width,ve.height,I.format,I.type);for(let le of I.layerUpdates){let Le=ve.data.subarray(le*xe/ve.data.BYTES_PER_ELEMENT,(le+1)*xe/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,le,ve.width,ve.height,1,Me,We,Le)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Me,We,ve.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,ve.width,ve.height,ve.depth,0,Me,We,ve.data);else if(I.isData3DTexture)X?(be&&t.texStorage3D(n.TEXTURE_3D,Re,Fe,ve.width,ve.height,ve.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Me,We,ve.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,ve.width,ve.height,ve.depth,0,Me,We,ve.data);else if(I.isFramebufferTexture){if(be)if(X)t.texStorage2D(n.TEXTURE_2D,Re,Fe,ve.width,ve.height);else{let xe=ve.width,le=ve.height;for(let Le=0;Le<Re;Le++)t.texImage2D(n.TEXTURE_2D,Le,Fe,xe,le,0,Me,We,null),xe>>=1,le>>=1}}else if(je.length>0){if(X&&be){let xe=De(je[0]);t.texStorage2D(n.TEXTURE_2D,Re,Fe,xe.width,xe.height)}for(let xe=0,le=je.length;xe<le;xe++)Te=je[xe],X?we&&t.texSubImage2D(n.TEXTURE_2D,xe,0,0,Me,We,Te):t.texImage2D(n.TEXTURE_2D,xe,Fe,Me,We,Te);I.generateMipmaps=!1}else if(X){if(be){let xe=De(ve);t.texStorage2D(n.TEXTURE_2D,Re,Fe,xe.width,xe.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,We,ve)}else t.texImage2D(n.TEXTURE_2D,0,Fe,Me,We,ve);m(I)&&f(re),Ie.__version=se.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function q(N,I,$){if(I.image.length!==6)return;let re=ae(N,I),ue=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+$);let se=i.get(ue);if(ue.version!==se.__version||re===!0){t.activeTexture(n.TEXTURE0+$);let Ie=Mt.getPrimaries(Mt.workingColorSpace),ye=I.colorSpace===Ws?null:Mt.getPrimaries(I.colorSpace),Ne=I.colorSpace===Ws||Ie===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ke=I.isCompressedTexture||I.image[0].isCompressedTexture,ve=I.image[0]&&I.image[0].isDataTexture,Me=[];for(let le=0;le<6;le++)!ke&&!ve?Me[le]=v(I.image[le],!0,s.maxCubemapSize):Me[le]=ve?I.image[le].image:I.image[le],Me[le]=Oe(I,Me[le]);let We=Me[0],Fe=r.convert(I.format,I.colorSpace),Te=r.convert(I.type),je=x(I.internalFormat,Fe,Te,I.colorSpace),X=I.isVideoTexture!==!0,be=se.__version===void 0||re===!0,we=ue.dataReady,Re=b(I,We);Q(n.TEXTURE_CUBE_MAP,I);let xe;if(ke){X&&be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,je,We.width,We.height);for(let le=0;le<6;le++){xe=Me[le].mipmaps;for(let Le=0;Le<xe.length;Le++){let et=xe[Le];I.format!==ni?Fe!==null?X?we&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,0,0,et.width,et.height,Fe,et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,je,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,0,0,et.width,et.height,Fe,Te,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le,je,et.width,et.height,0,Fe,Te,et.data)}}}else{if(xe=I.mipmaps,X&&be){xe.length>0&&Re++;let le=De(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,je,le.width,le.height)}for(let le=0;le<6;le++)if(ve){X?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Me[le].width,Me[le].height,Fe,Te,Me[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,je,Me[le].width,Me[le].height,0,Fe,Te,Me[le].data);for(let Le=0;Le<xe.length;Le++){let kt=xe[Le].image[le].image;X?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,0,0,kt.width,kt.height,Fe,Te,kt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,je,kt.width,kt.height,0,Fe,Te,kt.data)}}else{X?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Fe,Te,Me[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,je,Fe,Te,Me[le]);for(let Le=0;Le<xe.length;Le++){let et=xe[Le];X?we&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,0,0,Fe,Te,et.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Le+1,je,Fe,Te,et.image[le])}}}m(I)&&f(n.TEXTURE_CUBE_MAP),se.__version=ue.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function ee(N,I,$,re,ue,se){let Ie=r.convert($.format,$.colorSpace),ye=r.convert($.type),Ne=x($.internalFormat,Ie,ye,$.colorSpace),ke=i.get(I),ve=i.get($);if(ve.__renderTarget=I,!ke.__hasExternalTextures){let Me=Math.max(1,I.width>>se),We=Math.max(1,I.height>>se);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,se,Ne,Me,We,I.depth,0,Ie,ye,null):t.texImage2D(ue,se,Ne,Me,We,0,Ie,ye,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),ne(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ue,ve.__webglTexture,0,He(I)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ue,ve.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(N,I,$){if(n.bindRenderbuffer(n.RENDERBUFFER,N),I.depthBuffer){let re=I.depthTexture,ue=re&&re.isDepthTexture?re.type:null,se=y(I.stencilBuffer,ue),Ie=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=He(I);ne(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,se,I.width,I.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,se,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,se,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ie,n.RENDERBUFFER,N)}else{let re=I.textures;for(let ue=0;ue<re.length;ue++){let se=re[ue],Ie=r.convert(se.format,se.colorSpace),ye=r.convert(se.type),Ne=x(se.internalFormat,Ie,ye,se.colorSpace),ke=He(I);$&&ne(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,Ne,I.width,I.height):ne(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke,Ne,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ce(N,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let re=i.get(I.depthTexture);re.__renderTarget=I,(!re.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),L(I.depthTexture,0);let ue=re.__webglTexture,se=He(I);if(I.depthTexture.format===na)ne(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(I.depthTexture.format===xa)ne(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function ie(N){let I=i.get(N),$=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let re=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),re){let ue=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,re.removeEventListener("dispose",ue)};re.addEventListener("dispose",ue),I.__depthDisposeCallback=ue}I.__boundDepthTexture=re}if(N.depthTexture&&!I.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let re=N.texture.mipmaps;re&&re.length>0?ce(I.__webglFramebuffer[0],N):ce(I.__webglFramebuffer,N)}else if($){I.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[re]),I.__webglDepthbuffer[re]===void 0)I.__webglDepthbuffer[re]=n.createRenderbuffer(),oe(I.__webglDepthbuffer[re],N,!1);else{let ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=I.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,se)}}else{let re=N.texture.mipmaps;if(re&&re.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),oe(I.__webglDepthbuffer,N,!1);else{let ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,se)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(N,I,$){let re=i.get(N);I!==void 0&&ee(re.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&ie(N)}function z(N){let I=N.texture,$=i.get(N),re=i.get(I);N.addEventListener("dispose",E);let ue=N.textures,se=N.isWebGLCubeRenderTarget===!0,Ie=ue.length>1;if(Ie||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=I.version,o.memory.textures++),se){$.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(I.mipmaps&&I.mipmaps.length>0){$.__webglFramebuffer[ye]=[];for(let Ne=0;Ne<I.mipmaps.length;Ne++)$.__webglFramebuffer[ye][Ne]=n.createFramebuffer()}else $.__webglFramebuffer[ye]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){$.__webglFramebuffer=[];for(let ye=0;ye<I.mipmaps.length;ye++)$.__webglFramebuffer[ye]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ie)for(let ye=0,Ne=ue.length;ye<Ne;ye++){let ke=i.get(ue[ye]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&ne(N)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ye=0;ye<ue.length;ye++){let Ne=ue[ye];$.__webglColorRenderbuffer[ye]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[ye]);let ke=r.convert(Ne.format,Ne.colorSpace),ve=r.convert(Ne.type),Me=x(Ne.internalFormat,ke,ve,Ne.colorSpace,N.isXRRenderTarget===!0),We=He(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Me,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,$.__webglColorRenderbuffer[ye])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),oe($.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Q(n.TEXTURE_CUBE_MAP,I);for(let ye=0;ye<6;ye++)if(I.mipmaps&&I.mipmaps.length>0)for(let Ne=0;Ne<I.mipmaps.length;Ne++)ee($.__webglFramebuffer[ye][Ne],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ne);else ee($.__webglFramebuffer[ye],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);m(I)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ye=0,Ne=ue.length;ye<Ne;ye++){let ke=ue[ye],ve=i.get(ke),Me=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Me=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,ve.__webglTexture),Q(Me,ke),ee($.__webglFramebuffer,N,ke,n.COLOR_ATTACHMENT0+ye,Me,0),m(ke)&&f(Me)}t.unbindTexture()}else{let ye=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ye=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ye,re.__webglTexture),Q(ye,I),I.mipmaps&&I.mipmaps.length>0)for(let Ne=0;Ne<I.mipmaps.length;Ne++)ee($.__webglFramebuffer[Ne],N,I,n.COLOR_ATTACHMENT0,ye,Ne);else ee($.__webglFramebuffer,N,I,n.COLOR_ATTACHMENT0,ye,0);m(I)&&f(ye),t.unbindTexture()}N.depthBuffer&&ie(N)}function ze(N){let I=N.textures;for(let $=0,re=I.length;$<re;$++){let ue=I[$];if(m(ue)){let se=_(N),Ie=i.get(ue).__webglTexture;t.bindTexture(se,Ie),f(se),t.unbindTexture()}}}let Ee=[],ge=[];function pe(N){if(N.samples>0){if(ne(N)===!1){let I=N.textures,$=N.width,re=N.height,ue=n.COLOR_BUFFER_BIT,se=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ie=i.get(N),ye=I.length>1;if(ye)for(let ke=0;ke<I.length;ke++)t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Ne=N.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let ke=0;ke<I.length;ke++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),ye){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[ke]);let ve=i.get(I[ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ve,0)}n.blitFramebuffer(0,0,$,re,0,0,$,re,ue,n.NEAREST),c===!0&&(Ee.length=0,ge.length=0,Ee.push(n.COLOR_ATTACHMENT0+ke),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ee.push(se),ge.push(se),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ge)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ye)for(let ke=0;ke<I.length;ke++){t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,Ie.__webglColorRenderbuffer[ke]);let ve=i.get(I[ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let I=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function He(N){return Math.min(s.maxSamples,N.samples)}function ne(N){let I=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function _e(N){let I=o.render.frame;u.get(N)!==I&&(u.set(N,I),N.update())}function Oe(N,I){let $=N.colorSpace,re=N.format,ue=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==Zr&&$!==Ws&&(Mt.getTransfer($)===Pt?(re!==ni||ue!==us)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),I}function De(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=T,this.setTexture2D=L,this.setTexture2DArray=U,this.setTexture3D=k,this.setTextureCube=F,this.rebindTextures=Ve,this.setupRenderTarget=z,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=ne}function Lw(n,e){function t(i,s=Ws){let r,o=Mt.getTransfer(s);if(i===us)return n.UNSIGNED_BYTE;if(i===Yu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ad)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Td)return n.BYTE;if(i===Ed)return n.SHORT;if(i===pa)return n.UNSIGNED_SHORT;if(i===Xu)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===Ki)return n.FLOAT;if(i===ma)return n.HALF_FLOAT;if(i===Rd)return n.ALPHA;if(i===Pd)return n.RGB;if(i===ni)return n.RGBA;if(i===na)return n.DEPTH_COMPONENT;if(i===xa)return n.DEPTH_STENCIL;if(i===ju)return n.RED;if(i===$u)return n.RED_INTEGER;if(i===Id)return n.RG;if(i===Ju)return n.RG_INTEGER;if(i===Ku)return n.RGBA_INTEGER;if(i===jc||i===$c||i===Jc||i===Kc)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$c)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qu||i===eh||i===th||i===nh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ih||i===sh||i===rh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ih||i===sh)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===oh||i===ah||i===ch||i===lh||i===uh||i===hh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===vh||i===yh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===oh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ah)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ch)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ph)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yh)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bh||i===_h||i===Mh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bh)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wh||i===Sh||i===Th||i===Eh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Th)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ga?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Dw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kw=`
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

}`,Qd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Uc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ye({vertexShader:Dw,fragmentShader:kw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ep=class extends Us{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new Qd,f={},_=t.getContextAttributes(),x=null,y=null,b=[],S=[],E=new Ge,A=null,w=new _n;w.viewport=new wt;let M=new _n;M.viewport=new wt;let C=[w,M],T=new Uu,R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let q=b[O];return q===void 0&&(q=new ua,b[O]=q),q.getTargetRaySpace()},this.getControllerGrip=function(O){let q=b[O];return q===void 0&&(q=new ua,b[O]=q),q.getGripSpace()},this.getHand=function(O){let q=b[O];return q===void 0&&(q=new ua,b[O]=q),q.getHandSpace()};function L(O){let q=S.indexOf(O.inputSource);if(q===-1)return;let ee=b[q];ee!==void 0&&(ee.update(O.inputSource,O.frame,l||o),ee.dispatchEvent({type:O.type,data:O.inputSource}))}function U(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",k);for(let O=0;O<b.length;O++){let q=S[O];q!==null&&(S[O]=null,b[O].disconnect(q))}R=null,P=null,m.reset();for(let O in f)delete f[O];e.setRenderTarget(x),p=null,d=null,h=null,s=null,y=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",U),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,oe=null,ce=null;_.depth&&(ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=_.stencil?xa:na,oe=_.stencil?ga:Li);let ie={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ie),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new on(d.textureWidth,d.textureHeight,{format:ni,type:us,depthTexture:new Os(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ee={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new on(p.framebufferWidth,p.framebufferHeight,{format:ni,type:us,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(O){for(let q=0;q<O.removed.length;q++){let ee=O.removed[q],oe=S.indexOf(ee);oe>=0&&(S[oe]=null,b[oe].disconnect(ee))}for(let q=0;q<O.added.length;q++){let ee=O.added[q],oe=S.indexOf(ee);if(oe===-1){for(let ie=0;ie<b.length;ie++)if(ie>=S.length){S.push(ee),oe=ie;break}else if(S[ie]===null){S[ie]=ee,oe=ie;break}if(oe===-1)break}let ce=b[oe];ce&&ce.connect(ee)}}let F=new B,V=new B;function W(O,q,ee){F.setFromMatrixPosition(q.matrixWorld),V.setFromMatrixPosition(ee.matrixWorld);let oe=F.distanceTo(V),ce=q.projectionMatrix.elements,ie=ee.projectionMatrix.elements,Ve=ce[14]/(ce[10]-1),z=ce[14]/(ce[10]+1),ze=(ce[9]+1)/ce[5],Ee=(ce[9]-1)/ce[5],ge=(ce[8]-1)/ce[0],pe=(ie[8]+1)/ie[0],He=Ve*ge,ne=Ve*pe,_e=oe/(-ge+pe),Oe=_e*-ge;if(q.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Oe),O.translateZ(_e),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),ce[10]===-1)O.projectionMatrix.copy(q.projectionMatrix),O.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let De=Ve+_e,N=z+_e,I=He-Oe,$=ne+(oe-Oe),re=ze*z/N*De,ue=Ee*z/N*De;O.projectionMatrix.makePerspective(I,$,re,ue,De,N),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function Y(O,q){q===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(q.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let q=O.near,ee=O.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(ee=m.depthFar)),T.near=M.near=w.near=q,T.far=M.far=w.far=ee,(R!==T.near||P!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),R=T.near,P=T.far),T.layers.mask=O.layers.mask|6,w.layers.mask=T.layers.mask&3,M.layers.mask=T.layers.mask&5;let oe=O.parent,ce=T.cameras;Y(T,oe);for(let ie=0;ie<ce.length;ie++)Y(ce[ie],oe);ce.length===2?W(T,w,M):T.projectionMatrix.copy(w.projectionMatrix),Q(O,T,oe)};function Q(O,q,ee){ee===null?O.matrix.copy(q.matrixWorld):(O.matrix.copy(ee.matrixWorld),O.matrix.invert(),O.matrix.multiply(q.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(q.projectionMatrix),O.projectionMatrixInverse.copy(q.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ia*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(O){c=O,d!==null&&(d.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function(O){return f[O]};let ae=null;function de(O,q){if(u=q.getViewerPose(l||o),g=q,u!==null){let ee=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let oe=!1;ee.length!==T.cameras.length&&(T.cameras.length=0,oe=!0);for(let z=0;z<ee.length;z++){let ze=ee[z],Ee=null;if(p!==null)Ee=p.getViewport(ze);else{let pe=h.getViewSubImage(d,ze);Ee=pe.viewport,z===0&&(e.setRenderTargetTextures(y,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(y))}let ge=C[z];ge===void 0&&(ge=new _n,ge.layers.enable(z),ge.viewport=new wt,C[z]=ge),ge.matrix.fromArray(ze.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(ze.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),z===0&&(T.matrix.copy(ge.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),oe===!0&&T.cameras.push(ge)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let z=h.getDepthInformation(ee[0]);z&&z.isValid&&z.texture&&m.init(z,s.renderState)}if(ce&&ce.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let z=0;z<ee.length;z++){let ze=ee[z].camera;if(ze){let Ee=f[ze];Ee||(Ee=new Uc,f[ze]=Ee);let ge=h.getCameraImage(ze);Ee.sourceTexture=ge}}}}for(let ee=0;ee<b.length;ee++){let oe=S[ee],ce=b[ee];oe!==null&&ce!==void 0&&ce.update(oe,q,l||o)}ae&&ae(O,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),g=null}let Z=new R1;Z.setAnimationLoop(de),this.setAnimationLoop=function(O){ae=O},this.dispose=function(){}}},no=new as,Uw=new ft;function Nw(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Nd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,x,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),u(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,_,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Xn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Xn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=e.get(f),x=_.envMap,y=_.envMapRotation;x&&(m.envMap.value=x,no.copy(y),no.x*=-1,no.y*=-1,no.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(no.y*=-1,no.z*=-1),m.envMapRotation.value.setFromMatrix4(Uw.makeRotationFromEuler(no)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,_,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=x*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Xn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fw(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){let y=x.program;i.uniformBlockBinding(_,y)}function l(_,x){let y=s[_.id];y===void 0&&(g(_),y=u(_),s[_.id]=y,_.addEventListener("dispose",m));let b=x.program;i.updateUBOMapping(_,b);let S=e.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function u(_){let x=h();_.__bindingPointIndex=x;let y=n.createBuffer(),b=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let x=s[_.id],y=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,E=y.length;S<E;S++){let A=Array.isArray(y[S])?y[S]:[y[S]];for(let w=0,M=A.length;w<M;w++){let C=A[w];if(p(C,S,w,b)===!0){let T=C.__offset,R=Array.isArray(C.value)?C.value:[C.value],P=0;for(let L=0;L<R.length;L++){let U=R[L],k=v(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,T+P,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,P),P+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,x,y,b){let S=_.value,E=x+"_"+y;if(b[E]===void 0)return typeof S=="number"||typeof S=="boolean"?b[E]=S:b[E]=S.clone(),!0;{let A=b[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return b[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(_){let x=_.uniforms,y=0,b=16;for(let E=0,A=x.length;E<A;E++){let w=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,C=w.length;M<C;M++){let T=w[M],R=Array.isArray(T.value)?T.value:[T.value];for(let P=0,L=R.length;P<L;P++){let U=R[P],k=v(U),F=y%b,V=F%k.boundary,W=F+V;y+=V,W!==0&&b-W<k.storage&&(y+=b-W),T.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=y,y+=k.storage}}}let S=y%b;return S>0&&(y+=b-S),_.__size=y,_.__cache={},this}function v(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Ih=class{constructor(e={}){let{canvas:t=J0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=xi;let S=0,E=0,A=null,w=-1,M=null,C=new wt,T=new wt,R=null,P=new mt(0),L=0,U=t.width,k=t.height,F=1,V=null,W=null,Y=new wt(0,0,U,k),Q=new wt(0,0,U,k),ae=!1,de=new Dc,Z=!1,O=!1,q=new ft,ee=new B,oe=new wt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function Ve(){return A===null?F:1}let z=i;function ze(D,G){return t.getContext(D,G)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",xe,!1),z===null){let G="webgl2";if(z=ze(G,D),z===null)throw ze(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ee,ge,pe,He,ne,_e,Oe,De,N,I,$,re,ue,se,Ie,ye,Ne,ke,ve,Me,We,Fe,Te,je;function X(){Ee=new tM(z),Ee.init(),Fe=new Lw(z,Ee),ge=new Z_(z,Ee,e,Fe),pe=new Pw(z,Ee),ge.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),He=new sM(z),ne=new xw,_e=new Iw(z,Ee,pe,ne,ge,Fe,He),Oe=new $_(y),De=new eM(y),N=new ub(z),Te=new X_(z,N),I=new nM(z,N,He,Te),$=new oM(z,I,N,He),ve=new rM(z,ge,_e),ye=new j_(ne),re=new gw(y,Oe,De,Ee,ge,Te,ye),ue=new Nw(y,ne),se=new yw,Ie=new Tw(Ee),ke=new q_(y,Oe,De,pe,$,p,c),Ne=new Cw(y,$,ge),je=new Fw(z,He,ge,pe),Me=new Y_(z,Ee,He),We=new iM(z,Ee,He),He.programs=re.programs,y.capabilities=ge,y.extensions=Ee,y.properties=ne,y.renderLists=se,y.shadowMap=Ne,y.state=pe,y.info=He}X();let be=new ep(y,z);this.xr=be,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let D=Ee.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Ee.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(D){D!==void 0&&(F=D,this.setSize(U,k,!1))},this.getSize=function(D){return D.set(U,k)},this.setSize=function(D,G,J=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=D,k=G,t.width=Math.floor(D*F),t.height=Math.floor(G*F),J===!0&&(t.style.width=D+"px",t.style.height=G+"px"),this.setViewport(0,0,D,G)},this.getDrawingBufferSize=function(D){return D.set(U*F,k*F).floor()},this.setDrawingBufferSize=function(D,G,J){U=D,k=G,F=J,t.width=Math.floor(D*J),t.height=Math.floor(G*J),this.setViewport(0,0,D,G)},this.getCurrentViewport=function(D){return D.copy(C)},this.getViewport=function(D){return D.copy(Y)},this.setViewport=function(D,G,J,K){D.isVector4?Y.set(D.x,D.y,D.z,D.w):Y.set(D,G,J,K),pe.viewport(C.copy(Y).multiplyScalar(F).round())},this.getScissor=function(D){return D.copy(Q)},this.setScissor=function(D,G,J,K){D.isVector4?Q.set(D.x,D.y,D.z,D.w):Q.set(D,G,J,K),pe.scissor(T.copy(Q).multiplyScalar(F).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(D){pe.setScissorTest(ae=D)},this.setOpaqueSort=function(D){V=D},this.setTransparentSort=function(D){W=D},this.getClearColor=function(D){return D.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(D=!0,G=!0,J=!0){let K=0;if(D){let j=!1;if(A!==null){let me=A.texture.format;j=me===Ku||me===Ju||me===$u}if(j){let me=A.texture.type,Ce=me===us||me===Li||me===pa||me===ga||me===Yu||me===Zu,Be=ke.getClearColor(),Ue=ke.getClearAlpha(),Ze=Be.r,Ke=Be.g,qe=Be.b;Ce?(g[0]=Ze,g[1]=Ke,g[2]=qe,g[3]=Ue,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=Ze,v[1]=Ke,v[2]=qe,v[3]=Ue,z.clearBufferiv(z.COLOR,0,v))}else K|=z.COLOR_BUFFER_BIT}G&&(K|=z.DEPTH_BUFFER_BIT),J&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ke.dispose(),se.dispose(),Ie.dispose(),ne.dispose(),Oe.dispose(),De.dispose(),$.dispose(),Te.dispose(),je.dispose(),re.dispose(),be.dispose(),be.removeEventListener("sessionstart",hi),be.removeEventListener("sessionend",hc),fi.stop()};function we(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let D=He.autoReset,G=Ne.enabled,J=Ne.autoUpdate,K=Ne.needsUpdate,j=Ne.type;X(),He.autoReset=D,Ne.enabled=G,Ne.autoUpdate=J,Ne.needsUpdate=K,Ne.type=j}function xe(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function le(D){let G=D.target;G.removeEventListener("dispose",le),Le(G)}function Le(D){et(D),ne.remove(D)}function et(D){let G=ne.get(D).programs;G!==void 0&&(G.forEach(function(J){re.releaseProgram(J)}),D.isShaderMaterial&&re.releaseShaderCache(D))}this.renderBufferDirect=function(D,G,J,K,j,me){G===null&&(G=ce);let Ce=j.isMesh&&j.matrixWorld.determinant()<0,Be=Vl(D,G,J,K,j);pe.setMaterial(K,Ce);let Ue=J.index,Ze=1;if(K.wireframe===!0){if(Ue=I.getWireframeAttribute(J),Ue===void 0)return;Ze=2}let Ke=J.drawRange,qe=J.attributes.position,pt=Ke.start*Ze,Ut=(Ke.start+Ke.count)*Ze;me!==null&&(pt=Math.max(pt,me.start*Ze),Ut=Math.min(Ut,(me.start+me.count)*Ze)),Ue!==null?(pt=Math.max(pt,0),Ut=Math.min(Ut,Ue.count)):qe!=null&&(pt=Math.max(pt,0),Ut=Math.min(Ut,qe.count));let sn=Ut-pt;if(sn<0||sn===1/0)return;Te.setup(j,K,Be,J,Ue);let Wt,Ft=Me;if(Ue!==null&&(Wt=N.get(Ue),Ft=We,Ft.setIndex(Wt)),j.isMesh)K.wireframe===!0?(pe.setLineWidth(K.wireframeLinewidth*Ve()),Ft.setMode(z.LINES)):Ft.setMode(z.TRIANGLES);else if(j.isLine){let Xe=K.linewidth;Xe===void 0&&(Xe=1),pe.setLineWidth(Xe*Ve()),j.isLineSegments?Ft.setMode(z.LINES):j.isLineLoop?Ft.setMode(z.LINE_LOOP):Ft.setMode(z.LINE_STRIP)}else j.isPoints?Ft.setMode(z.POINTS):j.isSprite&&Ft.setMode(z.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ra("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ft.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))Ft.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Xe=j._multiDrawStarts,Jt=j._multiDrawCounts,Et=j._multiDrawCount,di=Ue?N.get(Ue).bytesPerElement:1,zo=ne.get(K).currentProgram.getUniforms();for(let pi=0;pi<Et;pi++)zo.setValue(z,"_gl_DrawID",pi),Ft.render(Xe[pi]/di,Jt[pi])}else if(j.isInstancedMesh)Ft.renderInstances(pt,sn,j.count);else if(J.isInstancedBufferGeometry){let Xe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Jt=Math.min(J.instanceCount,Xe);Ft.renderInstances(pt,sn,Jt)}else Ft.render(pt,sn)};function kt(D,G,J){D.transparent===!0&&D.side===vt&&D.forceSinglePass===!1?(D.side=Xn,D.needsUpdate=!0,qi(D,G,J),D.side=$i,D.needsUpdate=!0,qi(D,G,J),D.side=vt):qi(D,G,J)}this.compile=function(D,G,J=null){J===null&&(J=D),f=Ie.get(J),f.init(G),x.push(f),J.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(f.pushLight(j),j.castShadow&&f.pushShadow(j))}),D!==J&&D.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(f.pushLight(j),j.castShadow&&f.pushShadow(j))}),f.setupLights();let K=new Set;return D.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let me=j.material;if(me)if(Array.isArray(me))for(let Ce=0;Ce<me.length;Ce++){let Be=me[Ce];kt(Be,J,j),K.add(Be)}else kt(me,J,j),K.add(me)}),f=x.pop(),K},this.compileAsync=function(D,G,J=null){let K=this.compile(D,G,J);return new Promise(j=>{function me(){if(K.forEach(function(Ce){ne.get(Ce).currentProgram.isReady()&&K.delete(Ce)}),K.size===0){j(D);return}setTimeout(me,10)}Ee.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let bt=null;function ui(D){bt&&bt(D)}function hi(){fi.stop()}function hc(){fi.start()}let fi=new R1;fi.setAnimationLoop(ui),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(D){bt=D,be.setAnimationLoop(D),D===null?fi.stop():fi.start()},be.addEventListener("sessionstart",hi),be.addEventListener("sessionend",hc),this.render=function(D,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(G),G=be.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,G,A),f=Ie.get(D,x.length),f.init(G),x.push(f),q.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),de.setFromProjectionMatrix(q,ji,G.reversedDepth),O=this.localClippingEnabled,Z=ye.init(this.clippingPlanes,O),m=se.get(D,_.length),m.init(),_.push(m),be.enabled===!0&&be.isPresenting===!0){let me=y.xr.getDepthSensingMesh();me!==null&&No(me,G,-1/0,y.sortObjects)}No(D,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(V,W),ie=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,ie&&ke.addToRenderList(m,D),this.info.render.frame++,Z===!0&&ye.beginShadows();let J=f.state.shadowsArray;Ne.render(J,D,G),Z===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,j=m.transmissive;if(f.setupLights(),G.isArrayCamera){let me=G.cameras;if(j.length>0)for(let Ce=0,Be=me.length;Ce<Be;Ce++){let Ue=me[Ce];Cs(K,j,D,Ue)}ie&&ke.render(D);for(let Ce=0,Be=me.length;Ce<Be;Ce++){let Ue=me[Ce];fc(m,D,Ue,Ue.viewport)}}else j.length>0&&Cs(K,j,D,G),ie&&ke.render(D),fc(m,D,G);A!==null&&E===0&&(_e.updateMultisampleRenderTarget(A),_e.updateRenderTargetMipmap(A)),D.isScene===!0&&D.onAfterRender(y,D,G),Te.resetDefaultState(),w=-1,M=null,x.pop(),x.length>0?(f=x[x.length-1],Z===!0&&ye.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function No(D,G,J,K){if(D.visible===!1)return;if(D.layers.test(G.layers)){if(D.isGroup)J=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(G);else if(D.isLight)f.pushLight(D),D.castShadow&&f.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||de.intersectsSprite(D)){K&&oe.setFromMatrixPosition(D.matrixWorld).applyMatrix4(q);let Ce=$.update(D),Be=D.material;Be.visible&&m.push(D,Ce,Be,J,oe.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||de.intersectsObject(D))){let Ce=$.update(D),Be=D.material;if(K&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),oe.copy(D.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),oe.copy(Ce.boundingSphere.center)),oe.applyMatrix4(D.matrixWorld).applyMatrix4(q)),Array.isArray(Be)){let Ue=Ce.groups;for(let Ze=0,Ke=Ue.length;Ze<Ke;Ze++){let qe=Ue[Ze],pt=Be[qe.materialIndex];pt&&pt.visible&&m.push(D,Ce,pt,J,oe.z,qe)}}else Be.visible&&m.push(D,Ce,Be,J,oe.z,null)}}let me=D.children;for(let Ce=0,Be=me.length;Ce<Be;Ce++)No(me[Ce],G,J,K)}function fc(D,G,J,K){let j=D.opaque,me=D.transmissive,Ce=D.transparent;f.setupLightsView(J),Z===!0&&ye.setGlobalState(y.clippingPlanes,J),K&&pe.viewport(C.copy(K)),j.length>0&&Fo(j,G,J),me.length>0&&Fo(me,G,J),Ce.length>0&&Fo(Ce,G,J),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Cs(D,G,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[K.id]===void 0&&(f.state.transmissionRenderTarget[K.id]=new on(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?ma:us,minFilter:ls,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let me=f.state.transmissionRenderTarget[K.id],Ce=K.viewport||C;me.setSize(Ce.z*y.transmissionResolutionScale,Ce.w*y.transmissionResolutionScale);let Be=y.getRenderTarget(),Ue=y.getActiveCubeFace(),Ze=y.getActiveMipmapLevel();y.setRenderTarget(me),y.getClearColor(P),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),ie&&ke.render(J);let Ke=y.toneMapping;y.toneMapping=Gs;let qe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),f.setupLightsView(K),Z===!0&&ye.setGlobalState(y.clippingPlanes,K),Fo(D,J,K),_e.updateMultisampleRenderTarget(me),_e.updateRenderTargetMipmap(me),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Ut=0,sn=G.length;Ut<sn;Ut++){let Wt=G[Ut],Ft=Wt.object,Xe=Wt.geometry,Jt=Wt.material,Et=Wt.group;if(Jt.side===vt&&Ft.layers.test(K.layers)){let di=Jt.side;Jt.side=Xn,Jt.needsUpdate=!0,Ol(Ft,J,K,Xe,Jt,Et),Jt.side=di,Jt.needsUpdate=!0,pt=!0}}pt===!0&&(_e.updateMultisampleRenderTarget(me),_e.updateRenderTargetMipmap(me))}y.setRenderTarget(Be,Ue,Ze),y.setClearColor(P,L),qe!==void 0&&(K.viewport=qe),y.toneMapping=Ke}function Fo(D,G,J){let K=G.isScene===!0?G.overrideMaterial:null;for(let j=0,me=D.length;j<me;j++){let Ce=D[j],Be=Ce.object,Ue=Ce.geometry,Ze=Ce.group,Ke=Ce.material;Ke.allowOverride===!0&&K!==null&&(Ke=K),Be.layers.test(J.layers)&&Ol(Be,G,J,Ue,Ke,Ze)}}function Ol(D,G,J,K,j,me){D.onBeforeRender(y,G,J,K,j,me),D.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),j.onBeforeRender(y,G,J,K,D,me),j.transparent===!0&&j.side===vt&&j.forceSinglePass===!1?(j.side=Xn,j.needsUpdate=!0,y.renderBufferDirect(J,G,K,j,D,me),j.side=$i,j.needsUpdate=!0,y.renderBufferDirect(J,G,K,j,D,me),j.side=vt):y.renderBufferDirect(J,G,K,j,D,me),D.onAfterRender(y,G,J,K,j,me)}function qi(D,G,J){G.isScene!==!0&&(G=ce);let K=ne.get(D),j=f.state.lights,me=f.state.shadowsArray,Ce=j.state.version,Be=re.getParameters(D,j.state,me,G,J),Ue=re.getProgramCacheKey(Be),Ze=K.programs;K.environment=D.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(D.isMeshStandardMaterial?De:Oe).get(D.envMap||K.environment),K.envMapRotation=K.environment!==null&&D.envMap===null?G.environmentRotation:D.envMapRotation,Ze===void 0&&(D.addEventListener("dispose",le),Ze=new Map,K.programs=Ze);let Ke=Ze.get(Ue);if(Ke!==void 0){if(K.currentProgram===Ke&&K.lightsStateVersion===Ce)return Bl(D,Be),Ke}else Be.uniforms=re.getUniforms(D),D.onBeforeCompile(Be,y),Ke=re.acquireProgram(Be,Ue),Ze.set(Ue,Ke),K.uniforms=Be.uniforms;let qe=K.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(qe.clippingPlanes=ye.uniform),Bl(D,Be),K.needsLights=H(D),K.lightsStateVersion=Ce,K.needsLights&&(qe.ambientLightColor.value=j.state.ambient,qe.lightProbe.value=j.state.probe,qe.directionalLights.value=j.state.directional,qe.directionalLightShadows.value=j.state.directionalShadow,qe.spotLights.value=j.state.spot,qe.spotLightShadows.value=j.state.spotShadow,qe.rectAreaLights.value=j.state.rectArea,qe.ltc_1.value=j.state.rectAreaLTC1,qe.ltc_2.value=j.state.rectAreaLTC2,qe.pointLights.value=j.state.point,qe.pointLightShadows.value=j.state.pointShadow,qe.hemisphereLights.value=j.state.hemi,qe.directionalShadowMap.value=j.state.directionalShadowMap,qe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,qe.spotShadowMap.value=j.state.spotShadowMap,qe.spotLightMatrix.value=j.state.spotLightMatrix,qe.spotLightMap.value=j.state.spotLightMap,qe.pointShadowMap.value=j.state.pointShadowMap,qe.pointShadowMatrix.value=j.state.pointShadowMatrix),K.currentProgram=Ke,K.uniformsList=null,Ke}function dc(D){if(D.uniformsList===null){let G=D.currentProgram.getUniforms();D.uniformsList=_a.seqWithValue(G.seq,D.uniforms)}return D.uniformsList}function Bl(D,G){let J=ne.get(D);J.outputColorSpace=G.outputColorSpace,J.batching=G.batching,J.batchingColor=G.batchingColor,J.instancing=G.instancing,J.instancingColor=G.instancingColor,J.instancingMorph=G.instancingMorph,J.skinning=G.skinning,J.morphTargets=G.morphTargets,J.morphNormals=G.morphNormals,J.morphColors=G.morphColors,J.morphTargetsCount=G.morphTargetsCount,J.numClippingPlanes=G.numClippingPlanes,J.numIntersection=G.numClipIntersection,J.vertexAlphas=G.vertexAlphas,J.vertexTangents=G.vertexTangents,J.toneMapping=G.toneMapping}function Vl(D,G,J,K,j){G.isScene!==!0&&(G=ce),_e.resetTextureUnits();let me=G.fog,Ce=K.isMeshStandardMaterial?G.environment:null,Be=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Zr,Ue=(K.isMeshStandardMaterial?De:Oe).get(K.envMap||Ce),Ze=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ke=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),qe=!!J.morphAttributes.position,pt=!!J.morphAttributes.normal,Ut=!!J.morphAttributes.color,sn=Gs;K.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(sn=y.toneMapping);let Wt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ft=Wt!==void 0?Wt.length:0,Xe=ne.get(K),Jt=f.state.lights;if(Z===!0&&(O===!0||D!==M)){let Wn=D===M&&K.id===w;ye.setState(K,D,Wn)}let Et=!1;K.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Jt.state.version||Xe.outputColorSpace!==Be||j.isBatchedMesh&&Xe.batching===!1||!j.isBatchedMesh&&Xe.batching===!0||j.isBatchedMesh&&Xe.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Xe.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Xe.instancing===!1||!j.isInstancedMesh&&Xe.instancing===!0||j.isSkinnedMesh&&Xe.skinning===!1||!j.isSkinnedMesh&&Xe.skinning===!0||j.isInstancedMesh&&Xe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Xe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Xe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Xe.instancingMorph===!1&&j.morphTexture!==null||Xe.envMap!==Ue||K.fog===!0&&Xe.fog!==me||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ye.numPlanes||Xe.numIntersection!==ye.numIntersection)||Xe.vertexAlphas!==Ze||Xe.vertexTangents!==Ke||Xe.morphTargets!==qe||Xe.morphNormals!==pt||Xe.morphColors!==Ut||Xe.toneMapping!==sn||Xe.morphTargetsCount!==Ft)&&(Et=!0):(Et=!0,Xe.__version=K.version);let di=Xe.currentProgram;Et===!0&&(di=qi(K,G,j));let zo=!1,pi=!1,mc=!1,Kt=di.getUniforms(),Ri=Xe.uniforms;if(pe.useProgram(di.program)&&(zo=!0,pi=!0,mc=!0),K.id!==w&&(w=K.id,pi=!0),zo||M!==D){pe.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Kt.setValue(z,"projectionMatrix",D.projectionMatrix),Kt.setValue(z,"viewMatrix",D.matrixWorldInverse);let ei=Kt.map.cameraPosition;ei!==void 0&&ei.setValue(z,ee.setFromMatrixPosition(D.matrixWorld)),ge.logarithmicDepthBuffer&&Kt.setValue(z,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Kt.setValue(z,"isOrthographic",D.isOrthographicCamera===!0),M!==D&&(M=D,pi=!0,mc=!0)}if(j.isSkinnedMesh){Kt.setOptional(z,j,"bindMatrix"),Kt.setOptional(z,j,"bindMatrixInverse");let Wn=j.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Kt.setValue(z,"boneTexture",Wn.boneTexture,_e))}j.isBatchedMesh&&(Kt.setOptional(z,j,"batchingTexture"),Kt.setValue(z,"batchingTexture",j._matricesTexture,_e),Kt.setOptional(z,j,"batchingIdTexture"),Kt.setValue(z,"batchingIdTexture",j._indirectTexture,_e),Kt.setOptional(z,j,"batchingColorTexture"),j._colorsTexture!==null&&Kt.setValue(z,"batchingColorTexture",j._colorsTexture,_e));let Pi=J.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&ve.update(j,J,di),(pi||Xe.receiveShadow!==j.receiveShadow)&&(Xe.receiveShadow=j.receiveShadow,Kt.setValue(z,"receiveShadow",j.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Ri.envMap.value=Ue,Ri.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&(Ri.envMapIntensity.value=G.environmentIntensity),pi&&(Kt.setValue(z,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&pc(Ri,mc),me&&K.fog===!0&&ue.refreshFogUniforms(Ri,me),ue.refreshMaterialUniforms(Ri,K,F,k,f.state.transmissionRenderTarget[D.id]),_a.upload(z,dc(Xe),Ri,_e)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(_a.upload(z,dc(Xe),Ri,_e),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Kt.setValue(z,"center",j.center),Kt.setValue(z,"modelViewMatrix",j.modelViewMatrix),Kt.setValue(z,"normalMatrix",j.normalMatrix),Kt.setValue(z,"modelMatrix",j.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let Wn=K.uniformsGroups;for(let ei=0,Nf=Wn.length;ei<Nf;ei++){let Br=Wn[ei];je.update(Br,di),je.bind(Br,di)}}return di}function pc(D,G){D.ambientLightColor.needsUpdate=G,D.lightProbe.needsUpdate=G,D.directionalLights.needsUpdate=G,D.directionalLightShadows.needsUpdate=G,D.pointLights.needsUpdate=G,D.pointLightShadows.needsUpdate=G,D.spotLights.needsUpdate=G,D.spotLightShadows.needsUpdate=G,D.rectAreaLights.needsUpdate=G,D.hemisphereLights.needsUpdate=G}function H(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(D,G,J){let K=ne.get(D);K.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ne.get(D.texture).__webglTexture=G,ne.get(D.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,G){let J=ne.get(D);J.__webglFramebuffer=G,J.__useDefaultFramebuffer=G===void 0};let te=z.createFramebuffer();this.setRenderTarget=function(D,G=0,J=0){A=D,S=G,E=J;let K=!0,j=null,me=!1,Ce=!1;if(D){let Ue=ne.get(D);if(Ue.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(z.FRAMEBUFFER,null),K=!1;else if(Ue.__webglFramebuffer===void 0)_e.setupRenderTarget(D);else if(Ue.__hasExternalTextures)_e.rebindTextures(D,ne.get(D.texture).__webglTexture,ne.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let qe=D.depthTexture;if(Ue.__boundDepthTexture!==qe){if(qe!==null&&ne.has(qe)&&(D.width!==qe.image.width||D.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(D)}}let Ze=D.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Ce=!0);let Ke=ne.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ke[G])?j=Ke[G][J]:j=Ke[G],me=!0):D.samples>0&&_e.useMultisampledRTT(D)===!1?j=ne.get(D).__webglMultisampledFramebuffer:Array.isArray(Ke)?j=Ke[J]:j=Ke,C.copy(D.viewport),T.copy(D.scissor),R=D.scissorTest}else C.copy(Y).multiplyScalar(F).floor(),T.copy(Q).multiplyScalar(F).floor(),R=ae;if(J!==0&&(j=te),pe.bindFramebuffer(z.FRAMEBUFFER,j)&&K&&pe.drawBuffers(D,j),pe.viewport(C),pe.scissor(T),pe.setScissorTest(R),me){let Ue=ne.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ue.__webglTexture,J)}else if(Ce){let Ue=G;for(let Ze=0;Ze<D.textures.length;Ze++){let Ke=ne.get(D.textures[Ze]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ze,Ke.__webglTexture,J,Ue)}}else if(D!==null&&J!==0){let Ue=ne.get(D.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ue.__webglTexture,J)}w=-1},this.readRenderTargetPixels=function(D,G,J,K,j,me,Ce,Be=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=ne.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue){pe.bindFramebuffer(z.FRAMEBUFFER,Ue);try{let Ze=D.textures[Be],Ke=Ze.format,qe=Ze.type;if(!ge.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=D.width-K&&J>=0&&J<=D.height-j&&(D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Be),z.readPixels(G,J,K,j,Fe.convert(Ke),Fe.convert(qe),me))}finally{let Ze=A!==null?ne.get(A).__webglFramebuffer:null;pe.bindFramebuffer(z.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(D,G,J,K,j,me,Ce,Be=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=ne.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ue=Ue[Ce]),Ue)if(G>=0&&G<=D.width-K&&J>=0&&J<=D.height-j){pe.bindFramebuffer(z.FRAMEBUFFER,Ue);let Ze=D.textures[Be],Ke=Ze.format,qe=Ze.type;if(!ge.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,pt),z.bufferData(z.PIXEL_PACK_BUFFER,me.byteLength,z.STREAM_READ),D.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Be),z.readPixels(G,J,K,j,Fe.convert(Ke),Fe.convert(qe),0);let Ut=A!==null?ne.get(A).__webglFramebuffer:null;pe.bindFramebuffer(z.FRAMEBUFFER,Ut);let sn=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await K0(z,sn,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,pt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,me),z.deleteBuffer(pt),z.deleteSync(sn),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,G=null,J=0){let K=Math.pow(2,-J),j=Math.floor(D.image.width*K),me=Math.floor(D.image.height*K),Ce=G!==null?G.x:0,Be=G!==null?G.y:0;_e.setTexture2D(D,0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Ce,Be,j,me),pe.unbindTexture()};let fe=z.createFramebuffer(),Se=z.createFramebuffer();this.copyTextureToTexture=function(D,G,J=null,K=null,j=0,me=null){me===null&&(j!==0?(ra("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=j,j=0):me=0);let Ce,Be,Ue,Ze,Ke,qe,pt,Ut,sn,Wt=D.isCompressedTexture?D.mipmaps[me]:D.image;if(J!==null)Ce=J.max.x-J.min.x,Be=J.max.y-J.min.y,Ue=J.isBox3?J.max.z-J.min.z:1,Ze=J.min.x,Ke=J.min.y,qe=J.isBox3?J.min.z:0;else{let Pi=Math.pow(2,-j);Ce=Math.floor(Wt.width*Pi),Be=Math.floor(Wt.height*Pi),D.isDataArrayTexture?Ue=Wt.depth:D.isData3DTexture?Ue=Math.floor(Wt.depth*Pi):Ue=1,Ze=0,Ke=0,qe=0}K!==null?(pt=K.x,Ut=K.y,sn=K.z):(pt=0,Ut=0,sn=0);let Ft=Fe.convert(G.format),Xe=Fe.convert(G.type),Jt;G.isData3DTexture?(_e.setTexture3D(G,0),Jt=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(_e.setTexture2DArray(G,0),Jt=z.TEXTURE_2D_ARRAY):(_e.setTexture2D(G,0),Jt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let Et=z.getParameter(z.UNPACK_ROW_LENGTH),di=z.getParameter(z.UNPACK_IMAGE_HEIGHT),zo=z.getParameter(z.UNPACK_SKIP_PIXELS),pi=z.getParameter(z.UNPACK_SKIP_ROWS),mc=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Wt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Wt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ze),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ke),z.pixelStorei(z.UNPACK_SKIP_IMAGES,qe);let Kt=D.isDataArrayTexture||D.isData3DTexture,Ri=G.isDataArrayTexture||G.isData3DTexture;if(D.isDepthTexture){let Pi=ne.get(D),Wn=ne.get(G),ei=ne.get(Pi.__renderTarget),Nf=ne.get(Wn.__renderTarget);pe.bindFramebuffer(z.READ_FRAMEBUFFER,ei.__webglFramebuffer),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Nf.__webglFramebuffer);for(let Br=0;Br<Ue;Br++)Kt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(D).__webglTexture,j,qe+Br),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ne.get(G).__webglTexture,me,sn+Br)),z.blitFramebuffer(Ze,Ke,Ce,Be,pt,Ut,Ce,Be,z.DEPTH_BUFFER_BIT,z.NEAREST);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(j!==0||D.isRenderTargetTexture||ne.has(D)){let Pi=ne.get(D),Wn=ne.get(G);pe.bindFramebuffer(z.READ_FRAMEBUFFER,fe),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,Se);for(let ei=0;ei<Ue;ei++)Kt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Pi.__webglTexture,j,qe+ei):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pi.__webglTexture,j),Ri?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wn.__webglTexture,me,sn+ei):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wn.__webglTexture,me),j!==0?z.blitFramebuffer(Ze,Ke,Ce,Be,pt,Ut,Ce,Be,z.COLOR_BUFFER_BIT,z.NEAREST):Ri?z.copyTexSubImage3D(Jt,me,pt,Ut,sn+ei,Ze,Ke,Ce,Be):z.copyTexSubImage2D(Jt,me,pt,Ut,Ze,Ke,Ce,Be);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ri?D.isDataTexture||D.isData3DTexture?z.texSubImage3D(Jt,me,pt,Ut,sn,Ce,Be,Ue,Ft,Xe,Wt.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Jt,me,pt,Ut,sn,Ce,Be,Ue,Ft,Wt.data):z.texSubImage3D(Jt,me,pt,Ut,sn,Ce,Be,Ue,Ft,Xe,Wt):D.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,me,pt,Ut,Ce,Be,Ft,Xe,Wt.data):D.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,me,pt,Ut,Wt.width,Wt.height,Ft,Wt.data):z.texSubImage2D(z.TEXTURE_2D,me,pt,Ut,Ce,Be,Ft,Xe,Wt);z.pixelStorei(z.UNPACK_ROW_LENGTH,Et),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,di),z.pixelStorei(z.UNPACK_SKIP_PIXELS,zo),z.pixelStorei(z.UNPACK_SKIP_ROWS,pi),z.pixelStorei(z.UNPACK_SKIP_IMAGES,mc),me===0&&G.generateMipmaps&&z.generateMipmap(Jt),pe.unbindTexture()},this.initRenderTarget=function(D){ne.get(D).__webglFramebuffer===void 0&&_e.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?_e.setTextureCube(D,0):D.isData3DTexture?_e.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?_e.setTexture2DArray(D,0):_e.setTexture2D(D,0),pe.unbindTexture()},this.resetState=function(){S=0,E=0,A=null,pe.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var zw={up:'<path d="m5 11 7-7 7 7M12 4v12M4 20h16"/>',eye:'<path d="M2 12c5-9 15-9 20 0-5 9-15 9-20 0Z"/><circle cx="12" cy="12" r="3.6"/>',moon:'<path d="M20.4 14A9 9 0 0 1 10 3.4 9 9 0 1 0 20.4 14Z"/>',sun:'<circle cx="12" cy="12" r="4.23"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.6 1.6M17.4 17.4 19 19M5 19l1.6-1.6M17.4 6.6 19 5"/>',photo:'<path d="M3 7h4l2-3h6l2 3h4a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="4"/>',audio:'<path d="M3 10h3l5-4v12l-5-4H3zM15.3 8.2Q19 12 15.3 16M18 5q7 7 0 14"/>',silent:'<path d="M3 10h3l5-4v12l-5-4H3zM16 9l5 6m0-6-5 6"/>',cross:'<path d="m6 6 12 12M6 18 18 6"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9.3A3 3 0 1 1 13.8 12q-1.8 1-1.8 2M12 17v.3"/>',map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',play:'<path d="M6 4.5v15L20 12Z" fill="currentColor"/>',pause:'<path stroke-width="3.7" d="M8 5.5v13m8-13v13"/>',prev:'<path d="m15.5 5-7 7 7 7"/>',next:'<path d="m8.5 5 7 7-7 7"/>',nest:'<ellipse cx="8" cy="11" rx="5.34" ry="7.63" transform="rotate(13 8 11)"/><circle cx="8.2" cy="12.4" r="2"/><path d="M15 7c2-3 6 1 6 6 0 3.5-2.8 7-6 7q-2.1 0-3.25-1.97"/>',sail:'<circle cx="12" cy="12" r="9"/><path d="m17 7-7 3-3 7 7-3Z"/>',route:'<circle cx="5" cy="17" r="2.2"/><circle cx="18.6" cy="6" r="2.2"/><path d="M7.5 17H17c3.3 0 3.3-5 0-5H7c-4 0-4-6 0-6h9"/>',zoomIn:'<path d="M12 5v14M5 12h14"/>',zoomOut:'<path d="M5 12h14"/>',deep:'<path d="M4 5h16M12 8v12m-6-6 6 6 6-6"/>',fins:'<path d="M3 12c5-8 10-7 15-2l4-3-1 5 1 5-4-3C12 19 8 19 3 12Z"/><circle cx="8" cy="11.5" r=".54"/>'},np=n=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+zw[n]+"</svg>";function Vt(n,e,t=null,i=""){return'<button type="button" data-reef="'+n+'" aria-label="'+e+'" title="'+e+'">'+(t?np(t):"")+(i?"<span>"+i+"</span>":"")+"</button>"}function k1(){let n=document.createElement("dialog");n.id="atoll",n.setAttribute("aria-label","\u6E38\u5149 \xB7 \u7901\u6797\u4E4B\u95F4"),n.innerHTML=`
 <div class="aWindow" tabindex="0" role="img" aria-label="\u6C34\u4E0B\u6F2B\u6E38\u3002\u8F7B\u70B9\u751F\u7269\u8DDF\u62CD\uFF0C\u62D6\u52A8\u73AF\u987E\uFF0C\u6EDA\u8F6E\u6216\u53CC\u6307\u8C03\u7126\u3002WASD \u79FB\u52A8\uFF0CR \u4E0A\u6D6E\uFF0CF \u4E0B\u6F5C\uFF0CH \u9690\u85CF\u754C\u9762\u3002"></div>
 <div class="aVeil"></div>
 <div class="aTop">
  <div class="aLogo">${Vt("exit","\u4E0A\u6D6E\uFF0C\u56DE\u5230\u6E38\u5149","prev","\u4E0A\u6D6E")}
   <div><b>\u7901\u6797\u4E4B\u95F4</b><small>\u6E38\u5149\u3000/\u3000\u73CA\u745A\u6D45\u6E7E</small></div>
  </div>
  <div class="aGroup">
   ${Vt("tone","\u5207\u6362\u65E5\u5149\u548C\u6708\u8272","moon")}
   ${Vt("audio","\u6C34\u4E0B\u58F0\u97F3","silent")}
   ${Vt("photo","\u4FDD\u5B58\u65E0\u754C\u9762 4K \u7167\u7247","photo")}
   ${Vt("hide","\u7EAF\u51C0\u753B\u9762","eye")}
   ${Vt("help","\u64CD\u4F5C\u8BF4\u660E","help")}
  </div>
 </div>
 <div class="aGears">
  ${Vt("in","\u62C9\u8FD1\u753B\u9762","zoomIn")}
  <small class="aScale">1\xD7</small>
  ${Vt("out","\u62C9\u8FDC\u753B\u9762","zoomOut")}
 </div>
 <div class="aTag"><span></span><small></small></div>
 <aside class="aCard" hidden>
  <div class="aRow"><small></small>${Vt("back","\u7ED3\u675F\u8DDF\u62CD","cross")}</div>
  <h2></h2><em></em><p></p>
  <div class="aLine"></div>
  <div class="aBar">${Vt("detail","\u6253\u5F00\u6F5C\u955C","eye","\u6F5C\u955C")}${Vt("family","\u67E5\u770B\u8FD9\u4E00\u7A9D","nest","\u8FD9\u4E00\u7A9D")}${Vt("peer","\u6362\u4E00\u4F4D\u4F4F\u5BA2","next","\u4E0B\u4E00\u4F4D")}</div>
 </aside>
 <div class="aFins">
  <div class="aStick" aria-hidden="true"><i></i></div>
  <div>${Vt("rise","\u5411\u4E0A\u6E38","up")}${Vt("sink","\u5411\u4E0B\u6E38","deep")}</div>
 </div>
 <div class="aNav">
  <div class="aStory">
   <small></small><strong></strong><p></p>
  </div>
  <div class="aTimeline">
   <time></time><input type="range" aria-label="\u5BFC\u89C8\u8FDB\u5EA6" min="0" max="136" step=".01" value="0"><time>02:16</time>
  </div>
  <div class="aRow">
   <div class="aGroup aLaunch">
    ${Vt("map","\u6F5C\u70B9\u4E0E\u4F4F\u5BA2","map","\u6F5C\u70B9")}
    ${Vt("brood","\u80B2\u5E7C\u533A","nest","\u80B2\u5E7C")}
    ${Vt("sail","\u81EA\u7531\u6F5C\u6C34","sail","\u81EA\u7531\u6F5C")}
    ${Vt("reel","\u6C34\u4E0B\u5BFC\u89C8","route","\u5BFC\u89C8")}
   </div>
   <div class="aGroup aRate">
    ${Vt("prev","\u4E0A\u4E00\u5E55","prev")}
    ${Vt("pause","\u6682\u505C\u753B\u9762","pause")}
    ${Vt("next","\u4E0B\u4E00\u5E55","next")}
    ${Vt("rate","\u5207\u6362\u955C\u5934\u901F\u5EA6",null,"1\xD7")}
   </div>
  </div>
 </div>
 <div class="aHint"></div>
 <div class="aFlash" role="status" hidden></div>
 <div class="aShade" hidden>
  <section class="aPanel">
   <div class="aRow"><h2></h2>${Vt("close","\u5173\u95ED\u9762\u677F","cross")}</div>
   <div class="aSwitch">${Vt("spots","\u9009\u62E9\u6F5C\u70B9",null,"\u6F5C\u70B9")}${Vt("list","\u9009\u62E9\u4F4F\u5BA2",null,"\u4F4F\u5BA2")}${Vt("nests","\u9009\u62E9\u80B2\u5E7C\u533A",null,"\u80B2\u5E7C")}</div>
   <div class="aBody"></div>
  </section>
 </div>`,document.body.append(n);let e=i=>n.querySelector(i);return{box:n,one:e,btn:i=>e('[data-reef="'+i+'"]'),pane:e(".aWindow"),strip:e("input")}}var{PI:Ow,cos:Bw,sin:Vw,sqrt:$5,floor:ip,imul:U1,min:Hw,max:Gw}=Math,ot=2*Ow,Qe=(n,e=0,t=1)=>n<e?e:n>t?t:n,St=(n,e,t)=>n+(e-n)*t;function nt(n,e,t){let i=Qe((t-n)/(e-n));return i*i*(3-2*i)}function Pn(n){return n=U1(n^n>>>16,2146121005),n=U1(n^n>>>15,2221713035),((n^n>>>16)>>>0)/4294967296}function fs(n){let e=n;return()=>Pn(e+=2654435769)}function wa(n,e,t){let i=ip(n),s=ip(e),r=ip(t),o=n-i,a=e-s,c=t-r;o*=o*(3-2*o),a*=a*(3-2*a),c*=c*(3-2*c);let l=i+s*311+r*69773;return St(St(St(Pn(l),Pn(l+1),o),St(Pn(l+311),Pn(l+312),o),a),St(St(Pn(l+69773),Pn(l+69774),o),St(Pn(l+70084),Pn(l+70085),o),a),c)}function st(n,e,t){return t=Qe(t),St(n>>16,e>>16,t)<<16|St(n>>8&255,e>>8&255,t)<<8|St(n&255,e&255,t)}var sp=0,N1=1,Dh=2,rp=3,F1=4,op=5,z1=6,O1=7,B1=8;var V1=10,Mi=class{constructor(){xt(this,"points",[]);xt(this,"rgb",[]);xt(this,"tags",[]);xt(this,"faces",[]);xt(this,"pairs",[])}grid(e,t,i,s,r,o=!0,a=!1){let c=this.points.length/3;for(let l=0;l<=i;l++)for(let u=0;u<=s;u++){let[h,d,p,g=1,v=0,m=t,f=0]=r(l/i,u/s);this.points.push(h,d,p),this.rgb.push(m>>16,m>>8&255,m&255),this.tags.push(e,g,v,f);let _=c+l*(s+1)+u,x=_+s+1;l<i&&u<s&&((l+u)%2===0?this.faces.push(_,x,_+1,_+1,x,x+1):this.faces.push(_,x,x+1,_,x+1,_+1)),u===s&&o&&this.pairs.push(_,_-s),a&&(l===0||l===i)&&u>0&&u<s&&this.pairs.push(_,_-u)}}tube(e,t,i,s,r,o){let a=new B,c=new B,l=new B,u=new B,h=0;this.grid(e,t,i,s,(d,p)=>{if(!p){let[b,S,E,A]=r(d),w=r(Gw(0,d-.002)),M=r(Hw(1,d+.002));a.set(b,S,E),h=A,u.set(M[0]-w[0],M[1]-w[1],M[2]-w[2]).normalize(),d||c.set(0,0,1),Math.abs(c.dot(u))>.998&&c.set(0,1,0),l.crossVectors(u,c).normalize(),c.crossVectors(l,u)}let[g=1,v=0,m=t,f=0]=o?o(d,p):[1],_=h*Bw(ot*p),x=h*Vw(ot*p);return[a.x+_*c.x+x*l.x,a.y+_*c.y+x*l.y,a.z+_*c.z+x*l.z,g,v,m,f]})}build(){let e=new Ct;e.setAttribute("position",new it(this.points,3)),e.setAttribute("pigment",new Rc(this.rgb,3,!0)),e.setAttribute("tag",new it(this.tags,4)),e.setIndex(this.faces),e.computeVertexNormals();let t=e.getAttribute("normal"),i=new B,s=new B;for(let r=0;r<this.pairs.length;r+=2){let o=this.pairs[r],a=this.pairs[r+1];i.fromBufferAttribute(t,o),s.fromBufferAttribute(t,a),i.add(s).normalize(),t.setXYZ(o,i.x,i.y,i.z),t.setXYZ(a,i.x,i.y,i.z)}return e.computeBoundingSphere(),e.boundingSphere.radius+=.14,e}};function H1(n){let r=new Float32Array(409600).fill(-2);for(let o of n){let a=o.getAttribute("position").array,c=o.index.array;for(let l=0;l<c.length;l+=3){let u=3*c[l],h=3*c[l+1],d=3*c[l+2],p=320+a[u]*32,g=416+a[u+2]*32,v=320+a[h]*32,m=416+a[h+2]*32,f=320+a[d]*32,_=416+a[d+2]*32,x=Math.max(0,Math.ceil(Math.min(g,m,_))),y=Math.min(639,Math.floor(Math.max(g,m,_)));if(x>y)continue;let b=Math.max(0,Math.ceil(Math.min(p,v,f))),S=Math.min(639,Math.floor(Math.max(p,v,f)));if(b>S)continue;let E=v-p,A=f-p,w=m-g,M=_-g,C=E*M-A*w;if(!C)continue;let T=a[u+1],R=a[h+1]-T,P=a[d+1]-T;for(let L=x;L<=y;L++)for(let U=b;U<=S;U++){let k=(M*(U-p)-A*(L-g))/C,F=(E*(L-g)-w*(U-p))/C;if(k>=0&&F>=0&&k+F<=1){let V=L*640+U;r[V]=Math.max(r[V],T+k*R+F*P)}}}}return(o,a)=>r[Qe(Math.round(416+a*32),0,639)*640+Qe(Math.round(320+o*32),0,639)]}var{PI:ro,min:kh,max:G1,sqrt:Uh,cos:dt,sin:$e,abs:W1,pow:Ww,hypot:o6,floor:a6}=Math;function q1(n,e,t,i,s,r,o,a=1,c=Dh){let l=a>1?20:a?12:7,u=2*l,h=e()*8,d=r*(.701+.29*e());n.grid(c,o,l,u,(p,g)=>{let v=ro*(p-.5),m=ot*g,f=$e(v),_=dt(m)*dt(v),x=$e(m)*dt(v),y=1+.061*dt(_*5+h)*$e(x*7-h)+.028*$e(14*f+5*_)+.089*dt(x*3+h)*$e(f*8),b=f+.117*$e(11*_+h)*dt(4*x),S=st(o,16768923,.42*nt(.43,.95,b));return[t+r*_*y,i+d*(.264+f*y),s+r*x*y,.794+.227*f,0,S,0]},!0,!0)}function X1(n,e,t,i,s,r,o,a,c,l=0){let u=a>1?15:a?11:8,h=a>1?39:a?28:19,d=a===2?16772515:st(16765601,16773848,e()),p=27*e();for(let g=0;g<c;g++){let v=g/Math.max(1,c-1),m=p+2.39996*g+.53*e(),f=r*(.613+.385*e())*(1-.23*v),_=t+r*(.21+.34*e())*dt(m),x=s+r*(.31+.338*e())*$e(m),y=r*(.104+.15*e()+.179*g),b=i+y,S=l+(e()-.5)*.37,E=(e()-.5)*.237,A=e()*ot,w=st(o,7349535,.36),M=st(o,16174978,.27*e());n.tube(rp,w,4,7,C=>[St(t,_,C),St(i-r*.24,b,C),St(s,x,C),r*(.155-.05*C+.079*C**4)]),n.grid(rp,o,u,h,(C,T)=>{let R=ot*T,P=(C-.48)*ro,L=$e(4*R+A)+.51*dt(7*R-2.3)+.28*$e(13*R-A),U=Ww(Math.max(0,$e(ro*C)),.621),k=U*(.951+.088*L+.019*dt(21*R+A)),F=dt(R)*k,V=$e(R)*k,W=nt(-.38,.41,P),Y=.133*U**2-.11+.041*L*U+.029*dt(R*11+A)*U**2+S*F+E*V-.137*(1-W)*(1.01-U)+.076*W+.018*W*dt(21*k+L),Q=nt(.914,.988,U-.023*$e(12.3*k+5*R)),ae=st(st(w,M,W),d,Q*.96);return[_+f*F,b+f*Y,x+f*V,.682+.253*W+.104*U,0,ae,(C<.49?-1:1)*U]},!0,!0)}}function Y1(n,e,t,i,s,r,o,a,c){let l=st(o,12581360,.61),u=ot*e();for(let h=0;h<c;h++){let d=u+2.39996*h,p=Uh(h/c),g=r*(.41+.339*e()+.207*(1-p)),v=r*(.086+.076*e())*(1-.13*p),m=p*dt(d),f=p*$e(d),_=r*(.18+.134*e()),x=t+m*_,y=s+f*_,b=ot*e(),S=r*(.257+.131*e()),E=a>1?23:a?15:9,A=a>1?16:a?12:8;n.grid(z1,o,E,A,(w,M)=>{let C=ot*M,T=kh(1,w*1.61),R=w>.67?1:0,P=w<.667?kh(1,T):1-.846*((w-.667)*3)**1.6,L=.089*dt(3*C+b)+.043*$e(6*C-b)+.059*dt(P*16+C*4+b),U=1-.429*$e(P*2.529+.153)+.121*dt(P*5-b)+.178*P**8,k=v*(U+L-(R?.298:0))*(1-nt(.94,1,w)),F=$e(2*C+b)*.138+dt(C*3)*.064,V=.91*P+.09*P**3,W=st(o,l,.9*nt(.916,.986,P));return[x+S*m*V+k*dt(C),i+g*(P-.103)+v*(F*P-.22*(1-nt(.4,.667,w))*.23),y+S*f*V+k*$e(C),R?St(.039,.849,P**9):.651+.34*P,0,W,P]})}}function Z1(n,e,t,i,s,r,o,a=1){let c=st(o,7556665,.56),l=st(o,16775396,.781),u=a>1?10:a?7:5,h=a>1?7:a?5:4,d=e()*ot,p=a>1?13:a?9:7;function g(v,m,f,_,x,y){let b=dt(f),S=$e(f),E=e()*.21-.047,A=e()*.37+.24,w=T=>{let R=T<.779?T*1.173:.914+.086*$e((T-.779)*7.107),P=R*(1-A*R)*x*_,L=x*E*$e(R*3.61),U=m*(1-.36*R+.115*$e(10*R+f))*dt(Qe((T-.779)/.221)*ro*.5);return[v[0]+b*P+S*L,v[1]+x*(.44+.519*A)*R*(1-_*.37*(1-R)),v[2]+S*P-b*L,G1(U,m*.018)]},M=y>0?c:st(o,c,.17);if(n.tube(F1,o,u,h,w,T=>[.782+.261*T-.123*y,0,st(st(M,o,nt(.098,.61,T)),l,nt(.601,.937,T)),T*T]),y===0)return;let C=y===2?a>1?5:4:a>1?3:1;for(let T=0;T<C;T++){let R=.196+.506*(T+e()*.8)/C,P=w(R),L=f+(T%2?1:-1)*(.51+e()*1.427);g([P[0],P[1],P[2]],m*(.501+.13*e()),L,.351+.617*e(),x*(.348+.238*e()),y-1)}}for(let v=0;v<p;v++){let m=Uh(v/p),f=d+v*2.39996,_=r*(.671+.26*e())*(1-.19*m);g([t+r*m*dt(f)*.156,i-.121*r,s+r*m*$e(f)*.156],r*(.058+.037*e()),f,1.26*m,_,a>1||a&&v%3===1?2:1)}}function j1(n,e,t,i,s,r,o,a,c=1){let l=dt(o),u=$e(o),h=st(a,8071716,.65),d=c>1?6:c?5:4,p=st(a,16761738,.55);function g(v,m,f,_,x,y,b){let S=e()-.5,E=e()*.67-.336;function A(M){let C=_+E*M;return[v+x*($e(C)*M+.044*$e(M*6.73+_)*M),m+x*dt(C)*M,f+x*S*(M+.46*$e(M*3.5))]}if(n.tube(op,a,b>1?4:3,b>2?6:4,M=>{let[C,T,R]=A(M),P=R+.061*dt(C*8+T*4.1)*T;return[t+r*(C*l+P*u),i+r*T,s+r*(C*u-P*l),y*r*(1-(b===0?.72:.347)*M)]},M=>{let C=A(M)[1];return[.841+.176*C,.496*Qe(C)**2,st(st(h,a,1-b/d),p,b===0?M*M:.03*e())]}),b<1)return;let w=2+(b>2&&e()<.63?1:0);for(let M=0;M<w;M++){let C=M===0?.966:.54+.358*e(),T=A(C),R=M===0?-.382:M===1?.531:-.733,P=Qe(_*(.932-.052*e())+R*(.63+.71*e()),-1.442,1.442);g(...T,P,x*(.59+.332*e()),y*(.552+.256*e()),b-1)}}for(let v=-1;v<=1;v++)g(.002,-.063,0,v*.694,.323+(v===0?.039:0),v===0?.043:.028,d)}function $1(n,e,t,i,s,r,o){for(let a=0;a<o;a++){let c=a*2.4+1,l=st(3700568,10264895,e()*.694),u=dt(c),h=$e(c),d=r*(.34+.87*e()),p=r*(.029+.041*e()),g=.21+.48*e();n.grid(B1,l,6,2,(v,m)=>{let f=p*(.7+.3*$e(ro*v))*(1-nt(.63,1,v)),_=d*(.114+v*v*g+.046*$e(7*v)),x=m-.5,y=u*dt(v*g)-h*$e(v*g);return[t+u*_+2*f*x*h,i+d*(-.14+v-g*v*v*.36)-p*W1(x)*.661,s+h*_-2*f*x*y,.63+.38*v,v*v*.696,st(l,11850630,v*v*.625),m]},!1)}}function J1(n,e,t,i,s,r,o,a=1){let c=a>1?107:a?68:39,l=a>1?23:a?16:12,u=st(o,16768925,.653),h=st(o,8800561,.48);n.grid(11,h,17,27,(p,g)=>{let v=ot*g,m=ro*(p-.5),f=dt(m)*r*(.784+.109*$e(2*m)+.046*$e(6*v+3*m));return[t+f*dt(v),i+r*(.024+.382*$e(m)+.017*dt(v*6)*dt(m)),s+f*$e(v),.761+.24*$e(m),0,st(6566200,o,.39+.37*$e(m)),g]},!0,!0);let d=e()*ot;for(let p=0;p<c;p++){let g=Uh(p/c),v=d+p*2.39996,m=dt(v),f=$e(v),_=r*(.038+.021*e())*(a>1?.861:1.084),x=r*(1.003-.434*g*g+e()*.347),y=st(7746869,o,e()*.41+.58),b=e()*ot,S=e()*.192-.072;n.tube(O1,o,l,a>1?9:7,E=>{let A=Qe((E-.748)/.252)*ro*.5,w=.942*kh(1,E/.748)+.058*$e(A),M=r*g*(.394+.714*(1-dt(w*1.441))+.07*$e(5.38*w+b)),C=(1.04-.576*w+.621*nt(.638,.924,w))*dt(A),T=w*r*(S+.126*$e(b+6.13*w));return[t+m*M+f*T,i+x*w+r*(-.036+.091*$e(b+4.53*w)),s+f*M-m*T,_*G1(.001,C)]},E=>{let A=nt(.309,.787,E);return[.387+.647*A,.83*nt(0,.772,E),st(st(y,o,A),u,nt(.596,.812,E)),A]})}}function K1(n,e,t,i,s,r,o,a,c){let l=dt(o),u=$e(o),h=(m,f)=>{let _=1.354*f,x=.963+.041*$e(11*f)+.06*$e(19*f+2.43)+.024*dt(57*f),y=_*(.636+.51*m)+.043*$e(6.7*m+f*8.434),b=.817*$e(y)*m*x,S=dt(y)*m*x+.126*nt(0,.223,m)-.071+.085*W1(f)*m,E=m*(.081*$e(3.73*y-.53)+.051*dt(9.28*b+8.1*S)+.021*$e(22*S-27*b));return[t+r*(l*b+u*E),i+r*S,s+r*(u*b-l*E)]},d=st(a,7417893,.531),p=c>1?[1,3,5,7,11,15,21,28,33,39,44,50,55,59,63,68,72,77,81,84,86]:[1,3,6,10,14,18,23,29,35,40,44,49,52,53],g=[[h(0,0),.044,0,0]];function v(m,f,_,x){let[y,b,S]=m,[E,A,w]=f,M=st(d,a,.35+.67*Uh(w)),C=st(M,16759142,w*w*(.47+.369*e())),T=_?.0038:.0096,R=e()-.43;n.tube(op,M,_&&w<.52?3:2,_&&w<.44?6:4,P=>{let L=P*(1-P)*4,U=Math.max(.001,_?St(b,A,P):kh(b,A)*.707);return[St(y[0],E[0],P)+r*L*T*l,St(y[1],E[1],P)-r*L*T,St(y[2],E[2],P)+r*.025*L*R,r*U*(.89+.17*L)]},P=>[.946+.054*P,.29*St(S,w,P)**2,C,w])}for(let m=1;m<p.length;m++){let f=p[m],_=[];for(let x=0;x<f;x++){let y=(x+(e()-.5)*.51)/(f-1),b=2*y-1,S=(m+e()*.44)/(p.length-1),E=Math.round((g.length-1)*Qe(y)),A=g[E],w=.003+.034*Qe(1-S)**4.1+.002*e(),M=[h(S,b),w,S,b];m>3&&x&&e()<.614&&m!==p.length-1&&v(_[x-1],M,!1,m),v(A,M,!0,m),_.push(M)}g=_}}var qw=[[["lace",-2.483,1.784,1.83,16726034,2,-.213],["fan",-2.233,1.379,1.17,16223281,1,-.214],["plate",-2.482,2.473,.698,13136171,2,4],["plate",-2.896,1.092,.566,12944437,1,3],["cup",-1.995,2.915,.599,2193573,2,7],["cup",-1.726,2.812,.334,4745910,1,4],["stag",-1.576,2.464,.526,15157077,1],["brain",-1.722,2.028,.221,11522913,2],["head",-2.34,3.183,.294,15565620,1],["stag",-2.682,3.368,.697,10775748,1],["cup",-1.819,1.121,.268,9786045,1,7],["grass",-1.259,2.413,.368,0,0,17]],[["plate",-3.483,.716,.967,16357437,1,5],["plate",-3.713,1.955,.683,6535066,1,4],["stag",-3.336,1.697,1.072,11704526,1],["stag",-3.748,.171,.864,13390435,0],["cup",-3.123,-.491,.863,9846669,1,9],["plate",-2.711,-.974,.804,6734492,1,3],["head",-3.596,-.62,.791,11831089,1],["brain",-3.031,-1.582,.419,8696721,1]],[["bulb",1.923,1.941,.472,14964789,2],["bulb",2.306,1.765,.331,15368265,1],["head",1.729,2.227,.169,15429432,1],["stag",1.877,2.373,.356,16562760,1],["cup",2.506,2.708,.706,887957,2,8],["cup",2.111,2.719,.446,2653832,1,6],["brain",1.83,2.487,.188,10537773,1],["plate",2.914,1.878,.579,9991106,1,5],["stag",2.947,2.413,.93,11039934,1],["head",2.772,2.885,.409,16226357,1],["lace",2.821,.924,1.574,16131415,1,.212],["plate",2.64,.617,.931,11123267,1,3],["cup",1.694,.467,.41,11762393,1,6],["stag",2.544,-.195,.704,5468601,1],["grass",1.439,2.613,.431,0,0,17],["bulb",-1.604,2.892,.391,4369543,2]],[["stag",-1.741,-2.216,.931,4225203,2],["stag",-2.293,-2.051,.736,6928539,1],["cup",-1.101,-2.604,.383,12286252,1,4],["brain",-1.971,-2.721,.254,12359508,2],["plate",-2.145,-3.463,.718,10385243,2,5],["plate",-1.677,-3.065,.537,15239486,1,3],["stag",-2.591,-3.012,.762,11891137,1],["fan",-3.263,-3.633,1.376,16737089,1,.621],["cup",-2.661,-2.116,.862,8549572,1,8],["head",-2.437,-1.893,.157,16295736,1],["stag",-1.111,-4.161,.617,14978741,1],["grass",-1.183,-2.082,.356,0,0,15],["fan",-3.09,-.786,1.396,14563422,1,1.131]],[["cup",1.73,-2.96,.666,2327435,1,8],["plate",1.869,-3.316,.866,13542968,1,5],["plate",2.452,-4.032,.741,8626549,1,5],["stag",2.274,-2.976,.71,15293779,1],["head",1.806,-2.722,.258,16356670,1],["lace",2.436,-2.781,1.563,13386880,1,-.441],["brain",2.603,-3.779,.517,8767914,1],["stag",3.492,-1.562,1.19,9423284,0],["plate",3.863,-.052,1.201,11627062,1,4],["stag",3.33,.241,1.173,15305328,1],["plate",2.124,-.628,.738,15239729,1,4],["head",1.714,-.417,.251,13330318,1],["cup",1.946,-.907,.356,4554650,1,9]],[["plate",-2.751,-5.183,1.122,13085028,1,3],["plate",-3.672,-4.687,1.28,12023869,1,3],["stag",-3.283,-4.697,1.15,6593212,1],["stag",-1.177,-5.418,.871,5687475,1],["fan",-3.723,-4.826,1.915,14766657,1,.328],["plate",2.323,-5.778,1.11,5553300,1,3],["brain",3.003,-5.091,.442,11519091,1],["plate",3.008,-5.663,.786,12027964,1,4],["stag",-1.242,-7.661,1.061,14104391,1],["fan",-1.334,-7.603,1.277,13661490,0,.068],["fan",2.927,-7.344,1.72,15034169,1,.91],["plate",2.911,-7.382,.804,7575154,1,4],["cup",-.121,-7.883,.574,3242396,1,7],["stag",2.021,-7.802,.982,14639709,1]]];function Q1(n,e,t=!1){let i=fs(16234),s=[8499596,15832401,6404485,12797254,11571121,14057084,10126923,10074692];function r(a,[c,l,u,h,d,p=1,g=5]){let v=fs(c==="bulb"&&l<0?473861:Math.floor(9191922*i())),m=Math.max(0,p-(t?1:0)),f=e(l,u)-.027;(c==="brain"||c==="head")&&q1(a,v,l,f,u,h,d,m,c==="brain"?Dh:V1),c==="lace"&&K1(a,v,l,f,u,h,g,d,m),c==="fan"&&j1(a,v,l,f,u,h,g,d,m),c==="grass"&&$1(a,v,l,f,u,h,g),c==="cup"&&Y1(a,v,l,f,u,h,d,m,g),c==="bulb"&&J1(a,v,l,f,u,h,d,m),c==="plate"&&X1(a,v,l,f,u,h,d,m,g),c==="stag"&&Z1(a,v,l,f,u,h,d,m)}for(let a of qw){let c=new Mi;for(let l of a)r(c,l);n(c)}let o=fs(597123);for(let a=0;a<12;a++){let c=new Mi;for(let l=0;l<38;l++){let u=(a%2?1:-1)*(.711+o()**1.4*(a>7?8.35:3.122)),h=6.52-Math.floor(a/2)*3.25-3.09*o(),d=e(u,h),p=s[Math.floor(o()*s.length)],g=.097+o()**1.63*.303,v=Math.hypot(u-1.88,h-1.95)<.868||Math.hypot(u+1.767,h+2.161)<.812||Math.hypot(u+2.05,h-2.624)<.566;if(d>.32&&!v){let m=d>1.56&&o()<.465?"plate":o()<.11?"cup":o()<.45?"head":"brain";r(c,[m,u,h,m==="plate"?g*2.01:g*.849,p,0,3])}else Math.abs(u)>.915&&o()<.767&&d<.17&&r(c,["grass",u,h,.132+.28*o(),p,0,5+Math.floor(9*o())])}c.points.length&&n(c)}}var oo=new B(-.346,.702,-.644).normalize(),Xw=`
attribute vec3 pigment;
attribute vec4 tag;
uniform float time;
varying vec3 p,n,base;
varying vec4 mark;
void main(){
 mark=tag;p=position;base=pigment;
 float j=tag.z;
 n=normal;
 if(j>0.){
  float ripple=time*1.716+1.6*p.x+.92*p.z;
  float a=sin(ripple)+.51*sin(.86*time-3.3*p.z)+.16*sin(7.1*p.x+4.*p.z-time*3.71);
  float b=cos(1.243*time+p.z*3.+.56*p.x)+.32*cos(ripple*2.3);
  p+=vec3(.051*a,-.012*a*a,.026*b)*j;
  n.y-=.41*j*(a*n.x+.35*b*n.z);
 }
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,Yw=`
varying vec3 p,n,base;
varying vec4 mark;
uniform sampler2D grain;
uniform vec3 sun;

vec4 tri(vec3 v,vec3 w){
 return texture2D(grain,v.xy)*w.z+texture2D(grain,v.xz)*w.y+texture2D(grain,v.zy)*w.x;
}
vec3 safe(vec3 a){return a*inversesqrt(max(.00001,dot(a,a)));}
void main(){
 vec3 nv=safe(n),v=safe(cameraPosition-p);
 if(dot(v,nv)<0.)nv=-nv;
 int k=int(mark.x+.5);
 float ao=mark.y,t=mark.w;
 vec3 c=base;
 vec3 w=nv*nv;w=w*w;
 w/=max(dot(w,vec3(1.)),.0001);
 float grit=0.,velvet=0.,gloss=0.,rough=0.;
 if(k==0){
  vec2 q=p.xz;
  vec4 a=texture2D(grain,q*.22);
  vec4 b=texture2D(grain,q*1.61);
  vec4 s=texture2D(grain,q*2.83);
  float r=q.y*.144+.021*sin(3.*q.x+2.361*q.y)+.038*sin(q.x*1.63-q.y)+.006*sin(q.y*4.1-6.4*q.x);
  float ridge=cos(169.646*r+.74*a.r);
  float stripe=sin(169.646*r+.74*a.r);
  float fleck=smoothstep(.65,.89,b.r)*(1.-smoothstep(.08,.28,b.b));
  c=mix(c,vec3(.39,.317,.274),fleck*.77);
  c*=.986+.098*ridge+.049*stripe+.225*(a.r-.5)+.22*(b.r-.5)+.243*(s.g-.5);
  c+=.19*vec3(1.,.97,.82)*smoothstep(.795,.91,b.g);
  nv=safe(nv+vec3(.264*(b.g-.5),.5,.221*ridge+.21*(s.g-.5)));
  gloss=.06;rough=.014*ridge+.0029*(b.g-.5);
 }else{
  vec4 a=tri(p*.61,w),b=tri(p*2.67,w);
  float e=a.r-.55;
  if(k==1){
   // Ledges of broken coralline limestone. Iron, algae and calcareous crust
   // prefer different exposures. The sand line stays darker than the crown.
   vec4 s=tri(p*.166,w);
   float band=sin(29.*p.y+2.1*p.x+5.1*e+6.*s.r);
   float moss=smoothstep(.41,.73,s.r+.27*e+.112*nv.y-.09*b.r);
   c=mix(c,vec3(.44,.542,.264),moss*.88);
   c=mix(c,vec3(.67,.307,.424),smoothstep(.61,.788,a.r+.17*(s.g-.5)+.065*band));
   c=mix(c,vec3(.962,.806,.659),smoothstep(.801,.911,b.r-.04*band)*.69);
   float cut=1.-smoothstep(.06,.218,a.a);
   c*=.905+.41*e+.381*(b.r-.5)+.19*(s.g-.5)+.041*band-.218*cut+.174*(s.b-.5);
   c*=.799+.201*smoothstep(.017,.56,p.y);
   grit=.29;rough=.066*e-.0067*cut+.017*(b.r-.5);
  }else if(k==2){
   // Serpentine ridges on the massive colonies.
   vec3 warped=p+.0092*sin(74.*p.zxy+2.*sin(41.*p))+.054*vec3(e,a.r,b.r*.2);
   vec4 q=tri(1.628*warped,w);
   float rib=smoothstep(.034,.318,q.a)*(1.-smoothstep(.382,.912,q.a));
   float line=smoothstep(.043,.33,q.a);
   float close=1.-smoothstep(.083,.347,fwidth(q.b));
   float stria=cos(64.*q.b)*close;
   c*=.714+.196*line+.25*rib+.28*e+.126*stria;
   c+=vec3(.146,.117,.078)*rib;
   grit=.104;velvet=.069;
   rough=.0052*rib+.003*line+.0196*e;
  }else if(k==3||k==4||k==10){
   vec4 q=tri(p*(k==4?4.91:3.71),w);
   float mouth=1.-smoothstep(.02,.39,q.b);
   float coral=smoothstep(.189,.48,q.b)*(1.-smoothstep(.48,.69,q.b));
   c*=1.+.29*e+.138*(q.g-.5)-.482*mouth+.145*coral;
   c+=t*vec3(.22,.168,.13)*coral;
   grit=.146;velvet=.04+.065*abs(t);gloss=.211;
   rough=-.0034*mouth+.0028*coral+.015*e;
   if(k==3){
    float edge=smoothstep(.742,.998,abs(t));
    if(t<.0)c*=vec3(.91,.786,.764)*(.886+.114*sin(p.x*204.+sin(p.z*41.)+12.*abs(t)));
    else c*=1.+.082*sin(t*79.+6.*e);
    c=mix(c,vec3(1.,.878,.691),.251*edge);
   }
  }else if(k==5){
   c*=1.04+.21*e-.33*(1.-smoothstep(.071,.263,b.b));
   c*=vec3(1.18,1.,.92);
   velvet=.33;gloss=.225;
  }else if(k==6){
   vec4 q=tri(4.14*p,w);
   float pore=1.-smoothstep(.046,.276,q.b);
   c*=.882+.26*b.r-.576*pore+.11*cos(p.y*133.+10.*a.r);
   grit=.271;velvet=.051;gloss=.277;rough=.026*e-.004*pore;
  }else if(k==7){
   c*=1.+.246*(b.r-.5)+.027*cos(471.*p.y);
   c*=vec3(1.067,.922,.881);
   velvet=.234+.161*t;gloss=.66;
  }else if(k==8){
   c*=1.+.211*e-.274*abs(sin(6.283*t))+.081*cos(22.*t);
   velvet=.298;gloss=.231;
  }else if(k==11){
   c*=.797+.207*e+.126*cos(187.*t+3.*b.r);
   velvet=.121;gloss=.372;
  }else{
   c*=1.+.156*(b.g-.5)-.228*abs(cos(26.*t));gloss=.314;
  }
  nv=safe(nv+grit*(vec3(b.r,a.g,b.g)-.5));
 }
 vec3 dp=dFdx(p),dq=dFdy(p);
 vec3 dr=cross(dq,nv),ds=cross(nv,dp);
 float den=dot(dp,dr);
 vec3 grad=sign(den)*(dFdx(rough)*dr+dFdy(rough)*ds);
 nv=safe(nv-.619*grad/max(abs(den),.000001));
 float cosL=dot(nv,sun),face=max(0.,dot(v,nv));
 float diff=mix(.23+.07*nv.y,.987,smoothstep(-.44,.976,cosL));
 diff=.452+.637*diff;
 float edge=pow(1.-min(face,1.),2.8);
 vec3 halfV=safe(sun+v);
 float spec=pow(max(.001,dot(nv,halfV)),32.)*gloss;
 vec3 lit=c*diff*vec3(1.019,.996,1.)+max(.0,.799-diff)*c.bgr*vec3(.04,.16,.217);
 lit+=velvet*(.414+edge)*vec3(c.r+.126,c.g+.178,c.b+.144);
 lit+=gloss*edge*vec3(.41,.434,.402)+vec3(.84,.94,.82)*spec;
 if(k>=2)lit+=c*vec3(.19,.069,.076)*max(0.,.68*face-nv.y*.23);
 lit*=ao;
 gl_FragColor=vec4(lit,1.);
}`;function eg(n,e){return new Ye({vertexShader:Xw,fragmentShader:Yw,uniforms:{grain:{value:n},time:e,sun:{value:oo}},side:vt})}function tg(n){let e=new Xt,t=new on(n,n,{depthBuffer:!0,stencilBuffer:!1});t.depthTexture=new Os(n,n,Li);let i=new Mn(-7.14,7.14,7.14,-7.14,.1,27.1),s=new B(0,1.48,-1.94);i.position.copy(s).addScaledVector(oo,13.32),i.lookAt(s),i.updateMatrixWorld();let r=new ft().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),o=[];function a(){for(let c of o)c.shade.material.dispose();o.length=0,e.clear()}return{align:r,texture:t.depthTexture,reset:a,add(c){a();for(let{obj:l,item:u}of c){if(u.k===8)continue;let h=l.material,d=new Ye({uniforms:h.uniforms,defines:{...h.defines},vertexShader:h.vertexShader,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",colorWrite:!1,side:vt}),p=new tt(l.geometry,d);e.add(p),o.push({obj:l,shade:p})}},render(c){for(let{obj:l,shade:u}of o)u.visible=l.visible,u.position.copy(l.position),u.quaternion.copy(l.quaternion),u.scale.copy(l.scale),u.geometry=l.geometry;c.setRenderTarget(t),c.render(e,i)},dispose(){a(),t.dispose()}}}var Zw=`
attribute vec3 mote;
uniform float time,dusk;
uniform vec2 unit;
varying vec4 weight;
varying float flair;
void main(){
 float phase=mote.x,t=time+mote.x*12.,kind=mote.z;
 vec3 p=position;
 float size=mote.y;
 if(kind<.5){
  // A slow, secular drift along the shore plus a reversible cross-current.
  p.x=mod(p.x+.026*t+9.,18.)-9.;
  p.y=mod(p.y+(.013+.009*sin(phase*12.74))*t,6.61);
  p+=vec3(.271*sin(.293*time+phase+.71*p.z),.168*cos(.214*t+p.x),.392*sin(.169*t-.427*p.x));
 }else{
  float f=fract(phase*17.21+time*(.066+.037*mote.y));
  p.x+=f*.631+.081*sin(31.*f+phase);
  p.z+=f*.229+.071*cos(23.*f+phase);
  p.y+=f*(6.613-p.y);
  size*=.814+.263*f;
 }
 vec3 v=(viewMatrix*vec4(p,1.)).xyz;
 float d=length(v);
 float width=.5*size*projectionMatrix[1][1]/max(.017,-v.z)/unit.y;
 float att=smoothstep(.161,.676,d)*(1.-smoothstep(5.1,10.36,d))*smoothstep(.12,1.26,width);
 float blink=.5+.5*sin(phase*13.+p.z*.78+time*(.8+.76*sin(phase)));
 float fade=1.-smoothstep(6.42,6.63,p.y);
 weight=vec4(kind,att*fade,blink,-v.z);
 if(kind<.5){
  flair=pow(blink,12.)*(.377+.623*sin(14.8*phase)*sin(14.8*phase));
  width*=1.264+1.27*flair+1.116*dusk;
 }else flair=.93;
 gl_PointSize=clamp(width,1.476,76.);
 gl_Position=projectionMatrix*vec4(v,1.);
}
`,jw=`
uniform sampler2D dist;
uniform vec2 unit,clip;
uniform float dusk;
varying vec4 weight;
varying float flair;
void main(){
 vec2 v=gl_PointCoord*2.-1.;
 float s=dot(v,v);
 if(s>1.||weight.y<.005)discard;
 float z=texture2D(dist,gl_FragCoord.xy*unit).r;
 float gap=clip.x/(1.-z*clip.y)-weight.w;
 if(gap<=0.)discard;
 float gain=weight.y*smoothstep(0.,.151,gap);
 if(weight.x>.5){
  float rim=smoothstep(.546,.791,s)*(1.-smoothstep(.883,.997,s));
  vec2 w=v+vec2(.321,.537);
  float gloss=1.-smoothstep(.031,.151,dot(w,w));
  float c=.16+.54*rim+.62*gloss+.313*v.y*v.y;
  gl_FragColor=vec4(vec3(.801,.971,1.)*c,gain*(.091+.56*rim+.69*gloss+.29*v.y*v.y));
 }else{
  vec3 c=mix(vec3(.976,1.,.933),vec3(.167,1.,.914),dusk);
  float center=1.-smoothstep(0.,.246,s);
  float halo=1.-smoothstep(.0,.952,s);
  float a=(center*(.27+.47*flair)+halo*(.149+.197*flair))*(.51+.49*weight.z);
  gl_FragColor=vec4(c,gain*a);
 }
}`;function ng(n,e,t,i){let s=[],r=[],o=fs(318867);for(let p=0;p<(i?2947:5219);p++)s.push(18*o()-9,6.61*o(),27*o()-17),r.push(ot*o(),.005+.017*o()**3,0);for(let[p,g,v,m]of[[-2.106,1.42,.134,11],[1.686,1.76,-3.869,14],[-2.14,1.79,-4.167,9],[2.341,1.019,1.634,8],[-.371,.117,-7.191,17],[-1.326,.671,3.241,8],[1.627,.52,-12.334,18]])for(let f=0;f<m;f++)s.push(p+.214*o(),g,v+.154*o()),r.push(ot*o(),.011+.041*o()**1.673,1);let a=new Xt,c=new Ct;c.setAttribute("position",new it(s,3)),c.setAttribute("mote",new it(r,3));let l={value:0},u={value:0},h=new Ye({transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:Zw,fragmentShader:jw,uniforms:{dist:{value:n},unit:{value:e},clip:{value:t},time:l,dusk:u}}),d=new bi(c,h);return d.frustumCulled=!1,a.add(d),{render(p,g,v,m){l.value=v,u.value=m;let f=p.autoClear;try{p.autoClear=!1,p.render(a,g)}finally{p.autoClear=f}},dispose(){c.dispose(),h.dispose()}}}var Sa=`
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
`;var{PI:vr,cos:ig,sin:Ta,sqrt:rg,abs:Nh,max:Ea,min:lp}=Math,og=n=>lp(1,Ea(0,n)),$w=[.012,.018,.025,.031,.037,.042,.048,.054,.062,.077,.092,.096,.086,.058,.028,.006],Jw=[.006,.011,.014,.017,.02,.023,.027,.031,.037,.045,.054,.063,.06,.036,.019,.004];function sg(n,e){let t=og(e)*(n.length-1),i=lp(Math.floor(t),n.length-2),s=t-i;return n[i]+s*(n[i+1]-n[i])}function ap(n){return{height:sg($w,n),width:sg(Jw,n),mid:.007*Ta(n*vr)+.004*n}}function cp(n,e){let{height:t,width:i,mid:s}=ap((n+.31)/.81);return i*rg(Ea(0,1-((e-s)/t)**2))}function Kw(n,e,t,i){let s=i<0?-1:1;switch(n){case 0:{let{height:r,width:o,mid:a}=ap(e);return[e*.81-.31,a+r*Ta(2*vr*t),o*ig(2*vr*t)]}case 1:{let r=(t-.5)*2;return[-.271-e*(.221-.069*Nh(r)**3.2),r*(.011+.071*e)+.006*e,.004*Ta(e*vr)*ig(t*vr)]}case 2:case 3:{let r=.004+e*(n===2?.707:.548),{height:o,mid:a}=ap(r),c=(.034+.035*(1-e))*Ta(vr*(.29+.71*e))**.62;return[-.31+.81*r-t*.125*(1-e)**2,a+(n===2?1:-1)*(.93*o+t*c*(n===2?1:.74)),.004*Ta(vr*(t+e))]}case 4:return[.234-.113*e-.022*t,-.019+(t-.5)*(.018+.054*e)-e*.028,s*(.057+.016*t+.014*e)];case 5:return[.117-.065*e-.029*t*(1-e),-.051-.031*e-.013*t,s*.016];case 6:return[.344+.052*e,.029+.052*t,s*(cp(.344,.029)-.003)];default:{let r=.501-.079*e,o=.006+(t-.5)*.0035-.0039*Ta(vr*e);return[r,o,s*(cp(r,o)+.0014)]}}}function ag(n,e=!1){let t=n.attributes.position,i=n.attributes.aux,s=new Float32Array(t.count*3),r=1,o=-1;for(let c=0;c<t.count;c++)i.getX(c)===6&&(r=lp(r,Nh(t.getZ(c))),o=Ea(o,Nh(t.getZ(c))));for(let c=0;c<t.count;c++){let l=i.getX(c),u=t.getZ(c),h=l===8?[t.getX(c),t.getY(c),u]:Kw(l,i.getY(c),i.getZ(c),u);if(l===6){let d=u<0?-1:1;if(e){let p=i.getY(c),g=i.getZ(c),v=d*n.attributes.normal.getZ(c)>=0?1:-1;h[2]=d*Ea(.001,cp(h[0],h[1])-.001+.019*v*rg(Ea(0,1-p*p-g*g)))}else h[2]+=d*.035*((Nh(u)-r)/Ea(1e-4,o-r)*2-1)}s.set(h,c*3)}let a=new Ct;a.setAttribute("position",new dn(s,3)),a.setIndex(n.index),a.computeVertexNormals(),n.setAttribute("spawn",a.attributes.position),n.setAttribute("spawnNormal",a.attributes.normal)}var Bn=(n,e)=>n&&n.grown>n.born?og((e-n.born)/(n.grown-n.born)):1;function Aa(n){return n<.19?"\u8179\u4FA7\u8FD8\u6709\u4E00\u5C0F\u56E2\u7425\u73C0\u8272\u7684\u5375\u9EC4\u3002":n<.43?"\u900F\u8FC7\u8EAB\u4F53\uFF0C\u8FD8\u80FD\u770B\u5230\u4E00\u8282\u4E00\u8282\u7684\u808C\u8089\u3002":n<.77?"\u5934\u90E8\u5F00\u59CB\u7740\u8272\uFF0C\u82B1\u7EB9\u6B63\u5411\u5C3E\u90E8\u5C55\u5F00\u3002":n<1?"\u5C3E\u67C4\u53D8\u5F97\u7ED3\u5B9E\uFF0C\u9CCD\u6761\u548C\u82B1\u7EB9\u6E10\u6E10\u6E05\u6670\u3002":"\u4F53\u4FA7\u5DF2\u7ECF\u663E\u51FA\u4ECE\u4EB2\u9C7C\u7EE7\u627F\u7684\u82B1\u7EB9\u3002"}var cg=`
 attribute vec3 spawn,spawnNormal;
 uniform float fingerling,hatch;
 varying vec3 larva;
 varying float larval,seeds;
`,lg=`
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
`,ug=`
 uniform float fingerling,hatch;
 varying vec3 larva;
 varying float larval,seeds;
 float cell(float d,float w,float softness){
  return 1.-smoothstep(w,w+softness,abs(d));
 }
`,hg=`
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
`;var{sin:Sn,cos:yr,sqrt:Qw,pow:br,PI:wn,abs:fg,max:Ra,min:el}=Math,Ca=wn*2,It=[["\u954A\u53E3\u9C7C","Chelmon rostratus","\u94DC\u8272\u7AD6\u5E26\u7A7F\u8FC7\u773C\u775B\uFF0C\u80CC\u9CCD\u4E0A\u8FD8\u85CF\u7740\u4E00\u679A\u5047\u773C\u3002"],["\u84DD\u5012\u540A","Paracanthurus hepatus","\u7559\u610F\u94B4\u84DD\u8272\u7684\u8EAB\u4F53\u3001\u8C03\u8272\u677F\u5F62\u7684\u9ED1\u7EB9\u548C\u660E\u9EC4\u7684\u5C3E\u9CCD\u3002"],["\u773C\u6591\u53CC\u952F\u9C7C","Amphiprion ocellaris","\u4E09\u9053\u767D\u5E26\u914D\u4E0A\u9ED1\u8FB9\u5706\u9CCD\uFF0C\u5E38\u5728\u7901\u533A\u9644\u8FD1\u5C0F\u5E45\u6298\u8FD4\u3002"],["\u89D2\u9570\u9C7C","Zanclus cornutus","\u957F\u957F\u7684\u767D\u8272\u80CC\u9CCD\u50CF\u4E00\u6761\u4E1D\u5E26\uFF0C\u8F6C\u8EAB\u65F6\u4F1A\u987A\u52BF\u5F2F\u66F2\u3002"],["\u9EC4\u9AD8\u9CCD\u523A\u5C3E\u9C7C","Zebrasoma flavescens","\u901A\u4F53\u67E0\u6AAC\u9EC4\uFF0C\u5C3E\u67C4\u4E24\u4FA7\u5404\u6709\u4E00\u679A\u767D\u8272\u5C0F\u68D8\u3002"],["\u4E1D\u5C3E\u62DF\u82B1\u9BA8","Pseudanthias squamipinnis","\u6A59\u7EA2\u8272\u7FA4\u4F53\u5728\u7901\u77F3\u4E0A\u65B9\u5DE1\u6E38\uFF0C\u5C3E\u9CCD\u4E24\u7AEF\u7EC6\u957F\u3002"],["\u9752\u7EFF\u5149\u9CC3\u9C7C","Chromis viridis","\u5C0F\u7FA4\u7A7F\u8FC7\u5149\u675F\u65F6\uFF0C\u9CDE\u7247\u4F1A\u6CDB\u51FA\u94F6\u7EFF\u548C\u6DE1\u84DD\u8272\u3002"],["\u9EC4\u80CC\u6885\u9CB7","Caesio xanthonota","\u80CC\u4E0A\u7684\u9EC4\u8272\u4E00\u76F4\u5EF6\u4F38\u5230\u53C9\u5F62\u5C3E\u9CCD\uFF0C\u5E38\u5728\u5F00\u9614\u6C34\u57DF\u7ED3\u7FA4\u3002"],["\u6D77\u6708\u6C34\u6BCD","Aurelia sp.","\u534A\u900F\u660E\u7684\u4F1E\u4F53\u4E00\u5F20\u4E00\u5408\uFF0C\u4F1E\u4E0B\u6709\u56DB\u679A\u82B1\u74E3\u72B6\u7ED3\u6784\u3002"]],hp=[.244,.197,.178,.272,.25,.134,.153,.094],pg=[.078,.081,.092,.069,.067,.065,.061,.051],eS=[[.268,.062,.033],[.285,.064,.036],[.307,.044,.042],[.247,.074,.034],[.25,.073,.036],[.302,.029,.035],[.316,.029,.038],[.324,.02,.031]],tS=[[.995,.706,.305],[.24,.679,.985],[1,.58,.169],[1,.848,.375],[1,.938,.431],[1,.692,.356],[.573,.976,.906],[.458,.828,.958]].map(n=>new B().fromArray(n)),nS=[[.12,.28,.62,.83,.94,1,.98,.85,.64,.29,.105,.042],[.17,.32,.56,.78,.92,1,.99,.93,.78,.54,.27,.061],[.21,.3,.51,.73,.89,.98,1,.95,.81,.62,.34,.092],[.11,.31,.57,.79,.93,1,.98,.9,.65,.35,.117,.058],[.12,.29,.6,.83,.97,1,.98,.86,.68,.35,.15,.055],[.21,.31,.45,.64,.82,.945,1,.976,.856,.64,.34,.049],[.15,.31,.53,.7,.87,.98,1,.95,.83,.63,.35,.083],[.18,.27,.47,.66,.81,.95,1,.99,.88,.66,.34,.055]],mg=[-.06,-.028,-.012,-.079,-.055,.011,.012,.006];function dg(n,e){let t=Math.min(.999999,Math.max(0,e))*(n.length-1),i=Math.floor(t),s=t-i,r=n[Ra(0,i-1)],o=n[i],a=n[i+1],c=n[el(i+2,n.length-1)];return o+.5*s*(a-r+s*(2*r-5*o+4*a-c+s*(3*(o-a)+c-r)))}function up(n,e){let t=hp[n]*dg(nS[n],e),i=mg[n]*br(Ra(0,(e-.58)/.42),2.8)+.006*Sn(wn*e),s=pg[n]*dg([.114,.21,.49,.77,.92,.99,1,.97,.84,.61,.255,.054],e);return[t,i,s]}var Yn=class{constructor(e=1){xt(this,"subdivision");xt(this,"pos",[]);xt(this,"aux",[]);xt(this,"ix",[]);xt(this,"joins",[]);this.subdivision=e}grid(e,t,i,s,r=!1){e*=this.subdivision,t*=this.subdivision;let o=this.pos.length/3,a=(c,l)=>{let u=this.pos;Math.abs(u[3*c]-u[3*l])+Math.abs(u[3*c+1]-u[3*l+1])+Math.abs(u[3*c+2]-u[3*l+2])<1e-5&&this.joins.push([c,l])};for(let c=0;c<=e;c++)for(let l=0;l<=t;l++){let u=c/e,h=l/t,d=s(u,h);this.pos.push(d[0],d[1],d[2]),this.aux.push(i,d[3]??u,d[4]??h);let p=o+c*(t+1)+l;if(l===t&&a(p,p-t),c===e&&a(p,o+l),c&&l){let g=o+c*(t+1)+l,v=g-t-2,m=g-1,f=g,_=v+1;this.ix.push(...r?[v,f,m,v,_,f]:[v,m,f,v,f,_])}}}finish(){let e=new Ct;e.setAttribute("position",new it(this.pos,3)),e.setAttribute("aux",new it(this.aux,3)),e.setIndex(this.ix),e.computeVertexNormals();let t=e.getAttribute("normal");for(let[i,s]of this.joins){let r=t.getX(i)+t.getX(s),o=t.getY(i)+t.getY(s),a=t.getZ(i)+t.getZ(s),c=Math.hypot(r,o,a);c>.001&&(t.setXYZ(i,r/c,o/c,a/c),t.setXYZ(s,r/c,o/c,a/c))}return e}};function Fh(n,e=!1,t=!1,i=!1){let s=new Yn(i?n<5?2:3:1),r=n<5,o=e?r?12:8:r?20:11,a=hp[n],c=pg[n],l=n===0||n===3||n===4;s.grid(e?r?19:12:r?29:16,o,0,(f,_)=>{let x=-.31+.81*f,[y,b,S]=up(n,f),E=i?el(1,46*(1-f)):1;return[x,b+E*y*Sn(_*Ca),E*S*yr(_*Ca)]});let u=[.105,.122,.101,.135,.128,.142,.132,.107],h=[.017,.088,-.044,.079,.027,.12,.094,.083];s.grid(e?4:6,e?r?12:8:r?17:10,1,(f,_)=>{let x=_*2-1,y=fg(x),b=-.51+h[n]*(1-y*y)+.017*br(y,10);return n===2&&(b=-.512+.071*br(y,2.65)),n===5&&(b-=.053*br(y,6)),[-.257*(1-f)+f*b,x*(.024*(1-f)+u[n]*f)*(1-.11*br(f,7)),.01*Sn(f*wn)*yr(_*wn)]});for(let f of[1,-1]){let x=f===1?.84:.68,y=f===1&&n===3;s.grid(e&&!y?r?16:10:r?25:12,e&&!y?3:5,f===1?2:3,(b,S)=>{let E=.075+b*(x-.075),[A,w]=up(n,E),M=-.31+.81*E,C=(f>0?[.11,.071,.063,.107,.125,.052,.029,.026]:[.099,.052,.047,.086,.121,.035,.023,.023])[n],T=br(Sn(wn*br(b,.65)),.73),R=(1-b)**2;n===2&&f>0&&(T*=1-.38*Math.exp(-((b-.48)**2)/.004));let P=f===1?.0055*(.5+.5*yr(b*wn*30))*S**3:0,L=w+f*(A*.87+S*(C*T+A*.14+P)),U=M-S*(.09*R+.04*T);if(n===3&&f>0){let k=br(Ra(0,1-fg(b-.612)/.2),3.2);U-=S*.53*k,L+=S*.215*k+S*k*(1-k)*.15+.09*k*Sn(wn*S)}return[U,L,.007*Sn(S*wn+b*wn)]})}let[d,p,g]=eS[n],v=(f,_)=>{let[x,y,b]=up(n,(f+.31)/.81);return b*Qw(Ra(0,1-((_-y)/x)**2))};for(let f of[-1,1]){let _=v(d,p);s.grid(i?14:e?4:r?8:5,i?27:e?r?10:8:r?14:8,6,(x,y)=>{let b=Sn(x*wn),S=yr(y*Ca)*b,E=Sn(y*Ca)*b,A=v(d+g*S,p+g*E),w=i?Ra(.001,A-75e-5+el(.78*A,g*.394)*yr(wn*x)):_-.002+g*.67*yr(wn*x);return[d+g*S,p+g*E,f*w,S,E]},f<0),s.grid(i?17:8,i?3:1,7,(x,y)=>{let b=.502-x*(l?.072:.09),S=mg[n]+(y-.5)*(i?.013*(.22+.78*Sn(wn*x**.61)):.005)-.007*Sn(x*wn)+x*.009;return[b,S,f*(v(b,S)+.002+(i?.0028*Sn(wn*y):0))]}),s.grid(e?4:r?9:5,e?5:8,4,(x,y)=>{let b=.171-(.046*(1-x)+.208*x)*(1-.23*(2*y-1)**2)-.033*y,S=-a*.05+(y-.5)*(.034+x*a*.49)-x*a*.34,E=c*(.966+.39*x)+.025*Sn(wn*x)+.016*y,A=v(b,S)-.002;return[b,S,f*(i?A+(E-A)*el(1,x*4.4):E)]},f<0),s.grid(e?3:6,e?2:3,5,(x,y)=>[.139-x*(n===3?.253:.156)-y*.054*(1-x),-a*(.79+.51*x+.15*y)+x*.014,f*(.023+.029*x)],f<0)}if(t){let f=s.ix.length;s.grid(11,18,8,(_,x)=>{let y=Sn(wn*_);return[.115+.126*yr(wn*_),-.051+.061*y*Sn(Ca*x),.055*y*yr(Ca*x)]}),s.ix=s.ix.slice(f).concat(s.ix.slice(0,f))}let m=s.finish();return t&&ag(m,i),m.boundingSphere=new Ji(new B,.92),m}var iS=`
 attribute vec3 aux;
 uniform vec4 look;
 uniform float phase, power, bend, clockT, gulp, youth, morphSeed, breath;
 varying vec3 A,P,N,S;
 #ifdef FRY
 ${cg}
 #endif
 void main(){
   vec3 p=position; P=p; A=aux;
   vec3 baseNormal=normal;
   if(aux.x==6.)p.xy+=aux.yz*(.0069*youth);
   // Keep the feeding point and the whole head fixed to the pose.
   p.yz*=1.-.074*youth*(1.-smoothstep(-.24,.16,p.x));
   #ifdef FRY
   ${lg}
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
 }`,sS=`
 varying vec3 A,P,N,S;
 uniform float clockT, morphSeed, fog, h, daylight, youth, marking, breath;
 uniform vec3 youngTint;
 uniform vec4 look;
 uniform float patina;
 uniform vec2 gaze;
 uniform int kind;
 #ifdef DIVE
 ${Sa}
 #endif
 #ifdef FRY
 ${ug}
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
   ${hg}
   #endif
   c=mix(c,vec3(.029,.50,.695)+vec3(0.,.09,0.)*(S.y/900.),fog);
   gl_FragColor=vec4(c*vec3(daylight,daylight*.8+.2,daylight*.44+.56),alpha);
 }`,gg=1;function xg(n){Number.isFinite(n)&&n>0&&(gg=n)}var rS=[],oS=[],aS=[];function Qi(n,e,t){let i=n?.obj?.material?.uniforms;if(!i?.look||!e)return;let s=e.genes;s?i.look.value.set(s.hue-.5,s.density-.5,s.build-.5,Number(s.rare)):i.look.value.set(0,0,0,0),e.marking!=null&&(i.marking.value=e.marking,i.morphSeed.value=e.marking);let{elder:r,end:o}=e;i.patina.value=t!=null&&r!=null&&o!=null&&o>r?Ra(0,el(1,(t-r)/(o-r))):0}function Di(n,e,t){let i=n.lens?Fh(n.k,!1,!!n.growing,!0):n.growing?aS[n.k]??=Fh(n.k,!1,!0):rS[n.k]??=Fh(n.k),s=n.L>1&&!n.growing?oS[n.k]??=Fh(n.k,!0):i,r={gaze:{value:new Ge},gulp:{value:0},phase:{value:0},power:{value:.18},bend:{value:0},clockT:e,daylight:t,kind:{value:n.k},morphSeed:{value:n.seed},fog:{value:0},h:{value:hp[n.k]},look:{value:new wt(0,0,0,0)},patina:{value:0},breath:{value:0},youth:{value:0},marking:{value:n.seed},youngTint:{value:tS[n.k]}};n.growing&&Object.assign(r,{fingerling:{value:0},hatch:{value:1}});let o=new Ye({defines:{...n.growing?{FRY:1}:{},...n.lens?{DIVE:1}:{}},vertexShader:iS,fragmentShader:sS,uniforms:r,side:vt,transparent:!0,depthWrite:!0});o.forceSinglePass=!0;let a=new tt(i,o);Qi({obj:a},n);let c=-1;return{obj:a,pose(l,u,h,d,p,g,v,m){let f=e.value-c,_=n.growing||c<0||f<0||f>.5?1:1-Math.exp(-f*13.5),x=Math.tanh(v*.58),y=.095+Math.min(.17,m/n.L*.22);_===1?(r.bend.value=x,r.power.value=y):(r.bend.value+=_*(x-r.bend.value),r.power.value+=_*(y-r.power.value)),c=e.value,a.position.set(l,900-u,h),a.rotation.set(-.217*r.bend.value,-d,-p,"YZX"),a.scale.setScalar(n.L*(1+h*85e-5));let b=a.scale.x*gg;b<102?a.geometry=s:b>126&&(a.geometry=i);let S=e.value+r.morphSeed.value*47;r.gaze.value.set(.057+.095*Math.tanh(3*Sn(S*.96)+Sn(S*2.41))+.039*x,.084*Sn(S*1.52)-.072*p-.036*r.gulp.value),r.phase.value=g,r.breath.value=Sn(e.value*3.34+g*.34+r.morphSeed.value*5),r.fog.value=Math.min(.81,Math.max(.015,(118-h)*.00194)),a.renderOrder=600+Math.round(h)}}}var{sin:hn,cos:Pa,sqrt:cS,abs:lS,max:zh,min:vg,PI:zt}=Math,Ia=[.021,.027,.04,.059,.08,.098,.112,.119,.117,.102,.084,.061,.039,.021,.006];function fp(n){let e=vg(.999999,zh(0,n))*(Ia.length-1),t=Math.floor(e),i=e-t,[s,r,o,a]=[Ia[zh(0,t-1)],Ia[t],Ia[t+1],Ia[vg(Ia.length-1,t+2)]],c=r+.5*i*(o-s+i*(2*s-5*r+4*o-a+i*(3*(r-o)+a-s)));return{h:c,w:c*(.432+.227*n),c:.013*hn(zt*n)+.005*n*n}}var tl=(n,e)=>{let{h:t,c:i,w:s}=fp((n+.318)/.818);return s*cS(zh(0,1-((e-i)/t)**2))};function uS(n){let e=new Yn(n);e.grid(29,16,0,(t,i)=>{let{c:s,h:r,w:o}=fp(t),a=i*2*zt;return[-.318+t*.818,s+hn(a)*r,Pa(a)*o]}),e.grid(7,22,1,(t,i)=>{let s=i*2-1,r=lS(s),o=.084+.122*r**1.35-.019*r**12;return[-.297-t*o-.011*hn(zt*t),.021*s*(1-t)+t*s*(.154+.007*s)+.009*hn(zt*t)*s,.006*s*hn(zt*t)]});for(let[t,i,s,r]of[[.45,.726,.082,2],[.066,.468,.056,3],[.076,.437,.046,4]]){let o=r===4?-1:1;e.grid(15,5,r,(a,c)=>{let l=t+a*(i-t),{h:u,c:h}=fp(l),d=hn(zt*a)**.61*(.5+.78*a**3+.12*Pa(2*zt*a)),p=c*(.026+.065*(1-a)+.025*hn(zt*a));return[-.318+.818*l-p,h+o*(u*(.88+.135*c)+s*d*c+.0018*c*Pa(zt*a*18)),.004*hn(zt*c+zt*a)]})}for(let t of[-1,1]){e.grid(10,8,5,(o,a)=>{let c=.197-.205*o-.021*a-.024*hn(zt*o),l=-.007+(.024+.045*hn(zt*o))*(a-.5)*(1-o**3)-.019*o-.02*hn(o*zt),u=tl(c,l)-.002,h=n>1?u+o*(.058+.021*o)+.018*hn(zt*o):.069+.019*o+.025*hn(zt*o);return[c,l,t*h]},t<0),e.grid(5,4,6,(o,a)=>[.133-o*.116-a*(1-o)*.05,-.089-o*.048-.011*hn(zt*o)*(1-a),t*(.012+.027*o)],t<0);let i=n===1?.352:.339,s=n===1?.033:.023,r=n===1?.0325:.0275;e.grid(n===1?8:14,n===1?16:27,7,(o,a)=>{let c=Pa(a*2*zt)*hn(o*zt),l=hn(a*2*zt)*hn(o*zt),u=n>1?zh(.001,tl(i+c*r,s+l*r)-.001+.0092*Pa(zt*o)):tl(i,s)-.002+.022*Pa(zt*o);return[i+c*r,s+l*r,t*u,c,l]},t<0),e.grid(10,2,8,(o,a)=>{let c=.501-.094*o,l=.003+.003*o-.007*hn(zt*o)+(.003+.004*hn(zt*o))*(a-.5);return[c,l,t*(.0015+tl(c,l))]},t<0),e.grid(10,5,9,(o,a)=>{let c=.246-.026*hn(o*zt)+a*.052,l=.07-o*.14;return[c,l,t*(tl(c,l)+(.006-.005*a)*hn(zt*o))]},t<0)}return e.finish()}var hS=`
 attribute vec3 aux;
 attribute vec4 pose,swim;
 #ifdef CHANNEL
 attribute float stationZ;
 #endif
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
  #ifdef CHANNEL
  world=vec3(pose.x,pose.y,stationZ)+v*pose.z;
  #else
  world=vec3(pose.x,900.-pose.y,depth)+v*abs(pose.z)*2.;
  #endif
  gl_Position=projectionMatrix*modelViewMatrix*vec4(world,1.);
 }`,fS=`
 varying vec3 a,n,p,world;
 varying float gold,clock,effort;
 uniform float light,time;
 #ifdef DIVE
 ${Sa}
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
 }`;function ds(n,e,t=1,i){let s=uS(t),r=new qc;for(let[u,h]of Object.entries(s.attributes))r.setAttribute(u,h);r.setIndex(s.index);let o=new zn(new Float32Array(e*4),4),a=new zn(new Float32Array(e*4),4);i&&r.setAttribute("stationZ",i.setUsage(gr)),r.setAttribute("pose",o.setUsage(gr)),r.setAttribute("swim",a.setUsage(gr));let c={light:n,time:{value:0},gape:{value:0}},l=new tt(r,new Ye({defines:{...t>1?{DIVE:1}:{},...i?{CHANNEL:1}:{}},uniforms:c,vertexShader:hS,fragmentShader:fS,transparent:!0,depthWrite:!0,side:vt}));return l.material.forceSinglePass=!0,l.frustumCulled=!1,l.renderOrder=4,r.instanceCount=0,{school:l,mesh:r,coords:o,swim:a,uniforms:c}}var{PI:nl,sin:Yt,cos:Tn}=Math,La=nl*2,dS=n=>()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,pS=(n,e,t)=>{let i=Math.min(1,Math.max(0,(n-e)/(t-e)));return i*i*(3-2*i)};function dp(n,e=!1){let t=new Yn,i=dS(7008),s=n?1:2,r=(l,u=1)=>.459*(1+(.027*Tn(16*l)+.008*Tn(32*l))*u**9),o=l=>1.704*l,a=(l,u)=>.311*Tn(o(u))-.021*Tn(l*16)*u**6+.006*Yt(32*l)*u**10;t.grid(128*s,18*s,0,(l,u)=>{let h=l*La,d=r(h,u)*Yt(o(u));return[d*Tn(h),a(h,u),d*Yt(h)]}),t.grid(119*s,7,1,(l,u)=>{let h=l*La,d=u*La,p=Yt(o(1))*r(h)+.0066*Tn(d);return[p*Tn(h),a(h,1)+.0084*Yt(d),p*Yt(h)]});for(let l=0;l<4;l++){let u=l*nl*.5+.24,h=(d,p,g)=>[d*Tn(u)-g*Yt(u),p,d*Yt(u)+g*Tn(u)];t.grid(27*s,6*s,2,(d,p)=>{let g=(d-.5)*1.59*nl,v=La*p,m=.115+.885*pS(Yt(nl*d),0,.29),f=e?.086+m*(.0185*Yt(v)+.0027*Tn(12*g)):.087+m*(.017*Yt(v)+.008*Tn(19*g)),_=f*Tn(g),x=.883*f*Yt(g);return h(.126+_,.188-.41*_+.024*m*Tn(v)+.008*Yt(g*4),x)}),t.grid(62*s,10*s,3,(d,p)=>{let g=2*p-1,v=d*(.75+.14*Yt(l*5)),m=g*(.046+.053*Yt(nl*d)+.016*Tn(21*d))*(1-.67*d**5),f=l+d*8.1+.42*Yt(d*31),_=(.021*Yt(71*d+l)+.008*Tn(189*d+l))*g**4;return h(.079+.051*Yt(8.47*d+u)+m*Tn(f)+_,.101-v+.039*Yt(23*d+5*p)*g**4,.087*Yt(6*d+l)+m*Yt(f)-_)})}let c=n?32:107;for(let l=0;l<c;l++){let u=La*l/c,h=Yt(o(1))*r(u),d=a(u,1),p=(l%7?.29:.56)+.31*i()**2,g=i()*.4;t.grid(n?14:36,1,4,(v,m)=>{let f=h*(1-.29*v+.057*v*Yt(La*v+g)),_=(.5-m)*(.0056-.0044*v);return[f*Tn(u)+_*Tn(u*37),d-p*v,f*Yt(u)+_*Yt(u*37),v,u]})}return t.finish()}var yg=`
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
}`,bg=`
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
}`;var mS=`
attribute vec3 aux;
uniform float filmTime;
uniform vec4 pose;
#define actor modelMatrix
#define worldToScreen (projectionMatrix*viewMatrix)
`+yg,gS=`
uniform float skyLevel;
uniform vec4 pose;
`+bg.replace("eyePos.xyz-place","isOrthographic?vec3(0.,0.,1.):cameraPosition-place"),xS,vS;function pp(n){return n?xS??=dp(!1,!0):vS??=dp(!0,!0)}function _r(n,e,t){let i=n.seed*2*Math.PI,s={filmTime:e,pose:{value:new wt(0,i,1,0)},skyLevel:t},r=new Ye({vertexShader:mS,fragmentShader:gS,uniforms:s,side:vt,transparent:!0,depthWrite:!1});r.forceSinglePass=!0;let o=new tt(pp(n.L<=1),r);return o.scale.setScalar(n.L),{obj:o,quality(a){a>=173?o.geometry=pp(!0):a<136&&n.L>1&&(o.geometry=pp(!1))},pose(a,c,l,u,h,d){s.pose.value.x=d;let p=e.value;o.rotation.set(.27+.145*Math.sin(p*.62+i),i+.118*p,u+.08,"ZXY"),o.position.set(a,900-c,l),o.renderOrder=600+Math.round(l)}}}function _g(n,e,t,i){let s=Math.cos(i),r=Math.sin(i),o=n*s-e*r,a=n*r+e*s,c=Math.hypot(o/Math.max(18,.529*t),(a+.082*t)/Math.max(17,.4*t));if(a<=0)return c;let l=Math.hypot((o-.127*a)/Math.max(15,t*.493-a*.209),Math.max(0,a-.315*t)/Math.max(16,t*.61));return Math.min(c,.23+.77*l)}var Mg=Sa+`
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
`,wg=`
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
`;var{sin:At,cos:Lt,abs:mp,sqrt:Oh,pow:N6,PI:wi}=Math,en=wi*2,Da=[["\u7EFF\u6D77\u9F9F","Chelonia mydas","\u524D\u80A2\u5212\u8FC7\u4E00\u9053\u5F27\u7EBF\uFF0C\u63A5\u7740\u6ED1\u7FD4\u4E00\u6BB5\u3002\u7B49\u4E00\u7B49\uFF0C\u80FD\u770B\u89C1\u5B83\u5411\u6C34\u9762\u6362\u6C14\u3002"],["\u84DD\u70B9\u9CD0","Taeniura lymma","\u770B\u80F8\u9CCD\u8FB9\u7F18\u8D77\u4F0F\u7684\u6CE2\u7EB9\uFF0C\u4E00\u8DEF\u4F20\u5230\u8EAB\u540E\u7EC6\u957F\u7684\u5C3E\u5DF4\u3002"],["\u6D77\u9A6C","Hippocampus sp.","\u559C\u6B22\u5F85\u5728\u53F3\u4FA7\u7901\u4E1B\u3002\u5C0F\u5C0F\u7684\u80CC\u9CCD\u5FEB\u901F\u6247\u52A8\uFF0C\u5377\u5C3E\u8F7B\u8F7B\u7ED5\u4F4F\u679D\u68A2\u3002"],["\u7901\u7AE0\u9C7C","Octopus sp.","\u4ECE\u53F3\u4FA7\u7901\u6D1E\u91CC\u63A2\u51FA\u8155\u8DB3\uFF0C\u6E38\u5230\u4EAE\u5904\u65F6\uFF0C\u76AE\u80A4\u9010\u6E10\u8F6C\u6210\u73CA\u745A\u7EA2\u3002"],["\u6E05\u6D01\u867E","Lysmata amboinensis","\u767D\u8272\u89E6\u987B\u5728\u6C34\u6D41\u4E2D\u6446\u52A8\uFF0C\u5076\u5C14\u8DC3\u51FA\u5DE6\u8FB9\u7684\u73CA\u745A\u4E1B\u3002"],["\u5BC4\u5C45\u87F9","Paguroidea","\u5728\u6C99\u5730\u4E0A\u6765\u56DE\u8D70\u52A8\uFF0C\u5230\u4E24\u7AEF\u65F6\u4F1A\u505C\u4E0B\u811A\u6B65\u6362\u4E00\u53EA\u58F3\u3002"],["\u6D77\u661F","Asteroidea","\u6CBF\u6C99\u5E95\u7F13\u6162\u79FB\u52A8\uFF0C\u4E94\u6761\u8155\u4E0A\u5E03\u6EE1\u7EC6\u5C0F\u7684\u6D45\u8272\u9897\u7C92\u3002"],["\u5976\u5634\u6D77\u8475","Entacmaea quadricolor","\u89E6\u624B\u672B\u7AEF\u50CF\u4E00\u9897\u9897\u5C0F\u6C34\u73E0\u3002\u5C0F\u4E11\u9C7C\u4F1A\u94BB\u8FDB\u89E6\u624B\u4E4B\u95F4\uFF0C\u53C8\u5F88\u5FEB\u6E38\u51FA\u53BB\u3002"],["\u591C\u5149\u866B","Noctiluca scintillans","\u767D\u5929\u53EA\u6709\u70B9\u70B9\u5FAE\u5149\u3002\u591C\u91CC\u8F7B\u6572\u6C34\u9762\uFF0C\u9644\u8FD1\u4F1A\u6CDB\u8D77\u84DD\u8272\u8367\u5149\u3002"]],gp=new Map;function Sg(n,e=1){let t=new Yn,i=[],s=B,r=16772027,o=16757575,a=463657,c=15087398,l=16383999,u=9017681;function h(m,f,_,x,y){_*=e,x*=e,t.grid(_,x,m,y);for(let b=0;b<(_+1)*(x+1);b++)i.push((f>>16)/255,(f>>8&255)/255,(f&255)/255)}function d(m,f,_,x,y,b,S=b,E=b,A=10,w=7){h(m,f,w,A,(M,C)=>[_+b*At(wi*M)*Lt(en*C),x+S*Lt(wi*M),y+E*At(wi*M)*At(en*C)])}function p(m,f,_,x,y,b=10,S=6,E=1){let A=new Bs(_.map(T=>new s(...T))),w=[],M=b*e,C=new s(0,0,1);for(let T=0;T<=M;T++){let R=T/M,P=A.getTangent(R);mp(P.dot(C))>.995&&(C=new s(0,1,0));let L=new s().crossVectors(P,C).normalize();C=new s().crossVectors(L,P).normalize(),w.push([A.getPoint(R),C,L])}if(e>1&&m===8)for(let T=4;T<M-2;T+=3){let R=T/M,P=w[T][0],L=A.getTangent(R),U=new s(0,-1,0).addScaledVector(L,L.y).normalize(),k=new s().crossVectors(U,L).normalize(),F=x(R);for(let V of[-1,1]){let W=U.clone().addScaledVector(k,.444*V).normalize(),Y=P.clone().addScaledVector(W,.761*F),Q=new s().crossVectors(W,L);h(22,16766358,5,3,(ae,de)=>{let Z=de*.431*F,O=F*(.228+.283*At(2.163*de**2.18));return[...Y.clone().addScaledVector(W,O).addScaledVector(L,Z*Lt(en*ae)).addScaledVector(Q,Z*At(en*ae)).toArray(),R,de]})}}h(m,f,b,S,(T,R)=>{let[P,L,U]=w[Math.round(T*M)],k=typeof x=="function"?x(T):x*(1-T)+y*T;return P.clone().addScaledVector(L,Lt(en*R)*k).addScaledVector(U,At(en*R)*k*E).toArray()})}function g(m,f,_,x,y){if(e>1){h(19,o,14,24,(b,S)=>{let E=wi*b,A=At(E),w=A*Lt(en*S),M=A*At(en*S);return[m+w*x,f+M*x,_+y*x*(.096+.724*Lt(E)),w,M]});return}d(2,o,m,f,_,x,x,x*.64),d(2,a,m+x*.06,f,_+y*.28*x,.83*x,.83*x,.59*x),d(2,l,m+x*.26,f+x*.31,_+y*.82*x,.19*x,.19*x,.13*x,6,4)}if(n===9){d(3,r,-.059,-.046,0,.329,.09,.242,28,11),h(1,9658679,28,12,(m,f)=>{let _=At(f*1.64)*(1+.018*Lt(m*en*13)*f**4);return[-.061+.356*_*Lt(en*m),-.032+.216*Lt(f*1.64),.272*_*At(en*m)*(1+.16*Lt(en*m))]}),p(3,u,[[.19,0,0],[.296,.005,0],[.389,.041,0]],.086,.064,8,12),d(3,11383905,.423,.055,0,.114,.091,.09,17,12),d(0,r,.455,.018,0,.081,.043,.077,13,7),p(3,u,[[-.32,-.051,0],[-.483,-.088,0]],.038,.003,4);for(let m of[-1,1]){g(.461,.077,m*.078,.023,m),p(0,4796443,[[.538,.037,0],[.519,.031,m*.052],[.484,.025,m*.071],[.455,.035,m*.078]],.0036,.0012,8,4),e===1?d(0,a,.523,.085,m*.029,.006):d(20,a,.523,.082,m*.029,.0037,.0031,.0054);for(let f of[!0,!1])h(f?4:5,11906400,15,8,(_,x)=>{let y=(f?.096:.079)*(.51+.66*At(wi*_))*(1-.96*_**3);return[(f?.202:-.247)-(f?.238:.216)*_**1.75+y*Lt(en*x),-.042-.089*_+.028*At(wi*_)+y*.32*At(en*x),m*((f?.148:.123)+_*(f?.372:.167))]})}}else if(n===10){h(1,3763853,38,26,(m,f)=>{let _=2*m-1,x=mp(_),y=1-x**1.34;return[-.076*x+.339*y*Lt(f*en),.009*x+(.009+.064*y*y)*At(f*en),_*.585]}),p(6,3633297,[[-.23,0,0],[-.46,.014,0],[-.769,-.047,-.06],[-.99,.02,.02]],.031,.003,23,8);for(let m of[-1,1])d(0,3633297,.194,.066,.084*m,.053,.038,.045),g(.209,.081,.108*m,.023,m)}else if(n===11){p(1,16292382,[[.024,.328,0],[-.102,.273,0],[-.109,.163,0],[-.006,.014,0],[.017,-.144,0],[-.077,-.264,0],[-.215,-.365,0],[-.18,-.467,0],[-.084,-.455,0],[-.079,-.396,0],[-.127,-.391,0],[-.131,-.421,0]],f=>.062*(1-f)+.067*Math.exp(-((f-.33)**2)*64)+.009,0,60,10),d(1,16758841,.027,.312,0,.123,.11,.093,16,10),p(1,o,[[.082,.322,0],[.173,.274,0],[.278,.247,0]],f=>.069-.056*f+.028*f**7,0,12,9);for(let f=-2;f<=2;f++)p(0,o,[[-.016,.38,0],[-.041+.039*f,.492-.022*mp(f),0]],.036,.005,4);for(let f=0;f<9;f++)p(0,r,[[-.124+.01*f,.24-.045*f,0],[-.201+.012*f,.272-.045*f,0]],.022,.003,4);h(7,16764502,10,3,(f,_)=>[-.12-.113*_*Oh(At(wi*f)),.183-.195*f+.044*_,0]);for(let f of[-1,1])g(.073,.336,f*.076,.036,f);p(14,6070900,[[-.116,-.73,.193],[-.12,-.56,.091],[-.128,-.425,.018],[-.21,-.287,-.06]],.033,.008,9,6),p(14,9289828,[[-.135,-.43,.064],[-.056,-.351,.04],[-.02,-.336,.012]],.019,.002,7,6)}else if(n===12){d(1,15231046,-.016,.138,-.018,.194,.239,.174,19,13),d(1,15231046,0,.017,0,.169,.128,.154,16,11);for(let f=0;f<8;f++){let _=en*f/8+.29,x=Lt(_),y=At(_),b=.49+.075*Lt(f*3);p(8,15231046,[[.068*x,.012,.07*y],[.16*x,-.1,.135*y],[b*.59*x+.052*y,-.2,.268*y],[b*.86*x,-.18-.052*Lt(3*f),.375*y],[b*x-.072*y,-.12-.116*At(f),.43*y],[b*.89*x-.082*y,-.086-.116*At(f),.469*y]],S=>.076*(1-S)**1.29+.003,0,23,8)}for(let f of[-1,1])d(1,15231046,.118*f,.089,.118,.078,.094,.065),e>1?h(23,16760406,17,24,(_,x)=>{let y=At(wi*_),b=y*Lt(en*x),S=y*At(en*x);return[.131*f+.048*b,.093+.049*S,.164+.031*Lt(wi*_),b,S]}):(d(2,16760406,.132*f,.092,.168,.046,.049,.027),d(2,a,.132*f,.096,.188,.038,.014,.011),d(2,l,.132*f-.015,.107,.196,.007))}else if(n===13||n===14){let m=n===13;if(m){p(1,c,[[-.426,-.105,0],[-.295,.049,0],[-.107,.099,0],[.142,.061,0],[.338,.089,0]],f=>.01+.093*At(wi*f)**.7,0,22,10);for(let f=-1;f<2;f++)d(0,c,-.459,-.128,f*.065,.116,.031,.085)}else{d(9,16760698,-.099,.063,0,.322,.301,.275,18,14);for(let f of[-1,1]){let _=Array.from({length:28},(x,y)=>{let b=.012+.0085*y;return[-.126+b*Lt(y*.454),.099+b*At(y*.454),f*(.276-.0033*y)]});p(9,16765841,_,.018,.064,38,7)}d(0,15421738,.142,-.069,0,.17,.113,.135)}for(let f of[-1,1]){let _=m?.226:.215,x=m?.123:.111;p(0,c,[[.166,-.029,.069*f],[_,x,.092*f]],.027,.017,6),g(_,x,.092*f,m?.035:.044,f);for(let y=0;y<4;y++){let b=.153-y*.086;p(10,m?r:c,[[b,.034,.06*f],[b+.04,-.065,.14*f],[b+.086,-.026,.185*f],[b+.072-.04*y,-.243,.269*f]],m?.016:.033,.006,9,5)}for(let y=0;y<2;y++)p(11,m?l:o,[[_,.052,.07*f],[_+.15,.174-y*.093,f*.12],[_+(m?.63:.27),(.373-.36*y)*(m?1:.5),f*.287],[_+(m?.89:.314),.057-.2*y,.33*f]],m?.009:.008,.002,13,4);if(!m){p(10,c,[[.158,-.035,.085*f],[.24,-.164,.171*f],[.35,-.084,.198*f]],.04,.058),d(0,16074017,.347,-.064,.198*f,.102,.076,.061);for(let y of[-1,1])p(0,16741440,[[.404,-.063+y*.032,.198*f],[.502,-.053+y*.036,.206*f]],.042,.003,5)}}}else if(n===15){for(let m=0;m<5;m++){let f=m*en/5+.1;h(1,16537128,12,9,(_,x)=>{let y=.049+.457*_,b=.119*(1-_**.67)+.011;return[y*Lt(f)+b*Lt(en*x)*At(f),y*At(f)-b*Lt(en*x)*Lt(f),b*.86*At(en*x)+.038*At(wi*_)]})}d(1,16738088,0,0,0,.136,.136,.119)}else if(n===16){d(0,13986907,0,-.106,0,.346,.129,.192,17,8);for(let m=0;m<42;m++){let f=m*2.399963,_=.419*Oh(m/42),x=_*Lt(f),y=_*At(f)*.79,b=.155+.098*Lt(m*31.1)-_*.154+.113*(y<0?1:0);p(12,16749443,[[x*.6,-.16,y*.49],[x*.79,-.058,y*.94],[x+.022*At(m),b*.68,y],[x,b,y]],S=>{let E=.03+.003*Lt(m*12.1);if(S>.88)return 5e-4+E*Oh(Math.max(0,1-((S-.88)/.12)**2));let A=xr.smoothstep(S,.75,.88);return(.013+.008*At(wi*S)+.001*Lt(m*31.1))*(1-A)+E*A},0,24,10)}}else for(let m=0;m<42;m++){let f=.45*Oh(m/42),_=m*2.4;d(13,6422527,f*Lt(_),f*.68*At(_),.13*At(13*_),.009+.008*(.5+.5*At(m*18)),void 0,void 0,6,4)}let v=t.finish();return v.setAttribute("pigment",new it(i,3)),v}var yS=`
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
}`,bS=`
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
${Mg}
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
 ${wg}
 #endif
 float diffuse=max(0.,dot(n,normalize(vec3(-.4,.81,.62))));
 float spec=pow(max(0.,dot(n,normalize(vec3(-.23,.55,.87)))),19.);
 float rim=pow(1.-min(1.,n.z),3.);
 if(m!=2)c=c*(.673+.42*diffuse)+.222*spec+rim*vec3(.067,.14,.153);
 c+=max(0.,n.y)*.088*pow(1.-min(1.,abs(sin(21.*q.x+t)+sin(29.*q.y-.7*t))),4.);
 c*=vec3(daylight,daylight*.8+.2,daylight*.48+.52);
 gl_FragColor=vec4(c,1.);
}`;function Mr(n,e,t,i){let s=n.k;!n.lens&&!gp.has(s)&&gp.set(s,Sg(s));let r={buried:{value:0},ink:{value:0},shell:{value:0},beat:{value:0},t:e,kind:{value:s},bank:{value:0},daylight:t,seed:{value:n.seed},glow:i},o=new Ye({defines:n.lens?{DIVE:1}:{},vertexShader:yS,fragmentShader:bS,uniforms:r,side:vt,transparent:s===17,depthWrite:s!==17});o.forceSinglePass=!0;let a=new tt(n.lens?Sg(s,2):gp.get(s),o);return{obj:a,pose(c,l,u,h,d,p,g,v){a.position.set(c,900-l,u),a.rotation.set(s<11?g*Lt(h):s===15?-1.06:s===16?.24:0,-h,-d,"YZX"),a.scale.setScalar(n.L*(1+u*55e-5)),r.beat.value=p,r.bank.value=g,s===14&&(r.shell.value=xr.smoothstep(-Lt(h),-.43,.43)),a.renderOrder=600+Math.round(u)}}}var{PI:_S,sin:es,cos:ps,abs:Tg,max:z6,min:Eg,sqrt:MS}=Math,ka=_S*2;function wS(n,e=9){let t=742372,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),s=x=>x[Math.floor(i()*x.length)],r=x=>{n.fillStyle=x,n.fill()},o=(x,y)=>{n.strokeStyle=x,n.lineWidth=y,n.stroke()},a=(x,y,b,S,E,A=0)=>{n.beginPath(),n.ellipse(x,y,b,S,A,0,ka),r(E)},c=(x,y)=>(y.forEach((b,S)=>x.addColorStop(S/(y.length-1),b)),x),l=(x,y,b)=>c(n.createLinearGradient(0,x,0,y),b),u=(x,y,b,S,E="#001420c4")=>{n.save(),n.translate(x,y),n.scale(b,S),a(0,0,1,1,c(n.createRadialGradient(0,0,0,0,0,1),[E,"#01102000"])),n.restore()},h=(x,y,b,S,E,A,w,M)=>{n.beginPath(),n.moveTo(x,y),n.bezierCurveTo(b,S,E,A,w,M)};n.save(),n.scale(e,e),n.translate(70,46),n.lineJoin="round",n.lineCap="round";function d(x,y,b,S,E=!1){n.save(),n.translate(x,y),n.scale(b,b),n.rotate(S);function A(w,M,C){n.save(),n.rotate(M);let T=.083+.023*w*C,R=(.5-i())*w*.31;h(0,0,.05,-w*.44,R*.6,-w*.58,R,-w),o(E?"#743d53":"#194e57",T),o(E?"#f0927d":"#68bea7",T*.49),n.translate(R,-w),C?(A(w*(.59+.39*i()),.17+.56*i(),C-1),A(w*(.56+.38*i()),-.61+.42*i(),C-1),i()<.32&&A(w*.72,.13*i(),C-1)):(a(0,0,.31,.48,E?"#f7a078":"#70d6c4"),a(-.1,-.18,.16,.18,"#ffeab1c4")),n.restore()}A(8.3,0,4),n.restore()}function p(x,y,b,S,E,A){n.save(),n.translate(x,y),n.rotate(E);let w=(i()-.5)*5;h(0,0,w-S,-.5*b,-S-w,-.73*b,w,-b),n.bezierCurveTo(S-w,-b+.7,S+w,-b*.48,0,0),r(l(-b,0,A?["#57a792","#24655d","#062e3e"]:["#caaa69","#3e9475","#083846"])),h(0,0,w,-.44*b,-w,-b*.75,w,-b),o("#fff6ae55",.155),n.restore()}for(let[x,y,b,S]of[[-44,35,1.2,-.29],[40,26,1.4,.34],[36,15,1,.16],[-29,10,.92,-.33]])for(let E=0;E<10;E++)p(x+(i()-.5)*10,y+5*i(),b*(9+22*i()),1+2*i(),S+i()-.5,i()<.7);d(-35,12,1.56,-.26,!0),d(36,17,1.63,.4),d(27,10,1.27,-.1,!0),d(-32,21,1.08,.34);function g(x,y,b,S,E,A=!1){n.save(),n.translate(x,y),n.rotate(E);let w=ka*i(),M=R=>.13*es(R*9+w)+.076*es(28*R+w*1.7)+.07*ps(R*53+w)+.054*es(R*102+w*3),C=(R,P=1)=>{n.beginPath();for(let L=-110;L<=110;L++){let U=L/110,k=U*b*(.955+.031*ps(U*18)+.012*es(U*163)),F=T(U)*P+R*(1+.088*ps(13*U+R*.04)+.05*ps(23*U+w))+.19*M(2.8*U);L===-110?n.moveTo(k,F):n.lineTo(k,F)}n.lineTo(.85*b,S),n.lineTo(-.79*b,S),n.closePath()},T=R=>4.1*M(R)+Eg(1,S/27)*13*Tg(R)**4.4;C(0),r(l(-1,S,A?["#487883","#23465b","#152b47","#0a233e"]:["#e0c695","#aa8076","#365266","#0e3246","#0f354c"])),n.clip();for(let R=12;R>0;R--)C(1.11*R+(i()-.5)),r(s(["#0e345e29","#08304042","#63415c24","#bddfc615"]));for(let R=0;R<26;R++){let P=b*(i()*2-1),L=2+i()*S*.55;h(P,L,P+2,L+4,P-11+i()*10,L+7,P-3+i()*5,L+19),o("#10283c23",.35+1.4*i())}for(let R=0;R<b*14;R++){let P=2*i()-1,L=.07+1.01*i()**2,U=P*b,k=T(P)+i()**1.8*Eg(30,S);a(U-.02,k+.13,L,L*(.26+.64*i()),s(["#391f3c38","#1120314a","#f0be9e33","#88b39f38"])),i()<.56&&a(U-.12,k-L*.33,L*.56,.04+L*.14,"#e9f3ce30")}n.restore()}g(-4,41,48,70,.06,!0),g(-33,14,24,85,-.29,!0),g(35,19,24,89,.28,!0),g(-29,11,20,58,-.21),g(25,7,22,59,.11),g(-1,5.35,26,64,.061),g(17,26,22,57,-.16,!0),g(-28,22,22,49,.31,!0);let v=["#783d61","#a34e68","#b56479","#d2747b","#ed9e88","#f8c69e"];function m(x,y,b,S,E=0){n.save(),n.translate(x,y),n.scale(b,S);let A=E?["#10515a","#2b756c","#3a8774","#62ab89","#a7d2a0","#e1e3a5"]:v,w=ka*i();for(let M=0;M<6;M++){let C=1-.126*M;n.beginPath();for(let T=0;T<82;T++){let R=ka*T/81,P=C*(1+.141*es(5*R+w)+.097*ps(R*16+w)+.052*es(32*R+w)+i()*.061),L=ps(R)*P,U=es(R)*P;T?n.lineTo(L,U):n.moveTo(L,U)}n.closePath(),r(A[M%2===0?M/2:M<4?4:3]),n.translate(-.025,-.076)}for(let M=0;M<27;M++){let C=ka*i(),T=.86*MS(i());a(ps(C)*T,es(C)*T,.015+.019*i(),.034,"#fffacc62")}n.restore()}for(let[x,y,b,S,E]of[[-24,12,7,3,0],[-18,11,6,2.3,0],[-21,15,8,3,0],[23,15,9,3.6,1],[28,12,6,2.5,1],[29,16,6,2,1],[2,17,4,1.8,0],[5,17,3.4,1.5,0],[-1,20,5,2.6,0],[-30,31,8,5,1],[21,30,9,4.6,0]])m(x,y,b,S,E);for(let x=0;x<493;x++){let y=(i()*2-1)*20.1,b=5.64+.07*y+.0094*y*y+i()**1.36*4.7,S=.028+i()**2*.49;a(y,b+.129,S*1.09,S*.72,"#38263a57"),a(y,b,S,S*.6,s(["#7d6358","#baa182","#987578","#f0cca1","#e3b27e","#dac9ae","#8d9177"]),i()-.5),S>.21&&a(y-.08,b-.12,.5*S,.063,"#fffbd1ba")}u(-6.4,5.9,9.1,1.62),u(6.8,6.99,9.1,1.42);for(let x=0;x<32;x++){let y=(i()-.5)*38,b=7.6+i()*6,S=.041+.048*i();a(y,b,S,S*.72,"#fff4c6ae")}function f(x,y,b,S,E){n.save(),n.translate(x,y),n.rotate(S),n.scale(b,b),u(.4,1,3.6,1.2),h(-1.07,.32,-.62,-1.71,-1.38,-2.71,-.79,-4.99),n.lineTo(.83,-4.99),n.quadraticCurveTo(.42,-3.58,1.19,.18),r(c(n.createLinearGradient(-1,0,1,0),["#774853","#eeaf78","#e8d3ae","#654353"]));for(let w=0;w<9;w++){let M=-.5*w-.67;h(-.84,M-.08,-.44,M+.24,.17,M+.26,.86,M-.09),o("#62363b96",.12)}a(0,-4.91,1.09,.36,"#f2d99a"),a(0,-4.98,.83,.23,"#481e2a"),n.translate(0,-5.1);let A=E?"#a9efcc":"#ffbc80";for(let w=-16;w<=16;w++){let M=w/16*1.39;n.save(),n.rotate(M);let C=3.78+1.02*i()+ps(M)*1.08;h(0,0,.56,-.27*C,.27,-.77*C,.65,-C),o(E?"#28554e":"#8e4248",.25),o(A,.116);for(let T=0;T<11;T++){let R=(T+.72)/12,P=.65*R+.17*es(R*5.4);n.beginPath(),n.moveTo(P-.168,-C*R-.18),n.lineTo(P,-C*R),n.lineTo(P+.2,-C*R-.17),o(T%3===0?"#fff1b992":A,.1)}a(.65,-C,.122,.205,"#ffefb6"),n.restore()}n.restore()}function _(x,y,b,S){n.save(),n.translate(x,y),n.rotate(S),n.scale(b,b),u(0,1,3.1,2.2),h(-1.67,-1,-2.08,-3,-1.36,-4.1,-1.64,-7.1),n.lineTo(1.64,-7.1),n.bezierCurveTo(1.76,-5.6,2.04,-1.81,1.9,-1.23),n.bezierCurveTo(1.51,.19,-.8,.54,-1.67,-1),r(c(n.createLinearGradient(-1.87,0,1.87,.12),["#23545e","#93c4b2","#427d79","#205560","#092943"]));for(let A=0;A<83;A++){let w=-1.39+3*i(),M=-6.56+5.63*i(),C=.033+.137*i()**2;a(w,M+C*.34,C,C*.74,"#caf7c077"),a(w,M,C,C*.9,"#0d3e4d87")}n.translate(0,-7.22),n.rotate((i()-.5)*.38);let E=c(n.createLinearGradient(-1.51,-.5,1.63,.5),["#b5dfc7","#d6dfae","#91bbab","#357675"]);a(0,0,1.67,.7,E),a(0,-.04,1.37,.503,l(-.54,.42,["#397970","#0b3845","#052337"])),a(0,.07,1.01,.31,"#07253792");for(let A=0;A<18;A++){let w=ka*i();a(1.52*ps(w),.61*es(w),.027+.038*i(),.073,s(["#173c46ac","#ffefcab3","#1d6a625e"]))}n.restore()}for(let x of[-1,1]){for(let y=0;y<9;y++){let b=i()*16;_(x*(28+b),15+y*.7,.94+i()**1.2*1.86,(.87*i()-.24)*x)}for(let y=0;y<(x<0?4:3);y++)_(x*(14.8+y*1.8),13.8+i()*2,.35+i()*.77,(i()*.63-.19)*x)}f(21.3,8.5,.91,.31,!1),f(-21.67,10,.73,-.2,!0),f(-13.16,12.61,.56,-.33,!1),f(8.1,18.97,.69,.58,!0),f(12.8,20,.41,.4,!1);for(let x=0;x<73;x++){let y=(x%2?1:-1)*(22+28*i());p(y,32+37*i(),9+14*i(),1.21+2*i(),.87*i()-.44,i()<.72)}for(let x=0;x<23;x++)_(-18+i()*36,41+x,1.14+i()*1.45,(i()-.5)*1.32);for(let[x,y,b]of[[-13,19,1.21],[16,22,.71],[-9,13,.57],[26,26,1.19]]){n.save(),n.translate(x,y),n.scale(b,b),u(.3,.66,3,2.05),n.beginPath(),n.moveTo(-.3,.1);for(let S=0;S<142;S++){let E=S*.129,A=1.71*Math.exp(-E*.137);n.lineTo(A*ps(E),A*es(E)*.823)}o("#512948",.72),o("#d4a281",.43),o("#f5dfb7",.23),n.restore()}for(let x=0;x<2340;x++){let y=(i()-.5)*95,b=9+26*i()+Tg(y)*.31,S=.017+.13*i()**2;a(y,b,S,.9*S,i()<.54?"#fff8e249":"#0a26355b")}n.restore()}var Bh;function Ag(){if(!Bh&&typeof document<"u"){let n=document.createElement("canvas"),e=9;n.width=140*e,n.height=148*e,wS(n.getContext("2d"),e),Bh=new kc(n),Bh.anisotropy=2}return Bh??null}var Cg=`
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
`;var{sin:In,cos:Rg,hypot:Vh,atan2:Pg,min:il,max:ki}=Math,sl=n=>ki(0,il(1,n)),wr=n=>{let e=sl(n);return e*e*(3-2*e)},Si=(n,e)=>{let t=sl((e-n.born)/(n.grown-n.born)),i=sl((e-n.grown)/(n.mature-n.grown));return .23+.31*t+.46*i},qs=(n,e)=>e>=n.elder?"\u8001\u5E74":e>=n.mature?"\u6210\u5E74":e>=n.grown?"\u5E7C\u9C7C":"\u4ED4\u9C7C",vp=(n,e)=>(n-(e-1)*.5)*13.4,Ig=n=>-4+2*n,rl=1.18;function xp(n,e,t,i,s,r,o,a){let c=o?1:-1,l=t*(.265+.043*In(r))+r,u=l*3.31+r,h=l+.134*In(u)+.045*In(2*u),d=45+118*s,p=14+35*s,g=d*In(h)+8.2*In(l*1.84+r),v=-35-51*s+p*Rg(.73*l+r)+8*In(h*1.52),m=270+(.44*d+6)*Rg(h)+10*In(r);if(i>=11)return n.set(e.x+g,e.y+v,m);let f=ki(0,i),_=wr(f/1.04),x=wr((f-.79)/2.3),y=wr((f-2)/9),b=vp(o,a)+c*(6*_+16*x+2.4*f+.87*In(2.4*f)),S=Ig(o)-12*_-14*x-2.3*f+2.2*In(f),E=322+6*x-4*f;return n.set(e.x+b+(g-b)*y,e.y+S+(v-S)*y,E+(m-E)*y)}var Ua=new B,Na=new B,Fa=new B;function SS(n,e,t,i,s=i.now,r=s-e.born,o=e.count||1){let a=e.id*2.399963%(Math.PI*2),c=Si(e,s),l=e.id%2,u=r-rl*l;xp(Ua,e,t,u,c,a,l,o),xp(Fa,e,t+.075,u+.075,c,a,l,o),xp(Na,e,t-.075,u-.075,c,a,l,o);let h=Fa.x-Na.x,d=Fa.y-Na.y,p=Fa.z-Na.z,g=Pg(p,h),m=-.785+(.785+Pg(d,Vh(h,p)+.92))*wr(u/.414),f=Vh(h,d,p)/.15,_=Bn(e,s),x=1-_,y=t*(6.95+In(a))+a+.92*In(t*(.265+.043*In(a))*3.31+4*a)+3.2*wr(u/1.14)+x*(1.3*In(4.52*t+a)+.41*In(8.6*t+a)),b=(p*(Fa.x+Na.x-2*Ua.x)-h*(Fa.z+Na.z-2*Ua.z))/(.14+h*h+p*p)*33;n.pose(ki(36,il(1564,Ua.x)),ki(78,il(735,Ua.y)),Ua.z,g,m,y%(Math.PI*200),b,f);let S=n.obj.scale.x*c,E=il(11.45,S);n.obj.scale.setScalar(E+(S-E)*wr(u/1.24));let A=n.obj.material.uniforms;A.fingerling&&(A.fingerling.value=_,u<4&&(n.obj.renderOrder=1002+l),A.hatch.value=wr((u+.015)/.107),A.power.value+=x*(.058+.035*In(t*4.52+a))),A.youth&&(A.youth.value=1-sl((c-.23)/.77)),A.marking&&(A.marking.value=e.marking)}function Hh(n,e,t){let i=new Rn(1,1),s=32,r=new zn(new Float32Array(s*4),4);i.setAttribute("clutch",r);let o=new zs(i,new Ye({transparent:!0,depthWrite:!1,uniforms:{t:e,sun:t,shelf:{value:Ag()}},vertexShader:`
   attribute vec4 clutch;
   varying vec2 st; varying vec4 egg;
   void main(){st=uv*2.-1.;egg=clutch;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}
  `,fragmentShader:Cg}),s);o.frustumCulled=!1,o.visible=!1,o.renderOrder=994,n.add(o);let a=new Map,c=new ft,l=new B,u=null,h=[],d=[],p=1,g=!1,v=!1;function m(E,A){let w=u;u=E,h=[...u.young].sort((M,C)=>C.born-M.born||M.id-C.id),d=u.nests.map(M=>({...M}));for(let[M,C]of a)h.some(T=>T.id===M)||(n.remove(C.obj),C.obj.material.dispose(),a.delete(M));for(let M of h){if(!a.has(M.id)){let R=A.find(k=>k.id===M.mother),P=A.find(k=>k.id===M.father),L=(R.L+P.L)/2,U=Di({k:M.k,L,seed:M.marking,genes:M.genes,growing:!0},e,t);U.obj.visible=!1,a.set(M.id,U),n.add(U.obj)}let C=a.get(M.id);Qi(C,M,u.now);let T=w?.nests.some(R=>R.id===M.nest)&&u.now-M.born<18;(u.now-M.born>=18||C.start>e.value)&&(C.start=void 0),(T||C.start==null&&u.now-M.born<14)&&(C.start=e.value-(T?0:ki(0,u.now-M.born))),C.count=M.count||h.filter(R=>R.nest===M.nest).length,d.some(R=>R.id===M.nest)||d.push({...M,id:M.nest,laid:M.laid??M.born,hatch:M.born,count:C.count})}_()}function f(E,A){if(A!=null)return A-E.hatch;let w=a.get(1e3+2*(E.id-1))?.start;return w!=null?ki(0,e.value-w):u.now-E.hatch}function _(E){let A=0;g=!1;for(let w of d){let M=f(w,E);if(E==null&&M>=14)continue;g||=M>=0;let C=[1,4,5,7].includes(w.k),T=C?10:0,R=ki(119,(w.k===2?681:760)-w.y)+46;if(c.makeScale(140,R,1).setPosition(w.x,900-w.y+46-T-R*.5,158),o.setMatrixAt(A,c),r.setXYZW(A++,w.id,R,C?2:1,E==null?1-wr((M-7)/7):1),(E??u.now)<w.laid)continue;let P=M>=0?1:sl(((E??u.now)-w.laid)/(w.hatch-w.laid));for(let L=0;L<w.count;L++){let U=M-rl*L;if(U>=3.8)continue;let k=12.7+.58*In(L+w.id);c.makeRotationZ(-vp(L,w.count)*.021+.086*In(L*7.3+w.id)),c.scale(l.set(k*2,k*2.78,1)),c.setPosition(w.x+vp(L,w.count),900-w.y-Ig(L),317+L),o.setMatrixAt(A,c),r.setXYZW(A++,w.id+L,P,.25*L,ki(-1,U))}}o.count=A,o.visible=A>0,A&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}function x(E,A,w){if(!u)return;(w!=null||g||v)&&_(w),v=w!=null;let M=[2,6,12][p],C=A?.type==="young"?h.find(P=>P.id===A.id):null,T=C&&h.find(P=>P.nest===C.nest&&P.id===(C.id%2?C.id-1:C.id+1)),R=M-+!!C-+!!T;h.forEach(P=>{let L=a.get(P.id),U=w!=null?w-P.born:L.start!=null?ki(0,e.value-L.start):u.now-P.born,k=P===C||P===T,F=k||R>0;!k&&F&&R--,L.obj.visible=U>=rl*(P.id%2)&&F,(L.obj.visible||A?.type==="young"&&A.id===P.id)&&SS(L,P,E/15,u,w??u.now,U,L.count)})}function y(E){if(!(!E||!u))if(E.type==="young"){let A=a.get(E.id)?.obj;if(A)return{x:A.position.x,y:900-A.position.y,length:A.scale.x,visible:A.visible}}else return u.nests.find(A=>A.id===E.id)}function b(E,A,w){if(u){for(let M of h){let C=a.get(M.id).obj;if(C.visible&&Vh((E-C.position.x)/ki(w,.43*C.scale.x),(A+C.position.y-900)/ki(w,.22*C.scale.x))<1)return{type:"young",id:M.id}}for(let M of u.nests)if(u.now>=M.laid&&Vh(E-M.x,A-M.y+4)<ki(17,w))return{type:"nest",id:M.id}}}function S(){for(let E of a.values())n.remove(E.obj),E.obj.material.dispose();a.clear(),n.remove(o),o.dispose(),i.dispose(),o.material.dispose(),u=null,h=[],d=[]}return{update:m,position:y,hit:b,animate:x,dispose:S,setLevel(E){p=E},get count(){return il([2,6,12][p],h.length)}}}var TS=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0");function Ln(n,e,t,i){if(!n?.life)return null;let s=n.life,r=s.now;if(i){let v=i==="hunter";return{k:v?18:19,common:v?"\u84DD\u80CC\u91D1\u5C3E\u730E\u9C7C":"\u94F6\u9CDE\u5C0F\u9C7C\u7FA4",latin:"\u73CA\u745A\u6D45\u6E7E \xB7 \u6A21\u62DF\u79CD\u7FA4",code:v?"\u6355\u98DF\u8005":"\u9975\u9C7C\u7FA4",seed:v?.8:.4,now:r,stage:"\u7901\u95F4\u98DF\u7269\u7F51",young:!1}}let o=t?.type==="young"?s.young.find(v=>v.id===t.id):null,a=o||e;if(!a||t&&!o)return null;let c=a.k,l=o||s.fish[a.id],[u,h]=c>=9?Da[c-9]:It[c],d=l?.uid??a.id,p=o||s.archive?.find(v=>v.id===d),g;if(l){let{born:v,mature:m,elder:f,end:_,sex:x,generation:y,marking:b,genes:S}=l;g={born:v,mature:m,elder:f,end:_,sex:x,generation:y,marking:b,grown:p?.grown,genes:S?{...S}:void 0}}return{k:c,common:u,latin:h,code:TS(d),id:d,now:r,seed:l?.marking??a.seed,stage:l?qs(l,r):c===17?"\u5355\u4F53\u653E\u5927\u793A\u610F":"\u6D45\u6E7E\u5E38\u9A7B",young:!!p,profile:g}}function ol(n,e){let t=n.profile,i=n.young&&e==="early",s=n.young&&e==="adult",r=i?t.born:s?t.mature:n.now,o=new Date((r+28800)*1e3).toISOString().slice(0,10).replaceAll("-","."),a=i?"\u521D\u751F\u7559\u5F71":s?"\u6210\u5E74\u793A\u610F":n.stage,c=t?["\u7B2C "+t.generation+" \u4EE3",t.sex,a].join(" \xB7 "):a;return{moment:r,date:o,tag:c,stage:a}}function ES(n,e){let t=ds({value:1},8),i=e===18?[[0,0,49,.036]]:[[-35,19,13.3,-.06],[-5,26,11.1,.085],[19,14,13.7,.18],[-21,1,14.4,.07],[10,-8,12.6,.05],[-39,-18,10,.071],[-14,-24,12,.09],[36,-2,12.3,.12]];return i.forEach(([s,r,o,a],c)=>{t.coords.setXYZW(c,s,900-r,o,a),t.swim.setXYZW(c,.123,c*2.18+.49,e===18?1:0,.081)}),t.mesh.instanceCount=i.length,t.school.scale.setScalar(.01),n.add(t.school),{obj:t.school,ext:1.164}}function AS(n,e,t){let{k:i,profile:s,seed:r}=e,{moment:o}=ol(e,t),a={value:1.54},c={value:1},l=e.young?Bn(s,o):1,u={k:i,seed:r,L:1,genes:s?.genes,marking:r,growing:l<1},h=i<8?Di(u,a,c):i===8?_r(u,a,c):Mr(u,a,c,{value:1}),{obj:d}=h;if(h.pose(0,900,124,0,0,i===9?1.51:.21+.24*r,i===9?.56:i===10?1.21:0,.08),i<8){Qi(h,s,o);let f=d.material.uniforms;u.growing&&(f.fingerling.value=l),e.young&&(f.youth.value=Math.max(0,Math.min(1,(1-Si(s,o))/.77)))}else i===15?d.rotation.set(-.12,.11,-.24):i===10?d.rotation.set(1.4,.19,.056):i===9?d.rotation.set(.891,.083,.02):i===13?d.rotation.set(.28,-.16,.027):i===12&&d.rotation.set(.16,-.08,.019);d.position.set(0,0,0),d.scale.setScalar(1),n.add(d),d.updateMatrixWorld(),d.geometry.computeBoundingBox();let p=d.geometry.boundingBox.clone().applyMatrix4(d.matrixWorld),g=p.getCenter(new B),v=p.getSize(new B);d.position.sub(g);let m=Math.max(v.x,v.y)*1.18;return{obj:d,ext:m}}function Lg(n,e,t,i=1536){let s=Math.min(i,n.capabilities.maxTextureSize),r=new Xt,{obj:o,ext:a}=e.k>=18?ES(r,e.k):AS(r,e,t),c=new Mn(-a/2,a/2,a/2,-a/2,.01,10);c.position.z=4;let l=new on(s,s,{samples:0}),u=n.getRenderTarget(),h=n.getClearColor(new mt),d=n.getClearAlpha();try{let p=new Uint8Array(s*s*4);n.setRenderTarget(l),n.setClearColor(0,0),n.render(r,c),n.readRenderTargetPixels(l,0,0,s,s,p);let g=s,v=0,m=s,f=0;for(let b=0;b<s;b++)for(let S=0;S<s;S++){let E=(b*s+S)*4;p[E+3]<5||(g=Math.min(S,g),v=Math.max(S,v),m=Math.min(b,m),f=Math.max(b,f))}if(v<=g||f<=m)throw Error("No visible specimen");let _=v-g+7,x=f-m+7,y=new Uint8ClampedArray(_*x*4);for(let b=m;b<=f;b++){let S=4*(b*s+g);y.set(p.subarray(S,S+4*(_-6)),4*((f-b+3)*_+3))}return{rgba:y,w:_,h:x}}finally{r.remove(o),o.material.dispose(),e.k>=18&&o.geometry.dispose(),n.setRenderTarget(u),n.setClearColor(h,d),l.dispose()}}var{abs:Fg,PI:nC,sin:Xs,cos:Tp,exp:zg,atan2:yp,hypot:Og,max:Ep,min:Dg,sqrt:Gh,floor:CS}=Math;function Bg(n){return new Bs(n.map(e=>new B(...e)),!0,"centripetal")}var Vg=Bg([[.498,1.962,1.372],[-.516,2.061,1.416],[-.786,2.241,.412],[-.531,2.368,-1.321],[.474,2.554,-3.542],[1.088,2.265,-5.14],[.462,1.773,-6.756],[.904,1.304,-8.561],[1.447,1.424,-10.812],[.78,1.78,-11.466],[.421,1.268,-9.931],[1.161,1.687,-7.897],[1.089,2.081,-6.04],[.481,2.752,-4.551],[-.321,3.073,-2.11],[.472,2.736,-.295],[1.095,2.364,1.126]]),Hg=Bg([[.538,2.385,-.363],[-.47,2.496,-.876],[-.797,2.646,-1.553],[-.214,2.538,-2.432],[.385,2.531,-3.527],[.583,2.45,-4.885],[.826,2.016,-6.177],[.817,1.375,-7.536],[1.085,1.228,-9.454],[.971,1.683,-11.04],[.368,1.458,-10.79],[.696,1.38,-9.18],[.811,1.567,-7.335],[.618,2.143,-5.085],[.031,2.569,-3.137],[.752,2.648,-1.952],[1.102,2.632,-1.188]]),kg=35.36,Wh=n=>n/kg-CS(n/kg),bp=new B,ao=new B,co=new B,_p=new B;function Ui(n,e=new B){let t=Wh(n);return Vg.getPoint(t,e)}function Gg(n){return{p:new B,a:0,pitch:0,beat:0,l:n<0?.369:.083+.035*(.5+.5*Xs(n*147.72)),effort:0}}var Wg=(n,e,t)=>Wh(n-2.18*e+.117*Xs(3*t+n));function Mp(n,e,t,i,s){let r=e*2.39996,o=e%2?1:-1,a=(e+.5)/t-.5,c=Gh(1-3.71*a*a)*Gh(.08+.92*(.5+.5*Xs(e*7.93))),l=Wg(n,a,r);Hg.getPoint(l,i);let h=1-.618*nt(5.4,7.82,-i.z),d=.386*Tp(r)+.163*Xs(1.73*n+r);i.x+=h*(d*c+.118*Xs(.92*n+r)*a),i.y+=h*.352*Xs(r)*c+.054*Xs(1.391*n+r+.086*e),i.z+=.149*Tp(r+.964*n);let p=i.x-s.x,g=i.y-s.y,v=i.z-s.z,m=zg(-1.47*(p*p+g*g+v*v)),f=.66*m*h,_=Xs(r+.148*e);i.x+=f*(d+.311*p+.213*o),i.y+=f*(.516*_+.332*g),i.z+=.376*m*v;let x=Wh(n)*Vg.points.length,y=nt(10.6,11.42,x)*(1-nt(14.6,15.8,x)),b=nt(.82,.18,Og(i.x-s.x,i.z-s.z)),S=.165+.054*Fg(_)+.032*c,E=_<0?Dg(-S,i.y-s.y):Ep(S,i.y-s.y),A=Dg(-S,i.y-s.y);return i.y=St(i.y,s.y+St(E,A,y),b),m}function qg(n,e,t,i=Gg(e)){let s=e<0?.093:.106,r=0;e<0?(Ui(n,i.p),Ui(n-s,ao),Ui(n+s,co),r=Qe(ao.distanceTo(co)/(s*2)*.66)):(Mp(n-s,e,t,ao,Ui(n-s,_p)),Mp(n+s,e,t,co,Ui(n+s,_p)),r=Mp(n,e,t,i.p,Ui(n,_p)));let o=co.x-ao.x,a=co.z-ao.z;if(e>=0){Hg.getTangent(Wg(n,(e+.5)/t-.5,e*2.39996),bp);let c=.421*s;i.a=yp(a+bp.z*c,o+bp.x*c)}else i.a=yp(a,o);return i.pitch=Qe(yp(co.y-ao.y,Og(o,a)),-.88,.88),i.beat=n*(e<0?8.19:13.62)+e*1.51+.67*Xs(3.092*n+1.197*e),i.effort=r,i}var al=new B,wp=new B,Ug=new B,Sp=new B;function RS(n,e){let t=e.length;for(let i=0;i<t;i++)qg(n,i,t,e[i]);Ui(n,Ug),Sp.copy(Ui(n+.054,co)).sub(Ui(n-.054,ao)).normalize();for(let i=0;i<4;i++){let s=i>=2;for(let r=0;r<t;r++){let o=e[r];for(let u=0;u<r;u++){let h=e[u],d=(s?.184:.326)*(o.l+h.l),p=o.p.x-h.p.x;if(Fg(p)>d)continue;let g=o.p.y-h.p.y,v=o.p.z-h.p.z,m=p*p+g*g+v*v;if(m>=d*d)continue;let f=s?1e-12:.43*d*d,_=(s?.508:.34)*(d/Gh(Ep(f,m))-1);wp.set(_*p,_*g,_*v),o.p.add(wp),h.p.sub(wp)}al.subVectors(o.p,Ug);let a=Qe(al.dot(Sp),-.151,.19);al.addScaledVector(Sp,-a);let c=.117+.021*Tp(ot*a/.52),l=al.lengthSq();l<c*c&&o.p.addScaledVector(al,c/Gh(Ep(1e-6,l))-1)}}return e}function Ng(n,e){let t=n?.k===18,i=new zn(new Float32Array(e),1),s=ds({value:1},e,t?2:1,i),{school:r,mesh:o,uniforms:a,coords:c,swim:l}=s,u=Array.from({length:e},(h,d)=>Gg(t?-1:d));return o.instanceCount=e,r.renderOrder=1,{item:n,members:u,school:r,animate(h){a.time.value=h,a.gape.value=t?.83*zg(-(((Wh(h)*17-4.022)*8.1)**2)):0,t?qg(h,-1,1,u[0]):RS(h,u);for(let d=0;d<e;d++){let{p,l:g,a:v,pitch:m,beat:f,effort:_}=u[d];c.setXYZW(d,p.x,p.y,g,m),l.setXYZW(d,v,f,t?1:0,_),i.setX(d,p.z)}i.needsUpdate=c.needsUpdate=l.needsUpdate=!0},dispose(){r.removeFromParent(),r.material.dispose(),o.dispose()}}}function Xg(n,e){let t=Math.round((e?33:66)*(.618+Qe(n.web?.forage??.61))),i=new rn,s=[Ng(Ln(n,null,null,"hunter"),1),Ng(Ln(n,null,null,"school"),t)];for(let r of s)i.add(r.school);return{group:i,pair:s,animate(r){for(let o of s)o.animate(r)},dispose(){for(let r of s)r.dispose();i.removeFromParent()}}}var{abs:lo,cos:Sr,sin:Dn,hypot:Zg,sqrt:PS,min:IS,max:LS,pow:jg,exp:cC,PI:DS}=Math,Ap=[[-3.59,.254,1.64,1.93,.798,1.632],[-4.271,.932,1.331,1.715,1.12,1.265],[-3.41,.365,3.63,1.44,.52,1.52],[-2.227,.166,2.39,.811,.356,.887],[-4.08,-.04,-.565,1.62,1.21,1.207],[3.63,.517,1.03,1.814,.908,1.714],[2.499,.276,1.967,1.02,.478,.876],[4.194,1.232,.26,1.17,1.12,1.263],[3.871,.26,3.52,1.912,.68,1.743],[2.43,.092,-.298,.873,.612,1.179],[4.78,.66,-1.492,1.866,1.19,1.882],[-3.325,.49,-3.677,1.94,1.129,1.675],[-2.465,.152,-2.56,1.464,.66,.924],[-3.651,1.04,-5.22,1.004,1.77,1.361],[-5.221,1.123,-3.58,1.43,2.39,2.13],[-2.033,.096,-4.26,1.81,.427,1.054],[2.42,.434,-3.51,1.12,.92,1.19],[4.246,.12,-3.497,2.163,1.61,1.026],[3.665,.783,-5.002,1.564,1.335,1.479],[6.841,.743,-4.892,1.633,1.612,1.521],[-5.4,.61,5.61,1.921,1.735,1.48],[-4.559,.297,8.318,2.242,1.283,2.481],[4.434,.545,7.57,2.184,1.848,1.864],[-1.847,.318,-8.916,1.891,1.14,2.761],[3.515,.564,-9.114,2.121,1.43,2.686],[-2.11,1.683,-8.832,1.629,1.495,1.92],[3.944,2.261,-9.231,1.653,1.824,2.14],[-1.169,3.012,-9.03,1.913,1.3,1.968],[3.013,3.487,-9.381,1.716,1.42,1.71],[.844,3.871,-9.46,2.474,1.116,1.722],[-1.573,4.12,-9.327,1.439,.736,1.339],[-4.61,.812,-8.228,1.917,2.138,1.58],[5.145,.211,-11.86,2.272,1.813,1.91],[1.167,.241,-12.886,1.07,.774,.982],[-4.767,1.033,-14.112,2.87,2.38,2.82],[9.44,.412,.841,1.787,1.613,1.972],[8.522,.629,-7.251,2.614,1.241,1.739],[7.613,-.181,-1.913,2.686,.734,1.838]];function kS(n,e){return e*.144+.021*Dn(3*n+2.361*e)+.038*Dn(n*1.63-e)+.006*Dn(e*4.1-6.4*n)}function za(n,e){let t=Dn(27*ot*kS(n,e));return-.049+.101*Dn(n*.76+e*.318)+.051*Dn(1.317*e-1.123*n)+.114*(wa(.4*n,2,.4*e)-.42)+.013*t+.17*nt(5,12,Zg(n,e))}var Yg=[8554629,9797224,7629159,8614508,8945024,9075815];function cl(n,e,t,i){let[s,r,o,a,c,l,u]=e,h=t()*38.6,d=u??Yg[Math.floor(t()*Yg.length)],p=.42+t()*.326,g=(t()-.5)*.61,v=(t()-.5)*.313,m=st(13272686,11115388,t()),f=LS(4,Math.round(i*1.54));n.grid(N1,d,i,f,(_,x)=>{let y=DS*(_-.5),b=ot*x,S=Dn(y),E=Sr(y)*Sr(b),A=Sr(y)*Dn(b),w=1/(.001+jg(lo(E)**(2/p)+lo(S)**(2/p)+lo(A)**(2/p),p*.5)),M=wa(1.77*E+h,1.77*S,1.77*A)-.5,C=wa(4.07*E,3.27*S+h,4.4*A)-.5,T=wa(8.79*E,7*S,8.9*A+h)-.5,R=.96*w+.389*M+.214*C+.129*T,P=R*E,L=(S*R+.027*Dn(13*S+3*C))*.95,U=R*A,k=st(d,m,.14+.34*L+.43*C);return[s+a*(P*Sr(g)-U*Dn(g)+L*v),r+c*L,o+l*(P*Dn(g)+U*Sr(g)),.77+.19*S+.24*M+.22*T,0,k,h*.121]},!0,!0)}function $g(n){let e=fs(741901),t=new Mi;t.grid(sp,14993303,152,176,(i,s)=>{let r=(l,u)=>l*(u+1.7*l*l),o=r(2*i-1,8.67)+.079*Dn(32*s),a=r(2*s-1,10.111)-1.183,c=za(o,a);return[o,c,a,1,0,st(13350024,16773068,.36+.346*wa(o,2.6,a)+c*.44)]},!1),t.grid(sp,13877149,64,64,(i,s)=>{let r=65*(i-.5),o=65*(s-.5),a=Math.max(lo(r)/10,lo(o+1.183)/11.5);return[r,-.411+.315*nt(.81,.99,a)+.42*nt(1,1.25,a)+.21*Dn(r*.82)*Sr(o*.62)*nt(.96,1.7,a),o]},!1),n(t);for(let i=0;i<Ap.length;i+=3){let s=new Mi;for(let r=i;r<IS(i+3,Ap.length);r++){let o=Ap[r],[a,c,l,u,h,d]=o,p=Math.max(.5,1-.041*(Zg(a,l)-4));cl(s,o,e,Math.round(21*p));let g=5+Math.floor(5*e());for(let v=0;v<g;v++){let m=ot*e(),f=.114+e()*.25,_=e()*1.71-.871,x=.891*PS(1-_*_);cl(s,[a+x*u*Sr(m),c+h*_,l+x*d*Dn(m),f*u,(.55+e()*.61)*f*h,d*f],e,Math.round(p*9))}}n(s)}for(let i=0;i<12;i++){let s=new Mi;for(let r=0;r<15;r++){let o=ot*(i+e())/12,a=10.4+e()*13.1+4.7*lo(Dn(o)),c=1+e()*2.97,l=1.34+3.61*e(),u=a*Sr(o),h=a*Dn(o);cl(s,[u,.037,h,c,l,c*(.67+e()*.54)],e,8),r%2===0&&cl(s,[u+c*.34,l*.76,h-c*.235,c*.75,.714+e()*.67,c*.69],e,6)}n(s)}for(let i=0;i<6;i++){let s=new Mi;for(let r=0;r<142;r++){let o=e()*7.6-3.577,a=i*2.9-9.76+e()*2.93,c=1-nt(.11,2.1,lo(o-.32*Dn(a*.85)));if(e()<c*.43)continue;let l=(.01+.196*jg(e(),3))*(1-.91*c);cl(s,[o,za(o,a),a,l,l*(.4+e()*.47),l*(.77+e()*.27),st(7626841,16377805,e())],e,l>.11?5:3)}n(s)}}var{sin:Dt,cos:ii,atan2:qh,hypot:Jg,sqrt:Kg,max:Xh,min:US,PI:Cp}=Math,Qg=[[-1.267,.437,1.887],[1.449,.718,-.078],[-1.233,.381,3.294],[1.429,.527,-2.203],[1.659,.671,1.042],[-1.513,.387,.915],[-1.139,.758,-1.698],[1.646,.451,-1.744],[1.452,.653,2.381]];function Yh(n,e){let t=Qg[n===2&&e>=8?8:n]||Qg[2];return[t[0],t[1],t[2]]}function ex(n,e,t,i){let[s,r,o]=Yh(n.k,n.mother),a=Math.sign(s),c=n.marking*ot,l=n.id%2,u=l===0?-1:1,h=Qe((t-n.born)/Xh(1,n.mature-n.born)),d=.129+.113*h,p=.086+.077*h,g=[.189,.225,.117,.256,.194,.088,.081,.106][n.k]||.121,v=n.nest*2.39996+n.k*.617,m=Xh(0,t-n.born-1.18*l),f=nt(0,6.17,m),_=nt(0,2.23,m),x=.989+.131*Dt(v);function y(M,C){let T=M*x+v,R=T+.179*Dt(T*3.79)+.027*Dt(8.21*T),P=u*d*Dt(R),L=u*p*ii(R)+.079+.368*h,U=.133+.131*h+.027*ii(1.29*T)+u*.054+l*g*h,k=f*P+(1-f)*u*.056,F=L*f;return C.set(s+.51*k-a*.86*F,r+_*U,o+a*.86*k+.51*F)}y(e,i.p);let b=y(e-.047,NS),S=y(e+.047,FS),E=S.x-b.x,A=S.y-b.y,w=S.z-b.z;return i.speed=Jg(E,A,w)/.094,i.a=f>0?qh(w,E):qh(a*.86*u,.51*u),i.pitch=Qe(qh(A,Jg(E,w)),-.53,.53)+.531*(1-_),i.beat=e*(10.13+Dt(c)-2.62*h)+c+1.17*Dt(e*2.592+c),i.bank=.263*Dt(e*x+c),i.effort=Qe(.241+.711*i.speed+.126*Dt(3.076*e+c),.12,.91),i}var NS=new B,FS=new B,zS=`
 attribute vec3 pigment;
 attribute vec4 tag;
 uniform float tide,phase;
 varying vec3 N,P,R,ink;
 varying vec4 marks;
 void main(){
  vec3 p=position;
  int part=int(tag.x+.5);
  float tick=tide*6.2+phase;
  // A brief, local twitch that dies out toward the shoulder.
  if(part==2||part==3){
   float follow=tag.y;
   float twitch=pow(max(.0,sin(1.714*tide+phase)),9.);
   p.z+=follow*follow*(.041+.153*twitch)*sin(tide*4.27-9.73*follow+phase);
   p.xy+=follow*follow*(.042*twitch)*vec2(cos(tick),sin(tick*.81));
  }
  if(part==4)p.y+=.008*sin(tick);
  if(part==8)p.x+=tag.y*tag.y*.01*sin(2.451*tide+phase+1.56*p.y);
  marks=tag;ink=pigment;P=position;
  vec4 ray=modelViewMatrix*vec4(p,1.);
  R=-ray.xyz;N=normalMatrix*normal;
  gl_Position=projectionMatrix*ray;
 }`,OS=`
 varying vec3 N,P,R,ink;
 varying vec4 marks;
 uniform float phase,tide,progress;
 float bits(vec3 v){
  vec3 q=fract(v*vec3(.103,.117,.139));
  q+=dot(q,q.yzx+33.79);
  return fract((q.x+q.y)*q.z);
 }
 float dotted(vec3 v){
  vec3 f=fract(v)-.5;
  float e=bits(floor(v));
  return (1.-smoothstep(.087,.246,length(f+vec3(e-.5)*.43)))*e;
 }
 void main(){
  int id=int(marks.x+.5);
  float t=marks.y,v=marks.z,q=marks.w;
  vec3 ray=normalize(R);
  vec3 n=N*inversesqrt(max(.000000000001,dot(N,N)));
  if(dot(ray,n)<0.)n=-n;
  float face=min(1.,dot(ray,n));
  vec3 light=normalize(vec3(-.42,.84,.52));
  float fill=max(.0,dot(n,light));
  float rim=pow(max(.0,1.-face),2.28);
  float wet=max(.0,dot(n,normalize(light+ray)));
  float glare=.31*pow(wet,19.)+.79*pow(wet,161.);
  float spark=pow(max(0.,dot(n,normalize(ray+vec3(.76,-.43,.033)))),91.);
  float pulse=sin(6.2*tide+phase);
  float fleck=bits(floor(371.*P));
  vec3 c=ink;
  if(id==0){
   // A stippled yolk with lipid inclusions suspended at unequal depths.
   float flecks=dotted(P*8.7)+.61*dotted(P*15.);
   float marble=.5+.5*sin(97.*P.y+4.8*sin(7.*P.x+phase)+7.2*P.z);
   c=mix(vec3(.946,.366,.046),vec3(1.,.899,.366),.49+.37*n.y+.097*marble);
   c+=flecks*vec3(.22,.35,.283)+vec3(.21,.184,.07)*rim+.046*(fleck-.56);
   c*=.742+.236*fill;
   c+=.83*glare+.26*spark;
  }else if(id==1){
   c=mix(ink,vec3(1.,.925,.718),.49*rim+.156*fill);
   c*=.716+.228*fill;
   c+=.491*glare+.26*spark;
  }else if(id==2||id==3){
   float line=1.-smoothstep(.002,.021,abs(v-.751));
   float spine=1.-smoothstep(.006,.052,abs(v-.521));
   float muscle=t*29.+.3*sin(v*6.283);
   float stria=.5+.5*sin(6.283*muscle);
   float marks1=1.-smoothstep(.15,.35,abs(fract(t*15.+.5)-.5));
   c=mix(ink,vec3(.966,.794,.549),.61*spine+.31*(1.-t));
   c*=.67+.241*fill+.078*stria+.066*fleck;
   c+=vec3(.39,.387,.334)*line;
   c+=.227*rim+.32*glare;
   c*=1.-.481*marks1*smoothstep(.72,.98,v);
  }else if(id==4){
   c=vec3(.87,.33,.213)*(.731+.17*pulse)+.136*glare;
  }else if(id==5){
   float eye=cos(58.*v)+cos(86.*v+phase)*.389;
   c=ink*(.617+.198*eye+.186*fleck+.19*fill);
   c+=.864*glare+.4*rim;
  }else if(id==6){
   c=vec3(.006,.031,.057)+vec3(.092,.269,.341)*rim;
   c+=1.59*glare+.661*spark;
  }else if(id==7){
   // A coralline ledge, warm at the edge and darker in the recesses.
   vec3 pos=P*163.;
   float grain=bits(floor(pos*5.2));
   float crust=.5+.5*sin(1.61*pos.x+2.1*sin(pos.z*.83)+sin(pos.y*2.18));
   float cut=sin(62.*v+3.4*cos(17.*t)+1.7*crust);
   float pore=dotted(pos*.84);
   float mottled=.81+.123*crust+.151*(grain-.29)+.068*cut-.491*pore;
   c*=mottled*(.481+.347*fill+.17*t);
   c+=.083*rim+.034*glare;
  }else{
   c=ink*(.64+.392*fill)+.096*rim+.168*glare;
  }
  if(id<7){
   float band=sin(P.x*4.17+1.51*tide+1.93*P.z)+.671*cos(P.y*5.17-.821*tide);
   c+=vec3(.172,.175,.113)*pow(1.-min(1.,abs(band)),7.);
   c=mix(c,vec3(.693,.906,.913),.034);
  }
  gl_FragColor=vec4(c,1.);
 }`,BS=`
 varying vec3 N,P,R;
 void main(){
  P=position;
  vec4 v=modelViewMatrix*vec4(position,1.);
  R=-v.xyz;
  N=normalMatrix*normal;
  gl_Position=projectionMatrix*v;
 }`,VS=`
 uniform float phase,tide,progress;
 varying vec3 N,P,R;
 void main(){
  vec3 n=normalize(N),r=normalize(R);
  float f=clamp(dot(n,r),0.,1.);
  float edge=pow(1.-f,2.34);
  float glass=pow(1.-f,7.7);
  float t=tide*.414+phase;
  vec3 v=reflect(-r,n);
  float broken=sin(v.x*26.+v.y*6.921+1.89*cos(7.2*v.z+.691*t));
  float glint=pow(max(.0,dot(v,normalize(vec3(-.411,.64,.621)))),29.);
  float flash=pow(max(.0,dot(v,normalize(vec3(-.477,.595,.64)))),164.);
  float returnLight=pow(max(.0,dot(v,normalize(vec3(.86,-.493,-.417)))),25.);
  float band=smoothstep(.411,.595,v.y)*(1.-smoothstep(.717,.841,v.y));
  float grain=.5+.5*sin(43.71*P.y+2.*cos(7.63*P.x+t));
  vec3 c=mix(vec3(1.,.691,.314),vec3(.282,.674,.768),smoothstep(.114,.856,progress));
  c=mix(c,vec3(.908,.966,.994),edge*.861+.532*band);
  c+=.216*glass+vec3(1.)*(glint+flash)+.251*returnLight;
  float a=.134+.319*edge+.43*glass+.067*grain*edge;
  a+=glint*.51+flash+.271*returnLight+band*(.079+.043*broken);
  gl_FragColor=vec4(c,min(.932,a));
 }`;function Oa(n,e,t,i,s,r,o,a,c,l,u=1){let h=Xh(4,Math.round(i*u));n.grid(e,t,h,2*h,(d,p)=>{let g=Cp*d,v=ot*p;return[s+a*Dt(g)*ii(v),r+c*ii(g),o+l*Dt(g)*Dt(v),d,p]},!0,!0)}function HS(n,e,t){let i=new Mi,s=t?.735:1,r=nt(.124,.981,n),o=.754-.313*r,a=-.046-.066*r;Oa(i,0,16757309,24,0,a,-.021,o,o*.884,o,s);for(let c=0;c<18;c++){let l=c*2.39996+e,u=1-2*(c+.5)/18,h=Kg(1-u*u),d=.021+.026*(1+Dt(c*1.846+e));Oa(i,1,c%3?16755767:16777125,5,o*.93*h*Dt(l),a+.85*o*u,-.021+.93*o*h*ii(l),d,d,d,s)}if(r>.003){let c=1.237+.037*ii(e),l=.839+3.144*r,u=.681-.071*r,h=u*ii(c),d=u*Dt(c),p=.109+.143*r,g=st(16503941,8764364,r);i.grid(2,g,t?38:71,t?11:17,(x,y)=>{let b=c+x*l,S=ot*y,E=.002+p*(.684-.591*x)*Kg(1-x*x),A=u+E*ii(S)-.091*x*(1-r);return[A*ii(b),A*Dt(b),.054+.61*x**3*.183+E*.87*Dt(S),x,y]}),i.grid(3,15917246,t?27:53,3,(x,y)=>{let b=.226+.761*x,S=c+l*b,E=u+(.033+.096*r*y)*Dt(Cp*x)**.77;return[E*ii(S),E*Dt(S),.054+.109*b**3,b,y]},!1),Oa(i,2,st(15181399,10406869,r),15,h,d,.054,1.13*p,p,.97*p,s);let v=p*(.175+.426*nt(.314,.86,n)),m=nt(.251,.813,n),f=st(15252603,15967047,m),_=st(12219956,1058106,m);for(let x of[-1,1]){let y=h+.319*p,b=d+.09*p,S=.054+x*p*.858;Oa(i,5,f,12,y,b,S,v,v,.534*v,s),Oa(i,m>.379?6:5,_,11,y+.037*v,b,S+x*.248*v,.717*v,.717*v,.512*v,s)}n>.456&&Oa(i,4,16405580,7,h-p*.996,d-.65*p,.137,.052,.032,.033,s)}return i.build()}function GS(n,e,t,i){let[s,r,o]=e,a=za(s,o)-.157,c=r-a,l=Math.sign(s),u=i?19:31,h=i?29:48;n.grid(7,11692115,u,h,(d,p)=>{let g=ot*p,v=ii(g+t),m=Dt(7*g+4*d)+.74*Dt(13*g-4.21*d),f=.914,_=nt(.631,f,d),x=.098+.052*(1-_)*Dt(6.037*d+.733),y=.114*nt(.738,f,d),b=1-nt(f,1,d),S=(x+y)*b*(1+.083*m+.096*v),E=l*(.071+.222*c)*Dt((1-d)*1.897)*(1-_),A=-(.018+.091*c)*(1-d),w=a+(c-.046)*US(1,d/f)-.0095*(1-_)+.0061*b*m,M=.23+.16*ii(24*d+4*v+t),C=st(11690834,6460276,M),T=st(C,16037237,nt(.81,f,d)*b);return[s+S*ii(g)+E,w,o+.831*S*Dt(g)+A,d,p,T]});for(let d=0;d<21;d++){let p=d*2.39996+t,g=.013+.027*(1+Dt(t+d*3.4)),v=.137+.026*Dt(t+d*6.13),m=st(9127226,4498834,.54+.43*Dt(d*13.216)),f=ii(p),_=Dt(p);n.tube(8,m,5,5,x=>{let y=.0053*(1-.881*x*x),b=v+.037*x+.004*Dt(x*4.36+d);return[s+b*f,r-.071+x*g,o+.871*b*_,y]},(x,y)=>[x,y,st(m,15711605,x*x)])}}function tx(n,e){let t=new rn,i=[],s=new Hc(1,e?32:56,e?21:36),r=new Set,o=new Set([s]),a={value:0};function c(h,d,p=!1){let g=new Ye({vertexShader:p?BS:zS,fragmentShader:p?VS:OS,transparent:p,side:p?$i:vt,depthWrite:!0,uniforms:{tide:a,phase:{value:h},progress:{value:d}}});return r.add(g),g}let l=new Map;function u(h,d){let p=h===2&&d>=8?8:h;return l.has(p)||l.set(p,Yh(h,d)),l.get(p)}for(let h of n.nests){if(h.laid>n.now||h.hatch<=n.now)continue;let[d,p,g]=u(h.k,h.mother),v=Math.sign(d),m=Qe((n.now-h.laid)/Xh(1,h.hatch-h.laid));for(let f=0;f<h.count;f++){let _=.619*h.id+2.39996*f,x=new tt(s,c(_,m,!0)),y=(f-(h.count-1)*.5)*.112;x.position.set(d+.51*y,p,g+.86*v*y),x.rotation.y=qh(-v*.86,.51)+(f?Cp:0),x.rotation.z=.113*Dt(_),x.scale.set(.047,.053,.047),x.renderOrder=2;let b=HS(m,_,e);o.add(b),x.add(new tt(b,c(_,m))),t.add(x),i.push({obj:x,nest:h})}}for(let h of n.young)u(h.k,h.mother);if(l.size){let h=new Mi;for(let[p,g]of l)GS(h,g,p*2.39996,e);let d=h.build();o.add(d),t.add(new tt(d,c(1,0)))}return{group:t,eggs:i,animate(h){a.value=h},dispose(){t.removeFromParent(),t.clear();for(let h of r)h.dispose();for(let h of o)h.dispose()}}}var{PI:gC,min:xC,max:vC,sqrt:yC,hypot:nx,sin:En,cos:Tr,atan2:Zh}=Math,WS=[[28.32,[[-.825,1.982,1.331],[-.879,1.91,2.596],[-.378,1.47,3.324],[.148,1.325,2.799],[-.086,1.792,1.068],[-.601,1.471,-.343],[-1.352,1.358,-.675],[-1.121,1.732,.211]]],[35.03,[[1.051,1.688,3.507],[.094,1.534,3.46],[-.641,1.991,2.546],[-.413,2.164,.253],[.324,1.815,-1.411],[1.229,1.671,-1.526],[1.23,1.493,-.128],[.923,1.464,1.371],[1.382,1.556,2.807]]],[11.28,[[1.598,1.332,2.254],[1.318,1.272,1.895],[1.476,1.391,1.611],[1.791,1.521,1.744],[1.938,1.497,2.016],[1.864,1.367,2.256]]],[42.842,[[-.757,1.319,2.494],[.371,1.532,2.678],[.81,1.988,1.822],[.513,2.217,-.14],[-.033,2.486,-1.992],[-.826,2.298,-2.937],[-1.248,1.984,-2.63],[-1.449,1.62,-.847],[-.788,1.23,1.459]]],[34.673,[[-.243,.934,.462],[-.972,1.117,.156],[-1.322,1.207,-.71],[-.63,1.022,-1.849],[.447,1.163,-1.813],[1.143,1.388,-1.52],[1.163,1.169,-.191],[1.146,1.204,.807],[.48,1.13,1.321]]],[23.78,[[1.267,2.067,-.811],[.516,1.997,-.409],[.059,1.657,-1.781],[.403,1.533,-2.517],[.903,1.963,-3.043],[1.053,2.296,-2.743],[1.164,2.388,-1.927]]],[29.825,[[-.856,1.615,-2.048],[-.637,1.761,-1.38],[.137,1.938,-1.183],[.521,1.743,-2.117],[-.027,1.923,-3.542],[-.463,2.057,-4.081],[-.79,2.123,-3.504],[-.757,1.936,-2.669]]],[54.82,[[1.312,2.683,1.568],[.321,2.814,1.917],[-1.23,3.23,.341],[-.982,3.592,-3.211],[-.38,3.612,-5.31],[1.61,3.392,-5.917],[1.754,3.361,-2.816],[1.994,3.061,.584]]],[89.92,[[2.359,2.774,2.87],[2.231,3.417,3.651],[2.014,3.834,3.88],[2.211,4.281,3.139],[2.461,4.026,2.211],[2.882,3.662,2.181],[2.841,3.046,2.579]]],[74.63,[[-1.374,2.644,2.452],[.642,2.68,2.586],[1.682,3.274,1.857],[1.253,3.531,-.945],[-.062,3.352,-3.356],[-.901,3.539,-4.833],[-.389,4.369,-5.744],[1.885,5.211,-4.63],[2.126,6.217,-2.144],[.266,6.406,-1.161],[-2.13,5.582,.052],[-3.452,4.051,2.573],[-2.947,3.211,3.133]]],[60.4,[[.302,.411,1.807],[-.287,.447,.751],[-.322,.487,-1.811],[.177,.698,-4.021],[.304,.787,-5.463],[.847,.696,-5.647],[.636,.519,-4.119],[.488,.613,-1.172],[.874,.539,1.373],[.716,.413,2.034]]],[11.75,[[-1.641,1.116,-1.812],[-1.76,1.222,-1.792],[-1.768,1.218,-1.818],[-1.714,1.124,-1.835]]],[33.1,[[1.127,.318,3.938],[.877,.29,3.723],[.772,.314,3.48],[.977,.34,3.202],[1.233,.346,3.266],[1.39,.39,3.716]]],[13.45,[[-1.149,.503,2.592],[-1.121,.459,2.361],[-1.106,.449,2.172],[-1.056,.35,2.26],[-1.08,.378,2.555]]],[109.48,[[-.774,.04,3.31],[-.996,.077,3.131],[-.883,.046,2.877],[-.613,.051,3.054]]],[831.44,[[-.494,.082,1.276],[-.532,.085,1.454],[-.319,.089,1.576],[-.227,.065,1.325]]],[9.441,[[-1.321,.89,3.123],[-1.019,.98,2.952],[-1.087,1.081,2.579],[-1.272,.967,2.594],[-1.413,.837,2.878]]]],ix=WS.map(([n,e])=>{let t=new Bs(e.map(i=>new B(...i)),!0);return t.arcLengthDivisions=324,{seconds:n,curve:t}});function sx(n,e){let t=e===9?7:e===2?5:e<5?6:9;return n+(.332*Tr(n*ot*t)-.332+.099*En(n*ot*2*t))/(ot*t)}var qS=[[0,.196,.675],[0,.524],[0,.492,.041,.372,.694],[0,.648],[0,.356]],rx=(n,e)=>qS[n]?.[e]??(n>=5&&n<=7?e*.034:0);function Rp(n,e,t,i=new B){let s=n===2&&e>=2?16:n,{curve:r,seconds:o}=ix[s],a=n>=5&&n<=7,c=rx(n,e),l=t/o+c,u=sx(l,n);r.getPointAt(u-Math.floor(u),i);let h=e*2.39996+n;if(a){let d=.191*Tr(h*2.58)+.106*En(1.04*t+h);i.x+=.292*Tr(h)+.146*En(.798*t+h),i.y+=d,i.z+=.34*En(h)+.067*Tr(1.4*t+h)}else if(n<8){let d=n===2?e>=2?.027:.038:.091;i.x+=d*En(h*2.19)*En(.891*t+e),i.z+=d*Tr(h*1.329)*Tr(.746*t+h),i.y+=d*(En(.86*t+h)+.333*Tr(2.8*t-h))}else n===8?i.y+=.063*En(2.68*t+.71):n===13&&(i.y+=.023*Tr(1.84*t));return n===15&&e&&i.add(new B(.964,0,-4.592)),(n===12||n===14||n===15)&&(i.y=za(i.x,i.z)+(n===12?.129:n===14?.058:.031)),i}var ll=()=>({p:new B,a:0,pitch:0,bank:0,beat:0,effort:0,speed:0}),XS=[5.59,5.248,8.211,4.892,6.248,9.46,10.21,7.98,2.68,2.41,2.84,19.13,1.722,4.861,3.04,.411],Pp=new B,Ba=new B,Va=new B;function ts(n,e,t,i,s=ll()){let r=Rp(n,e,t,s.p),o=n===2?.151:n===9?.49:n===10?.418:n===14||n===15?2.56:.284;Rp(n,e,t+o,Ba),Rp(n,e,t-o,Va);let a=Ba.x-Va.x,c=Ba.y-Va.y,l=Ba.z-Va.z,u=r.x-Va.x,h=r.z-Va.z,d=Ba.x-r.x,p=Ba.z-r.z,g=Zh(u*p-h*d,u*d+h*p),v=nx(a,c,l)/(2*o),m=t*(n===9?.941:1.854)+1.6*e+.741*n;if(s.a=Zh(l,a),n<8){let f=ix[n===2&&e>=2?16:n],_=t/f.seconds+rx(n,e),x=sx(_,n);f.curve.getTangentAt(x-Math.floor(x),Pp);let y=n>=5?.194:n===2?.137:.099;s.a=Zh(l+y*o*2*Pp.z,a+y*o*2*Pp.x)}if(s.speed=v,s.pitch=Qe(Zh(c,nx(a,l))*.819,-.58,.58),s.bank=Math.tanh(g/(o*2.68)),s.beat=t*XS[n]+e*1.241+.278*En(m)+.072*En(2.53*m),s.effort=Qe(.22+.234*v/i+.115*En(m),.108,1.342),n===9){let f=3.19*ot*t/9.917;s.beat=2.84*t+.871*En(f)+.248*En(f*2),s.bank*=.51}else n===10?s.bank*=.52:n===11?(s.a=-.193+.318*En(m*.361),s.pitch=.064*En(m*.476)):n===12?(s.a=1.014+.243*En(m*.178),s.pitch=0,s.bank=.21):n===13?(s.a=.42+.44*En(m*.628),s.pitch=.061+.141*En(m*.738),s.bank=0):n>=14&&(s.pitch=0,s.bank=0);return s}var{sin:ul,cos:hl,floor:Ip,sqrt:Dp,abs:ho,max:Lp,min:YS}=Math,fl=7,Er=6*fl,kp=11,Up=kp*2+3,dl=Er+Up*2+1;function ZS(n,e){let{k:t,idx:i,length:s}=n,r=new Float64Array(dl*3),o=[],a=ll(),c=t===3?.219:t===0||t===4?.197:t===1||t===2?.194:.127,l=t===9?[[0,0,0,.311],[.392,.047,0,.149],[.172,-.038,-.392,.218],[.172,-.038,.392,.218]]:t===8?[[0,0,0,.442],[0,-.461,0,.264]]:[[.041,0,0,c],[-.213,0,0,c*.742],[.273,0,0,.827*c],[-.41,0,0,.081]];t<5&&l.push([.027,t===3?.232:.158,0,.113],[.03,-.16,0,.084]);for(let u=0;u<dl;u++){let{a:h,p:d,pitch:p,bank:g}=ts(t,i,(e+u)/fl,s,a),v=hl(h),m=ul(h),f=hl(p),_=ul(p),x=[];for(let[y,b,S,E]of l){let A=(t===9?-.72:-.271)*g,w=b*hl(A)-S*ul(A),M=S*hl(A)+b*ul(A),C=(y*f-w*_)*s;x.push({x:d.x+C*v-M*m*s,y:d.y+s*(y*_+w*f),z:d.z+C*m+M*v*s,r:s*E+.0126})}o.push(x)}return{body:n,levels:r,rings:o}}var ox=[];for(let n=0;n<18;n++){let e=(n+.5)/9-1,t=Dp(1-e*e),i=new B(t*hl(n*2.39996),e,t*ul(n*2.39996));ox.push(i,i.clone().negate())}var uo=new B;function jS(n,e,t){let i=n.rings[t],s=e.rings[t],r=n.body.k,o=e.body.k;if(r>=8&&o>=8)return;let a=.763*(n.body.length+e.body.length)+.06,c=n.levels,l=e.levels,u=t*3,h=c[u]-l[u],d=c[u+1]-l[u+1],p=c[u+2]-l[u+2],g=i[0].x-s[0].x+h,v=i[0].y-s[0].y+d,m=i[0].z-s[0].z+p;if(ho(g)>a||ho(m)>a||ho(v)>a)return;let f=[],_=0;for(let P of i)for(let L of s){let U=P.r+L.r,k=P.x-L.x+h,F=P.y-L.y+d,V=P.z-L.z+p,W=k*k+F*F+V*V,Y=U*U-W;Y>0&&_++,W<(U+.268)**2&&f.push(k,F,V,Y)}if(!_)return;let x=n.rings[t-1][0],y=n.rings[t+1][0],b=e.rings[t-1][0],S=e.rings[t+1][0],E=y.x-x.x-S.x+b.x,A=y.y-x.y-S.y+b.y,w=y.z-x.z-S.z+b.z,M=1/Dp(E*E+A*A+w*w+5e-5),C=1/0;for(let P of ox){let L=0;for(let V=0;V<2;V++)for(let W=0;W<f.length;W+=4){let Y=f[W]*P.x+f[W+1]*P.y+f[W+2]*P.z,Q=Y*Y+f[W+3];if(Q<=0)continue;let ae=Dp(Q);-Y-ae<=L+.024&&(L=Lp(L,ae-Y))}let U=ho(E*P.x+A*P.y+w*P.z)*M,k=Lp(0,P.x*h+P.y*d+P.z*p),F=(L+.034)*(1+2.81*U*U+.271*ho(P.x))+.57*k;F<C&&(C=F,uo.copy(P).multiplyScalar(L+.018))}let T=r>=8?0:o>=8?1:e.body.length/(n.body.length+e.body.length),R=r===2||o===2?7:r===9||o===9?11:9;for(let P=Lp(-R,1-t);P<=YS(R,dl-t-2);P++){let L=(t+P)*3,U=nt(1,0,ho(P/R)),k=T*U,F=(1-T)*U;c[L]+=uo.x*k,c[L+1]+=uo.y*k,c[L+2]+=uo.z*k,l[L]-=uo.x*F,l[L+1]-=uo.y*F,l[L+2]-=uo.z*F}}function ax(n){let e=n.filter(a=>a.k<=9&&!a.juvenile),t=new Map;function i(a){let c=e.map(u=>ZS(u,a*Er-Up));for(let u=0;u<3;u++)for(let h=1;h<dl-1;h++){let d=u%2?dl-1-h:h;for(let p=0;p<c.length;p++)for(let g=0;g<p;g++)jS(c[p],c[g],d)}let l=c.map(u=>u.levels);if(t.set(a,l),t.size>4)for(let u of t.keys())ho(u-a)>1&&t.delete(u);return l}function s(a){return t.get(a)||i(a)}function r(a,c,l){let u=Ip(c)*3+l,h=c-Ip(c),d=a[u],p=a[u+3],g=.5*(p-a[u-3]),v=.5*(a[u+6]-d);return d+h*(g+h*(3*(p-d)-2*g-v+h*(2*(d-p)+g+v)))}let o=new Map(e.map((a,c)=>[a.slot,c]));return function(c){let l=Ip(c*fl/Er),u=l*Er,h=c*fl-u,d=s(l),p=h>Er-kp?s(l+1):null,g=nt(Er-kp,Er,h);return function(m,f,_){let x=o.get(m);if(x==null)return _.set(0,0,0);let y=h+Up+f*fl;for(let b=0;b<3;b++){let S=r(d[x],y,b);_.setComponent(b,p?St(S,r(p[x],y-Er,b),g):S)}return _}}}var cx=[.427,.592,.292,.632,.432,.213,.186,.302,.563,1.282,.986,.217,.567,.193,.224,.273],$S=[112,143,77,141,93,55,50,55,77,224,246,78,134,69,87,79];function JS(n,e){let t=[],i=Array(18).fill(0);for(let s of e){let{k:r,L:o}=s;if(r>=16)continue;let a=Ln(n,s,null,null);if(!a)continue;let c=cx[r]*Math.pow(o/$S[r],.59);t.push({...a,slot:s.id,idx:r===2?[8,9,5,6,7].indexOf(s.id):i[r]++,length:c})}for(let s of n.life.young){let r=Ln(n,null,{type:"young",id:s.id},null);if(!r)continue;let o=cx[s.k]*Si(s,n.life.now),a=n.life.young.filter(c=>c.nest===s.nest&&c.id<s.id).length;t.push({...r,slot:s.id,idx:a,length:o,juvenile:s})}return t}function KS(){let n=new Map,e={value:0},t={value:1},i={value:1};function s(a,c,l,u){let h={k:a,seed:c,growing:l,lens:u,L:u?1:100};return a<8?Di(h,e,t):a===8?_r(h,e,t):Mr(h,e,t,i)}function r(a){let{k:c,seed:l,juvenile:u}=a,h=c+(u?"F":"A");if(!n.has(h)){let d=s(c,l,!!u,!0);d.obj.material.dispose(),n.set(h,d.obj.geometry)}return n.get(h)}function o(a){let{k:c,seed:l,profile:u,juvenile:h}=a,d=s(c,l,!!h,!1),p=d.obj,g=p.geometry,v=p.material.uniforms;c!==8&&(p.material.defines.DIVE=1),c<8&&(Qi(d,u,a.now),h&&(v.fingerling.value=Bn(h,a.now),v.youth.value=Qe((1-Si(h,a.now))/.77)));let m=ll(),f=new B,_=new B,x=!1;function y(b,S,E,A){let w=a.length,M=h?ex(h,b,a.now,m):ts(c,a.idx,b,w,m);M.p.add(A(a.slot,0,f));let C=A(a.slot,.119,_).sub(A(a.slot,-.119,f)),T=.238*Math.max(.177,M.speed);M.pitch+=.416*Math.atan2(C.y,T);let R=C.z*Math.cos(M.a)-C.x*Math.sin(M.a);M.a+=.569*Math.atan2(R,T);let{p:P,a:L,pitch:U,beat:k,bank:F,effort:V}=M,W=S.position.distanceTo(P),Y=E*.5*S.projectionMatrix.elements[5]*w/Math.max(.034,W);if(c===8)d.quality(Y),d.pose(0,900,0,.094*Math.sin(1.812*b),0,k),p.renderOrder=3;else{Y>=156?x=!0:Y<123&&(x=!1);let Q=c<8?.107+.086*V:0;d.pose(0,900,0,L,-U,k,F,V*100),c<8&&(v.bend.value=Math.tanh(F*.646),v.power.value=Q,v.fog.value=0,v.gulp.value=.06+.113*Math.sin(b*2.9+l*ot)**2),p.geometry=x?r(a):g,p.renderOrder=0;let ae=c<8?-.271*F:c===15?-Math.PI/2:c===9||c===10?-.72*F:0;p.rotation.set(ae,-L,U,"YZX")}return p.position.copy(P),p.scale.setScalar(w),p.visible=W>(c===9?.62:c===10?.541:c===8?.415:.418)*w,M}return{obj:p,pose:m,item:a,animate:y,dispose(){p.material.dispose()}}}return{prepare:o,clock:e,dispose(){for(let a of n.values())a.dispose();n.clear()}}}function lx(n,e,t=!1){let i=new rn,s=KS(),r=JS(n,e),o=ax(r),a=r.map(s.prepare),c=tx(n.life,t);i.add(c.group);let l=new Xt,u={value:null},h={value:new Ge},d={value:0};for(let p of a){if(p.item.k!==8){i.add(p.obj);continue}let g=p.obj.material;g.depthTest=!1,g.fragmentShader=`uniform sampler2D scenery;uniform vec2 pixel;uniform float dusk;
`+g.fragmentShader.replace("void main(){",`void main(){
   if(gl_FragCoord.z>texture2D(scenery,gl_FragCoord.xy*pixel).r+.000001)discard;`).replace("gl_FragColor=vec4(c,min(.98,alpha*pose.z));",`c+=vec3(.024,.069,.127)*(.5+dusk);
    gl_FragColor=vec4(c,min(.987,alpha*pose.z)*(1.-smoothstep(3.,14.,1./gl_FragCoord.w)));`),Object.assign(g.uniforms,{scenery:u,pixel:h,dusk:d}),l.add(p.obj)}return{pool:i,residents:a,eggs:c.eggs,animate(p,g,v){s.clock.value=p,c.animate(p);let m=o(p);for(let f of a)f.animate(p,g,v,m)},transparent(p,g,v,m,f){u.value=v,h.value.copy(m),d.value=f;let _=p.autoClear;try{p.autoClear=!1,p.render(l,g)}finally{p.autoClear=_}},dispose(){c.dispose(),i.removeFromParent();for(let p of a)p.dispose();s.dispose()}}}var QS=`
varying vec2 st;
varying vec3 dir;
uniform mat4 sky;
void main(){
 st=uv;gl_Position=vec4(position.xy,0.,1.);
 vec4 a=sky*vec4(position.xy,1.,1.);
 dir=a.xyz;
}
`,eT=`
varying vec2 st;
varying vec3 dir;
uniform sampler2D frame,dist,ripple,shade,castShadow;
uniform mat4 course;
uniform vec3 sun,eye;
uniform vec2 unit,clip;
uniform mat4 atlas;
uniform float time,shadowPx,dusk,exposure;

float depth(vec2 c){
 float d=texture2D(dist,c).r;
 return clip.x/(1.-d*clip.y);
}
float cloud(vec2 uv){
 return fract(52.9823*fract(dot(uv,vec2(.06711056,.00583715))))-.5;
}

// Static orthographic chart in the direction of the sun. A receiver close
// to the caster gets a small bias, distant objects a wider transition.
float penumbra(vec3 v,vec2 offset){
 float d=texture2D(shade,v.xy+offset*shadowPx).r;
 return smoothstep(-.00036,.00069,d-v.z+.000541);
}
float shadow(vec3 v,float h){
 if(any(greaterThan(abs(v.xy-.5),vec2(.49))))return 1.;
 vec2 a=vec2(.184,.657)*(1.+h*.4);
 vec2 b=vec2(-a.y,a.x);
 float s=penumbra(v,-a)+penumbra(v,a)+penumbra(v,b)+penumbra(v,-b);
 return mix(1.,.25*s,1.-smoothstep(.42,.49,max(abs(v.x-.5),abs(v.y-.5))));
}
float silhouettes(vec3 p,float j){
 vec3 m=.5+.5*(course*vec4(p,1.)).xyz;
 if(max(abs(m.x-.5),abs(m.y-.5))>.489)return 1.;
 vec2 q=vec2(.00116,.00052)*(1.+j*.812);
 float s=0.;
 for(int i=0;i<6;i++){
  float z=m.z-texture2D(castShadow,m.xy+q).r;
  s+=smoothstep(.0014,.005,z)*(1.-smoothstep(.027,.181,z));
  q=mat2(-.74,.676,-.676,-.74)*q*1.204;
 }
 return 1.-.143*s;
}
float pool(vec2 p,float t){
 vec2 q=p*.192;
 float a=texture2D(ripple,q+vec2(t*.024,t*.014)+.041*cos(4.63*p.yx+1.06*t)).a;
 float b=texture2D(ripple,vec2(-.69*q.y,.694*q.x)+vec2(.042*t,-.01*t)+.023*sin(2.173*p.xy-.778*t)).a;
 float c=texture2D(ripple,q.yx*.46+vec2(-.013*t,.023*t)).b;
 return (.23+.74*c)*max(a,b)*(.37+a+b);
}
vec3 surface(vec3 p,vec3 ray,vec3 water,float s){
 // A ray which can escape the interface sees a compressed sky. Outside
 // Snell's window most of the light returns from below.
 vec2 q=p.xz;
 vec3 a=texture2D(ripple,.067*q+vec2(.008,-.013)*s).rgb-.5;
 vec3 b=texture2D(ripple,.178*q+.079*a.xy+vec2(-.0167,.034)*s).rgb-.5;
 vec3 c=texture2D(ripple,.526*q+.164*b.xy+vec2(.026,.018)*s).rgb-.5;
 vec2 shape=a.xy*.268+b.xy*.176+c.xy*.081+vec2(.032,.047)*sin(q*.54+.81*s);
 vec3 micro=texture2D(ripple,q*1.143+c.yz*.114-vec2(.061,.021)*s).rgb-.5;
 shape+=micro.xy*.064+vec2(.032)*cos(8.56*q+2.5*a.xy+s*.924);
 vec3 n=normalize(vec3(shape.x,1.,shape.y));
 float face=clamp(dot(n,ray),.001,1.);
 float sky=smoothstep(.64,.691,face);
 float trail=dot(normalize(ray-vec3(shape.x,.036,shape.y)*1.49),sun);
 float glow=pow(max(.0,trail),15.);
 float glint=pow(max(.0,trail),176.);
 vec3 noon=mix(vec3(.028,.352,.466),vec3(.158,.656,.731),.53+.47*n.x+a.z*.76);
 noon+=vec3(.254,.321,.28)*(.71+.26*b.z+.51*c.z)*sky;
 noon+=vec3(.425,.367,.246)*glow+vec3(1.37,1.21,.946)*glint;
 noon+=vec3(.111,.188,.151)*smoothstep(.771,.886,face+.196*a.z);
 float wav=texture2D(ripple,.221*q+.137*b.yz+vec2(-.03,.01)*s).a;
 float fleck=smoothstep(.618,.723,face+.173*b.x+.051*c.z);
 noon*=.84+.362*a.z+.294*b.z+.199*c.z+.163*micro.z;
 noon+=vec3(.193,.276,.228)*(.36*wav*wav+fleck*smoothstep(.48,.673,wav));
 noon+=vec3(.284,.282,.228)*smoothstep(.714,.852,trail+.124*c.x)*(.531+micro.r);
 vec3 eve=noon*vec3(.086,.146,.235)+.76*glint*vec3(.724,.947,1.);
 return mix(water,mix(noon,eve,dusk),smoothstep(.022,.405,ray.y));
}
// Broad moving shadows from the wind waves. March through the water rather
// than billboarding rays onto the screen, so beams slide between the rocks.
float rays(vec3 p,vec3 r,float h,float seed,float t){
 vec3 map0=.5+.5*(atlas*vec4(p,1.)).xyz;
 vec3 mapV=.5*(atlas*vec4(h*r,0.)).xyz;
 vec2 v0=p.xz-p.y*(sun.xz/sun.y);
 vec2 vx=(r.xz-r.y*(sun.xz/sun.y))*h;
 float a=0.;
 for(int i=0;i<6;i++){
  float k=(float(i)+.5+.572*seed)/6.;
  vec2 a0=v0+vx*k;
  float z=texture2DLodEXT(ripple,a0*.063+vec2(.0031,-.0046)*t,1.).b;
  float b=texture2DLodEXT(ripple,a0*.203+vec2(-.0053,.0077)*t,1.8).a;
  float column=.72*smoothstep(.32,.814,z)+.34*smoothstep(.46,.793,b);
  vec3 m=map0+mapV*k;
  float free=smoothstep(-.024,.008,texture2D(shade,m.xy).r-m.z);
  a+=column*column*(1.-.39*k)*(.37+.63*free);
 }
 // Fine crepuscular bands converge at the sun. Their direction depends
 // on the sight line. Coarser, local shafts above are depth integrated.
 vec3 east=normalize(cross(sun,vec3(.0,1.,.0)));
 vec3 up=cross(sun,east);
 float phi=atan(dot(r,east),dot(r,up));
 float drift=dot(v0,east.xz)*.016;
 float q=phi+drift+.013*sin(t*.45+phi*8.);
 float bar=texture2D(ripple,vec2(.887*q+.04*sin(5.*q),.146+.003*t)).b;
 float thread=texture2D(ripple,vec2(-.027-.006*t,1.46*q)).a;
 float fine=smoothstep(.34,.792,bar)*(.57+.46*thread);
 float win=smoothstep(.15,.94,dot(r,sun));
 float burst=pow(.5+.5*cos(q*11.58+1.386),5.);
 return a/6.+win*((fine+burst*.31)*.308-.031)*(.57+min(.75,a));
}
float recess(vec3 normal,vec3 here,vec2 offset,vec3 dx,vec3 dy,float radius){
 float h=depth(st+offset*unit);
 vec3 r=(dir+dx*offset.x+dy*offset.y)*h-here;
 float r2=dot(r,r);
 float k=max(0.,dot(r,normal)*inversesqrt(max(.000001,r2))-.089);
 return k*(1.-smoothstep(.06*radius,radius,r2));
}
// Local, depth-limited obscurance. The paired directions are rotated
// independently of animation time. No history buffer or trails on fish.
float shadowPocket(float z,float seed){
 vec3 p=z*dir;
 vec3 a=dFdx(p),b=dFdy(p);
 vec3 n=cross(a,b);n*=inversesqrt(max(1e-18,dot(n,n)));
 vec3 dx=dFdx(dir),dy=dFdy(dir);
 float radius=min(.272,.126*z+.031);
 float scale=clamp(radius/(z*max(.00001,length(dy))),2.,146.);
 vec2 q=vec2(cos(2.74*seed),sin(2.74*seed));
 float ao=0.;
 for(int i=0;i<6;i++){
  float r=.198+.16*float(i);
  vec2 s=q*max(1.48,scale*r*r);
  ao+=recess(n,p,s,dx,dy,radius*radius);
  ao+=recess(n,p,-s,dx,dy,radius*radius);
  q=mat2(-.73737,.67549,-.67549,-.73737)*q;
 }
 return 1.-min(.693,ao*.193);
}
void main(){
 vec3 ray=normalize(dir);
 float z=depth(st);
 float d=z*length(dir);
 float s=(6.6-eye.y)/max(.00001,ray.y);
 float jitter=cloud(gl_FragCoord.xy);
 float light=max(.0,dot(ray,sun));
 float fres=pow(light,7.);
 float dy=smoothstep(-.821,1.077,ray.y);
 vec3 water=mix(vec3(.006,.201,.449),vec3(.009,.723,.872),dy);
 water+=vec3(.168,.268,.201)*fres;
 water+=vec3(.017,.066,.084)*smoothstep(1.,4.8,eye.y);
 water=mix(water,water*vec3(.111,.136,.24),dusk);

 vec3 color;
 if(min(s,36.)<=d){
  d=min(s,28.);
  vec3 top=surface(eye+d*ray,ray,water,time);
  color=mix(water,top,exp(-vec3(.049,.028,.017)*d));
 }else{
  vec3 p=eye+d*ray;
  vec3 v=.5+.5*(atlas*vec4(p,1.)).xyz;
  float nearby=silhouettes(p,jitter);
  float direct=shadow(v,jitter)*nearby;
  float band=pool(p.xz-sun.xz/sun.y*p.y,time);
  vec3 lit=texture2D(frame,st).rgb;
  float ao=shadowPocket(z,jitter);
  float lum=clamp((band-.609)*.48,-.21,.72)*mix(.238,1.,smoothstep(.421,1.37,d));
  vec3 shaft=lit*(.962+lum)+max(vec3(0.),vec3(.31,.33,.26)*lum);
  vec3 cool=lit*vec3(.693,.749,.801);
  lit=mix(cool,shaft,direct)*ao*mix(.658,1.,nearby);
  lit*=mix(vec3(1.058,1.062,1.009),vec3(.193,.362,.542),dusk);
  lit*=mix(vec3(.913,1.02,1.068),vec3(1.063,1.027,1.),smoothstep(-.52,4.87,p.y));
  vec3 tr=exp(-vec3(.146,.139,.131)*d*mix(.431,1.,smoothstep(.2,9.,d))*(1.+.22*dusk));
  color=mix(water,lit,tr);
 }
 float beam=rays(eye,ray,min(d,13.6),jitter,time);
 float haze=(1.-exp(-.182*d))*(.312+fres*.791+dy*.447);
 color+=vec3(.612,.786,.656)*haze*(beam-.154)*(1.-.743*dusk);
 color+=vec3(.086,.092,.066)*fres*(1.-.813*dusk);
 float edge=dot(st-.5,st-.5);
 color+=(color-vec3(dot(color,vec3(.242,.63,.128))))*.269;
 color=(color-.205)*1.082+.209;
 color+=.194*color*(1.-color);
 color*=exposure*(1.035-.332*edge);
 // Preserve pigment and detail in a sunlit macro shot.
 vec3 peak=max(color-.784,vec3(0.));
 color-=peak*peak/(.215+peak)*(1.-smoothstep(.53,1.71,d));
 gl_FragColor=vec4(color+jitter*.0058,1.);
}`;function ux(){let n={course:{value:new ft},castShadow:{value:null},frame:{value:null},dist:{value:null},ripple:{value:null},shade:{value:null},sun:{value:oo},eye:{value:new B},clip:{value:new Ge},sky:{value:new ft},unit:{value:new Ge},atlas:{value:new ft},time:{value:0},shadowPx:{value:.00048828125},dusk:{value:0},exposure:{value:1}},e=new Ye({vertexShader:QS,fragmentShader:eT,uniforms:n,depthWrite:!1,depthTest:!1}),t=new Xt,i=new Mn(-1,1,1,-1,0,2),s=new tt(new Rn(2,2),e);return s.frustumCulled=!1,t.add(s),{all:n,render:r=>r.render(t,i),dispose(){e.dispose(),s.geometry.dispose()}}}var{floor:Ga,sin:Np,cos:Fp,sqrt:jh,abs:zC}=Math;function Ha(n,e,t){let i=n*t,s=e*t,r=Ga(i),o=Ga(s),a=(r+1)%t,c=(o+1)%t,l=i-r,u=s-o;return l*=l*(3-2*l),u*=u*(3-2*u),St(St(Pn(r+o*3471),Pn(a+o*3471),l),St(Pn(r+c*3471),Pn(a+c*3471),l),u)}function hx(n,e){let t=new ha(e,n,n,ni);return t.wrapS=t.wrapT=ta,t.generateMipmaps=!0,t.magFilter=vi,t.minFilter=ls,t.needsUpdate=!0,t}function fx(){let t=new Uint8Array(262144);for(let i=0,s=0;i<256;i++)for(let r=0;r<256;r++){let o=r/256,a=i/256,c=Ha(o,a,4)*.46+Ha(o,a,8)*.257+Ha(o,a,16)*.149+Ha(o,a,32)*.091+Ha(o,a,64)*.043,l=21*o+.31*(c-.5),u=21*a+.28*(Ha(o,a,8)-.5),h=Ga(l),d=Ga(u),p=3,g=3;for(let m=h-1;m<=h+1;m++)for(let f=d-1;f<=d+1;f++){let _=(m+21)%21+(f+21)%21*21,x=l-(m+.07+.86*Pn(_*2+1)),y=u-(f+.07+.86*Pn(_*2+2)),b=x*x+y*y;b<p?(g=p,p=b):b<g&&(g=b)}let v=jh(p);t[s++]=255*Qe(.51+1.51*(c-.5)),t[s++]=255*Pn(r*119+i*8317),t[s++]=255*Qe(v*1.5),t[s++]=255*Qe(2.63*(jh(g)-v))}return hx(256,t)}function dx(){let t=new Uint8Array(262144),i=new Float32Array(256*256),s=fs(67921),r=Array.from({length:23},(o,a)=>{let c=s()*ot,l=2.74+a*.398,u=Math.round(l*Fp(c)),h=Math.round(l*Np(c)),d=jh(u*u+h*h),p=new Float32Array(768),g=new Float32Array(768),v=new Float32Array(768),m=new Float32Array(768),f=ot*s();for(let _=0;_<768;_++)p[_]=Fp(ot*_*u/768+f),g[_]=Np(ot*_*u/768+f),v[_]=Fp(ot*_*h/768),m[_]=Np(ot*_*h/768);return{cx:p,sx:g,cy:v,sy:m,scale:.45/(d+.8)**1.51,a:u,b:h}});for(let o=0;o<768;o++)for(let a=0;a<768;a++){let c=0,l=0,u=0;for(let b=0;b<r.length;b++){let S=r[b],E=(S.cx[a]*S.cy[o]-S.sx[a]*S.sy[o])*S.scale;c+=S.a*E,l+=S.b*E,u+=(S.sx[a]*S.cy[o]+S.cx[a]*S.sy[o])*S.scale}let h=256*(a/768+c*.056),d=256*(o/768+l*.056),p=Ga(h),g=Ga(d),v=h-p,m=d-g,f=p&255,_=p+1&255,x=256*(g&255),y=256*(g+1&255);if(i[f+x]+=(1-v)*(1-m),i[f+y]+=(1-v)*m,i[_+x]+=v*(1-m),i[_+y]+=v*m,a%3===0&&o%3===0){let b=4*(a/3+256*(o/3));t[b]=255*Qe(.5+.59*c),t[b+1]=255*Qe(.5+.59*l),t[b+2]=255*Qe(.51+2.63*u)}}for(let o=0;o<i.length;o++)t[o*4+3]=255*Qe(jh(i[o]/9)*.4);return hx(256,t)}var mx={eye:[.074,1.464,5.691],to:[-.166,1.978,-.533],fov:54};function tT(n=!1){let e=[],t=i=>e.push(i.build());return $g(t),Q1(t,H1(e),n),e}function px(n,e=0){let t=new on(n,n,{depthBuffer:!0,stencilBuffer:!1,samples:e});return t.depthTexture=new Os(n,n,Li),t}function gx(n,e=!1){let t=new Xt,i=new _n(54,1,.031,57),s=new Mn(-12,12,12,-12,.1,42),r=new B(0,.28,-2.23);s.position.copy(r).addScaledVector(oo,21),s.lookAt(r),s.updateMatrixWorld();let o=new Fs({colorWrite:!1,side:vt}),a={value:0},c=fx(),l=dx(),u=eg(c,a),h=tT(e);for(let C of h)t.add(new tt(C,u));let d=e?1024:2048,p=px(d),g=px(2),v=ux(),{all:m}=v;m.ripple.value=l,m.shade.value=p.depthTexture,m.shadowPx.value=1/d,m.atlas.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),m.frame.value=g.texture,m.dist.value=g.depthTexture;let f=tg(e?512:1024);m.course.value.copy(f.align),m.castShadow.value=f.texture;let _=ng(g.depthTexture,m.unit.value,m.clip.value,e),x=null,y=null;function b(C,T){let R=lx(C,T,e);return x?.dispose(),x=Xg(C,e),t.add(x.group),y?.dispose(),y=R,t.add(R.pool),f.add(R.residents),R}let S=!0;function E(){t.overrideMaterial=o,x&&(x.group.visible=!1),y&&(y.pool.visible=!1),n.setRenderTarget(p);try{n.render(t,s),S=!1}finally{t.overrideMaterial=null,y&&(y.pool.visible=!0),x&&(x.group.visible=!0)}}function A(C,T,R){i.position.fromArray(C.eye),i.lookAt(...C.to),C.bank&&i.rotateZ(C.bank),i.aspect=T/R,i.fov=C.fov,i.updateProjectionMatrix(),i.updateMatrixWorld()}function w(C,T){x?.animate(C),y?.animate(C,i,T)}function M(C,T,R,P=0){let L=n.getRenderTarget();try{a.value=m.time.value=C,m.dusk.value=P,S&&E(),w(C,R),f.render(n),g.setSize(T,R),n.setRenderTarget(g),n.render(t,i),m.eye.value.copy(i.position),m.sky.value.copy(i.matrixWorld).setPosition(0,0,0).multiply(i.projectionMatrixInverse),m.unit.value.set(1/T,1/R),m.clip.value.set(i.near,1-i.near/i.far),n.setRenderTarget(L),v.render(n),y?.transparent(n,i,g.depthTexture,m.unit.value,P),_.render(n,i,C,P)}finally{n.setRenderTarget(L)}}return{camera:i,reef:t,chunks:h,render:M,pose:A,all:m,stock:b,arrange:w,get cast(){return y},get stream(){return x},dispose(){x?.dispose(),y?.dispose();for(let C of h)C.dispose();f.dispose(),_.dispose(),v.dispose(),o.dispose(),p.dispose(),g.dispose(),u.dispose(),c.dispose(),l.dispose()}}}function xx(n,e,t){let i=[];for(let r of n.cast?.residents||[]){let o=r.item;i.push({item:o,ref:String(o.id),center:r.obj.position,length:o.length,mesh:r.obj,nest:o.juvenile?.nest})}for(let{obj:r,nest:o}of n.cast?.eggs||[]){let a=Ln(e,t.find(c=>c.id===o.mother),null,null);if(a){let c={...a,id:void 0,code:"\u7B2C "+o.id+" \u7A9D",stage:"\u5375\u671F"};i.push({item:c,center:r.position,ref:"egg-"+o.id,nest:o.id,length:.096,mesh:r})}}let s=[[-1.601,.69,2.897],[1.932,1.144,1.982]];for(let[r,o]of t.filter(a=>a.k===16).entries()){let a=Ln(e,o,null,null);a&&i.push({item:a,ref:String(a.id),center:new B(...s[r%2]),length:.679,loose:!0})}for(let r of n.stream?.pair||[]){let o=r.item;if(!o)continue;let a=o.k===18?"hunter":"school",c=r.members.length;for(let l=0;l<c;l++){let u=c===1?0:(Math.floor(c/2)+l)%c,h=r.members[u];i.push({item:o,ref:a,center:h.p,length:h.l,loose:!0})}}return i}var pl=new Ge,Ar=new Xc,ml=new B,nT=new B;function vx(n,e,t,i,s,r,o){let{camera:a}=s,c=s.reef.children.filter(d=>d.isMesh),l=i*.5*a.projectionMatrix.elements[5],u=o?16:8;pl.set(2*n/t-1,1-2*e/i),Ar.setFromCamera(pl,a),Ar.near=a.near,Ar.far=a.far;let h=[];for(let d of r){if(d.mesh&&!d.mesh.visible)continue;ml.copy(d.center).applyMatrix4(a.matrixWorldInverse);let p=-ml.z;if(p<a.near)continue;ml.applyMatrix4(a.projectionMatrix);let g=d.length*l/p,v=Math.hypot((pl.x-ml.x)*t*.5,(pl.y-ml.y)*i*.5);if(v>u+g*(d.item.k===8||d.item.k===10?1.04:.713))continue;let m=d.mesh?Ar.intersectObject(d.mesh,!0)[0]:null,f=!!m||d.loose&&v<g*(d.item.k===16?.463:.284);if(!f&&v>u+g*.184)continue;let _=v/(u+g*.252);h.push({mark:d,d:m?.distance??a.position.distanceTo(d.center),rank:_,hit:!!f})}h.sort((d,p)=>d.hit===p.hit?d.hit?d.d-p.d:d.rank-p.rank:d.hit?-1:1);for(let d of h.slice(0,4)){let{mark:p}=d;if(p.item.k===16||(d.hit?Ar.setFromCamera(pl,a):Ar.ray.direction.copy(nT.subVectors(p.center,a.position)).normalize(),Ar.far=Math.max(a.near,d.d-.038),!Ar.intersectObjects(c,!1).length))return p}return null}function yx(n){return Array.from(new Set(n.map(e=>e.ref)),e=>n.find(t=>t.ref===e))}function bx(n){let e=n.item.k;return e===16?new B(n.center.x>0?-.921:.863,.573,1.053):e===15?new B(.182,.579,.127):e===14?new B(.383,.198,.268):e===13?new B(.331,.208,.194):e===12?new B(-.797,.447,.583):e===11?new B(.289,.164,.482):e===10?new B(.761,1.123,.923):e===8?new B(-.929,-.445,1.125):new B(0,Math.max(.061,n.length*.612),Math.max(.218,n.length*2.141))}var Ni=(n,e,t,i=0)=>({eye:n,to:e,fov:t,bank:i}),Fi=n=>n.toArray();function Ys(n,e,t){return[St(n[0],e[0],t),St(n[1],e[1],t),St(n[2],e[2],t)]}var si=[{key:"bay",name:"\u65E5\u5149\u6C34\u9053",line:"\u7B2C\u4E00\u9053\u5149",voice:"\u6D77\u9F9F\u6E38\u8FC7\u5934\u9876\uFF0C\u6C99\u5730\u4E0A\u8FD8\u6709\u4E00\u5BF9\u773C\u775B\u3002",seconds:10,t:.322,rate:.529,night:0,shot:n=>Ni(Ys([.063,1.42,5.836],[-.182,1.59,4.719],n),Ys([-.092,1.871,-.23],[.436,2.028,-.67],n),54.1-n*2,.011*n)},{key:"turtle",name:"\u7EFF\u6D77\u9F9F",line:"\u501F\u4E00\u7A0B\u6C34\u6D41",voice:"\u524D\u80A2\u5212\u51FA\u4E00\u9053\u5F27\u7EBF\u3002\u505C\u4E0B\u6765\u7684\u65F6\u5019\uFF0C\u5B83\u8FD8\u5728\u5F80\u524D\u6ED1\u3002",seconds:13,t:.774,rate:.76,night:0,shot:(n,e)=>{let t=ts(9,0,e,1.282).p;return Ni(Fi(t.clone().add(new B(1.076-1.602*n,.206+.581*n,1.613+.142*n))),Fi(t),38.4+4*n,-.052*iT(n*3.14))}},{key:"host",name:"\u6D77\u8475\u6E7E",line:"\u85CF\u5728\u89E6\u624B\u91CC",voice:"\u767D\u5E26\u4E00\u95EA\uFF0C\u5C0F\u4E11\u9C7C\u53C8\u4ECE\u6D77\u8475\u7684\u53E6\u4E00\u8FB9\u94BB\u4E86\u51FA\u6765\u3002",seconds:12,t:15,rate:.71,night:0,shot:n=>Ni(Ys([.572,1.718,2.502],[1.377,1.589,3.072],n),[1.829,1.27,1.949],36.21+3.4*n)},{key:"stag",name:"\u9E7F\u89D2\u7901",line:"\u7EC6\u679D\u65C1\u7684\u5377\u5C3E",voice:"\u91D1\u9EC4\u8272\u7684\u6D77\u9A6C\u5728\u679D\u5934\u8F7B\u6643\u3002\u770B\u770B\u5B83\u80CC\u4E0A\u90A3\u4E00\u5C0F\u7247\u9CCD\u3002",seconds:11,t:2.47,rate:.582,night:0,shot:(n,e)=>{let t=ts(11,0,e,.217).p;return Ni(Ys([-1.194,1.367,-1.222],[-1.648,1.338,-1.367],n),Fi(t),33.61-n*4.14)}},{key:"hunter",name:"\u91D1\u5C3E\u730E\u9C7C",line:"\u84DD\u80CC\uFF0C\u91D1\u5C3E",voice:"\u8BB0\u4F4F\u8FD9\u9053\u91D1\u7EBF\u3002\u5B83\u8981\u53BB\u8FFD\u524D\u9762\u90A3\u7FA4\u94F6\u9CDE\u5C0F\u9C7C\u4E86\u3002",seconds:10,t:35.38,rate:.46,night:0,shot:(n,e)=>{let t=Ui(e);return Ni(Fi(t.clone().add(new B(-.132+n*.823,.163+n*.287,.776+.19*n))),Fi(t),39+9*n)}},{key:"shoal",name:"\u94F6\u9CDE\u6C34\u9053",line:"\u9C7C\u7FA4\u5F00\u4E86\u4E00\u6247\u95E8",voice:"\u5148\u662F\u4E2D\u95F4\u7684\u9C7C\u8F6C\u5411\uFF0C\u63A5\u7740\u4E24\u4FA7\u7684\u6C34\u9053\u53C8\u5408\u62E2\u4E86\u3002",seconds:10,t:5.27,rate:.668,night:0,shot:(n,e)=>{let t=Ui(e);return Ni(Ys([.026,2.003,.537],[-.566,2.691,-3.639],n),Fi(t),51.5+4*n,-.038*n)}},{key:"arch",name:"\u77F3\u62F1\u95E8",line:"\u8DDF\u5230\u95E8\u7684\u53E6\u4E00\u8FB9",voice:"\u4ECE\u62F1\u4E0B\u7A7F\u8FC7\u53BB\uFF0C\u56DE\u5934\u80FD\u770B\u89C1\u6574\u6761\u6C99\u8DEF\u3002",seconds:12,t:12.216,rate:.721,night:0,shot:n=>Ni(Ys([.81,1.276,-5.512],[.94,1.461,-10.816],n),[.912,1.606,-12.672],64-9*n)},{key:"ray",name:"\u84DD\u70B9\u9CD0",line:"\u98DE\u5F97\u6700\u4F4E\u7684\u7FC5\u8180",voice:"\u80F8\u9CCD\u8FB9\u7F18\u7684\u6CE2\u7EB9\u4ECE\u5934\u4F20\u5230\u5C3E\uFF0C\u5F71\u5B50\u63A0\u8FC7\u6C99\u7EB9\u3002",seconds:12,t:.021,rate:.772,night:0,shot:(n,e)=>{let t=ts(10,0,e,.986).p;return Ni(Fi(t.clone().add(new B(.536+.36*n,1.47-.897*n,.919+.086*n))),Fi(t),45.6+3*n,.073*(1-n))}},{key:"octopus",name:"\u6C99\u5730\u6D45\u7A9D",line:"\u516B\u6761\u624B\u81C2",voice:"\u4E00\u6761\u8155\u5F2F\u8D77\u6765\u65F6\uFF0C\u5176\u4ED6\u51E0\u6761\u8FD8\u5B89\u5B89\u9759\u9759\u5730\u642D\u5728\u6C99\u4E0A\u3002",seconds:10,t:12,rate:.743,night:0,shot:(n,e)=>{let t=ts(12,0,e,.567).p;return Ni(Ys([.113,.476,3.991],[.47,.618,4.365],n),Fi(t),41+2*n,-.04*n)}},{key:"window",name:"\u6C34\u9762\u4E4B\u7A97",line:"\u5411\u4E0A\u770B",voice:"\u6C34\u9762\u628A\u5929\u5149\u63C9\u788E\u3002\u7559\u610F\u6D77\u9F9F\u6E38\u5411\u4EAE\u5904\u7684\u90A3\u4E00\u523B\u3002",seconds:11,t:37.542,rate:.915,night:0,shot:(n,e)=>{let t=ts(9,0,e,1.282).p;return Ni(Ys([-.548,3.126,-1.162],[.616,3.763,.862],n),Fi(t),52-n*12,.04*n)}},{key:"moon",name:"\u6708\u4E0B\u6C34\u6BCD",line:"\u4E00\u5C0F\u8F6E\u6708\u4EAE",voice:"\u4F1E\u7F18\u5148\u6536\u7D27\uFF0C\u518D\u5F20\u5F00\u3002\u8584\u819C\u91CC\u6D6E\u7740\u56DB\u7247\u6DE1\u6DE1\u7684\u82B1\u74E3\u3002",seconds:13,t:.213,rate:.67,night:1,shot:(n,e)=>{let t=ts(8,0,e,.563).p;return Ni(Fi(t.clone().add(new B(-1.106+.83*n,-.586+.463*n,.855+.281*n))),Fi(t.clone().add(new B(0,-.133,0))),42+6*n)}},{key:"return",name:"\u56DE\u5230\u6D45\u6E7E",line:"\u6C34\u9053\u91CC\u7684\u661F\u5149",voice:"\u6700\u5C0F\u7684\u706F\uFF0C\u85CF\u5728\u591C\u5149\u866B\u968F\u6C34\u6F02\u52A8\u7684\u8F68\u8FF9\u91CC\u3002",seconds:12,t:19.52,rate:.713,night:1,shot:n=>Ni(Ys([.489,1.961,3.05],[.019,1.371,5.414],n),[.049,1.983,.339],51+4*n)}],{sin:iT,cos:n8,abs:fo,floor:zp,min:_x,max:$h,sqrt:i8}=Math,ms=si.reduce((n,e)=>n+e.seconds,0);function Mx(n){return si.slice(0,n).reduce((e,t)=>e+t.seconds,0)}function wx(n){let e=Qe(n,0,ms),t=0,i=0;for(;i<si.length-1&&t+si[i].seconds<=e;)t+=si[i++].seconds;let s=si[i],r=e-t,o=s.t+s.rate*r,a=r/s.seconds,c=s.shot(.388*a+.612*nt(0,1,a),o),l=1-_x(i?nt(0,.461,r):1,i===si.length-1?1:nt(0,.412,s.seconds-r)),u=s.key==="window"?nt(.524,.993,a)*.888:s.night;return{index:i,segment:s,elapsed:r,clock:o,night:u,shot:c,veil:l}}function Sx(n){let c=new Uint8Array(3710784);function l(g,v,m){let f=Math.round(g*11)+83,_=Math.round(v*11)+9,x=Math.round(m*11)+174;f<0||f>=168||_<0||_>=88||x<0||x>=251||(c[(x*88+_)*168+f]=1)}for(let g of n){let v=g.getAttribute("position").array,m=g.index.array;for(let f=0;f<v.length;f+=3)l(v[f],v[f+1],v[f+2]);for(let f=0;f<m.length;f+=3){let _=m[f]*3,x=m[f+1]*3,y=m[f+2]*3,b=v[_],S=v[_+1],E=v[_+2];if(fo(b)>11||E<-19||E>10)continue;let A=v[x]-b,w=v[x+1]-S,M=v[x+2]-E,C=v[y]-b,T=v[y+1]-S,R=v[y+2]-E,P=$h(fo(A),fo(w),fo(M),fo(C),fo(T),fo(R));if(P<.092)continue;let L=_x(45,Math.ceil(P*12.3));for(let U=1;U<=L;U++)for(let k=0;k<=U;k++){let F=(U-k)/L,V=k/L;l(b+A*F+C*V,S+w*F+T*V,E+M*F+R*V)}}}function u(g,v=.129){let m=83+g.x*11,f=9+g.y*11,_=174+g.z*11,x=11*v;if(m<4||m>=163||f<9+.058*11||g.y>=6.42||_<4||_>=247)return!1;let y=zp(m-x),b=zp(f-x),S=zp(_-x);for(let E=S+1;E<=_+x;E++)for(let A=b+1;A<=f+x;A++){let w=(E*88+A)*168;for(let M=y+1;M<=m+x;M++)if(c[w+M]&&(_-E)**2+(f-A)**2+(m-M)**2<x*x)return!1}return!0}let h=new B;function d(g,v){let m=$h(1,Math.ceil(v.length()/.046));for(let f=0;f<m;f++)for(let _=0;_<3;_++)h.copy(g).setComponent(_,g.getComponent(_)+v.getComponent(_)/m),u(h)&&g.copy(h)}function p(g,v){let m=v.length(),f=Math.ceil(m/.052);for(let _=1;_<=f;_++){let x=h.copy(g).addScaledVector(v,_/f);if(!(_*.052<.119)&&!u(x,.093))return $h(.166,m*$h(.1,(_-1.57)/f))}return m}return{walk:d,follow:p,clear:u}}var Tx=["hue","density","build","bold","curiosity","activity","aggression"],sT=n=>Math.max(0,Math.min(1,n));function rT(n){let e=(Math.imul(n,2654435761)^1919247718)>>>0;return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function Ex(n,e,t){let i=rT(n),s={};for(let r of Tx){let o=.18+.64*i(),a=o*e[r]+(1-o)*t[r],c=(i()+i()-1)*(i()<.075?.32:.105);s[r]=sT(a+c)}return s.rare=i()<[.0125,.27,.61][Number(e.rare)+Number(t.rare)],s}function Wa(n){return n?[n.rare?"\u73CD\u73E0\u5F02\u8272":n.hue<.36?"\u51B7\u8272\u8C03":n.hue>.64?"\u6696\u8272\u8C03":"\u81EA\u7136\u8272",n.density<.36?"\u758F\u7EB9":n.density>.64?"\u5BC6\u7EB9":"\u4E2D\u7EB9",n.build<.36?"\u4FEE\u957F":n.build>.64?"\u5706\u6DA6":"\u5300\u79F0"].join(" \xB7 "):""}function gl(n,e,t){if(!n||!e||!t)return"";let i=[];n.rare&&i.push(e.rare||t.rare?"\u4E0E\u4EB2\u9C7C\u540C\u4E3A\u73CD\u73E0\u5F02\u8272":"\u51FA\u73B0\u53CC\u4EB2\u672A\u663E\u73B0\u7684\u73CD\u73E0\u5F02\u8272");let s=["\u4F53\u8272","\u82B1\u7EB9","\u4F53\u578B","\u80C6\u91CF","\u597D\u5947\u5FC3","\u6D3B\u8DC3\u5EA6","\u9886\u5730\u6027"],r=Tx.map((o,a)=>{let c=Math.abs(n[o]-e[o]),l=Math.abs(n[o]-t[o]),u=n[o]>Math.max(e[o],t[o])+.085||n[o]<Math.min(e[o],t[o])-.085;return{score:u?1+Math.min(c,l):Math.abs(c-l),text:s[a]+(u?"\u8D85\u51FA\u53CC\u4EB2\u8303\u56F4":c<l?"\u66F4\u50CF\u6BCD\u9C7C":"\u66F4\u50CF\u7236\u9C7C")}});for(let{score:o,text:a}of r.sort((c,l)=>l.score-c.score)){if(i.length>=2||o<.055)break;i.push(a)}return i.join("\uFF0C")||"\u5404\u9879\u7279\u5F81\u63A5\u8FD1\u53CC\u4EB2"}var l8=Number.isSafeInteger;var Ax=n=>Math.max(n.mother.generation,n.father.generation)+1;var oT=3600,po=24*oT;var Cx=[[473,663,54,8,25,12],[1142,649,42,9,28,14],[320,590,36,7,20,9],[1003,704,60,8,26,13],[1240,590,48,9,27,12],[550,690,30,6,18,8],[437,639,45,6,16,8],[1083,680,33,7,19,10]];var Op=n=>{let e=1e4*Math.sin(n*7.81+1.3);return e-Math.floor(e)};function aT(n,e,t,i){let s=t+Cx[n][4]*po+Math.round((i-.5)*po);return{sex:e,born:t,mature:s,elder:t+Math.round((216+138*i)*po),marking:i}}function cT(n,e){return{mother:e.kin?.mother.marking??n.fish[e.mother].marking,father:e.kin?.father.marking??n.fish[e.father].marking,variation:e.variation}}function lT(n,e){let{mother:t,father:i,variation:s}=cT(n,e);return .4*(t+i)+.2*s}function Rx(n,e){let{k:t,x:i,y:s,mother:r,father:o,paired:a,laid:c,hatch:l,count:u}=e,h=[];for(let d=0;d<e.count;d++){let p=1e3+(e.id-1)*2+d,g=Op(p),v=structuredClone(e.kin),m=Ax(v),f=lT(n,{mother:r,father:o,variation:g,kin:v}),_=aT(t,Op(p+19)<.5?"\u96CC":"\u96C4",l,f),x=l+Cx[t][3]*po+Math.round((f-.5)*po),y=_.mature+po+Math.round(Op(p+31)*po),b=Ex(p,v.mother.genes,v.father.genes);h.push({id:p,kin:v,genes:b,generation:m,nest:e.id,k:t,x:i,y:s,mother:r,father:o,..._,grown:x,depart:y,variation:g,paired:a,laid:c,count:u})}return h}var M8=Number.isSafeInteger;function mo(n){let e=[...n.young,...n.archive||[]].sort((i,s)=>i.id-s.id);return[...new Set([...n.nests.map(i=>i.id),...e.map(i=>i.nest)])].sort((i,s)=>s-i).map(i=>{let s=n.nests.find(a=>a.id===i),r=e.filter(a=>a.nest===i),o=s||r[0];return{id:i,nest:s,kids:r,mother:o.mother,father:o.father,k:o.k}})}function Bp(n,e){let t=mo(n).find(u=>u.id===e);if(!t)return null;let{nest:i,kids:s}=t,r=s[0];if(i?i.laid>n.now:!r?.laid||r.count!==s.length)return null;let o=i?{...i}:{id:e,k:r.k,x:r.x,y:r.y,mother:r.mother,father:r.father,laid:r.laid,paired:r.paired,hatch:r.born,count:s.length},a=i?Rx(n,i):s.map(u=>({...u})),c=i?o.hatch+12:Math.min(n.now,...a.map(u=>u.depart)),l=c-o.hatch>120?31:10+Math.min(12,c-o.hatch);return{nest:o,young:a,preview:!!i,until:c,length:l}}var Px=n=>Math.min(1,Math.max(0,n));function Ix(n,e){let{laid:t,hatch:i}=n.nest,s=Math.min(n.length,Math.max(0,e)),r=s<8?t+(i-t-2)*s/8:s<=22?i+(s-10):i+12+(n.until-i-12)*Px((s-22)/9),o=Px((r-t)/(i-t)),a=s<8?o<.4?"\u5375\u9EC4\u521D\u73B0":o<.8?"\u80DA\u80CE\u663E\u5F62":"\u5373\u5C06\u7834\u58F3":s<10?"\u5373\u5C06\u7834\u58F3":s<14?"\u7834\u58F3\u800C\u51FA":s<=22?"\u521D\u6B21\u6E38\u52A8":r>=n.young[0].mature?"\u957F\u6210\u6210\u9C7C":r>=n.young[0].grown?"\u5E7C\u9C7C\u6210\u957F":"\u4ED4\u9C7C\u6210\u957F";return{at:r,phase:a,progress:o,elapsed:s}}var{max:Cr,min:Rr,hypot:Lx,sin:Vp,cos:Dx,atan2:Hp,asin:Gp,atan:uT,PI:kx,tan:hT,exp:fT}=Math,Ux=n=>String(Math.floor(n/60)).padStart(2,"0")+":"+String(Math.floor(n%60)).padStart(2,"0"),Wp=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0"),Jh=n=>new Date((n+28800)*1e3).toISOString().slice(5,16).replace("-"," \u6708 ").replace("T"," \u65E5 "),Nx=n=>n.toArray(),dT=n=>Math.floor(n/86400),pT=["\u8BFB\u6C34\u7EB9","\u63A0\u8FC7\u73CA\u745A","\u7ED5\u7740\u6D77\u8475","\u8F6C\u8EAB","\u89C5\u98DF","\u5C0F\u7FA4\u5DE1\u6E38","\u7A7F\u8FC7\u7901\u679D","\u968F\u7FA4\u6E38\u52A8","\u8212\u5F20","\u6ED1\u884C","\u6CE2\u52A8\u80F8\u9CCD","\u8F7B\u6446\u80CC\u9CCD","\u4F38\u5C55\u8155\u8DB3","\u6325\u52A8\u89E6\u987B","\u80CC\u58F3\u884C\u8D70","\u6CBF\u6C99\u9762\u79FB\u52A8","\u89E6\u624B\u968F\u6D41","\u6D6E\u6E38","\u6CBF\u9C7C\u7FA4\u8FB9\u7F18","\u7ED3\u7FA4"],go=B,mT=n=>n<9?It[n]?.[2]:n<18?Da[n-9]?.[2]:n===18?"\u84DD\u80CC\u3001\u94F6\u8179\uFF0C\u91D1\u8272\u6761\u7EB9\u63A5\u5230\u53C9\u5C3E\u3002\u5B83\u53EA\u8FFD\u9010\u94F6\u9CDE\u9C7C\u7FA4\u3002":"\u9047\u5230\u730E\u9C7C\u65F6\uFF0C\u9C7C\u7FA4\u5411\u4E24\u4FA7\u5206\u6D41\uFF0C\u518D\u4ECE\u540E\u65B9\u5408\u62E2\u3002",gT=[["\u73AF\u987E\u56DB\u5468","\u5728\u753B\u9762\u4E0A\u62D6\u52A8\uFF0C\u6EDA\u8F6E\u6216\u53CC\u6307\u8C03\u7126\u3002\u70B9\u9C7C\u6216\u9C7C\u5375\u8DDF\u62CD\uFF0C\u518D\u70B9\u7A7A\u767D\u56DE\u5230\u6C34\u4E2D\u3002"],["\u81EA\u5DF1\u6E38","\u6309\u4F4F\u5DE6\u4E0B\u89D2\u7684\u65B9\u5411\u76D8\u6E38\u52A8\uFF0C\u65C1\u8FB9\u7684\u6309\u94AE\u63A7\u5236\u6DF1\u6D45\u3002\u952E\u76D8\u7528 W A S D \u79FB\u52A8\uFF0CR \u4E0A\u6D6E\uFF0CF \u4E0B\u6F5C\uFF0C\u65B9\u5411\u952E\u8F6C\u5934\u3002"],["\u6C34\u4E0B\u6444\u5F71","\u7A7A\u683C\u6682\u505C\uFF0CH \u9690\u85CF\u6309\u94AE\uFF0CP \u62CD\u7167\u3002\u7167\u7247\u6CA1\u6709\u754C\u9762\uFF0C\u957F\u8FB9\u6700\u591A 3840 \u50CF\u7D20\u3002"],["\u8FD9\u7247\u6D45\u6E7E","\u4F4F\u5BA2\u8EAB\u4EFD\u3001\u4F53\u8272\u3001\u4EB2\u7F18\u548C\u80B2\u5E7C\u8FDB\u5EA6\u6765\u81EA\u6E38\u5149\u3002\u6C34\u4E0B\u5730\u5F62\u3001\u5C3A\u5EA6\u548C\u6E38\u52A8\u8DEF\u7EBF\u4E3A\u89C2\u8D4F\u91CD\u5EFA\u3002\u730E\u9C7C\u4E0E\u94F6\u9CDE\u9C7C\u5C5E\u4E8E\u6A21\u62DF\u79CD\u7FA4\u3002"],["\u72EC\u7ACB\u7684\u955C\u5934","\u8C03\u901F\u3001\u6682\u505C\u3001\u6708\u8272\u548C\u5BFC\u89C8\u53EA\u6539\u53D8\u8FD9\u4E2A\u89C6\u89D2\u3002\u4E0D\u4F1A\u52A0\u901F\u5B75\u5316\u3001\u6539\u53D8\u6C34\u8D28\u6216\u589E\u52A0\u6355\u98DF\u8BB0\u5F55\u3002"]];function Fx(n,e){let{box:t,btn:i,one:s,pane:r,strip:o}=k1(),a=s(".aCard"),c=s(".aShade"),l=s(".aBody"),u=s(".aFlash"),h=s(".aHint"),d=s(".aVeil"),p=matchMedia("(prefers-reduced-motion: reduce)"),g=new Ge,v=new Set,m=new Map,f=new Ge,_=new go,x=new go,y=new go,b=new go,S=new go,E=0,A=0,w=54,M=1,C=0,T="free",R=null,P=.636,L=0,U=-1,k=!1,F=1,V=0,W=null,Y=null,Q=null,ae=[],de=[],Z=null,O=null,q,ee,oe=!0,ce=!1,ie=!1,Ve=!1,z=!0,ze="",Ee="",ge=0,pe,He=[],ne,_e=!1,Oe=null,De=mx,N=(H,te)=>{let fe=s(H);fe.textContent!==te&&(fe.textContent=te)};function I(H){u.textContent=H,u.hidden=!1,clearTimeout(q),q=window.setTimeout(()=>u.hidden=!0,2840)}function $(H){h.hidden=!1,h.textContent=H,clearTimeout(ee),ee=window.setTimeout(()=>h.hidden=!0,5470)}function re(H){t.classList.toggle("aBare",ie=H),oe=!0,i("hide").setAttribute("aria-pressed",String(H)),H&&(h.hidden=!0,I("\u8F7B\u70B9\u753B\u9762\u6216\u6309 H \u6062\u590D")),r.focus({preventScroll:!0})}function ue(H,te,fe){let Se=i(H);Se.title!==fe&&(Se.innerHTML=np(te),Se.title=fe,Se.setAttribute("aria-label",fe))}function se(){let H=e.sound();ue("audio",H?"audio":"silent",H?"\u5173\u95ED\u6C34\u4E0B\u58F0\u97F3":"\u5F00\u542F\u6C34\u4E0B\u58F0\u97F3"),i("audio").setAttribute("aria-pressed",String(H)),ue("tone",V>.51?"sun":"moon",V>.51?"\u5207\u6362\u5230\u65E5\u5149":"\u5207\u6362\u5230\u6708\u8272"),ue("pause",k?"play":"pause",k?T==="tour"&&L>=ms?"\u91CD\u64AD\u5BFC\u89C8":"\u7EE7\u7EED\u64AD\u653E":"\u6682\u505C\u753B\u9762"),i("rate").textContent=F+"\xD7"}function Ie(H){!H&&T==="tour"&&L>=ms&&ke(0),k=H,se(),oe=!0}function ye(){t.dataset.mode=T;let H=T==="tour";a.hidden=T!=="watch"&&T!=="family",s(".aTimeline").hidden=s(".aStory").hidden=i("prev").hidden=i("next").hidden=!H,i("sail").hidden=T==="free",i("reel").hidden=H,s(".aFins").hidden=T!=="free",s(".aTag").hidden=H,s(".aGears").hidden=H,h.hidden=!0,H||(d.style.opacity="0"),U=-1,Ee="",oe=!0,se()}function Ne(){let H=wx(L),{segment:te,index:fe,clock:Se,shot:D}=H;return P=Se,V=W??H.night,fe!==U&&(U=fe,N(".aStory small",String(fe+1).padStart(2,"0")+"  /  12\u3000"+te.name),N(".aStory strong",te.line),N(".aStory p",te.voice)),o.value=String(L),o.setAttribute("aria-valuetext",Ux(L)+" \xB7 "+te.name),N(".aTimeline time",Ux(L)),o.style.setProperty("--play",100*L/ms+"%"),d.style.opacity=String(H.veil*.926),D}function ke(H){T!=="tour"&&(T="tour",Z=null,ge=0,W=null,F=1,ye()),M=1,L=Qe(H,0,ms),Ne(),oe=!0}function ve(H){_.fromArray(H.eye),x.fromArray(H.to),y.subVectors(x,_).normalize(),E=Hp(y.x,-y.z),A=Gp(Qe(y.y,-1,1)),w=H.fov,M=1}function Me(H=De){T="free",ge=0,Z=null,W=null,ve(H),ye(),$("\u62D6\u52A8\u73AF\u987E\u3000\xB7\u3000\u8F7B\u70B9\u8DDF\u62CD\u3000\xB7\u3000\u65B9\u5411\u76D8\u6216 WASD \u6E38\u52A8"),r.focus({preventScroll:!0})}function We(H){let te=si[H],fe=H===0?0:.317;P=te.t+fe*te.rate*te.seconds,V=te.night,Me(te.shot(fe,P))}function Fe(H){if(H.ref.startsWith("egg-")&&H.nest){je(H.nest);return}let te=H.ref==="school"&&de.find(Se=>Se.ref==="school")||H;Z=te,T="watch",ge=H.nest??0;let fe=bx(te);te.item.k<8&&te.center.x>1.16&&(fe.x=-.56*fe.z),te.item.k<8&&te.center.x<-1.16&&(fe.x=.55*fe.z),b.copy(fe),C=fe.length(),E=Hp(fe.x,fe.z),A=Gp(fe.y/C),w=te.item.k===19?54:te.item.k===8?49:39.6,te.item.k===19&&(C=1.698),M=1,ye(),r.focus({preventScroll:!0}),Te()}function Te(){if(!Z||T!=="watch")return;let H=Z.item,te=H.k,fe=H.profile;N(".aCard small",H.code+"\u3000\xB7\u3000"+H.stage),N(".aCard h2",H.common),N(".aCard em",H.latin);let Se=mT(te),D=pe.life.young.find(J=>J.id===H.id);D&&(Se=Aa(Bn(D,pe.life.now))),N(".aCard p",Se);let G=fe?"\u7B2C "+fe.generation+" \u4EE3\u3000\xB7\u3000"+fe.sex+"\u3000\xB7\u3000"+Cr(0,dT(H.now-fe.born))+" \u65E5\u9F84":te>=18?"\u6CA1\u6709\u4E2A\u4F53\u7F16\u53F7\u3000\xB7\u3000\u955C\u5934\u91CD\u5EFA":pT[te]+"\u3000\xB7\u3000\u6D45\u6E7E\u5E38\u9A7B";N(".aLine",G),i("family").hidden=!ge,i("peer").hidden=!1,i("detail").hidden=!1,N("[data-reef=detail] span","\u6F5C\u955C"),i("detail").setAttribute("aria-label","\u6253\u5F00\u6F5C\u955C"),N("[data-reef=peer] span","\u4E0B\u4E00\u4F4D"),i("peer").setAttribute("aria-label","\u6362\u4E00\u4F4D\u4F4F\u5BA2"),i("back").setAttribute("aria-label","\u7ED3\u675F\u8DDF\u62CD")}function je(H){let te=He.find(G=>G.id===H);if(!te){I("\u8FD9\u7A9D\u5C0F\u9C7C\u5DF2\u79BB\u5F00\u80B2\u5E7C\u533A");return}let fe=new go(...Yh(te.k,te.mother)),Se=!!te.kids.length;x.copy(fe),Se&&(x.y+=.125);let D=-Math.sign(fe.x);b.set(...Se?[D*.584,.241,.38]:[D*.283,.096,.162]),C=b.length(),E=Hp(b.x,b.z),A=Gp(b.y/C),T="family",ge=H,w=Se?46:34,M=1,Z=null,ye(),r.focus({preventScroll:!0}),X()}function X(){let H=He.find(K=>K.id===ge);if(!H)return;let te=H.nest,fe=H.kids[0],Se=te||fe,D=ge+"/"+pe.life.now;if(Ee===D)return;Ee=D;let G="\u7B2C "+ge+" \u7A9D";N(".aCard small",G+"\u3000\xB7\u3000"+(te?pe.life.now<te.laid?"\u7ED3\u5BF9\u4E2D":"\u5B75\u5316\u4E2D":"\u80B2\u5E7C\u4E2D")),N(".aCard h2",It[H.k][0]),N(".aCard em",Se.kin?"\u6BCD\u9C7C "+Wp(Se.kin.mother.uid)+"\u3000/\u3000\u7236\u9C7C "+Wp(Se.kin.father.uid):"\u80B2\u5E7C\u533A"),N(".aCard p",te?pe.life.now<te.laid?"\u4EB2\u9C7C\u521A\u521A\u7ED3\u5BF9\uFF0C\u5375\u8FD8\u6CA1\u6709\u51FA\u73B0\u3002":te.count+" \u679A\u5375\uFF0C\u9884\u8BA1 "+Jh(te.hatch)+" \u5B75\u5316\u3002":H.kids.length+" \u5C3E\u5C0F\u9C7C\uFF0C"+Jh(fe.born)+" \u5B75\u5316\u3002");let J=te?Cr(0,te.hatch-pe.life.now):0;N(".aLine",te?"\u8DDD\u9884\u8BA1\u5B75\u5316 "+Math.floor(J/3600)+" \u5C0F\u65F6 "+Math.floor(J%3600/60)+" \u5206":H.kids.map(K=>Wp(K.id)).join("\u3000\xB7\u3000")),i("family").hidden=!0,i("detail").hidden=!1,i("peer").hidden=!fe&&He.length<2,N("[data-reef=detail] span","\u6D45\u6E7E\u76F8\u518C"),i("detail").setAttribute("aria-label","\u56DE\u6D45\u6E7E\u67E5\u770B\u8FD9\u4E00\u7A9D"),N("[data-reef=peer] span",fe?"\u8DDF\u62CD\u4ED4\u9C7C":"\u4E0B\u4E00\u7A9D"),i("peer").setAttribute("aria-label",fe?"\u8DDF\u62CD\u8FD9\u7A9D\u5C0F\u9C7C":"\u4E0B\u4E00\u7A9D"),i("back").setAttribute("aria-label","\u79BB\u5F00\u80B2\u5E7C\u533A")}function be(){let H=e.water();if(!Y||!H?.life||H===pe&&ze)return;let te=pe;pe=H;let fe=pe.life,Se=[Math.floor(fe.now/120),fe.serial,fe.hatched,fe.departed,fe.succession?.deaths,...fe.nests.map(D=>D.id*2+ +(D.laid<=fe.now))].join("/");if(ze!==Se){ze=Se;let D=Z?.ref;if(Y.stock(H,e.animals()),ae=xx(Y,pe,e.animals()),de=yx(ae),He=mo(fe).filter(G=>G.nest||fe.young.some(J=>J.nest===G.id)),te&&T==="watch"&&D){let G=de.find(J=>J.ref===D);G?(Z=G,Te()):(Me(),I("\u8FD9\u4F4D\u4F4F\u5BA2\u5DF2\u79BB\u5F00\u955C\u5934"))}if(te&&T==="family"){let G=He.find(J=>J.id===ge);G?G.kids.length&&te.life.nests.some(J=>J.id===ge)&&(je(ge),I("\u8FD9\u7A9D\u5C0F\u9C7C\u521A\u521A\u5B75\u5316\u4E86")):(Me(),I("\u8FD9\u7A9D\u5C0F\u9C7C\u5DF2\u79BB\u5F00\u80B2\u5E7C\u533A"))}oe=!0}T==="family"&&X()}function we(){v.clear(),f.set(0,0),m.clear(),Oe=null,_e=!1,s(".aStick i").style.transform=""}function Re(){c.hidden=!0,R=null,r.focus({preventScroll:!0}),oe=!0}function xe(H){we(),h.hidden=!0,R=H,c.hidden=!1,s(".aSwitch").hidden=H==="help",N(".aPanel h2",H==="help"?"\u5982\u4F55\u4E0B\u6F5C":H==="spots"?"\u73CA\u745A\u6D45\u6E7E":H==="nests"?"\u80B2\u5E7C\u533A":"\u6D45\u6E7E\u4F4F\u5BA2");for(let[fe,Se]of[["spots","spots"],["list","list"],["nests","nests"]])i(fe).setAttribute("aria-pressed",String(H===Se));l.replaceChildren(),l.dataset.view=H;function te(fe,Se,D,G){let J=document.createElement(G?"button":"div"),K=document.createElement("small"),j=document.createElement("b"),me=document.createElement("span");K.textContent=fe,j.textContent=Se,me.textContent=D,J.append(K,j,me),G&&(J.onclick=()=>{Re(),G()}),l.append(J)}if(H==="spots")te("02:16","\u5B8C\u6574\u5BFC\u89C8","\u8DDF\u7740\u955C\u5934\u7A7F\u8FC7\u5341\u4E8C\u5904\u6F5C\u70B9",()=>{ke(0),Ie(!1)}),si.forEach((fe,Se)=>te(String(Se+1).padStart(2,"0"),fe.name,fe.line,()=>We(Se)));else if(H==="list"){let fe=[...de].filter(Se=>!Se.ref.startsWith("egg-")).sort((Se,D)=>D.item.k-Se.item.k);for(let Se of fe)te(Se.item.code,Se.item.common,Se.item.stage+(Se.nest?" \xB7 \u7B2C "+Se.nest+" \u7A9D":""),()=>Fe(Se))}else if(H==="nests"){He.length||te("\u6D45\u6E7E","\u80B2\u5E7C\u533A\u6682\u65F6\u7A7A\u7740","\u6709\u65B0\u7684\u5BB6\u5EAD\u5165\u4F4F\u540E\uFF0C\u5B83\u4EEC\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002");for(let fe of He){let Se=fe.nest,D=fe.kids[0],G=Se?Se.laid>pe.life.now?"\u521A\u521A\u7ED3\u5BF9":Se.count+" \u679A\u5375 \xB7 \u9884\u8BA1 "+Jh(Se.hatch)+" \u5B75\u5316":fe.kids.length+" \u5C3E \xB7 "+Jh(D.born)+" \u5B75\u5316";te("\u7B2C "+fe.id+" \u7A9D",It[fe.k][0],G,()=>je(fe.id))}}else gT.forEach(([fe,Se])=>te("",fe,Se));l.scrollTop=0,i("close").focus({preventScroll:!0})}function le(){if(T==="family"){let H=He.find(Se=>Se.id===ge),te=H?.kids[0],fe=te&&de.find(Se=>Se.item.id===te.id);fe?Fe(fe):H&&je(He[(He.indexOf(H)+1)%He.length].id)}else if(Z){let H=de.filter(te=>!te.ref.startsWith("egg-"));H.length&&Fe(H[(H.indexOf(Z)+1)%H.length])}}function Le(H){T==="tour"&&Me(De),M=Qe(M*H,.641,4.2),oe=!0}function et(H){if(T==="tour")return Ne();let te=(J,K)=>Number(v.has(J))-Number(v.has(K));E+=te("arrowright","arrowleft")*H*1.37,A=Qe(A+te("arrowup","arrowdown")*H*.916,-1.413,1.413);let fe=Dx(A),Se=Vp(E),D=Dx(E),G=w;if(T==="free"){y.set(Se*fe,Vp(A),-D*fe),b.set(D,0,Se);let J=(v.has("shift")?2.427:1.09)*H;S.copy(y).multiplyScalar(te("w","s")-f.y).addScaledVector(b,te("d","a")+f.x),S.y+=te("r","f")+ +(Oe==="rise")-+(Oe==="sink"),S.lengthSq()>0&&Q&&(S.clampLength(0,1).multiplyScalar(J),Q.walk(_,S),oe=!0),x.copy(_).add(y)}else{T==="watch"&&Z&&(x.copy(Z.center),Z.item.k===8&&(x.y-=.11)),b.set(Se*fe,Vp(A),D*fe).multiplyScalar(C);let J=T==="family"&&!_e?C:Q?.follow(x,b)??C;if(T==="watch"&&J<C*.72&&!_e){let me=new go(b.x*.4,C*.93,b.z*.68).setLength(C);Q.follow(x,me)>J+.24*C&&b.copy(me)}let K=T==="family"&&!_e?C:Q?.follow(x,b)??C,j=Cr(K,Rr(.127,C*.82));b.setLength(Rr(C,j)),_.copy(x).add(b),_.y=Qe(_.y,.062,6.413),G=Qe(w*C/Cr(.077,_.distanceTo(x)),w,76)}return N(".aScale",Math.round(M*10)/10+"\xD7"),{eye:Nx(_),to:Nx(x),fov:Qe(G/M,11,89)}}function kt(H,te,fe){let Se=te/fe,D=Se<1.15,G=H.fov;if(D||T==="family"||T==="watch"){let J=T==="family",K=T==="watch",j=T==="tour"&&[0,6,9,11].includes(U)?1.05:J?1.237:T==="free"?.776:1.012,me=(J||K)&&innerWidth>595?Rr(.46,(J?328:359)/innerWidth):0,Ce=Cr(1,Rr(3.29,j/(Se*(1-me))));G=Rr(104,360/kx*uT(Ce*hT(kx*G/360)))}return{...H,fov:G}}function bt(H,te,fe,Se=!1){if(Y){if(Y.pose(kt(H,te,fe),te,fe),!Se&&!ie&&(T==="watch"||T==="family")){let D=Y.camera;innerWidth>595?D.projectionMatrix.elements[8]-=Rr(.38,258/innerWidth):D.projectionMatrix.elements[9]-=.119,D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}Y.render(P,te,fe,V)}}let ui=0,hi=0,hc=0,fi=!0;function No(H){if(!Y)return;n.getDrawingBufferSize(g);let te=g.x,fe=g.y;if(!te||!fe||(fi!==e.online()&&(fi=!fi,I(fi?"\u5DF2\u91CD\u65B0\u8FDE\u4E0A\u6D45\u6E7E":"\u6B63\u5728\u91CD\u8FDE\uFF0C\u6682\u7528\u4E0A\u6B21\u7684\u6D45\u6E7E\u8BB0\u5F55")),(hi!==te||hc!==fe)&&(hi=te,hc=fe,oe=!0),be(),R&&!oe)||(k||R)&&!oe&&!v.size&&!Oe&&!f.lengthSq())return;let Se=k||R?0:H*F;T==="tour"?(L=Rr(ms,L+Se),L===ms&&!k&&(Ie(!0),I("\u5BFC\u89C8\u7ED3\u675F\u3002\u53EF\u4EE5\u81EA\u5DF1\u6E38\uFF0C\u6216\u91CD\u65B0\u51FA\u53D1\u3002"))):P+=Se,T==="watch"&&Y.arrange(P,fe),De=et(H),bt(De,te,fe),oe=!1,T!=="tour"&&(N(".aTag span",T==="family"?"\u80B2\u5E7C\u533A":T==="watch"?"\u8DDF\u62CD\u4E2D":"\u81EA\u7531\u6F5C"),N(".aTag small",Math.max(.1,6.6-De.eye[1]).toFixed(1)+" m")),(ui<=0||z||k)&&(se(),ui=.381,z=!1),ui-=H}function fc(){if(ce||!Y)return;let H=n.domElement,te=n.getSize(new Ge),fe=n.getPixelRatio(),Se=Rr(3840,n.capabilities.maxTextureSize,n.getContext().getParameter(n.getContext().MAX_RENDERBUFFER_SIZE)),D=Math.round(te.x*Se/Cr(te.x,te.y)),G=Math.round(te.y*Se/Cr(te.x,te.y)),J="\u6E38\u5149-\u7901\u6797\u4E4B\u95F4-"+(T==="tour"?si[U]?.name:T==="family"?"\u7B2C"+ge+"\u7A9D":Z?.item.common||"\u81EA\u7531\u6F5C")+"-"+Math.round(P*1e3)+".png";ce=!0,I("\u6B63\u5728\u51B2\u5370\u7167\u7247\u2026");try{n.setDrawingBufferSize(D,G,1),bt(De,D,G,!0),H.toBlob(K=>{if(ce=!1,!K){I("\u7167\u7247\u672A\u751F\u6210\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21");return}let j=URL.createObjectURL(K),me=document.createElement("a");me.href=j,me.download=J,document.body.append(me),me.click(),me.remove(),setTimeout(()=>URL.revokeObjectURL(j),3e4),t.open&&I("\u5DF2\u751F\u6210 "+D+" \xD7 "+G+" \u7684\u65E0\u754C\u9762\u7167\u7247")},"image/png")}catch{ce=!1,I("\u7167\u7247\u672A\u751F\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")}finally{n.setDrawingBufferSize(te.x,te.y,fe),oe=!0,n.getDrawingBufferSize(g),g.x&&g.y&&bt(De,g.x,g.y)}}function Cs(H){t.open&&(ne=H,Ve=!0,t.close())}t.onclose=()=>{we(),clearTimeout(q),clearTimeout(ee),u.hidden=h.hidden=!0,c.hidden=!0,R=null,ze="",document.body.classList.remove("snorkel"),Y?.dispose(),Y=null,Q=null,ae=[],de=[],He=[],Z=null,z=!0,Ve=!1,e.exit(),O?.isConnected&&O.getClientRects().length&&O.focus({preventScroll:!0}),O=null;let H=ne;ne=void 0,H?.(),e.wake()},t.oncancel=H=>{H.preventDefault(),R?Re():ie?re(!1):Z||T==="family"?Me():Cs()};function Fo(H="swim"){if(t.open||Ve||!e.water()?.life)return!1;let te=si.findIndex(fe=>fe.key===H);if(te<0&&!["swim","tour","nests","family"].includes(H)&&!/^nest-[1-9]\d{0,10}$/.test(H))return!1;O=document.activeElement instanceof HTMLElement?document.activeElement:null;try{let fe=innerWidth<626||n.capabilities.maxTextureSize<5192;if(Y=gx(n,fe),Q=Sx(Y.chunks),T="free",Z=null,ge=0,V=0,M=1,F=1,L=0,W=null,document.body.classList.add("snorkel"),t.showModal(),fi=e.online(),be(),re(!1),k=p.matches&&H!=="tour",H==="tour"?ke(0):We(Cr(0,te)),(H==="family"||H==="nests")&&xe("nests"),H.startsWith("nest-")){let Se=Number(H.slice(5));He.some(D=>D.id===Se)?je(Se):(I("\u8FD9\u7A9D\u5C0F\u9C7C\u5DF2\u7ECF\u79BB\u5F00\u80B2\u5E7C\u533A"),xe("nests"))}return No(0),!0}catch(fe){return console.warn("\u6C34\u4E0B\u89C6\u89D2\u521D\u59CB\u5316\u672A\u5B8C\u6210",fe instanceof Error?fe.name:""),t.open?Cs():(Y?.dispose(),Y=null,Q=null,document.body.classList.remove("snorkel")),e.report("\u6682\u65F6\u65E0\u6CD5\u5F00\u542F\u6C34\u4E0B\u89C6\u89D2\uFF0C\u5DF2\u56DE\u5230\u6D45\u6E7E"),!1}}function Ol(H){if(H==="exit")Cs();else if(H==="tone")W=V>.5?0:1,V=W,oe=!0,se();else if(H==="audio")e.toggleSound(),se();else if(H==="photo")fc();else if(H==="hide")re(!0);else if(H==="help")xe("help");else if(H==="close")Re();else if(H==="map"||H==="spots")xe("spots");else if(H==="list")xe("list");else if(H==="brood"||H==="nests")xe("nests");else if(H==="pause")Ie(!k);else if(H==="rate")F=F===1?.5:F===.5?.25:F===.25?2:1,Ie(!1);else if(H==="reel")ke(0),Ie(!1);else if(H==="prev"||H==="next"){let te=U+(H==="next"?1:-1);ke(Mx((te+si.length)%si.length))}else if(H==="sail"||H==="back")Me();else if(H==="in")Le(1.231);else if(H==="out")Le(1/1.231);else if(H==="detail"){if(T==="family"){let te=ge;Cs(()=>e.album(te))}else if(Z){let te=Z.ref;Cs(()=>e.inspect(te))}}else H==="peer"?le():H==="family"&&ge&&je(ge)}t.querySelectorAll("[data-reef]").forEach(H=>{let te=H.dataset.reef;H.onclick=()=>Ol(te)}),o.max=String(ms),o.addEventListener("input",()=>{ke(+o.value),L===ms&&Ie(!0)}),c.addEventListener("click",H=>{H.target===c&&Re()});let qi=s(".aStick");function dc(H){let te=qi.getBoundingClientRect();f.set((H.clientX-te.left-te.width*.5)/(.319*te.width),(H.clientY-te.top-te.height*.5)/(.319*te.height)).clampLength(0,1),s(".aStick i").style.transform="translate("+f.x*te.width*.31+"px,"+f.y*te.height*.31+"px)"}qi.onpointerdown=H=>{qi.setPointerCapture(H.pointerId),dc(H)},qi.onpointermove=H=>{qi.hasPointerCapture(H.pointerId)&&dc(H)},qi.onlostpointercapture=()=>{f.set(0,0),s(".aStick i").style.transform=""};for(let H of["rise","sink"]){let te=i(H);te.onpointerdown=fe=>{te.setPointerCapture(fe.pointerId),Oe=H},te.onlostpointercapture=()=>Oe=null,te.onclick=fe=>{fe.detail===0&&Q&&(Q.walk(_,S.set(0,H==="rise"?.344:-.344,0)),oe=!0)}}function Bl(H,te,fe){if(ie){re(!1);return}if(!Y)return;let Se=vx(H,te,innerWidth,innerHeight,Y,ae,fe);Se?Fe(Se):T==="family"||T==="watch"?Me():T==="tour"?Ie(!k):V>.53?$("\u591C\u5149\u866B\u3000\xB7\u3000\u6C34\u6D41\u6270\u52A8\u65F6\uFF0C\u4F1A\u6709\u84DD\u7EFF\u8272\u7684\u5FAE\u5149\u3002"):$("\u8F7B\u70B9\u4F4F\u5BA2\u8DDF\u62CD\u3000\xB7\u3000\u4ECE\u300C\u6F5C\u70B9\u300D\u91CC\u627E\u5B83\u4EEC")}let Vl=()=>{let[H,te]=Array.from(m.values());return H&&te?Lx(H.x-te.x,H.y-te.y):0},pc=0;return r.onpointerdown=H=>{H.button===0&&(r.focus({preventScroll:!0}),r.setPointerCapture(H.pointerId),m.set(H.pointerId,{x:H.clientX,y:H.clientY}),pc=0,_e=m.size>1)},r.onpointermove=H=>{let te=m.get(H.pointerId);if(!te)return;let fe=Vl(),Se=H.clientX-te.x,D=H.clientY-te.y;if(te.x=H.clientX,te.y=H.clientY,pc+=Lx(Se,D),pc<4&&!_e)return;if(_e=!0,h.hidden=!0,m.size>1){fe>6&&Le(Vl()/fe);return}T==="tour"&&Me();let G=2.53/innerHeight/Math.max(1,M);E-=Se*G,A=Qe(A+D*G,-1.404,1.404),oe=!0},r.onpointerup=H=>{m.delete(H.pointerId)&&(!m.size&&!_e&&Bl(H.clientX,H.clientY,H.pointerType!=="mouse"),m.size||(_e=!1))},r.onpointercancel=r.onlostpointercapture=H=>{m.delete(H.pointerId)},r.onwheel=H=>{H.preventDefault(),Le(fT(-.0017*H.deltaY*(H.deltaMode===1?13:1)))},r.ondblclick=H=>H.preventDefault(),t.onkeydown=H=>{if(H.stopPropagation(),H.metaKey||H.ctrlKey||H.altKey||H.key==="Escape"||R)return;let te=H.key.toLowerCase();if(!(H.target===o&&["arrowleft","arrowright","home","end"].includes(te))){if(te==="h"&&!H.repeat)re(!ie);else if(te==="p"&&!H.repeat)fc();else if(te===" "&&!(H.target instanceof HTMLButtonElement)&&!H.repeat)Ie(!k);else if(["w","s","a","d","r","f","shift","arrowup","arrowdown","arrowleft","arrowright"].includes(te))(T==="tour"||T!=="free"&&!te.startsWith("arrow"))&&Me(),v.add(te),h.hidden=!0,oe=!0;else if(te==="="||te==="+")Le(1.21);else if(te==="-")Le(1/1.21);else if(te==="0")We(0);else return;H.preventDefault()}},t.onkeyup=H=>v.delete(H.key.toLowerCase()),window.addEventListener("blur",we),window.addEventListener("resize",()=>{oe=!0}),{launch:Fo,get active(){return t.open},draw(H){if(t.open)try{No(H)}catch{Cs(()=>e.report("\u6C34\u4E0B\u753B\u9762\u6682\u65F6\u65E0\u6CD5\u663E\u793A\uFF0C\u5DF2\u8FD4\u56DE\u6D45\u6E7E"))}}}}var An=n=>Math.min(1,Math.max(0,n)),Zs=(n,e,t,i)=>n+(e-n)*-Math.expm1(-t*i),xT={forage:.59,hunters:.4,recyclers:.42,refuge:.35,hunt:0,recycle:0,production:0,competition:0,balance:.88};var F8=Object.keys(xT),vT=12e3;var yT=["algae","phyto","zoo","prey","waste"],bT={algae:46e-5,phyto:36e-5,zoo:36e-5,prey:49e-5,waste:.0011};function qp(){return{algae:0,phyto:0,zoo:0,prey:0,waste:0}}function zx(n,e,t){let i=qp(),s=0,r=0;for(let o of yT){let a=n[o],c=e[o]*bT[o];if(!c)continue;let l=c/t/(a+.045),u=a/(a+(o==="waste"?.032:.139)),h=l/(2.6+l),d=Math.min(a/c,u*(1-.31*h));n[o]=Math.max(0,a-d*c),i[o]=d,s+=c*h,r+=c}return n.web.competition=Zs(n.web.competition,r?s/r:0,32,t),i}function Ox(n,e,t){let i=n.web,s=n.habitat,r=1-s.flow,o=An(.4*n.quality+.6*n.oxygen);i.refuge=An(.44*s.grass+.36*s.coral+.12*s.film+.08*r);let a=e*(.84+.36*s.flow+.82*Math.max(0,.77-n.quality)),c=n.waste*-Math.expm1(-(1.13+n.oxygen*(1.48+4.25*i.recyclers))*t);n.waste-=Math.min(n.waste,c+n.waste*a*t*.77);let l=Math.min(.14*(1-i.recyclers),.113*c),u=.14*i.recyclers*(.32+.46*(1-o))*t;i.recyclers=An(i.recyclers+(l-u)/.14),i.recyclers=Zs(i.recyclers,.32,.26*a,t),i.recycle=An(c/(t*.56)),n.nutrients=An(n.nutrients+.72*c+.55*u);let h=n.light*n.nutrients/(.18+n.nutrients)*t,d=4.6*h*n.algae*(1-n.algae),p=9.3*h*n.phyto*(1-n.phyto),g=Math.min(1,n.nutrients/Math.max(1e-20,d+p)),v=d*g,m=p*g;n.nutrients=An(n.nutrients-v-m),i.production=An((v+m)/(t*1.62));let f=Math.min(n.phyto,.94*n.zoo*n.phyto*t),_=Math.min(n.zoo,.31*n.prey*n.zoo*t),x=Math.min(n.waste,.48*n.prey*n.waste*t),y=(.16*n.algae+.22*n.phyto+.16*n.zoo+.093*n.prey)*t;n.algae=An(n.algae+v-.16*n.algae*t),n.phyto=An(n.phyto+m-.22*n.phyto*t-f),n.zoo=An(n.zoo+.61*f-.16*n.zoo*t-_),n.prey=An(n.prey+.6*_+.56*x-.093*n.prey*t),n.waste=An(n.waste-x+.53*y+.19*(f+_+x)+.28*u),n.algae=Zs(n.algae,.55,.32*a,t),n.phyto=Zs(n.phyto,.53,.66*a,t),n.zoo=Zs(n.zoo,.57,.85*a,t),n.prey=Zs(n.prey,.54,.38*a,t),n.nutrients=Zs(n.nutrients,.44,1.04*a,t)}function Bx(n,e,t,i){let s=n.web,r=An(.42*n.quality+.58*n.oxygen),o=(.33+.67*Math.sqrt(n.light))*(1-.72*s.refuge)*(.48+.52*r),a=Math.min(s.forage,.88*o*s.hunters*s.forage*e),c=a/e;s.hunt=An(c/.18);let l=a*vT,u=s.pending+l,h=Math.floor(u);s.pending=u-h,h&&(s.captures+=h,s.lastCatch=n.lastUpdate+t*(1-s.pending/l));let d=.59*i*(1-s.forage)*r,p=.49*(.62*a)*(1-s.hunters)*r,g=.62*s.forage*(.057+.16*(1-r))*e,v=.35*s.hunters*(.096+.18*(1-r))*e;s.forage=An(s.forage-a+(d-g)/.62),s.hunters=An(s.hunters+(p-v)/.35);let m=.15+.46*n.habitat.flow;s.forage=Zs(s.forage,.62+.14*s.refuge,m,e),s.hunters=Zs(s.hunters,.35,.58*m,e),n.waste=An(n.waste+.25*(i-d+.62*a-p)+.51*(g+v))}function Vx(n){let e=n.web,t=Math.min(1,e.forage/.36,e.hunters/.25,e.recyclers/.21,n.zoo/.25,n.prey/.27,n.phyto/.3,n.algae/.35);e.balance=An(.4*n.quality+.27*n.oxygen+.21*t+.12*(1-e.competition))}var Pr=n=>Math.min(1,Math.max(0,n));function Hx(n){let e=Pr(n);return e*e*(3-2*e)}var Gx=n=>Math.floor((n+28800)/86400)*86400-28800;function xn(n){return new Date((n+28800)*1e3).toISOString().slice(11,16)}function _T(n){let e=Gx(n),t=new Date((e+28800)*1e3).getUTCFullYear(),i=Date.UTC(t,0,1)/1e3,s=Math.PI/180,r=2*Math.PI*(e+28800-i)/(Date.UTC(t+1,0,1)/1e3-i),{sin:o,cos:a,tan:c,acos:l}=Math,u=229.18*(75e-6+.001868*a(r)-.032077*o(r)-.014615*a(2*r)-.040849*o(2*r)),h=.006918-.399912*a(r)+.070257*o(r)-.006758*a(2*r)+907e-6*o(2*r)-.002697*a(3*r)+.00148*o(3*r),d=l(a(90.833*s)/(a(31.221*s)*a(h))-c(31.221*s)*c(h))/s*240,p=e+28800+(720-4*121.545-u)*60;return{date:e,rise:Math.round(p-d),set:Math.round(p+d)}}function MT(n){return n===0?"\u6674":n===1?"\u5C11\u4E91":n===2?"\u591A\u4E91":n===3?"\u9634":n===45||n===48?"\u96FE":n>=95?"\u96F7\u96E8":n===85||n===86?"\u9635\u96EA":n>=80&&n<=82?"\u9635\u96E8":n>=71&&n<=77?"\u96EA":[56,57,66,67].includes(n)?"\u51BB\u96E8":n>=51&&n<=55?"\u6BDB\u6BDB\u96E8":n===61||n===63||n===65?n===61?"\u5C0F\u96E8":n===63?"\u4E2D\u96E8":"\u5927\u96E8":"\u5929\u6C14\u53D8\u5316\u4E2D"}function qa(n,e,t=!1){let i=e?.days.find(C=>C.date===Gx(n)),{rise:s,set:r}=i||_T(n),o=n<(s+r)/2,a=(o?n-s:r-n)/60,c=1-Hx((a+38)/48),l=Hx((a+5)/70),u=(1-c)*(1-l),d=[(1-c)*l,o?0:u,c,o?u:0],p=Pr(Math.sin(Math.PI*Pr((n-s)/(r-s)))),g=Pr((n-s)/(r-s)),v=e?n-e.weather.observed:1/0,m=e&&v>=-300&&v<=7200?e.weather:null,f=m?t||v>2100||n-e.fetched>1500?"cached":"fresh":"offline",_=m?.code??-1,x=_>=71&&_<=77||_===85||_===86,y=_>=51&&_<=67||_>=80&&_<=82||_>=95,b=m?Pr(Math.sqrt(m.rain/1.65)+(y?.19:x?.1:0)):0,S=m?Pr(m.cloud/100):0,E=m?Pr(m.wind/12):0,A=_===45||_===48?1:x?.47:0,w=m?MT(_):null,M=c>.56?"\u591C\u95F4":u>.32?o?"\u6668\u66E6":"\u66AE\u8272":"\u767D\u5929";return{now:n,location:"\u4E0A\u6D77 \xB7 \u6D66\u4E1C",zone:"Asia/Shanghai",rise:s,set:r,estimated:!i,mix:d,stage:M,height:p,x:g,status:f,weather:m?{...m,name:w}:null,cloud:S,wind:E,rain:b,fog:A,rest:Pr(c+.27*u+.11*S+.065*b)}}var Xp=n=>Math.max(0,Math.min(1,n));function Wx(n,e,t){let i=n.habitat,s=n.lastUpdate+t*.5,r=(u,h,d)=>u+(Xp(h)-u)*-Math.expm1(-t/(86400*d)),o=.43+.24*Math.sin(s*2*Math.PI/44714);i.flow=r(i.flow,o+.32*Xp(e),.004);let a=Xp(1.25*Math.min(n.quality,n.oxygen+.12)-.24),c=n.nutrients/(.12+n.nutrients),l=Math.sqrt(n.light);i.plankton=r(i.plankton,.54*n.phyto+.36*n.zoo+.16*i.flow,.11),i.film=r(i.film,n.algae*(.27+.6*l+.33*c)+n.waste*.32-i.flow*.11,.74),i.grass=r(i.grass,a*(.26+c*(.26+1.52*l)),1.65),i.coral=r(i.coral,a*(.39+.44*l+.34*i.plankton+.14*i.flow-.31*Math.max(0,i.film-.57)),3.8)}var wT=[["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,1],["\u6742\u98DF","\u85FB\u7C7B\u3001\u6D6E\u6E38\u52A8\u7269","algae","zoo",.7,1],["\u6742\u98DF","\u6D6E\u6E38\u52A8\u7269\u3001\u85FB\u7C7B","zoo","algae",.72,1.08],["\u6742\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269\u3001\u85FB\u7C7B","prey","algae",.61,.98],["\u8349\u98DF","\u7901\u9762\u85FB\u7C7B","algae","algae",1,1.04],["\u8089\u98DF","\u5C0F\u578B\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.12],["\u6742\u98DF","\u6D6E\u6E38\u52A8\u7269\u3001\u6D6E\u6E38\u690D\u7269","zoo","phyto",.8,1.13],["\u8089\u98DF","\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.12],["\u6EE4\u98DF","\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,.68],["\u8349\u98DF","\u6D77\u85FB\u4E0E\u6D77\u8349","algae","algae",1,.72],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,.87],["\u8089\u98DF","\u5C0F\u578B\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,1.18],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269","prey","prey",1,.89,!0],["\u6742\u98DF","\u5C0F\u578B\u5E95\u6816\u52A8\u7269\u3001\u788E\u5C51","prey","waste",.67,.92],["\u8150\u98DF","\u6709\u673A\u788E\u5C51\u3001\u85FB\u7C7B","waste","algae",.76,.83,!0],["\u8089\u98DF","\u5E95\u6816\u5C0F\u52A8\u7269\u3001\u788E\u5C51","prey","waste",.85,.57,!0],["\u6DF7\u5408\u8425\u517B","\u5171\u751F\u85FB\u4F9B\u80FD\u3001\u6D6E\u6E38\u52A8\u7269","zoo","zoo",1,.48],["\u6444\u98DF","\u6D6E\u6E38\u690D\u7269\u3001\u6D6E\u6E38\u52A8\u7269","phyto","zoo",.85,.46,!0]],{max:Ti,min:xl,abs:Y8,exp:ST,sin:qx,PI:Xx}=Math,Ht=n=>xl(1,Ti(0,n)),Zx=n=>Number.isFinite(n)&&n>=0;var TT=n=>Number.isSafeInteger(n)&&n>=0;function ET(n){let e=Ht(n.height??1-(n.rest??0)),t=(n.mix?.[0]??e)+.23*((n.mix?.[1]??0)+(n.mix?.[3]??0));return Ht((.72*e+.28*t)*(1-.39*Ht(n.cloud??0)-.14*Ht(n.rain??0)-.09*Ht(n.fog??0)))}function jx(n){n.quality=Ht(1-.65*n.waste-.44*Ti(0,n.nutrients-.53)-.12*Ti(0,n.phyto-.78)-.78*Ti(0,.81-n.oxygen)),Vx(n)}var Yx=n=>.063+.022*(1-n.activity);function $x(n,e){if(!TT(e))throw Error("invalid pellet count");let t=n.eco;t.uneaten+=e,t.waste=Ht(t.waste+e*.0052),jx(t)}function Xa(n,e,t,i){return n+(e-n)*(1-ST(-t*i))}function AT(n){return Ht(Ti((.79-n.quality)/.32,(.71-n.oxygen)/.19,(n.waste-.28)/.49))}function Jx(n,e,t){let i=n.eco,s=t/86400,r=i.lastUpdate+t*.5,o=i.light=ET(e),a=Ht(e.mix?.[2]??e.rest??1-o),c=.84+.16*qx(r*2*Xx/44714);Ox(i,c,s);let l=qp(),u=0,h=0,d=0;for(let b of n.life?.young??[])r<b.born||r>=b.depart||(d+=.14+.86*Ht((r-b.born)/(b.mature-b.born)));h+=d,l.zoo=s*d*10.5,l.phyto=s*d*3.5;let p=i.web.forage*(.48+.52*Math.sqrt(o))*s;l.zoo+=p*420,l.phyto+=p*310;let g=[];for(let b of n.animals){let S=i.fish[b.id],[,,E,A,w,M,C]=wT[b.k],T=C?a:1-a,R=(.52+.48*T)*(.76+.48*S.activity),P=M*(.49+.55*R);h+=R,S.ageDays+=s;let L=b.k===16?.78*o:0;S.hunger=Ht(S.hunger+Ti(0,P-L)*s);let U=qx(r%3600*2*Xx/3600+b.seed*42+b.id*.94),k=Ht((S.hunger-.265+.025*S.curiosity)*4.6),F=Ht((U+.22)*1.52+.55*k),V=Ht(.135+.76*F+.35*Ti(0,S.hunger-.56)),W=Ht((S.hunger-.6)/.22),Y=.34+.66*Ti(T,.78*W),Q=s*M*3.65*k*V*Y/Yx(S),ae=Q*w,de=Q-ae;l[E]+=ae,l[A]+=de,g.push({p:S,a:E,b:A,first:ae,second:de,motion:R,foraging:k>.23&&V>.58&&(T>.4||S.hunger>.63)})}let v=zx(i,l,s),m=d*s*(v.zoo*10.5+v.phyto*3.5);i.waste=Ht(i.waste+m*14e-5),Bx(i,s,t,p*(v.zoo*420+v.phyto*310)*36e-5);for(let{p:b,a:S,b:E,first:A,second:w,foraging:M,motion:C}of g){let T=v[S]*A+v[E]*w,R=T*Yx(b);b.hunger=Ht(b.hunger-R),b.foraging=T>0&&M,u+=T,b.natural+=T;let P=xl(i.oxygen+.08,i.quality+.11,1),L=Ht((b.hunger-.48)*1.88),U=Ht(1.02-.128*C-.51*L-.54*(1-P));b.energy=Ht(Xa(b.energy,U,5.8,s)+.32*R);let k=.65*L+.51*Ti(0,.64-b.energy)+.76*Ti(0,.83-i.quality)+.56*Ti(0,.73-i.oxygen);b.health=Ht(Xa(b.health,Ht(.987-k),k>.2?1.48:.87,s));let F=.86+.26*Ht(.622+.93*(.384-b.hunger)-.73*(1-b.health));b.mass=Ti(.86,xl(1.12,Xa(b.mass,F,.39,s)))}i.natural+=u,i.waste=Ht(i.waste+u*14e-5);let f=AT(i);f>0&&(i.waste*=Math.exp(-3.5*f*s),i.nutrients=Xa(i.nutrients,.4,1.9*f,s),i.oxygen=Xa(i.oxygen,.91,14*f,s));let _=.846+.03*(e.wind??0)+.021*c,x=.032*o*i.habitat.grass-.014*i.web.recycle-.008*(i.web.forage+i.web.hunters),y=_+x+.143*o*(i.algae+i.phyto)-.41*i.waste-.042*(1-o)*(i.algae+i.phyto)-.021*h/48;i.oxygen=Ht(Xa(i.oxygen,Ht(y),10.4,s)),jx(i),Wx(i,e.wind??0,t),i.day+=s,i.lastUpdate+=t}function Yp(n,e,t=15){if(!Zx(t))throw Error("invalid ecology duration");if(t>86400)return CT(n,n.eco.lastUpdate+t);for(let i=t;i>0;i-=300)Jx(n,e,xl(i,300))}function CT(n,e,t){let i=n.eco;if(!Zx(e)||e>253402300799)throw Error("invalid ecology clock");if(e<=i.lastUpdate)return;let s=Ti(0,e-i.lastUpdate-30*86400);if(s){i.day+=s/86400,i.lastUpdate+=s;for(let r of n.animals)i.fish[r.id].ageDays+=s/86400;t?.(i.lastUpdate)}for(;e-i.lastUpdate>1e-6;){let r=xl(300,e-i.lastUpdate);Jx(n,qa(i.lastUpdate+r/2,null),r),t?.()}i.lastUpdate=e}function Kx(n,e){let t=()=>{let{eco:c,animals:l}=structuredClone(n);return{version:5,tick:0,animals:l,eco:c,life:{young:c.life.young}}},i=t(),s=t(),r=[];e==="grass"&&(s.eco.habitat.grass*=.4);let o=c=>[c.quality,c.oxygen,c.waste,c.phyto,c.web.refuge,c.web.forage,c.web.captures-a],a=i.eco.web.captures;for(let c=0;c<=864&&(c%36===0&&r.push({t:c/12,a:o(i.eco),b:o(s.eco)}),c!==864);c++){let l=qa(i.eco.lastUpdate+150,null);e==="waste"&&c%288===0&&$x(s,24),Yp(i,l,300),Yp(s,e==="cloud"?{...l,cloud:1}:l,300)}return r}var Kh=n=>document.getElementById(n),Qx=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0"),Zp=n=>new Date((n+28800)*1e3).toISOString().slice(0,16).replace("T"," "),Qh=n=>(n*100).toFixed(1)+"%",vl=n=>"fish:"+n;function yt(n,e="",t=""){let i=document.createElement(n);return i.className=t,i.textContent=e,i}function vo(n,e,t=""){let i=yt("button",n,t);return i.onclick=e,i}function Ir(...n){let e=yt("div","","brRow");return e.append(...n),e}function ev(n,e,t,i){let s=document.createElement("select");s.setAttribute("aria-label",i);for(let[r,o]of n)s.add(new Option(o,String(r)));return s.value=String(e),s.onchange=()=>t(s.value),s}function tv({water:n,animals:e,portrait:t,go:i,showNest:s,wake:r,notify:o,inspect:a}){let c=Kh("soundings"),l=Kh("brBody"),u=0,h=new Set,d=()=>{c.close(),r()};Kh("brExit").onclick=d,c.onclose=()=>{u++,r()},c.onclick=E=>{E.target===c&&d()};function p(E){return u++,Kh("brTitle").textContent=E,l.replaceChildren(),l.scrollTop=0,c.open||c.showModal(),u}async function g(E,A){let w=p("\u8DE8\u7A9D\u65CF\u8C31");l.append(yt("p","\u6B63\u5728\u7FFB\u5F00\u5BB6\u65CF\u8BB0\u5F55\u2026"));let M=async k=>{let F=await fetch(k,{cache:"no-store"});if(!F.ok)throw Error();return F.json()},C,T;try{[C,T]=await Promise.all([M("./lineage"),location.pathname.startsWith("/apps/")?M("/api/island").catch(()=>null):null])}catch{w===u&&l.replaceChildren(yt("p","\u672A\u8BFB\u5230\u65CF\u8C31\uFF0C\u539F\u6709\u76F8\u518C\u4ECD\u53EF\u4F7F\u7528\u3002"),vo("\u91CD\u65B0\u8BFB\u53D6",()=>g(E,A)));return}if(w!==u)return;let R=new Map(C.members.map(k=>[k.uid,k])),P=k=>[k.name||(k.k===2?"\u5C0F\u4E11\u9C7C":It[k.k][0]),Qx(k.uid)].join(" "),L=C.members.sort((k,F)=>F.nest-k.nest||k.uid-F.uid);h=new Set(T?.personal.following.filter(k=>k.app==="tide").map(k=>k.target)||[]);let U=k=>{let F=R.get(k);if(!F){l.replaceChildren(yt("p","\u6CA1\u6709\u627E\u5230\u8FD9\u6761\u9C7C\u7684\u8BB0\u5F55\u3002"),vo("\u67E5\u770B\u6700\u8FD1\u4E00\u7A9D",()=>g()));return}l.replaceChildren(),l.append(ev(L.map(ie=>[ie.uid,P(ie)+" \xB7 "+ie.stage]),k,ie=>U(+ie),"\u9009\u62E9\u9C7C\u7684\u7EC8\u8EAB\u7F16\u53F7"));let V=L.filter(ie=>ie.nest&&ie.nest===F.nest&&ie.uid!==k),W=L.filter(ie=>ie.parents.includes(k)),Y=F.parents.map(ie=>R.get(ie)).filter(Boolean);function Q(ie,Ve,z=!1){let ze=z?yt("div","","brFish focal"):vo("",()=>U(ie.uid),"brFish"),Ee=new Image;return Ee.alt="",Ee.src=t(ie),ze.append(Ee,yt("small",Ve+" \xB7 "+ie.sex),yt("b",P(ie)),yt("small","\u7B2C "+ie.generation+" \u4EE3 \xB7 "+ie.stage)),ze}Y.length&&l.append(Ir(...Y.map(ie=>Q(ie,ie.sex==="\u96CC"?"\u6BCD\u9C7C":"\u7236\u9C7C"))),yt("div","","twig"));let ae=Q(F,F.nest?"\u7B2C "+F.nest+" \u7A9D":"\u5BB6\u65CF\u8D77\u70B9",!0);l.append(Ir(ae,...V.map(ie=>Q(ie,"\u540C\u7A9D"))));let de=vo("",async()=>{let ie=!h.has(vl(k));de.disabled=!0;try{if(!(await fetch("/api/island/personal",{method:"POST",headers:{"Content-Type":"application/json","X-Portal":"1"},body:JSON.stringify({op:"follow",app:"tide",target:vl(k),on:ie})})).ok)throw Error();ie?h.add(vl(k)):h.delete(vl(k))}catch{de.textContent="\u540C\u6B65\u5931\u8D25\uFF0C\u91CD\u8BD5";return}finally{de.disabled=!1}Z()},"brHot");function Z(){let ie=h.has(vl(k));de.textContent=ie?"\u5DF2\u5173\u6CE8 \xB7 \u53D6\u6D88":"\u5173\u6CE8 "+Qx(k),de.setAttribute("aria-pressed",String(ie))}Z();let O=Ir();T?.personal&&O.append(de);let q=n().life;if((Object.keys(q.fish).find(ie=>q.fish[ie].uid===k)||q.young.some(ie=>ie.id===k))&&(O.append(vo("\u5728\u6D45\u6E7E\u8DDF\u968F",()=>{d(),i(k)})),O.append(vo("\u7528\u6F5C\u955C\u770B",()=>{a(k)||g(k)}))),F.nest&&[...q.young,...q.archive].some(ie=>ie.nest===F.nest)&&O.append(vo("\u770B\u8FD9\u4E00\u7A9D",()=>{d(),s(F.nest)})),l.append(O),W.length){l.append(yt("h3","\u4E0B\u4E00\u4EE3 \xB7 "+W.length+" \u5C3E"));for(let ie of new Set(W.map(Ve=>Ve.nest)))l.append(Ir(...W.filter(Ve=>Ve.nest===ie).map(Ve=>Q(Ve,"\u7B2C "+Ve.nest+" \u7A9D"))))}let oe=F.genes;if(oe){l.append(yt("h3","\u82B1\u7EB9\u4E0E\u6027\u683C"),yt("p",Wa(oe)));for(let[ie,Ve]of[["bold","\u5927\u80C6"],["curiosity","\u597D\u5947"],["activity","\u6D3B\u8DC3"],["aggression","\u597D\u6597"]]){let z=yt("span","","brScale"),ze=yt("i");ze.style.width=Qh(oe[ie]),z.append(ze);for(let Ee of Y)if(Ee.genes){let ge=yt("b");ge.style.left=Qh(Ee.genes[ie]),ge.style.background=Ee.sex==="\u96CC"?"#ffbe89":"#bcdbff",z.append(ge)}l.append(Ir(yt("small",Ve),z,yt("small",Math.round(oe[ie]*100)+" / 100")))}Y.length===2&&l.append(yt("p","\u6A59\u70B9\u4E3A\u6BCD\u9C7C\uFF0C\u84DD\u70B9\u4E3A\u7236\u9C7C\u3002"+gl(oe,Y[0].genes,Y[1].genes)))}l.append(yt("h3","\u751F\u5E73\u8BB0\u5F55"));let ce=C.history.filter(ie=>ie.uid===k);for(let ie of ce)l.append(Ir(yt("small",Zp(ie.at)),yt("b",(ie.nest?"\u7B2C "+ie.nest+" \u7A9D \xB7 ":"")+ie.action)));ce.length||l.append(yt("p","\u5C1A\u65E0\u7E41\u80B2\u6216\u8FC1\u5F99\u8BB0\u5F55\u3002")),l.scrollTop=0};U(E??(A?L.find(k=>k.nest===A)?.uid||0:L[0]?.uid))}function v(){p("\u5E73\u884C\u6D45\u6E7E");let E=structuredClone({eco:n(),animals:e()}),A="grass",w=24,M,C=yt("section"),T=document.createElement("input"),R=U=>{A=U,M=Kx(E,A),L()},P=ev([["grass","\u6D77\u8349\u4E30\u5EA6\u964D\u4F4E\u516D\u6210"],["waste","\u6BCF\u5929\u591A\u51FA 24 \u7C92\u6B8B\u9975"],["cloud","\u8FDE\u7EED\u4E09\u5929\u9634\u4E91\u8986\u76D6"]],A,R,"\u6539\u53D8\u5B9E\u9A8C\u7EC4\u6761\u4EF6");T.type="range",T.min="0",T.max="24",T.value="24",T.setAttribute("aria-label","\u6BCF\u6B65\u4E09\u5C0F\u65F6"),T.oninput=()=>{w=+T.value,L()},l.append(yt("p",Zp(E.eco.lastUpdate)+" \xB7 \u4ECE\u5F53\u524D\u6C34\u4F53\u590D\u5236\u4E24\u4EFD\uFF0C\u6309\u76F8\u540C\u7684\u592A\u9633\u9AD8\u5EA6\u63A8\u6F14\u4E09\u5929\u3002\u53EA\u6539\u53D8\u53F3\u7EC4\u7684\u4E00\u4E2A\u6761\u4EF6\u3002"),P,T,C,yt("p","\u91C7\u7528\u6D45\u6E7E\u751F\u6001\u6A21\u578B\uFF0C\u56FA\u5B9A\u8D77\u59CB\u9C7C\u7FA4\u4E0E\u80B2\u5E7C\u540D\u5355\uFF0C\u4E0D\u5199\u56DE\u539F\u7F38\u3002\u6355\u98DF\u5C3E\u6570\u7531\u6A21\u578B\u4E2D\u7684\u751F\u7269\u91CF\u6298\u7B97\u3002"));function L(){let{a:U,b:k,t:F}=M[w];C.replaceChildren(Ir(yt("b",F+" \u5C0F\u65F6"),yt("small","\u5BF9\u7167\u7EC4"),yt("small","\u5B9E\u9A8C\u7EC4"))),["\u6C34\u8D28","\u6EB6\u6C27","\u5E9F\u7269","\u6D6E\u6E38\u690D\u7269","\u8349\u7901\u5E87\u62A4","\u9975\u9C7C\u4E30\u5EA6","\u65B0\u589E\u6355\u98DF"].forEach((V,W)=>{let Y=de=>W===6?de+" \u5C3E":Qh(de),Q=Ir(yt("span",V),yt("span",Y(U[W])),yt("span",Y(k[W]))),ae=Math.max(1,U[W],k[W]);for(let de=1;de<=2;de++)Q.children[de].style.setProperty("--len",Qh((de===1?U[W]:k[W])/ae));C.append(Q)})}R(A)}let m=0,f=!1,_="",x=()=>{try{return JSON.parse(localStorage.getItem("reef-notes-24")||"[]")}catch{return[]}};function y(E){Date.now()-m>18e3&&!f&&(_=E)}function b(E){if(!_||f||c.open)return;let A=_;_="",f=!0,m=Date.now();try{let w=document.createElement("canvas"),M=Math.min(1,800/Math.max(E.width,E.height));w.width=E.width*M,w.height=E.height*M,w.getContext("2d").drawImage(E,0,0,w.width,w.height);let C=w.toDataURL("image/jpeg",.79),T=[{title:A,at:m/1e3,data:C},...x()].slice(0,10);for(;T.length;)try{localStorage.setItem("reef-notes-24",JSON.stringify(T));break}catch{T.pop()}}catch{}finally{f=!1}}function S(){p("\u6C34\u4E0B\u7559\u5F71");let E=x();l.append(yt("p","\u89C2\u8D4F\u65F6\u81EA\u52A8\u8BB0\u5F55\u7ED3\u5BF9\u3001\u5B75\u5316\u3001\u62A4\u5375\u548C\u8FFD\u9010\u53D1\u751F\u65F6\u7684\u955C\u5934\u3002\u672C\u673A\u6700\u591A\u4FDD\u7559\u6700\u8FD1 10 \u5F20\uFF0C\u70B9\u7167\u7247\u53EF\u4FDD\u5B58\u3002")),E.length||l.append(yt("p","\u8FD8\u6CA1\u6709\u81EA\u52A8\u7559\u5F71\u3002\u4E5F\u53EF\u4EE5\u7528\u6D45\u6E7E\u53F3\u4E0A\u89D2\u7684\u76F8\u673A\u624B\u52A8\u62CD\u7167\u3002"));for(let A of E){if(!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(A.data))continue;let w=document.createElement("a"),M=new Image;M.src=A.data,M.alt=A.title,w.href=A.data,w.download="\u6D45\u6E7E-"+Math.floor(A.at)+".jpg",w.append(M,yt("small",Zp(A.at)+" \xB7 "+A.title)),l.append(w)}}return{family:g,compare:v,request:y,capture:b,gallery:S}}function RT(n,e){let t=e.web;return!!n&&t.since===n.since&&t.captures>n.captures&&t.lastCatch<=e.lastUpdate&&e.lastUpdate-t.lastCatch<=20}var{min:iv,max:nf,sin:Zt,cos:Vn,PI:js,atan2:PT,hypot:nv,tanh:ef}=Math,$p=n=>iv(1,nf(0,n)),pn=n=>{let e=$p(n);return e*e*(3-2*e)},gs=(n,e,t)=>n+(e-n)*t,tf=(n,e,t,i,s)=>{let r=$p(s);return gs(n,e,pn(r))+r*(r-1)*((r-1)*t+r*i)},jp=n=>275*Zt(.064*n+1.4),xs=2.48;function Jp(n,e,t,i,s,r,o){let a=iv(16,Math.round((6+i*10)*[.46,.76,1][r])),c=n*.091,l=808+159*Zt(c)+56*Vn(.204*n),u=295+44*Vn(.176*n)+17*Zt(.47*n),h=14.47*Vn(c)-11.42*Zt(.204*n),d=-7.74*Zt(.176*n)+7.99*Vn(.47*n),p=1-pn((e-4.9)/4.1),g=pn(e/.78)*p,v=0,m=0,f=0;for(let W=0;W<a;W++){let Y=W*2.39996,Q=Math.sqrt(W),ae=Q*29*Zt(Y+.24*Zt(n+Y))+9*Zt(n*.84+Y),de=Q*12*Vn(Y+.16*Zt(.79*n+Y))+6*Vn(.93*n+Y),Z=e-1.71-.0043*(t*ae+68)-.09*Zt(Y),O=pn((Z+.07)/.78),q=O*(1-pn((Z-.73)/3.6)),ee=n-e+2,ce=Q*12*Vn(Y+.16*Zt(.79*ee+Y))+6*Vn(.93*ee+Y)>0?1:-1,ie=33+21*Vn(Y)+Q*6,Ve=pn((Z+.19)/.95)*(1-pn((Z-1.08)/3.84)),z=ae+Ve*t*(39+ie*.76),ze=de+q*(de*.55+ce*ie)+ce*8.4*Zt(O*js),Ee=11+2.7*Zt(Y),ge=Math.acos(ef((h+2.1*Vn(n+Y))/6.2)),pe=-.24*ef(d*.11)+.14*Zt(n*.93+Y);if(W===0){if(z=gs(-57,-t*(62-5*pn((e-2.19)/.37)),g),ze=8+2.9*Zt(n*.87)*(1-g),Ee*=1-pn((e-xs+.036)/.116)+pn((e-8)/3),Ee<=.45)continue;ge=gs(ge,t<0?js:0,g),pe=gs(pe,.065*Zt(n*2.2),g)}else{ge=gs(ge,(t<0?js-.12:.12)+.08*Vn(Y),q);let ne=pn((Z+.17)/.33)*(1-pn((Z-.42)/.38));pe=gs(pe,-ce*(.69+.28*Zt(Y))*(1-pn((Z-.3)/.34)),ne),pe+=.15*Zt(Y+2*n)*q}let He=n*(8.65+Zt(Y))+Y+2*js*(O+pn((Z-.12)/1.43));o(W,l+z,u+ze,Ee,pe,ge,He,q),v+=z,m+=ze,f++}let _=36+7*s,x=117+28*Zt(.32*n),y=jp(n),b=-(60+.95*_),S=e/xs,E=(e-xs)/2.42,A=t*jp(n-e),w=117+28*Zt(.32*(n-e)),M=e<=xs,C=M?tf(A,b,23,318,S):tf(b,152,310,68,E),T=M?tf(w,18,-11,-82,S):tf(18,91,-80,71,E),R=l+gs(y,t*C,g),P=u+gs(x,T,g),L=Math.acos(ef((h+17.6*Vn(.064*n+1.4))/7.5)),U=gs(L,t<0?js-.064:.064,g),k=gs(-.23*ef((d+8.96*Vn(.32*n))*.09),.31+.166*Zt(js*$p(S))-.833*pn(E*1.57),g),F=pn((e-.65)/1.67)*(1-pn((e-2.99)/1.75)),V=n*4.96+.67*Zt(n*1.7)+6*js*pn((e-.48)/4.23);return o(-1,R,P,_,k,U,V,F),{x:l+v/nf(1,f),y:u+m/nf(1,f)}}function sf(n,e){let{school:t,mesh:i,coords:s,swim:r,uniforms:o}=ds(e,17);n.add(t);let a=null,c=-1e5,l=1,u={x:800,y:300},h=0,d=0,p=0;function g(b,S,E=!1){b?.web&&(!E&&RT(a,b)&&(c=S/15,l=jp(c)>0?-1:1),a=b.web,E&&(c=-1e5,h=a.forage,d=a.hunters))}let v=(b,S,E,A,w,M,C,T)=>{s.setXYZW(p,S,E,A,w),r.setXYZW(p++,M,C%(2e3*js),b===-1?1:0,T)};function m(b,S,E,A){p=0,u=Jp(b,S,E,h,d,A,v),o.time.value=b%(200*js),o.gape.value=pn((S-xs+.26)/.23)*(1-pn((S-xs-.017)/.115)),i.instanceCount=p,s.needsUpdate=r.needsUpdate=!0}function f(b,S,E){if(!a)return;let A=b/15,w=1-Math.exp(-E*.72);h+=w*(a.forage-h),d+=w*(a.hunters-d),m(A,A-c,l,S)}function _(b){if(p)return b==="hunter"?{x:s.getX(p-1),y:s.getY(p-1)}:u}function x(b,S,E){let A=null,w=1;for(let M=p-1;M>=0;M--){let C=b-s.getX(M),T=S-s.getY(M),R=s.getZ(M),P=s.getW(M),L=Vn(P)*Vn(r.getX(M)),U=Zt(P),k=PT(U,L),F=Vn(k),V=Zt(k),W=nf(.24,nv(L,U))*R,Y=nv((C*F-T*V)/(W+E*.55),(C*V+T*F)/(.3*R+E));Y<w&&(w=Y,A={kind:M===p-1?"hunter":"school",score:Y})}return A}function y(){n.remove(t),i.dispose(),t.material.dispose()}return{sync:g,move:f,pose:m,focus:_,hit:x,dispose:y,get x(){return u.x}}}var{min:Za,max:ja,hypot:IT}=Math,Kp=21,rv=55.31,ov=1,yl=n=>{let e=Za(1,ja(0,n));return e*e*(3-2*e)},Ya=(n,e,t)=>n+(e-n)*t;function LT(n){let e=Za(Kp,ja(0,n)),t=e>=5.6&&e<14.4,i=e<5.6?e*.375-.3:e<14.4?xs+(e-12.4)*.1:2.68+(e-14.4)*.375,s=i<.46?"\u5C3E\u968F\u9C7C\u7FA4":i<1.8?"\u4ECE\u4E0B\u65B9\u63A5\u8FD1":i<2.18?"\u60CA\u52A8\u5916\u7F18":i<xs?"\u9C7C\u7FA4\u5206\u6D41":i<2.79?"\u4E00\u77AC\u4EA4\u4F1A":i<3.81?"\u730E\u9C7C\u8F6C\u5411":"\u91CD\u65B0\u805A\u7FA4";return{time:i,slow:t,phase:s}}function DT(n){let e=[],t=[],i=[],o=Array.from({length:17},()=>[]);for(let h=0;h<=450;h++){let d=-1.3+h*.015;Jp(rv+d,d,ov,n.forage,n.hunters,2,(p,g,v)=>{o[p+1].push([g,900-v,d])})}o.forEach((h,d)=>{let p=d===0?.76:d===1?.53:.39,g=d===0?1:d===1?.5:0;for(let v=0;v<h.length;v++){let[m,f,_]=h[v],x=h[ja(0,v-1)],y=h[Za(h.length-1,v+1)],b=y[0]-x[0],S=y[1]-x[1],E=p/ja(.001,IT(b,S)),A=e.length/3;e.push(m+S*E,f-b*E,40,m-S*E,f+b*E,40),t.push(_,g,-1,_,g,1),v&&i.push(A-2,A-1,A,A,A-1,A+1)}});let a=new Ct;a.setAttribute("position",new it(e,3)),a.setAttribute("trace",new it(t,3)),a.setIndex(i);let c={value:0},l=new Ye({transparent:!0,side:vt,depthWrite:!1,uniforms:{cursor:c},vertexShader:`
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
  `});l.forceSinglePass=!0;let u=new tt(a,l);return u.renderOrder=3,u.visible=!1,{mesh:u,cursor:c,dispose(){l.dispose(),a.dispose()}}}function av(n,e,t){let i={...t},s=sf(n,e),r=DT(i);s.sync({web:i},0,!0),n.add(r.mesh);let o=!1,a=!1;return{toggleAngle(){return o=!o,o},toggleTrail(){return a=!a,r.mesh.visible=a,a},dispose(){s.dispose(),n.remove(r.mesh),r.dispose()},frame(c,l,u,h){let{time:d,slow:p,phase:g}=LT(c);s.pose(rv+d,d,ov,2),r.cursor.value=d;let v=s.focus("hunter"),m=s.focus("school"),f=yl((c-1.13)/3.2),_=yl((c-13.6)/5.1),x=v.x+23,y=v.y-6,b=o?1:_,S=Ya(161,295,f)-127*yl((c-4.25)/6.12),E=Ya(83,159,f)-65*yl((c-4.25)/6.12),A=Ya(S,411+Math.abs(v.x-m.x),b),w=Ya(E,239+Math.abs(v.y-m.y),b),M=Za(.75,ja(.36,1-237/u)),C=ja(1,Za(12,l/(A*h),u*M/(w*h))),T=f*(1-yl((c-4.6)/6.45)),R=Ya(x+40*T,sv(v.x,m.x),b),P=Ya(y-14*T,sv(v.y,m.y),b)+Za(36,u*.051)/(h*C),L=p?"1/10\xD7 \u6162\u955C":"3/8\xD7 \u6162\u955C",U=d<1.81?"\u7559\u610F\u84DD\u80CC\u4E0A\u95EA\u8FC7\u7684\u94F6\u5149\u548C\u9010\u6E10\u52A0\u5FEB\u7684\u6446\u5C3E\u3002":d<xs?"\u9760\u8FD1\u730E\u9C7C\u7684\u51E0\u5C3E\u5148\u8F6C\u8EAB\uFF0C\u60CA\u52A8\u4E86\u66F4\u8FDC\u7684\u9C7C\u3002":d<2.84?"\u53EA\u6709\u6389\u961F\u7684\u90A3\u4E00\u5C3E\uFF0C\u7559\u5728\u730E\u9C7C\u6B63\u524D\u65B9\u3002":"\u770B\u4E24\u80A1\u94F6\u9CDE\u7ED5\u8FC7\u730E\u9C7C\uFF0C\u5728\u5B83\u8EAB\u540E\u91CD\u65B0\u5408\u62E2\u3002";return{x:R,y:P,z:C,phase:g,caption:L,note:a?"\u91D1\u8272\u662F\u730E\u9C7C\uFF0C\u767D\u8272\u662F\u843D\u5355\u7684\u5C0F\u9C7C\uFF0C\u9752\u8272\u662F\u9C7C\u7FA4\u3002":U}}}}var sv=(n,e)=>.41*n+.59*e;var jt=n=>document.getElementById(n),rf=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)},cv=n=>String(Math.floor(n)).padStart(2,"0"),yo=(n,e)=>{jt(n).textContent!==e&&(jt(n).textContent=e)};function lv(n,e,t,i){let s=jt("cinema"),r=jt("seek"),o=new rn,a={value:0},c=jt("play"),l=0,u,h=null,d=!1,p=0,g=!1,v=!1,m=0,f=w=>{d=w,c.setAttribute("aria-label",d?"\u6682\u505C":p>=m?"\u91CD\u65B0\u64AD\u653E":"\u64AD\u653E"),jt("playIcon").setAttribute("d",d?"M8 5v14m8-14v14":"M7 4l12 8-12 8Z")};function _(){p>=m&&(p=0),f(!d)}c.onclick=_,jt("photo").appendChild(jt("snapshot").firstElementChild.cloneNode(!0)),jt("photo").onclick=i,jt("exitFilm").onclick=()=>t(!0),jt("backLive").onclick=()=>t(!1);let x=!1;r.onpointerdown=w=>{x=!0,g=d,f(!1),r.setPointerCapture(w.pointerId)},r.oninput=()=>{p=Number(r.value),f(!1)},r.onpointerup=()=>{p=Number(r.value),x=!1,g&&p<m&&f(!0),g=!1},r.onpointercancel=()=>{x=g=!1},r.onlostpointercapture=()=>{x=g=!1};function y(w){p=0,x=g=!1,m=w,s.hidden=!1,document.body.classList.add("watching"),r.max=String(w),r.value="0",r.style.setProperty("--progress","0%"),jt("chaseTools").hidden=!v;let M=jt("fryTools");if(l=0,M.hidden=v,M.replaceChildren(),!v){let C=[0,...u.young.map(T=>T.id)];for(let T of C){let R=document.createElement("button");R.textContent=T?"#"+T:"\u540C\u7A9D",R.setAttribute("aria-pressed",String(T===0)),R.onclick=()=>{l=T,Array.from(M.children).forEach(P=>P.setAttribute("aria-pressed",String(P===R)))},M.append(R)}}f(!0),c.focus({preventScroll:!0})}jt("showWide").onclick=()=>{v&&jt("showWide").setAttribute("aria-pressed",String(h.toggleAngle()))},jt("showTrails").onclick=()=>{v&&jt("showTrails").setAttribute("aria-pressed",String(h.toggleTrail()))};function b(w){v=!0,h=av(o,e,w),n.add(o),jt("filmTitle").textContent="\u94F6\u9CDE\u6C34\u9053 \xB7 \u4E00\u5C3E\u4E4B\u8DDD",jt("filmType").textContent="\u8FFD\u9010\u6162\u955C\u3000/\u3000\u6A21\u62DF\u753B\u9762",jt("showWide").setAttribute("aria-pressed","false"),jt("showTrails").setAttribute("aria-pressed","false"),y(Kp)}function S(w,M){u=w,v=!1;let C=w.nest;h=Hh(o,a,e),h.update({nests:[C],young:w.young,now:C.laid},M),n.add(o),jt("filmTitle").textContent=(C.k===2?"\u5C0F\u4E11\u9C7C":It[C.k][0])+" \xB7 \u7B2C "+C.id+" \u7A9D",jt("filmType").textContent=w.preview?"\u5B75\u5316\u9884\u6F14\u3000/\u3000\u6A21\u62DF\u753B\u9762":"\u6210\u957F\u56DE\u770B\u3000/\u3000\u6839\u636E\u8BB0\u5F55\u91CD\u73B0",jt("filmHint").textContent=w.preview?"\u4EC5\u5728\u5F53\u524D\u9875\u9762\u9884\u6F14\uFF0C\u9C7C\u7F38\u6309\u4E0A\u6D77\u65F6\u95F4\u8FD0\u884C":"\u91CD\u73B0\u751F\u957F\u8FC7\u7A0B\uFF0C\u9C7C\u7F38\u7EE7\u7EED\u8FD0\u884C",y(w.length)}function E(){h&&(h.dispose(),n.remove(o),h=null,v=!1,s.hidden=!0,document.body.classList.remove("watching"))}function A(w,M,C,T){if(d&&(p=Math.min(p+w,m)),d&&p>=m&&f(!1),yo("filmLength",cv(p)+" / "+cv(m)+"s"),!x&&Math.abs(Number(r.value)-p)>=.004&&(r.value=String(p)),r.style.setProperty("--progress",(p/m*100).toFixed(2)+"%"),a.value=p,v){let pe=h.frame(p,M,C,T);return yo("filmPhase",pe.phase),yo("filmDate",pe.caption),yo("filmHint",pe.note),pe}let{at:R,phase:P,progress:L}=Ix(u,p),U=u.nest,k=new Date((R+28800)*1e3).toISOString().slice(5,10).replace("-","/"),F=R<U.hatch?p<8?"\u5B75\u5316 "+Math.floor(L*100)+"%":"\u7834\u58F3\u524D "+Math.ceil(U.hatch-R)+" \u79D2":R-U.hatch<60?"\u51FA\u751F "+Math.floor(R-U.hatch)+" \u79D2":R-U.hatch<3600?"\u51FA\u751F "+Math.floor((R-U.hatch)/60)+" \u5206\u949F":R-U.hatch<86400?"\u51FA\u751F "+Math.floor((R-U.hatch)/3600)+" \u5C0F\u65F6":"\u51FA\u751F "+Math.floor((R-U.hatch)/86400)+" \u5929";yo("filmDate",k+" "+xn(R)+" \xB7 "+F),yo("filmPhase",P),h.animate(p*15,null,R);let V=u.young.filter(pe=>l===0||pe.id===l),W=U.count,Y=1/0,Q=-1/0,ae=1/0,de=-1/0,Z=0,O=rf((p-9.56)/2.11);for(let pe of V){let He=pe.id%2,ne=h.position({type:"young",id:pe.id}),_e=U.x+(He-(W-1)*.5)*13.4,Oe=U.y-4+2*He,De=ne?.visible?rf((R-U.hatch-rl*He+.019)/.66):0,N=De?_e+(ne.x-_e)*De:_e,I=De?Oe+(ne.y-Oe)*De:Oe,$=De?18+(ne.length-18)*De:18;Y=Math.min(Y,N-.55*$),Q=Math.max(Q,N+.55*$),ae=Math.min(ae,I-.53*$),de=Math.max(de,I+.53*$),Z=Math.max(Z,$)}let q=l>0,ee=Q-Y,oe=de-ae,ce=Math.max(q?43:73,ee+(q?.61:.79)*Z)+16*(1-rf(p/7)),ie=Math.max(q?29:37,oe+Z*(q?.19:.27))+(q?6:11)*(1-rf(p/7)),Ve=Math.max(.41,Math.min(.71,1-232/C)),z=Math.max(1,Math.min(24,M/(T*ce),C*Ve/(T*ie))),ze=(ae+de)*.5+Math.min(39,C*(M<=450?.011:.047))/(z*T),Ee=Bn(V[0],R),ge=p<8?"\u968F\u5B75\u5316\u8FDB\u5EA6\u91CD\u73B0\uFF0C\u7559\u610F\u819C\u5185\u9010\u6E10\u53D8\u6DF1\u7684\u773C\u70B9\u3002":p<10?"\u5375\u819C\u8F7B\u8F7B\u9707\u52A8\uFF0C\u5377\u7740\u7684\u5C3E\u7AEF\u5F00\u59CB\u677E\u5F00\u3002":p<14&&W>1?"\u4E24\u5C3E\u9519\u5F00\u7EA6\u4E00\u79D2\u7834\u819C\u3002\u8BD5\u7740\u5355\u72EC\u8DDF\u4E00\u5C3E\u3002":Aa(Ee);return yo("filmHint",ge),{x:(Y+Q)*.5,y:ze+1.4*(1-O),z}}return{get active(){return!!h},get chasing(){return v},open:S,openChase:b,end:E,draw:A,toggle:_,get filename(){return v?"\u4E00\u5C3E\u4E4B\u8DDD-"+p.toFixed(1)+"s":(u.preview?"\u5B75\u5316\u9884\u6F14":"\u6210\u957F\u56DE\u770B")+"-\u7B2C"+u.nest.id+"\u7A9D-"+p.toFixed(1)+"s"}}}var Ka=[{label:"\u82B1\u9752",paper:"#f6efd9",key:"#183c47",tide:"#527f81",sun:"#db6942",rim:"#b58b4d",seal:"#b73e29",black:[12,36,46],middle:[19,93,108],wash:[61,145,137],accent:[202,112,33]},{label:"\u6731\u7802",paper:"#faf0db",key:"#562f31",tide:"#b4543b",sun:"#c79048",rim:"#a8684b",seal:"#ab3924",black:[49,28,38],middle:[152,41,40],wash:[227,95,45],accent:[48,90,104]},{label:"\u6708\u767D",paper:"#0d2d42",key:"#faebbd",tide:"#83d2cd",sun:"#76c2b6",rim:"#daba77",seal:"#d26144",black:[206,234,220],middle:[99,199,197],wash:[36,114,151],accent:[247,191,91]}],{min:lf,max:uv,abs:of,floor:hv,cos:$a,sin:cf,PI:tm}=Math,af=2*tm;function fv(n){let e=n+4915>>>0;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var Ei=n=>uv(0,lf(1,n));function dv(n,e,t){let{rgba:i,w:s,h:r}=n,o=Ka[e],a=e===2,c=new Float32Array(s*r),l=fv(t*171+1021),u=new Uint8ClampedArray(i.length),h=t===8||t===17;for(let p=0;p<c.length;p++){let g=p*4,v=i[g+3];v<4||(c[p]=Ei((.22*i[g]+.63*i[g+1]+.15*i[g+2])/v))}let d=s*4;for(let p=2;p<r-2;p++){let g=0;for(let v=2;v<s-2;v++){let m=p*s+v,f=m*4,_=i[f+3];if(_<4)continue;let x=i[f]/_,y=i[f+1]/_,b=i[f+2]/_,S=c[m],E=.25*(c[m+1]+c[m-1]+c[m+s]+c[m-s]),A=.25*(c[m+2]+c[m-2]+c[m+s*2]+c[m-s*2]),w=of(c[m+1]-c[m-1])+of(c[m+s]-c[m-s]),M=Ei((of(S-E)+of(S-A)*.7)*2.34+.63*w),C=(5*v+2*p+hv(12*S))%33/33,T=C<.13?.13:C<.27?-.06:0,R=1-(S+(S-E)*1.61+(S-A)*.94),P=uv(x,y,b)-lf(x,y,b),L=i[f-8-d+3]||_,U=Ei((i[f-8-d]-i[f-8-d+2])/L*1.56-.15);e===1&&(U=Ei((b-x)*1.87-.18)),h&&(U=Ei(.16+M*.72));let k=Ei((S-.18)*1.68),F=Ei((S-.52)*2.26),V=l(),W=l();g=.75*g+.25*(V-.48);let Y=(V-.5)*.25+g*.39+T*(.07+Ei(1-4*M)),Q=Ei((h?.47:.049)+.94*R+.54*P+.63*M+Y+(a?.13:0)),ae=Ei((_-lf(i[f+7],i[f-1],i[f+d+3],i[f-d+3]))/155),de=Ei(.113+.97*Q+.3*ae)*(W<.037&&V>.57?.16:.984);u[f+3]=255*de*(h?kT(_):Ei(_/220));for(let Z=0;Z<3;Z++){let O=o.black[Z]*(1-k)+o.middle[Z]*k,q=O+(o.wash[Z]-O)*F,ee=q+(o.accent[Z]-q)*U*(.47+.49*S);a&&t===8&&(ee+=(o.black[Z]-ee)*(.34+.38*S));let oe=Ei(ae*.58+.85*M);u[f+Z]=ee*(1-oe)+o.black[Z]*oe+Y*29}}}return{rgba:u,w:s,h:r}}var kT=n=>Math.min(1,Math.sqrt(n/115)),Qp='"STKaiti","Kaiti SC","KaiTi","Songti SC","Songti TC","Noto Serif CJK SC",serif',em='"Songti SC","STSong","SimSun","Noto Serif CJK SC",serif';function pv(n,e,t,i,s=2){let r=Ka[i],o=i===2,a=fv(hv(e.seed*7907)+e.k*71),{date:c,tag:l}=ol(e,t),u=r.key,h=T=>T*(2*a()-1),d=(T,R,P,L)=>{n.beginPath(),n.arc(T,R,P,0,af),n.fillStyle=L,n.fill()},p=(T,R)=>{n.strokeStyle=T,n.lineWidth=R,n.stroke()},g=(T,R,P,L,U,k="left")=>{n.textAlign=k,n.textBaseline="middle",n.font=L,n.fillStyle=U,n.fillText(T,R,P)};n.save(),n.scale(s,s),n.fillStyle=r.paper,n.fillRect(0,0,1080,720);let v=n.createRadialGradient(432,263,83,523,331,649);v.addColorStop(0,o?"#47b39b22":"#fffbe886"),v.addColorStop(.7,o?"#104f660d":"#ffeaca07"),v.addColorStop(1,o?"#021b3470":"#af74371f"),n.fillStyle=v,n.fillRect(0,0,1080,720);let m=688,f=295,_=179;n.save(),n.beginPath();for(let T=0;T<583;T++){let R=T*af/582,P=_+.56*h(1)+.43*$a(17*R);n.lineTo(m+$a(R)*P,f+cf(R)*P)}n.closePath(),n.clip();let x=n.createLinearGradient(0,f-_,0,f+_);x.addColorStop(0,r.sun+(o?"99":"ab")),x.addColorStop(.58,r.sun+(o?"39":"55")),x.addColorStop(1,r.sun+"04"),n.fillStyle=x,n.fillRect(m-_-3,f-_-3,_*2+6,_*2+6);for(let T=0;T<1936;T++){let R=m+h(_),P=f+h(_);n.fillStyle=a()<.73?r.paper+"43":r.seal+"17",n.fillRect(R,P,1+a()**4*24,h(.91))}for(let T=0;T<19;T++){let R=m+h(_),P=f-_*.82+1.6*_*a();n.beginPath(),n.ellipse(R,P,25+89*a(),.27+a()*1.7,-.035,0,af),n.fillStyle=r.paper+"b3",n.fill()}n.restore(),n.save();let y=n.createLinearGradient(43,0,1035,0);for(let[T,R]of[[0,"00"],[.12,"58"],[.48,"18"],[.81,"43"],[1,"00"]])y.addColorStop(T,r.tide+R);for(let T=0;T<26;T++){n.beginPath();for(let R=0;R<=128;R++){let P=R/128,L=48+980*P,U=489+T*3.3+19*cf(.013*L+T*.082)+7.6*$a(.0251*L-T*.039)+$a(L*.046)*2.6;n.lineTo(L,U)}n.strokeStyle=y,n.lineWidth=T%4===0?1.13:.6,n.stroke()}n.restore();for(let T=0;T<460;T++){let R=a()*af,P=110+273*a(),L=530+1.16*$a(R)*P,U=342+.64*cf(R)*P;d(L,U,.18+1.97*a()**3,r.rim+(a()>.46?"8c":"47"))}for(let T=0;T<3;T++){let R=213+71*T,P=173-19*T;n.beginPath(),n.moveTo(R-68,P),n.bezierCurveTo(R-54,P+3,R-7,P-4,R+8,P-2),n.bezierCurveTo(R+24,P-1,R+46,P-7,R+75,P-5),p(r.rim+"59",.91)}n.strokeStyle=r.rim+"85",n.lineWidth=.83,n.strokeRect(28,28,1024,664),n.strokeStyle=r.rim+"5d",n.lineWidth=.46,n.strokeRect(32,32,1016,656);for(let[T,R]of[[32,32],[1048,32],[1048,688],[32,688]])n.beginPath(),n.moveTo(T,R),n.lineTo(T+(T<50?25:-25),R),n.moveTo(T,R),n.lineTo(T,R+(R<50?25:-25)),p(r.rim,2);n.save(),n.translate(84,82),n.beginPath(),n.arc(0,0,15.5,.27*tm,2.05*tm),p(u,2.4);for(let T=0;T<3;T++)n.beginPath(),n.moveTo(-15+T*2,-1+T*6),n.bezierCurveTo(-3,5+T*5,-3,-12+T*5,7,-5+T*5),n.lineTo(15,1+T*5),p(u,1.89);n.restore(),g("\u6E38 \u5149    \xB7    \u73CA \u745A \u6D45 \u6E7E",117,82,"600 18px "+em,u);let b=[...e.common],S=b.length,E=S>=6?52:58,A=956,w=107;b.forEach((T,R)=>g(T,A+h(.9),w+E*R,"bold "+(E-9)+"px "+Qp,u,"center"));let M=w+E*(S-1)+46;n.save(),n.translate(A,M),n.rotate(-.039),n.beginPath(),n.roundRect(-21,-1,42,67,3.2),n.fillStyle=r.seal,n.fill(),n.strokeStyle=r.seal,n.lineWidth=1.7,n.strokeRect(-23.7,-3.69,47.4,72);let C=o?"#ffe1ae":"#ffedc7";g("\u6816",0,16,"bold 29px "+Qp,C,"center"),g("\u5C9B",0,47,"bold 29px "+Qp,C,"center");for(let T=0;T<283;T++)n.fillStyle=(a()<.41?r.paper:r.seal)+"a8",n.fillRect(h(21),66*a(),a()*1.81,a()*1.74);n.restore(),n.beginPath(),n.moveTo(67,600),n.lineTo(1014,600),p(r.rim+"9d",.72),g(e.latin,68,638,e.k>=18?"23px "+em:'italic 27px Georgia,"Times New Roman",serif',u),g(e.code+"    "+l,624,637,"18px "+em,u,"center"),g(c,1012,637,"21px Georgia,serif",u,"right");for(let T=0;T<12438;T++){let R=a()*1080,P=a()*720;n.fillStyle=(a()<.52?r.rim:r.key)+(a()<.9?"12":"18"),n.fillRect(R,P,.38+5.61*a()**7,.25+.81*a())}n.restore()}var Ja=-.041,bl=510,_l=336;function mv(n,e){let t=$a(Ja),i=cf(Ja),s=2*((n-bl)*t+(e-_l)*i);return[n-t*s,e-i*s]}function gv(n){let e=lf(725/n.w,452/n.h),t=e*n.w,i=e*n.h;return{x:bl-t/2,y:_l-i/2,w:t,h:i}}function xv(n,e,t){let{PI:i,sin:s,cos:r}=Math,o=i*2,a=e.key,c=e.tide,l=e.rim,u=e.paper,h=t*77131+401>>>0;function d(){return h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296}function p(m,f,_,x){n.beginPath(),n.arc(m,f,_,0,o),n.fillStyle=x,n.fill()}function g(m,f){n.lineWidth=m,n.strokeStyle=f,n.stroke()}function v(m,f,_,x,y=!1){let b=_/145;n.save(),n.translate(m,f),n.rotate(x),n.scale(b,b);let S=()=>{n.beginPath(),n.moveTo(95,25),n.bezierCurveTo(100,6,148,12,144,-31),n.bezierCurveTo(135,-117,27,-168,-57,-131),n.bezierCurveTo(-162,-88,-182,62,-78,128),n.bezierCurveTo(12,181,136,134,138,54),n.bezierCurveTo(140,29,99,48,95,25),n.closePath()};S();let E=n.createRadialGradient(-35,-22,0,0,0,155);for(let[T,R]of[[0,c+"12"],[.36,c+"29"],[.81,c+"6d"],[.93,a+"d5"],[.952,c+"85"],[.996,a+"9c"]])E.addColorStop(T,R);n.fillStyle=E,n.fill(),g(2.1,a+"df"),n.save(),n.clip();for(let T=0;T<8;T++){let R=1-T*.014;n.save(),n.translate(3*d(),-2*d()),n.scale(R,R),S(),g(T===1?2.6:.82,(T%2?u:a)+"ac"),n.restore()}let A=59,w=14;for(let T=0;T<(y?35:85);T++){let R=.23+(T+d())/(y?35:85)*(o-.43),P=148*r(R),L=148*s(R),U=(A+P)*.5+16*s(3*R)+d()*8,k=(w+L)*.5-17*r(R)+16*d();if(n.beginPath(),n.moveTo(A,w),n.bezierCurveTo(A+29*r(R),w+32*s(R),U,k,P,L),g(.47+d()**4*2,a+(T%4?"7d":"dc")),!y){let F=148*r(R+.07+d()*.14),V=148*s(R+.07+d()*.14);n.beginPath(),n.moveTo((U+P)/2,(k+L)/2),n.quadraticCurveTo((U+F)*.57,(k+V)*.57,F,V),g(.59,a+"73")}}for(let T=0;T<(y?130:1213);T++){let R=d()*o,P=148*(1-d()**2),L=2.57*d()**3+.29;p(P*r(R),P*s(R),L,(T%7===0?l:T%3?u:a)+(T%7?"b3":"ea"))}for(let T=0;T<13;T++){let R=d()*o,P=93*d(),L=2+d()**2*16;p(P*r(R)-12,P*s(R),L,c+"71"),g(.76,a+"a4"),p(P*r(R)-13-L*.28,P*s(R)-L*.4,L*.34,u+"cb")}p(A,w,26,a+"72"),g(1.2,a+"bf"),p(A,w,21,u+"b3"),p(A+1,w-1,15.3,l+"f7"),g(1.31,a+"c4"),p(A+2,w,7,a+"e5"),p(A-2,w-6,4.6,u+"d8"),n.beginPath(),n.ellipse(-48,-72,70,33,-.73,i+.29,1.92*i),g(2.9,u+"cb"),n.restore();let M=y?184:265,C=T=>[78+M*T,23+50*T+s(T*6.39)*(9+62*T)+T*T*4+13*s(T*3.4),6.4*(1-T**.83)+.32];n.beginPath();for(let T=0;T<=150;T++){let[R,P,L]=C(T/150);n.lineTo(R,P-L)}for(let T=150;T>=0;T--){let[R,P,L]=C(T/150);n.lineTo(R,P+L)}n.closePath(),n.fillStyle=c+"d9",n.fill(),g(.93,a);for(let T=0;T<125;T++){let[R,P,L]=C(T/125);n.beginPath(),n.moveTo(R,P-L),n.lineTo(R-1.1,P+L),g(.73,T%2?a:u)}n.beginPath(),n.moveTo(97,23),n.bezierCurveTo(121,2,160,39,181,-15),n.bezierCurveTo(207,-73,241,-13,282,-63),g(1.2,a+"dd"),n.restore()}n.save(),n.scale(n.canvas.width/720,n.canvas.height/448),n.lineCap="round",n.lineJoin="round";for(let m=0;m<256;m++){let f=m*o/256,_=d()*39,x=d()*o,y=1.7+d()**4*5.2,b=342+290*r(f)+_*r(x),S=224+179*s(f*2-.44)*(.6+.3*d())+_*s(x);p(b,S,y*2.3,c+"10"),p(b,S,y*.57,(m%4?c:l)+(m%3?"b8":"82"))}v(513,93,50,-.57,!0),v(107,329,32,.42,!0),v(572,341,21,.75,!0),v(263,210,181,-.13),n.restore()}var ri=n=>document.getElementById(n),hf=(n,e)=>{let t=document.createElement("canvas");return t.width=n,t.height=e,t},bo=2160,_o=1440;function nm(){return hf(bo,_o).getContext("2d")}function UT(){let n=hf(312,312).getContext("2d"),e=n.createRadialGradient(156,156,35,156,156,156);for(let[s,r]of[[0,.99],[.38,.91],[.67,.57],[.9,.16],[1,0]])e.addColorStop(s,"rgba(0,0,0,"+r+")");n.fillStyle=e,n.fillRect(0,0,312,312);let t=n.getImageData(0,0,312,312),i=177;for(let s=3;s<t.data.length;s+=4)i=Math.imul(i,1664525)+1013904223>>>0,t.data[s]*=.36+.64*i/4294967296;return n.putImageData(t,0,0),n.canvas}var uf=(n,e)=>ri(n).onclick=e;function vv(n){let e=ri("rubbing"),t=ri("inkPaper"),i=t.getContext("2d"),s=ri("handPrint"),r=ri("inkSave"),o=ri("inkNotice"),a=null,c=null,l="now",u=!1,h=0,d=!1,p=null,g=null,v=null,m=-1,f=[0,0],_=!1,x=0,y=0;function b(){if(a.k===17){let U=hf(1440,896);return xv(U.getContext("2d"),Ka[h],a.seed),U}let T=dv(c,h,a.k),R=hf(T.w,T.h),P=R.getContext("2d"),L=P.createImageData(T.w,T.h);return L.data.set(T.rgba),P.putImageData(L,0,0),R}function S(){if(!a||!c||!p)return;let T=p,R=b(),P=gv(c);T.clearRect(0,0,bo,_o),T.save(),T.scale(2,2),T.translate(P.x+P.w*.5,P.y+P.h*.5),T.rotate(Ja),u&&T.scale(-1,1),T.imageSmoothingQuality="high",T.globalAlpha=.064,T.drawImage(R,-P.w*.5+1.68,-P.h*.5+.6,P.w,P.h),T.globalAlpha=.99,T.drawImage(R,-P.w*.5,-P.h*.5,P.w,P.h),T.restore(),R.width=R.height=1}function E(){_=!1,!(!c||!a||!p)&&(d?g&&(i.globalCompositeOperation="copy",i.drawImage(p.canvas,0,0),i.globalCompositeOperation="destination-in",i.save(),u&&(i.translate(2*bl,2*_l),i.rotate(Ja),i.scale(-1,1),i.rotate(-Ja),i.translate(-2*bl,-2*_l)),i.drawImage(g.canvas,0,0),i.restore(),i.globalCompositeOperation="destination-over",i.globalAlpha=.062,i.drawImage(p.canvas,0,0),i.globalAlpha=1):i.drawImage(p.canvas,0,0),i.globalCompositeOperation="destination-over",i.drawImage(A.canvas,0,0),i.globalCompositeOperation="source-over")}let A=null;function w(T=!1){if(a)try{(T||!c)&&(c=a.k===17?{w:1440,h:896,rgba:new Uint8ClampedArray(0)}:Lg(n,a,l)),M(),p||(p=nm()),A||(A=nm()),pv(A,a,l,h),S(),i.clearRect(0,0,bo,_o),E(),r.disabled=!1,o.textContent=d?"\u5728\u7EB8\u4E0A\u6765\u56DE\u8F7B\u64E6\uFF0C\u91CD\u53E0\u5904\u7740\u8272\u66F4\u6DF1\u3002":"\u53EF\u76F4\u63A5\u4FDD\u5B58\uFF0C\u4E5F\u53EF\u4EE5\u4EB2\u624B\u62D3\u4E00\u5F20\u3002"}catch(R){o.textContent="\u8FD9\u5F20\u62D3\u7247\u672A\u80FD\u663E\u5F71\uFF0C\u8BF7\u5173\u95ED\u540E\u91CD\u8BD5\u3002",r.disabled=!0,console.warn("Cannot prepare print",R)}}function M(){let T=ri("inkColors").children;Array.from(T).forEach((P,L)=>P.setAttribute("aria-pressed",String(L===h)));let R=ri("inkAge").children;Array.from(R).forEach(P=>P.setAttribute("aria-pressed",String(P.dataset.view===l))),ri("flipPrint").setAttribute("aria-pressed",String(u)),ri("inkAge").hidden=!a?.young,s.textContent=d?"\u4E00\u952E\u62D3\u6EE1":"\u4EB2\u624B\u62D3",s.setAttribute("aria-pressed",String(d)),t.classList.toggle("dry",d)}Ka.forEach((T,R)=>{let P=document.createElement("button"),L=document.createElement("i");L.style.backgroundColor=["#2998a3","#cc5134","#e2edca"][R],P.append(L,T.label),P.onclick=()=>{h!==R&&(h=R,w())},ri("inkColors").append(P)});for(let T of Array.from(ri("inkAge").children))T.onclick=()=>{l!==T.dataset.view&&(l=T.dataset.view,d=!1,w(!0))};uf("flipPrint",()=>{u=!u,m=-1,w()}),uf("handPrint",()=>{d=!d,d&&(g||(g=nm()),g.clearRect(0,0,bo,_o),v??=UT(),y=0),M(),i.clearRect(0,0,bo,_o),E(),o.textContent=d?"\u5728\u7EB8\u4E0A\u6765\u56DE\u8F7B\u64E6\uFF0C\u91CD\u53E0\u5904\u7740\u8272\u66F4\u6DF1\u3002":"\u6574\u5F20\u62D3\u7247\u5DF2\u663E\u5F71\u3002"});let C=(T,R=!1)=>{if(!d||!g||!v||m!==T.pointerId)return;let P=t.getBoundingClientRect(),L=(T.clientX-P.x)*(bo/2)/P.width,U=(T.clientY-P.y)*(_o/2)/P.height,[k,F]=u?mv(L,U):[L,U],V=2*k,W=2*F,Y=T.pointerType==="pen"?86+163*T.pressure:T.pointerType==="touch"?192:146,[Q,ae]=R?[V,W]:f,de=Math.max(1,Math.min(75,Math.ceil(Math.hypot(V-Q,W-ae)/23)));for(let Z=1;Z<=de;Z++){let O=Y*(1+.046*Math.cos(.371*y++)),q=Z/de;g.drawImage(v,Q+(V-Q)*q-O,ae+(W-ae)*q-O,2*O,2*O)}f=[V,W],_||(_=!0,x=requestAnimationFrame(E))};return t.onpointerdown=T=>{!d||m!==-1||T.button!==0||(m=T.pointerId,t.setPointerCapture(m),C(T,!0))},t.onpointermove=T=>C(T),t.onpointerup=t.onpointercancel=t.onlostpointercapture=T=>{m===T.pointerId&&(m=-1)},uf("inkSave",()=>{if(!a||r.disabled)return;let T=a,{date:R,stage:P}=ol(T,l),L=["\u6E38\u5149",T.common,T.code,P,Ka[h].label,R].join("-");_&&(cancelAnimationFrame(x),E()),r.disabled=!0,o.textContent="\u6B63\u5728\u88C5\u88F1\u2026",t.toBlob(U=>{if(a===T&&(r.disabled=!1),!U){a===T&&(o.textContent="\u672A\u80FD\u751F\u6210\u62D3\u7247\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002");return}let k=document.createElement("a");k.href=URL.createObjectURL(U),k.download=L+".png",document.body.append(k),k.click(),k.remove(),setTimeout(()=>URL.revokeObjectURL(k.href),6e4),a===T&&(o.textContent="\u5DF2\u751F\u6210 2160 \xD7 1440 \u50CF\u7D20\u7684\u62D3\u7247\u3002")},"image/png")}),uf("inkClose",()=>e.close()),e.onclose=()=>{if(!e.open){cancelAnimationFrame(x),m=-1,c=a=null,_=d=!1;for(let T of[g,p,A])T&&(T.canvas.width=T.canvas.height=1);g=p=A=null,v=null,t.width=t.height=1}},{open(T,R,P,L){e.open||(a=Ln(T,R,P,L),a&&(c=null,d=u=!1,l="now",r.disabled=!0,t.width=bo,t.height=_o,ri("inkTitle").textContent="\u6D45\u6E7E\u62D3\u5370",ri("inkSubject").textContent=a.common+"\u3000"+a.code,t.setAttribute("aria-label",a.common+"\u7684\u62D3\u7247"),o.textContent="\u6B63\u5728\u53D6\u5F62\u2026",M(),e.showModal(),x=requestAnimationFrame(()=>{e.open&&w(!0)})))}}}var Ml=["copper","blue","clown","banner","yellow","anthias","chromis","fusilier","jelly","turtle","ray","seahorse","octopus","shrimp","hermit","star","anemone","spark","hunter","school"];function ff(n,e,t){return!Number.isInteger(t)||t<0||t>=Ml.length?null:Ln(n,e.find(i=>i.k===t),null,t>=18?Ml[t]:!1)}function yv(n,e,t){let i=Ml.indexOf(n);if(i>=0)return ff(e,t,i);if(!/^-?[1-9][0-9]{0,12}$/.test(n))return null;let s=Number(n),r=t.find(o=>(e?.life?.fish[o.id]?.uid??o.id)===s);return Ln(e,r,r?null:{type:"young",id:s},!1)}function at(n,e,t,i,s,r,o,a){return{title:n,caption:e,x:t,y:i,z:s,yaw:r,pitch:o,span:a}}var NT=[.268,.285,.307,.247,.274,.302,.316,.324],FT=[.062,.064,.044,.074,.053,.029,.029,.02],zT=[["\u5BF9\u7167\u773C\u775B\u548C\u5934\u90E8\u6A59\u5E26\uFF0C\u518D\u770B\u80CC\u9CCD\u4E0A\u90A3\u679A\u6DF1\u8272\u7684\u5047\u773C\u3002","\u5047\u773C","\u80CC\u4E0A\u7684\u5706\u6591\u671D\u5411\u5C3E\u90E8\uFF0C\u524D\u65B9\u624D\u662F\u771F\u773C\u3002",-.133,.21],["\u9760\u8FD1\u80F8\u9CCD\uFF0C\u770B\u770B\u9ED1\u7EB9\u600E\u6837\u6CBF\u7740\u4F53\u4FA7\u8F6C\u6210\u4E00\u5708\u3002","\u84DD\u73AF","\u7EC6\u770B\u9ED1\u8272\u5F27\u7EBF\u56F4\u4F4F\u7684\u4E00\u5C0F\u7247\u84DD\u3002",-.04,.06],["\u4ECE\u5634\u8FB9\u6570\u5230\u5C3E\u5DF4\uFF0C\u6709\u51E0\u9053\u5E26\u9ED1\u8FB9\u7684\u767D\u7EB9\uFF1F","\u767D\u5E26","\u5BBD\u5BBD\u7684\u767D\u5E26\u7ED5\u8FC7\u80CC\u90E8\uFF0C\u8F6C\u4E2A\u89D2\u5EA6\u770B\u53E6\u4E00\u9762\u3002",.061,.025],["\u7EC6\u957F\u7684\u80CC\u9CCD\u8F6C\u5F2F\u65F6\u6BD4\u8EAB\u4F53\u6162\u534A\u62CD\u3002","\u957F\u9CCD","\u6CBF\u9ED1\u767D\u4EA4\u754C\u5F80\u4E0A\u770B\uFF0C\u9CCD\u5C16\u6B63\u5728\u5F2F\u5411\u8EAB\u540E\u3002",-.074,.339],["\u6574\u6761\u9C7C\u7684\u9EC4\u8272\u4F1A\u968F\u9CDE\u7247\u7684\u671D\u5411\u6539\u53D8\u3002","\u5C3E\u67C4","\u5C3E\u9CCD\u524D\u65B9\u6709\u4E00\u9053\u5F88\u6D45\u7684\u767D\u75D5\u3002",-.237,.004],["\u4FA7\u7740\u5149\u770B\uFF0C\u6A59\u8272\u7684\u8EAB\u4F53\u4E0A\u4F1A\u6D6E\u8D77\u4E00\u6392\u6392\u7EC6\u9CDE\u3002","\u5C3E\u9CCD","\u53C9\u5F00\u7684\u4E24\u7AEF\u6BD4\u5C3E\u9CCD\u4E2D\u90E8\u4F38\u5F97\u66F4\u8FDC\u3002",-.37,.01],["\u4ECE\u80CC\u4E0A\u5411\u4E0B\u770B\uFF0C\u518D\u8F6C\u5230\u4FA7\u9762\uFF0C\u94F6\u8272\u6162\u6162\u53D8\u6210\u84DD\u7EFF\u3002","\u9CDE\u7247","\u8F6C\u52A8\u8EAB\u4F53\uFF0C\u770B\u6BCF\u6392\u7EC6\u9CDE\u5982\u4F55\u4F9D\u6B21\u63A5\u4F4F\u4E00\u9053\u5149\u3002",-.051,.022],["\u6CBF\u7740\u80CC\u90E8\u7684\u9EC4\u8272\u4E00\u76F4\u770B\u5230\u6DF1\u53C9\u7684\u5C3E\u5DF4\u3002","\u80CC\u7EBF","\u91D1\u9EC4\u8272\u4ECE\u80CC\u90E8\u5411\u5C3E\u67C4\u5EF6\u4F38\u3002",-.124,.071]];function im(n,e=!1){let t=n.k;if(t<8){let[i,s,r,o,a]=zT[t];return e?[at("\u5168\u8EAB","\u4ECE\u4E0B\u65B9\u770B\u900F\u660E\u7684\u8179\u90E8\u3002\u7528\u751F\u957F\u5C3A\u6BD4\u8F83\u540C\u4E00\u5C3E\u9C7C\u5728\u4E0D\u540C\u9636\u6BB5\u7684\u6837\u5B50\u3002",0,0,0,-.16,.08,1.15),at("\u5375\u9EC4\u56CA","\u62E8\u5230\u300C\u521D\u751F\u300D\u770B\u8179\u4E0B\u7684\u5375\u9EC4\u56CA\u3002\u5F80\u540E\u62D6\u52A8\u751F\u957F\u5C3A\uFF0C\u5B83\u4F1A\u9010\u6E10\u6536\u5C0F\u3002",.115,-.062,.018,-.16,-.46,.447),at("\u6446\u5C3E","\u7559\u610F\u810A\u7D22\u672B\u7AEF\uFF0C\u6446\u52A8\u4F1A\u4E00\u8DEF\u4F20\u5230\u5C3E\u5C16\u3002",-.287,0,0,.23,.71,.61)]:[at("\u5168\u8EAB",i,0,t===3?.071:0,0,-.218,.091,t===3?1.38:1.19),at("\u773C\u775B","\u770B\u8679\u819C\u4E0A\u7684\u53CD\u5149\u548C\u5FAE\u5C0F\u7684\u89C6\u7EBF\u53D8\u5316\uFF0C\u518D\u7559\u610F\u5634\u8FB9\u7684\u547C\u5438\u52A8\u4F5C\u3002",NT[t],FT[t],.058,-.21,.023,.334),at(s,r,o,a,.015,.148,t<2?.284:-.113,t===3?.69:.484)]}switch(t){case 8:return[at("\u5168\u8C8C","\u7B49\u4F1E\u7F18\u6536\u8D77\uFF0C\u770B\u770B\u7EC6\u4E1D\u8FD8\u4F1A\u98D8\u591A\u4E45\u3002",0,-.173,0,.22,.346,1.442),at("\u4F1E\u9876","\u4ECE\u4E0A\u65B9\u627E\u56DB\u679A\u9A6C\u8E44\u5F62\u7684\u7C89\u8272\u73AF\uFF0C\u518D\u987A\u7740\u7EC6\u7EB9\u770B\u5230\u4F1E\u7F18\u3002",0,.151,0,-.23,1.52,.921),at("\u4F1E\u4E0B","\u4E2D\u592E\u662F\u8936\u76B1\u7684\u53E3\u8155\uFF0C\u7EC6\u957F\u7684\u89E6\u624B\u4ECE\u4F1E\u8FB9\u5782\u4E0B\u6765\u3002",0,-.079,0,.42,-.722,.91)];case 9:return[at("\u5168\u8C8C","\u4E00\u6B21\u524D\u80A2\u4E0B\u5212\u4E4B\u540E\uFF0C\u6D77\u9F9F\u4F1A\u6ED1\u884C\u4E00\u5C0F\u6BB5\u3002",0,0,0,-.57,.58,1.53),at("\u80CC\u7532","\u4ECE\u80CC\u9762\u770B\u76FE\u7247\u7684\u8F6E\u5ED3\uFF0C\u518D\u770B\u524D\u540E\u4E24\u5BF9\u9CCD\u80A2\u7684\u5927\u5C0F\u3002",-.044,.057,0,-.19,1.48,1.26),at("\u543B\u90E8","\u6CBF\u5599\u7684\u5F27\u7EBF\u7ED5\u8FC7\u53BB\uFF0C\u770B\u770B\u5C0F\u5C0F\u7684\u9F3B\u5B54\u3002",.411,.045,.044,-.57,.09,.389)];case 10:return[at("\u5168\u8C8C","\u770B\u4E24\u4FA7\u7684\u6CE2\u6D6A\u600E\u6837\u7531\u524D\u5411\u540E\u4F20\u3002",-.209,0,0,-.213,1.082,1.83),at("\u84DD\u70B9","\u9760\u8FD1\u80CC\u9762\uFF0C\u627E\u51FA\u84DD\u70B9\u4E4B\u95F4\u7684\u95F4\u9699\u3002",.003,.051,0,-.07,1.32,.743),at("\u8FCE\u9762","\u4ECE\u5934\u90E8\u5E73\u89C6\uFF0C\u8FFD\u8E2A\u4E24\u8FB9\u8D77\u4F0F\u7684\u80F8\u9CCD\u3002",.08,0,0,-1.42,.176,1.38)];case 11:return[at("\u5168\u8C8C","\u773C\u775B\u5F80\u4E0B\uFF0C\u8D8A\u8FC7\u62F1\u8D77\u7684\u80F8\u8179\uFF0C\u4E00\u76F4\u770B\u5230\u6253\u5377\u7684\u5C3E\u5C16\u3002",0,-.072,0,-.236,.153,1.456),at("\u5377\u5C3E","\u6362\u4E00\u9762\u770B\uFF0C\u5C3E\u7AEF\u548C\u90A3\u679D\u9752\u8272\u7684\u6D77\u8349\u51E0\u4E4E\u91CD\u5408\u3002",-.15,-.421,.023,.276,-.097,.417),at("\u80CC\u9CCD","\u80CC\u4E0A\u7684\u5C0F\u9CCD\u6247\u5F97\u5F88\u5FEB\u3002\u628A\u901F\u5EA6\u8C03\u4F4E\u518D\u770B\u3002",-.122,.103,0,.322,.136,.384)];case 12:return[at("\u5168\u8C8C","\u56F4\u7740\u5B83\u770B\u4E00\u5708\uFF0C\u516B\u6761\u8155\u7684\u5377\u66F2\u5404\u4E0D\u76F8\u540C\u3002",0,.027,0,.21,.217,1.49),at("\u5438\u76D8","\u4ECE\u4E0B\u9762\u6CBF\u7740\u4E00\u6761\u8155\u770B\u8FC7\u53BB\uFF0C\u5438\u76D8\u6210\u53CC\u6392\u5217\uFF0C\u8D8A\u9760\u8FD1\u8155\u5C16\u8D8A\u5C0F\u3002",.241,-.132,.163,-.39,-1.18,.763),at("\u77B3\u5B54","\u7559\u610F\u4E24\u6761\u6A2A\u7740\u7684\u6DF1\u8272\u77B3\u5B54\u3002",.084,.083,.16,-.238,.026,.493)];case 13:return[at("\u5168\u8C8C","\u8EAB\u4F53\u53EA\u6709\u8FD9\u4E48\u957F\uFF0C\u89E6\u987B\u5374\u80FD\u626B\u5230\u5F88\u8FDC\u3002",.24,.028,0,-.138,.313,2.075),at("\u89E6\u987B","\u4E00\u8FB9\u6709\u4E24\u6761\u3002\u7ED5\u5230\u5934\u90E8\u6B63\u524D\u65B9\uFF0C\u770B\u770B\u5B83\u4EEC\u5728\u54EA\u513F\u5206\u5F00\u3002",.345,.131,0,-.829,.29,.87),at("\u5C3E\u6247","\u51E0\u7247\u8584\u8584\u7684\u7EA2\u8272\u5C3E\u6247\u53E0\u5728\u4E00\u8D77\u3002",-.394,-.084,0,.17,1.052,.493)];case 14:return[at("\u5168\u8C8C","\u5148\u627E\u5230\u58F3\u53E3\uFF0C\u518D\u770B\u770B\u4ECE\u4E0B\u9762\u63A2\u51FA\u6765\u7684\u6B65\u8DB3\u3002",.027,.05,0,-.53,.251,1.323),at("\u87BA\u58F3","\u987A\u7740\u87BA\u65CB\uFF0C\u4ECE\u58F3\u9876\u8F6C\u5230\u5916\u7F18\u3002",-.129,.072,.189,.246,.317,.876),at("\u53CC\u87AF","\u4ECE\u6B63\u524D\u65B9\u770B\uFF0C\u4E00\u5BF9\u87AF\u4F38\u5728\u773C\u775B\u4E0B\u65B9\u3002",.327,-.048,0,-1.38,.045,.759)];case 15:return[at("\u5168\u8C8C","\u5148\u6570\u4E94\u6761\u8155\uFF0C\u518D\u770B\u770B\u8155\u5C16\u5411\u54EA\u4E2A\u65B9\u5411\u7FD8\u3002",0,0,0,.18,-.154,1.21),at("\u4F53\u8868","\u6D45\u8272\u7684\u5C0F\u9897\u7C92\u4E00\u76F4\u94FA\u5230\u6BCF\u4E00\u6761\u8155\u4E0A\u3002",.172,.019,.065,.223,-.241,.548),at("\u4FA7\u9762","\u6CBF\u7740\u4E00\u6761\u8155\u770B\u8FC7\u53BB\uFF0C\u4E2D\u95F4\u6BD4\u8155\u5C16\u539A\u5F97\u591A\u3002",0,0,0,.04,-1.307,1.225)];case 16:return[at("\u5168\u8C8C","\u89E6\u624B\u8DDF\u7740\u6C34\u6D41\u503E\u659C\uFF0C\u56DE\u6446\u7684\u65F6\u95F4\u53C8\u5404\u6709\u4E0D\u540C\u3002",0,.012,0,-.23,.48,1.193),at("\u6307\u5C16","\u4ECE\u4FA7\u9762\u770B\uFF0C\u672B\u7AEF\u4E00\u9897\u9897\u5706\u73E0\u8FCE\u7740\u6C34\u6D41\u6643\u3002",.108,.174,.167,-.232,.101,.495),at("\u4FEF\u671B","\u4ECE\u4E0A\u9762\u770B\u6BCF\u6839\u89E6\u624B\u7684\u95F4\u8DDD\u5982\u4F55\u53D8\u5316\u3002",0,.104,0,.182,1.501,1.13)];case 17:return[at("\u5355\u4F53","\u6D45\u6E7E\u91CC\u7684\u4E00\u70B9\u5FAE\u5149\uFF0C\u5728\u955C\u4E0B\u653E\u5927\u6210\u8FD9\u4E00\u9897\u3002\u8F7B\u70B9\u6C34\u9762\uFF0C\u770B\u770B\u5B83\u7684\u56DE\u5E94\u3002",.119,0,0,-.058,.094,1.117),at("\u7EC6\u4E1D","\u4ECE\u4E00\u4FA7\u770B\u8FC7\u53BB\uFF0C\u7EC6\u4E1D\u5411\u7740\u9760\u8FD1\u51F9\u53E3\u7684\u4E00\u70B9\u805A\u62E2\u3002",.071,-.017,.039,.184,.199,.449),at("\u89E6\u624B","\u8F6C\u4E00\u8F6C\uFF0C\u627E\u51FA\u51F9\u53E3\u5904\u4F38\u51FA\u7684\u89E6\u624B\u3002",.351,-.092,.017,.21,-.179,.713)];case 18:return[at("\u5168\u8EAB","\u770B\u91D1\u7EBF\u7A7F\u8FC7\u8138\u988A\uFF0C\u63A5\u5230\u53C9\u5F00\u7684\u5C3E\u9CCD\u3002",0,0,0,-.31,.124,1.165),at("\u543B\u90E8","\u8FFD\u51FB\u65F6\u5F20\u5F00\u7684\u5634\uFF0C\u5408\u4E0A\u540E\u53EA\u5269\u4E00\u6761\u7EC6\u7EBF\u3002",.352,.011,.04,-.421,.039,.364),at("\u91D1\u5C3E","\u4E0A\u4E0B\u4E24\u53F6\u6446\u5230\u6700\u8FDC\u7684\u4F4D\u7F6E\u540E\uFF0C\u9CCD\u5C16\u7D27\u63A5\u7740\u56DE\u5F39\u3002",-.34,.002,0,.148,.168,.603)];default:return[at("\u7ED3\u961F","\u56DE\u6E38\u7684\u5C0F\u9C7C\u4F1A\u9519\u5F00\u4E00\u70B9\uFF0C\u7ED9\u8EAB\u8FB9\u7684\u540C\u4F34\u7559\u51FA\u7A7A\u9699\u3002",0,0,0,-.141,.174,1.782),at("\u94F6\u9CDE","\u9760\u8FD1\u524D\u6392\u7684\u4E00\u5C3E\uFF0C\u4ECE\u659C\u4FA7\u9762\u627E\u6700\u4EAE\u7684\u4E00\u9053\u53CD\u5149\u3002",.426,.047,.114,-.434,.059,.498),at("\u4FEF\u77B0","\u770B\u9C7C\u7FA4\u600E\u6837\u524D\u540E\u9519\u5F00\uFF0C\u518D\u8F6C\u56DE\u4FA7\u9762\u3002",0,0,0,.184,1.476,1.702)]}}var{sin:an,cos:oi,PI:wl,sqrt:sm,max:OT,exp:BT}=Math,Mo=2*wl;function df(n,e,t){let s=.31*(1-.294*(BT(-38*((e+.153)**2+.41*t*t))*OT(0,n)**2)+.012*oi(5*e+3*n)+.008*an(4*n-8*t));return new B(s*n,s*(1+.094*n)*e,s*.907*t)}function VT(n){let e=new Yn,t=7748*n+746>>>0,i=()=>(t=Math.imul(1664525,t)+1013904223>>>0)/4294967296;function s(o,a,c,l=6){e.grid(l,Math.round(l*1.5),c,(u,h)=>{let d=u*wl,p=Mo*h;return[o.x+a*oi(d),o.y+a*an(d)*an(p),o.z+a*an(d)*oi(p)]})}let r=new B(.114,-.026,.031);for(let o=0;o<127;o++){let a=o*2.39996,c=2*(o+.5)/127-1,l=sm(1-c*c),u=df(oi(a)*l,an(a)*l,c),h=new B(oi(6.4*a),an(1.8*o),an(2.86*a)).normalize(),d=48e-5+.00147*i()**3;e.grid(28,1,2,(p,g)=>{let v=r.clone().lerp(u,p);return v.addScaledVector(h,(g-.5)*d+.011*an(wl*p)*an(11*p+a)+.028*an(wl*p)),v.z+=.015*an(p*Mo)*c,[...v.toArray(),p,o]})}for(let o=0;o<429;o++){let a=Mo*i(),c=i()*2-1,l=sm(1-c*c),u=df(oi(a)*l,an(a)*l,c).multiplyScalar(.995-.76*i()**3);s(u,.00133+.00417*i()**3,o%8===0?4:3,4)}for(let o=0;o<18;o++){let a=Mo*i(),c=i()*2-1,l=sm(1-c*c),u=df(oi(a)*l,an(a)*l,c).multiplyScalar(.37+.49*i());s(u,.009+.021*i(),5,9)}return s(r,.031,6,19),s(r,.047,5,23),e.grid(136,14,7,(o,a)=>{let c=a*Mo,l=.0158*(1-o**.755)+93e-5;return[.151+.52*o,-.041-.124*o+.078*o*an(7*o)+oi(c)*l,.017+.071*o*an(9*o)+an(c)*l]}),e.grid(126,5,8,(o,a)=>{let c=a*Mo,l=.00102*(1-.8*o);return[.207+.35*o,-.039+.182*o-.044*an(11*o)+l*an(c),.035*oi(10*o)+l*oi(c)]}),e.grid(121,88,0,(o,a)=>{let c=o*Mo,l=wl*a;return df(oi(c)*an(l),an(c)*an(l),oi(l)).toArray()}),e.finish()}var HT=`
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
 }`,GT=`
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
 }`;function bv(n,e,t){let i={t:e,day:t,start:{value:-9}},s=new Ye({uniforms:i,vertexShader:HT,fragmentShader:GT,transparent:!0,depthWrite:!1,side:vt});s.forceSinglePass=!0;let r=new tt(VT(n),s);return r.renderOrder=300,r.frustumCulled=!1,{obj:r,move(){r.rotation.set(.069*oi(e.value),.12*an(.913*e.value),.051*oi(.81*e.value))},pulse(){i.start.value=e.value-.064},dispose(){r.geometry.dispose(),s.dispose()}}}var{sin:zi,cos:rm,PI:WT}=Math;function om(n){let e=n.profile;if(!n.young||!e||!(e.born<e.grown&&e.grown<e.mature))return;let t=e.born,i=e.grown,s=Math.max(e.mature,n.now);function r(c){return c<=.5?t+2*c*(i-t):i+2*(c-.5)*(s-i)}let o=n.now<i?.5*(n.now-t)/(i-t):.5+.5*(n.now-i)/(s-i),a=.5+.5*(e.mature-i)/(s-i);return{now:o,adult:a,moment:r,describe(c){let l=c===a?e.mature:c===o?n.now:r(c),u=l===t?"\u521D\u751F":qs(e,l),h=new Date((l+28800)*1e3),d=h.getUTCMonth()+1+" \u6708 "+h.getUTCDate()+" \u65E5",p=l===n.now?"\u5165\u955C\u65F6":l>n.now?"\u6210\u957F\u793A\u610F":"\u56DE\u770B";return{at:l,stage:u,early:l<i,text:p+" \xB7 "+d+" \xB7 "+u+" \xB7 \u76F8\u5BF9\u4F53\u957F "+Math.round(Si(e,l)*100)+"%"}}}}function qT(n,e,t){let i=n===18,s=i?[[0,0,50,0]]:[[-43,18,11,-.042],[-5,27,10.8,.065],[23,-17,13.6,.042],[-14,-11,12.6,.04],[43,4.7,15.9,-.061],[-47,-24,10,.074],[-13,-36,8.9,.08],[29,33,9.7,-.028],[-4,9,12,.013],[6,-3,10,.025],[-46,-7,10,.003],[45,-29,9.6,-.044]],r=ds(t,s.length,2),{school:o,coords:a,swim:c,mesh:l,uniforms:u}=r;return l.instanceCount=s.length,o.scale.setScalar(.01),o.position.z=i?-.96:-.79,{obj:o,move(){let h=e.value;u.time.value=h,u.gape.value=i?.67*Math.pow(.5+.5*zi(3.64*h+.9),18):0;for(let d=0;d<s.length;d++){let[p,g,v,m]=s[d],f=d*2.39996,_=i?0:d===4?.42:1;a.setXYZW(d,p+_*3.84*zi(h+f),900-g-_*2.84*rm(1.9*h-f),v,m+.064*_*zi(2*h+f)),c.setXYZW(d,.081*zi(f+1.44*h),h*(i?6.4:10.3)+f,i?1:0,i?.36:.141)}a.needsUpdate=c.needsUpdate=!0},dispose(){o.material.dispose(),l.dispose()}}}function _v(n,e,t){let{k:i,profile:s,seed:r}=n;if(i>=18)return qT(i,e,t);if(i===17)return bv(r,e,t);let o={value:1},a=om(n),c={k:i,L:1,seed:r,marking:r,growing:!!a,genes:s?.genes,lens:!0},l=i<8?Di(c,e,t):i===8?_r(c,e,t):Mr(c,e,t,o),{obj:u}=l;u.frustumCulled=!1;let h=[4,4.9,5.3,3.8,4.9,6.1,7.4,7,3.22,2.72,3.139,16.4,1.81,4.21,3.2,.73,1.43,2.6][i],d=r*2*WT,p=u.material.uniforms,g=v=>v*h+.12*zi(v*1.16+d)+d;return{obj:u,move(v=n.now){let m=e.value,f=g(m),_=.097*zi(m*1.62+d);i>=9&&(_=i===12?.73+.218*zi(m*1.54):0);let x=a&&s?Bn(s,v):1;o.value=.68+.32*zi(2.8*m),l.pose(0,900,127,0,0,f+(1-x)*2*zi(m)+.025*rm(2*m),_,.31),u.scale.setScalar(1),u.position.set(0,0,0),i<8?(Qi(l,s,v),a&&(p.fingerling.value=x,p.youth.value=xr.clamp((1-Si(s,v))/.77,0,1)),p.fog.value=0):i===8?(u.rotation.set(.054*zi(1.37*m),.097*m,.059*rm(1.1*m),"ZXY"),u.position.y=.029*zi(f-.51)+.012*zi(2*f)):(u.rotation.set(0,0,0),i===14&&(p.shell.value=.25))},dispose(){u.material.dispose(),i!==8&&u.geometry.dispose()}}}var Mv=`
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
}`;function wv(n,e,t){let i=new Xt,s=new jr,r={value:new Ge},o={value:0},a={value:new Ge},c={value:1},l=new Ye({uniforms:{tick:e,sun:t,texel:r,tint:o,direction:a},depthWrite:!1,depthTest:!1,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
   uniform float tick,sun,tint;
   uniform vec2 texel,direction;
   `+Mv.replace("vec2(1.77778,1.)","vec2(texel.x/texel.y,1.)")+`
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
   }`}),u=new tt(new Rn(2,2),l);u.frustumCulled=!1,i.add(u);let h=134468,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,p=722,g=new Ct().setAttribute("position",new it(Array.from({length:p*3},d),3)),v=new Ye({uniforms:{tick:e,tint:o,grain:c,direction:a},transparent:!0,depthWrite:!1,depthTest:!1,blending:Hs,vertexShader:`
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
   }`}),m=new bi(g,v);m.frustumCulled=!1,m.renderOrder=21;let f=new on(1,1,{depthBuffer:!1,stencilBuffer:!1}),_=new Ye({uniforms:{water:{value:f.texture}},depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"varying vec2 st; uniform sampler2D water; void main(){gl_FragColor=texture2D(water,st);}"}),x=new tt(u.geometry,_);x.frustumCulled=!1,x.renderOrder=-990;let y=-100,b=new Ge(1/0,1/0),S=NaN;return{plankton:m,sky:x,paint(E,A,w,M,C,T=!1){let R=Math.min(1,Math.sqrt(484e3/(E*A))),P=T?E:Math.max(1,Math.round(E*R)),L=T?A:Math.max(1,Math.round(A*R));if(a.value.set(w,M),c.value=Math.max(.8,Math.min(E,A*1.4)/935),!T&&f.width===P&&f.height===L&&Math.abs(y-e.value)<.033&&S===C&&b.distanceToSquared(a.value)<9e-4)return;r.value.set(P,L),f.setSize(P,L),o.value=C;let U=n.getRenderTarget();try{n.setRenderTarget(f),n.render(i,s)}finally{n.setRenderTarget(U)}b.copy(a.value),S=C,y=e.value},dispose(){f.dispose(),g.dispose(),_.dispose(),v.dispose(),u.geometry.dispose(),l.dispose()}}}var{min:pf,max:$s,sin:Ev,cos:XT,tan:YT,PI:ZT,atan2:jT,sqrt:$T}=Math,Sv=xr.clamp,Tv=()=>({x:0,y:0,z:0,yaw:0,pitch:0,span:1}),JT=(n,e)=>jT(Ev(e-n),XT(e-n));function KT(n,e,t,i,s){let r=e<t*.87,o=t<490,a=o?0:r?.05:.021,c=o?.095:r?s?$s(.204,186/t):.144:.095,l=o?.205:r?$s(.205,150/t):.208,u=e/t,h=n===3?1.1:n<5?1.34:n<8||n===18?1.68:n===19?1.297:n===13?1.57:1.015;n===17&&(h=1.197),h=1+(h-1)*(1-.46*Math.abs(Ev(i.pitch)));let d=i.span/pf((1-c-l)*h,(1-2*a)*u);return{size:d,cy:.5*(l-c)*d}}function Av(n){let e=new Xt,t=new rn,i=new rn,s=new _n(34,1,.02,32),r=2.76;s.position.z=r,e.add(t),t.add(i);let o={value:1},a={value:0},c={value:1},l=wv(n,a,o);e.add(l.sky,l.plankton);let u,h,d,p=0,g=0,v=Tv(),m=Tv(),f=new Ge,_=0,x=!0,y=-1,b=-1,S=R=>{Object.assign(v,R)},E=()=>Math.log2(v.span);function A(R){let P=(U,k)=>U+(k-U)*R;m.x=P(m.x,v.x),m.y=P(m.y,v.y),m.z=P(m.z,v.z),m.pitch=P(m.pitch,v.pitch),m.yaw+=JT(m.yaw,v.yaw)*R,m.span=2**P(Math.log2(m.span),E()),g=P(g,p);let L=h.k===8?.354:h.k===17?.473:.736;o.value=L-(L-.131)*$s(-g,0)+(.71-L)*$s(g,0),c.value=1-.48*$s(0,-g)-.08*$s(0,g),u.move(d),i.position.set(-m.x,-m.y,-m.z),t.rotation.set(m.pitch,m.yaw,0,"XYZ")}function w(R,P,L=!1){let{size:U,cy:k}=KT(h.k,R,P,m,h.young),F=L?U*(R<P?.98:.89):U;t.position.y=L?0:k,s.aspect=R/P,s.zoom=r*2*YT(s.fov*ZT/360)/F,s.updateProjectionMatrix(),l.paint(R,P,m.yaw,m.pitch,g,L)}function M(R){d=R,x=!0}function C(){u&&(i.remove(u.obj),u.dispose(),u=null)}function T(){n.getDrawingBufferSize(f);let R=pf(3e3,n.capabilities.maxTextureSize),P=pf(R/$s(f.x,f.y),$T(455e4/(f.x*f.y))),L=$s(1,Math.round(f.x*P)),U=$s(1,Math.round(f.y*P)),k=new on(L,U,{samples:pf(2,n.capabilities.maxSamples)}),F=n.getRenderTarget(),V=new Uint8Array(4*L*U);try{A(0),w(L,U,!0),n.setRenderTarget(k),n.render(e,s),n.readRenderTargetPixels(k,0,0,L,U,V)}finally{n.setRenderTarget(F),k.dispose(),x=!0}let W=document.createElement("canvas");W.width=L,W.height=U;let Y=W.getContext("2d"),Q=Y.createImageData(L,U),ae=4*L;for(let de=0;de<U;de++)Q.data.set(V.subarray(de*ae,(de+1)*ae),(U-1-de)*ae);return Y.putImageData(Q,0,0),W}return{subject(R,P){C(),h=R,u=_v(R,a,c),i.add(u.obj),S(P),Object.assign(m,P),M(R.now),_=0},setAge:M,photograph:T,pulse(){u?.pulse?.(),x=!0},move(R,P){v.yaw+=R,v.pitch=Sv(v.pitch+P,-1.571,1.571),_=0},zoom(R){R>0&&Number.isFinite(R)&&(v.span=Sv(v.span/R,.168,3)),_=0},view(R,P=!1){S(R),_=0,P&&Object.assign(m,R)},tone(R){p=R,_=0},draw(R,P){u&&(n.getDrawingBufferSize(f),f.x>0&&f.y>0&&(!x&&P===0&&_>=.71&&y===f.x&&b===f.y||(y=f.x,b=f.y,_+=R,a.value+=R*P,A(_>=.71?1:1-Math.exp(-R*11.51)),w(f.x,f.y),n.render(e,s),x=!1)))},dispose(){C(),e.background=null,l.dispose()}}}var vn=n=>document.getElementById("dive"+n),Cn=n=>vn(n),Cv=n=>String(n).padStart(2,"0");function Rv(n,e,t,i){let s=vn(""),r=vn("Glass"),o=vn("Select"),a=vn("Dial"),c=Array.from(vn("Focus").querySelectorAll("button")),l=matchMedia("(prefers-reduced-motion: reduce)"),u=[1,.5,.25,.1],h=new Map,d=vn("Notice"),p,g,v=null,m,f=[],_=[],x=0,y=0,b=0,S=0,E=!1,A=!1,w,M=!1,C=!1;function T(Z){d.textContent=Z,d.hidden=!1,clearTimeout(p),p=setTimeout(()=>{d.hidden=!0},2450)}function R(Z,O=!1){x=Z;let q=f[x];c.forEach((ee,oe)=>{ee.textContent=f[oe].title,ee.setAttribute("aria-pressed",String(x===oe))}),vn("Story").textContent=q.caption,g?.view(q,O||l.matches)}function P(Z,O=!1){if(!w)return;a.value=String(Math.round(1e4*Z));let q=Z===w.now,ee=Z,oe=w.describe(ee);vn("AgeText").textContent=oe.text,a.setAttribute("aria-valuetext",oe.text);for(let[ce,ie]of[["Born",ee===0],["Now",q],["Adult",ee===w.adult]])vn(ce).setAttribute("aria-pressed",String(ie));g?.setAge(oe.at),(M!==oe.early||O)&&(M=oe.early,f=im(m,M),R(0,O))}function L(Z){y=(Z+_.length)%_.length,m=_[y],w=om(m),M=!!w&&w.now<.5,f=im(m,M),g.subject(m,f[0]),o.value=String(y),vn("Code").textContent=Cv(1+y)+" / "+Cv(_.length),vn("Title").textContent=m.common,vn("Latin").textContent=m.latin,vn("Profile").textContent=m.k===17?"\u5355\u4F53\u653E\u5927\u793A\u610F":m.k>=18?m.code:m.code+"\u3000"+(m.profile?"\u7B2C "+m.profile.generation+" \u4EE3"+(w?" \xB7 \u5165\u955C\u65F6\u4E3A":" \xB7 ")+m.stage:m.stage),vn("Age").hidden=!w,w?(a.style.setProperty("--then",100*w.now+"%"),P(w.now,!0)):R(0,!0)}function U(Z){E=Z;let O=Cn("Freeze");O.setAttribute("aria-label",Z?"\u7EE7\u7EED\u52A8\u4F5C":"\u6682\u505C\u52A8\u4F5C"),O.title=O.getAttribute("aria-label"),O.querySelector("path").setAttribute("d",Z?"M7 4v16l12-8Z":"M8 5v14M16 5v14")}function k(Z){S=Z%3;let O=["\u65E5\u5149","\u6708\u591C","\u7425\u73C0"][S],q=vn("Moon");q.querySelector("span").textContent=O,q.title="\u5F53\u524D\u5149\u7EBF \xB7 "+O+"\uFF0C\u70B9\u51FB\u5207\u6362",q.dataset.light=String(S),g?.tone([0,-1,1][S])}function F(Z){b=Z%u.length,vn("Rate").textContent=u[b]+"\xD7",vn("Rate").title="\u52A8\u4F5C\u901F\u5EA6 \xB7 "+u[b]+"\xD7"}function V(Z){A=Z,s.classList.toggle("clean",A),vn("Clean").setAttribute("aria-pressed",String(A)),r.focus({preventScroll:!0}),Z?T("\u8F7B\u70B9\u4EFB\u610F\u5904\uFF0C\u6062\u590D\u6309\u94AE"):d.hidden=!0}function W(Z){if(!Z||s.open)return;v=document.activeElement instanceof HTMLElement?document.activeElement:null,g?.dispose(),g=Av(n);let O=t(),q=e(),ee=q.life.young.some(oe=>oe.id===Z.id);_=Ml.map((oe,ce)=>ce===Z.k&&!ee?Z:ff(q,O,ce)).filter(oe=>!!oe);for(let oe of q.life.young){let ce=oe.id===Z.id?Z:Ln(q,null,{type:"young",id:oe.id},!1);ce&&_.push(ce)}o.replaceChildren(..._.map((oe,ce)=>{let ie=document.createElement("option");return ie.textContent=oe.common+(oe.profile?"\u3000"+oe.code+" \xB7 "+oe.stage:""),ie.value=String(ce),ie})),L(_.indexOf(Z)),U(l.matches),F(0),k(Z.k===17?1:0),Y(!0),s.showModal(),V(!1)}function Y(Z){document.body.classList.toggle("diving",Z)}function Q(){s.open||(clearTimeout(p),d.hidden=!0,h.clear(),g?.dispose(),g=void 0,_=[],Y(!1),i(),v&&v!==document.body&&v.isConnected&&v.getClientRects().length?v.focus({preventScroll:!0}):document.querySelector("#album")?.focus({preventScroll:!0}),v=null)}s.onclose=Q,s.addEventListener("cancel",Z=>{A&&(Z.preventDefault(),V(!1))}),Cn("Exit").onclick=()=>s.close(),Cn("Clean").onclick=()=>V(!A),Cn("Prev").onclick=()=>L(y-1),Cn("Next").onclick=()=>L(y+1),o.onchange=()=>L(Number(o.value)),c.forEach((Z,O)=>Z.onclick=()=>R(O)),Cn("Freeze").onclick=()=>U(!E),Cn("Rate").onclick=()=>{F(b+1),U(!1)},Cn("Moon").onclick=()=>k(S+1),Cn("In").onclick=()=>g?.zoom(1.4),Cn("Out").onclick=()=>g?.zoom(1/1.4),Cn("Reset").onclick=()=>R(x),a.oninput=()=>P(Number(a.value)/1e4),Cn("Born").onclick=()=>P(0),Cn("Now").onclick=()=>{w&&P(w.now)},Cn("Adult").onclick=()=>{w&&P(w.adult)},Cn("Launch").onclick=()=>W(ff(e(),t(),8)),Cn("Photo").onclick=()=>{if(!g||C)return;let Z=m.common+"-"+m.code.replace("#",""),O=g;C=Cn("Photo").disabled=!0;let q=()=>{C=Cn("Photo").disabled=!1};try{let ee=g.photograph(),oe=ee.width+" \xD7 "+ee.height;ee.toBlob(ce=>{if(q(),ee.width=ee.height=1,g!==O)return;if(!ce){T("\u7167\u7247\u672A\u751F\u6210\uFF0C\u8BF7\u91CD\u8BD5");return}let ie=document.createElement("a");ie.href=URL.createObjectURL(ce),ie.download="\u6E38\u5149-\u6F5C\u955C-"+Z+".png",document.body.appendChild(ie),ie.click(),ie.remove(),setTimeout(()=>URL.revokeObjectURL(ie.href),6e4),T("\u5DF2\u62CD\u4E0B\u3000"+oe)},"image/png")}catch{q(),T("\u7167\u7247\u672A\u751F\u6210\uFF0C\u8BF7\u8BD5\u8BD5\u8F83\u4F4E\u753B\u8D28\u6216\u6362\u4E2A\u6D4F\u89C8\u5668")}};let ae=0,de=()=>{let[Z,O]=h.values();return Math.hypot(Z.x-O.x,Z.y-O.y)};return r.onpointerdown=Z=>{Z.button!==0||h.size>=2||(r.setPointerCapture(Z.pointerId),h.set(Z.pointerId,{x:Z.clientX,y:Z.clientY}),ae=h.size===1?0:9)},r.onpointermove=Z=>{let O=h.get(Z.pointerId);if(!O||!g)return;let q=h.size>1?de():0,ee=Z.clientX-O.x,oe=Z.clientY-O.y;if(O.x+=ee,O.y+=oe,ae+=Math.hypot(ee,oe),h.size>1){q>4&&g.zoom(de()/q);return}let ce=Math.PI/Math.max(215,Math.min(472,innerWidth*.74,innerHeight*.7));g.move(ee*ce,oe*ce)},r.onpointerup=Z=>{!h.delete(Z.pointerId)||ae>=6||(A?V(!1):m.k===17&&(E?T("\u5DF2\u6682\u505C \xB7 \u6062\u590D\u52A8\u4F5C\u540E\u518D\u8F7B\u70B9"):g?.pulse()))},r.onlostpointercapture=r.onpointercancel=Z=>{h.delete(Z.pointerId)},r.ondblclick=()=>R(x),r.addEventListener("wheel",Z=>{Z.preventDefault(),g?.zoom(Math.exp(-.00194*Z.deltaY*(Z.deltaMode===1?14:1)))},{passive:!1}),s.addEventListener("keydown",Z=>{if(Z.stopPropagation(),Z.metaKey||Z.altKey||Z.ctrlKey||Z.target===o||Z.target===a)return;let O=Z.key.toLowerCase();if(O==="h"){V(!A);return}if(!(O===" "&&Z.target instanceof HTMLButtonElement)){if(O===" ")U(!E);else if(O==="arrowleft")g?.move(-.25,0);else if(O==="arrowright")g?.move(.25,0);else if(O==="arrowup")g?.move(0,-.197);else if(O==="arrowdown")g?.move(0,.197);else if(O==="="||O==="+")g?.zoom(1.27);else if(O==="-")g?.zoom(1/1.27);else if(O==="0")R(0);else return;Z.preventDefault()}}),{get active(){return s.open},open(Z,O,q){W(Ln(e(),Z,O,q))},launch(Z){let O=yv(Z,e(),t());return O&&W(O),!!O},draw(Z){g?.draw(Z,E?0:u[b])}}}function Pv(n){let e=new Map,t=240,i=132,s=new Uint8Array(t*i*4),r=new Xt,o=new Mn(-.64,.64,.352,-.352,.1,2500);o.position.z=1500;let a=document.createElement("canvas");a.width=t,a.height=i;let c=a.getContext("2d"),l=c.createImageData(t,i);return(u,h,d=!1,p=u.genes,g)=>{let v=d&&g!=null&&u.grown>u.born&&u.mature>u.grown,m=v?Bn(u,g):1,f=v?Math.min(1,Math.max(0,(1-Si(u,g))/.77)):d?.74:0,_=m<1,x=[u.k,u.uid??u.id,h,Math.round(400*f),Math.round(400*m),p?.hue,p?.density,p?.build,p?.rare].join("/");if(e.has(x))return e.get(x);let y=new on(t,i,{samples:2}),b=Di({k:u.k,L:1,seed:h,marking:h,genes:p,growing:_},{value:1.1},{value:1}),S=n.getRenderTarget(),E=n.getClearColor(new mt),A=n.getClearAlpha();try{b.pose(0,900,127,0,0,.32,0,.23),b.obj.material.uniforms.youth.value=f,_&&(b.obj.material.uniforms.fingerling.value=m),b.obj.position.y=u.k===3?-.08:0,b.obj.scale.setScalar((u.k===3?.88:1.04)/(1+.18*Math.max(0,(p?.build??.5)-.5))),r.add(b.obj),n.setRenderTarget(y),n.setClearColor(0,0),n.render(r,o),n.readRenderTargetPixels(y,0,0,t,i,s);for(let M=0;M<i;M++)l.data.set(s.subarray(4*t*M,4*t*(M+1)),(i-1-M)*t*4);c.putImageData(l,0,0);let w=a.toDataURL();return e.size>=64&&e.delete(e.keys().next().value),e.set(x,w),w}finally{r.remove(b.obj),b.obj.material.dispose(),n.setRenderTarget(S),n.setClearColor(E,A),y.dispose()}}}var{sin:Iv,cos:Lv,max:Dv,min:mf,hypot:YR}=Math,gf=18,kv=[18,29,48],QT=[1,3,5,14,16,17,37,53];function xf(n,e,t){return t===2||t===1&&e<29||t===0&&(n.k<=7?QT.includes(n.id):[93,96,97,98,99,100,101,102,104,106].includes(n.id))}function Uv(n,e,t){let i=Dv(0,(t-n.start)/15),s=e*2.39996+n.serial*1.07,r=Math.sqrt(e+.9)*(4.4+mf(i,5)*2.1),o=mf(1567,Dv(33,n.x+Lv(s)*r+Iv(i*.66+e)*mf(17,i))),a=mf(743,n.y-14+i*(6.3+e%5*.57))+Iv(s)*r*.64;return{x:o,y:a,z:96+38*Lv(s*3.1)}}function Nv(n,e,t){let i=new Ct,s=500,r=new Float32Array(s*3),o=new Float32Array(s*3),a=new dn(r,3).setUsage(gr),c=new dn(o,3).setUsage(gr);i.setAttribute("position",a),i.setAttribute("stylePt",c);let l=new Ye({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{px:t},vertexShader:`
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
 }`}),u=new bi(i,l);return u.frustumCulled=!1,u.renderOrder=2100,n.add(u),(h,d,p,g,v)=>{let m=0,f=(x,y,b,S,E)=>{m>=s||(a.setXYZ(m,x,900-y,366),c.setXYZ(m++,b,S,E))},_=h/15;for(let x of d){let y=Math.max(0,(h-x.start)/15);if(!(h>=x.expires)){if(x.type==="feed")for(let b=0;b<gf;b++){let S=x.bites.find(w=>w.i===b);if(S&&h>=S.at)continue;let{x:E,y:A}=Uv(x,b,h);f(E,A,5+b%4,1,Math.min(1,(x.expires-h)/18))}else if(y<1.6)for(let b=0;b<3;b++){let S=(y-.185*b)/1.13;S>=0&&S<1&&f(x.x,x.y,16+168*S,2,.65*(1-S))}if(x.type==="tap"&&y<3.36)for(let b=0;b<(v?28:63);b++){let S=b*2.39996,E=(1-Math.exp(-y*2.9))*(37+89*(b%13)/13);f(x.x+E*Math.cos(S),x.y+E*Math.sin(S)-y*9,12+18*(b%7)/7,0,(.35+e.value)*Math.max(0,1-y*.3))}}}e.value>.01&&p.forEach(({obj:x},y)=>{if(!x.visible)return;let b=g[y].k;if(b===17)for(let S=0;S<(v?29:70);S++){let E=S*2.4+_*.03,A=12+Math.sqrt(S)*11;f(x.position.x+A*Math.cos(E)+12*Math.sin(_+S),900-x.position.y+.58*A*Math.sin(E),10+S%23,0,e.value*(.56+.42*Math.sin(_*1.74+S)))}else if((b<5||b===9||b===10)&&(!v||b>4))for(let S=0;S<8;S++){let E=(_*.56+S*.125)%1,A=x.scale.x*(.34+.6*E);f(x.position.x-A*Math.cos(x.rotation.y),900-x.position.y+Math.sin(S*2.4+_)*E*26,9+S%7,0,e.value*.68*(1-E))}}),i.setDrawRange(0,m),u.visible=m>0,m&&(c.needsUpdate=!0,a.needsUpdate=!0)}}function Fv(n,e,t){let s=new Rn(1,1),r=new zn(new Float32Array(52),1);s.setAttribute("strength",r);let o=new zs(s,new Ye({transparent:!0,depthWrite:!1,uniforms:{daylight:t},vertexShader:`attribute float strength;varying vec2 v;varying float alpha;
 void main(){v=uv;alpha=strength;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 v;varying float alpha;uniform float daylight;
 void main(){vec2 d=2.*v-1.;float k=max(0.,1.-dot(d,d));gl_FragColor=vec4(.003,.048,.09,alpha*k*k*daylight);}`}),52);o.frustumCulled=!1,o.renderOrder=-50,n.add(o);let a=new ft;return(c,l,u)=>{let h=0;c.forEach(({obj:d},p)=>{let g=l[p].k;if(!d.visible||g===8||g===11||g===13||g===17||h>=52)return;let{x:v,y:m,z:f}=d.position,_=d.scale.x;if(g>=12)a.makeScale(_*1.44,_*(g===15?.69:.44),1).setPosition(v,m-_*(g===15?.063:.212),-578),r.setX(h,.58);else{if(u===0&&g<9||u===1&&g>=5&&g<8)return;let x=Math.min(207,Math.max(39,114-.33*f)),y=Math.max(0,m-x),b=Math.min(1,y/600),S=v+(v-527)*22e-5*y;if(S<400||S>1260||y>692)return;let E=Math.max(0,Math.min(1,(S-400)/200,(1260-S)/200)),A=_*(1.44+.93*b);a.makeScale(A*(.55+.45*Math.abs(Math.cos(d.rotation.y))),_*((g===10?.76:.31)+.43*b),1),a.setPosition(S,Math.min(x,m-_*.14),-579),r.setX(h,E*(.29-.225*b))}o.setMatrixAt(h++,a)}),o.count=h,o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0}}var vs=null;function zv(n){try{vs??=new AudioContext,vs.state==="suspended"&&vs.resume().catch(()=>{});let e=vs.createBufferSource(),t=vs.sampleRate,i=vs.createBuffer(1,Math.ceil(t*.32),t),s=i.getChannelData(0),r=1+Math.random()*.036-.018,o=0;for(let a=0;a<s.length;a++){let c=a/t,l=c*6.2831853*r,u=Math.random()*2-1,h=.29*Math.sin(l*932)*Math.exp(-26*c)+.104*Math.sin(l*1666)*Math.exp(-36*c)+.045*Math.sin(l*2827)*Math.exp(-59*c),d=.183*Math.sin(l*294)*Math.exp(-45*c)+.177*Math.sin(l*513)*Math.exp(-25*c);s[a]=(h+d+.124*(u-o)*Math.exp(-325*c))*Math.min(1,c*2900),o=u}if(e.buffer=i,vs.createStereoPanner){let a=vs.createStereoPanner();a.pan.value=Math.max(-.67,Math.min(.67,n)),e.connect(a),a.connect(vs.destination)}else e.connect(vs.destination);return e.start(),!0}catch{return!1}}function Ov(n){let e=u=>document.getElementById(u),t=e("linkStats"),i=e("settings"),s=(u,h)=>{let d=e("link"+u);d.textContent!==h&&(d.textContent=h)},r=0,o=null,a=u=>Math.round(u)+" \u6BEB\u79D2";async function c(){let u=new AbortController;o=u;let h=performance.now(),d=setTimeout(()=>u.abort(),3e3);r=h+5e3;try{let p=await fetch("./ping?at="+Math.floor(h),{cache:"no-store",signal:u.signal});o===u&&s("Rtt",p.status===204?a(performance.now()-h):"\u65E0\u6CD5\u6D4B\u91CF")}catch{o===u&&s("Rtt","\u672A\u54CD\u5E94")}finally{clearTimeout(d),o===u&&(o=null)}}function l(){let u=!i.hidden&&!document.hidden;if((!u||!t.open)&&(o&&(o.abort(),o=null),r=0,!u))return;let h=n(),d=performance.now(),p=h.lastArrival<0?0:d-h.lastArrival;s("Brief",h.lastArrival<0?"\u8FDE\u63A5\u4E2D":p>700?"\u7B49\u5F85\u6570\u636E":h.predicted?"\u9884\u6D4B\u6E38\u52A8":h.delay>185?"\u7F13\u51B2\u8C03\u8282\u4E2D":"\u5B9E\u65F6\u64AD\u653E"),t.open&&(s("Buffer",a(h.delay)),s("Max",a(Math.max(h.longestGap,p))),s("Gaps",h.gaps+" \u6B21"),s("Coast",h.predictions+" \u6B21"),s("Stops",h.freezes+" \u6B21"),s("Draw",h.slowFrames+" \u6B21"),!o&&d>=r&&c())}t.addEventListener("toggle",l),document.addEventListener("visibilitychange",l),new MutationObserver(l).observe(i,{attributes:!0,attributeFilter:["hidden"]}),setInterval(l,1e3)}var e4=[20,30,45,60],cm=[20,60,60],lm=(n,e)=>e4.includes(e)?e:cm[n];function Hv(n,e,t){let i=1e3/t;return n<e-1?0:(n-e>=i?n:e)+i}var am=2*Math.PI,vf=(n,e)=>e+am*Math.round((n-e)/am),wo=(n,e,t)=>Math.max(e,Math.min(n,t)),Bv=(n,e)=>n*e<=0?0:2*n*e/(n+e),Sl=152,t4=460,Vv=340,n4=240,i4=[22,60,-409],s4=[1578,850,360],Qa=class{constructor(e=1e3/15){xt(this,"frames",[]);xt(this,"step");xt(this,"delay",Sl);xt(this,"target",Sl);xt(this,"lastArrival",-1);xt(this,"holdUntil",0);xt(this,"lastDraw",-1);xt(this,"predicted",!1);xt(this,"predictions",0);xt(this,"longestGap",0);xt(this,"gaps",0);xt(this,"freezes",0);xt(this,"slowFrames",0);xt(this,"frozenSince",-1);xt(this,"frozen",!1);xt(this,"lateTicks",0);xt(this,"cursor",-1/0);xt(this,"correcting",-1/0);xt(this,"extrapolatedFrom",-1);xt(this,"output",new Float64Array(0));xt(this,"velocity",new Float64Array(0));xt(this,"error",new Float64Array(0));this.step=e}widen(e,t){e<Sl-22||(this.target=Math.max(this.target,Math.min(t4,e+23)),this.holdUntil=t+6e3)}push(e,t){let i=this.frames,s=i.at(-1),r=t;if(s){let o=e[0]-s.packet[0];if(o<=0||e.length!==s.packet.length)return;let a=t-this.lastArrival;this.longestGap=Math.max(a,this.longestGap),a>150&&this.gaps++,this.widen(a,t);let c=s.at+this.step*o;if(Math.abs(c-t)>1150||o>10)i.length=0;else{let l=t-c;this.lateTicks=l>55&&a>this.step*.55?this.lateTicks+1:0,this.lateTicks>=3&&this.widen(l+this.step,t);let u=l>55?this.lateTicks>=3?this.step*.05:0:1;r=c+wo(l*.035,-this.step*.033,u);for(let h=1;h<e.length;h+=8){e[h+3]=vf(s.packet[h+3],e[h+3]);let d=vf(s.packet[h+5],e[h+5]);e[h+5]=o>1&&d<s.packet[h+5]-.2?d+am:d}}}i.length||(this.lastDraw=-1,this.delay=this.target=Sl,this.predicted=!1,this.cursor=-1/0,this.lateTicks=0,this.frozenSince=-1,this.frozen=!1,this.correcting=-1/0,this.output=new Float64Array(e.length),this.velocity=new Float64Array(e.length),this.error=new Float64Array(e.length)),this.lastArrival=t,i.push({at:r,packet:e}),i.length>24&&i.shift()}read(e,t=60){let i=this.frames,s=i.at(-1),r=this.lastDraw<0?0:Math.max(0,e-this.lastDraw);r>Math.max(50,1800/t)&&this.slowFrames++,this.lastDraw=e;let o=e-this.lastArrival;this.widen(o,e),e>this.holdUntil&&(this.target=Math.max(Sl,this.target-r*.012)),this.delay+=wo(this.target-this.delay,-r*.03,r*.11);let a=this.cursor===-1/0?1/0:this.cursor+r*1.08,c=this.cursor=Math.min(e-this.delay,s.at+Vv,a);for(;i.length>3&&c>=i[2].at;)i.shift();let l=i.length>=3&&c>=i[1].at?1:0,u=i[l],h=i[l+1]??u,d=Math.max(1,h.at-u.at),p=u.packet,g=h.packet,v=i[l-1],m=i[l+2],f=Math.max(0,c-h.at),_=u!==h&&f>0,x=wo((c-u.at)/d,0,1),y=x*(1-x)*(1-x),b=x*x*(x-1),S=v?d/(u.at-v.at):0,E=m?d/(m.at-h.at):0,A=this.output;_&&!this.predicted&&this.predictions++;let w=this.predicted&&(!_||this.extrapolatedFrom!==g[0]);this.extrapolatedFrom=g[0],w&&(this.correcting=e),this.predicted=_;let M=wo((e-this.correcting)/n4,0,1),C=1-M*M*(3-2*M),T=f/d,R=T*(1-.21*f/Vv),P=A[0];A[0]=Math.max(P,p[0]+(g[0]-p[0])*(x+T)),r&&A[0]===P&&e-this.frames[0].at>this.delay?(this.frozenSince<0&&(this.frozenSince=e-r),!this.frozen&&e-this.frozenSince>=100&&(this.freezes++,this.frozen=!0)):(this.frozenSince=-1,this.frozen=!1);for(let L=1;L<p.length;L++){let U=g[L]-p[L],k=(L-1)%8,F=p[L]+x*U;if(_)if(k<3){let W=k===0?65:k===1?48:40;F+=wo(U*R,-W,W)}else if(k===3||k===4){let W=k===3?.6:.2;F+=wo(U*R,-W,W)}else k===5&&(F+=U*R);else if(U&&x>0&&x<1){let W=v?Bv((p[L]-v.packet[L])*S,U):U,Y=m?Bv((m.packet[L]-g[L])*E,U):U;F+=(W-U)*y+(Y-U)*b}if(w){let W=A[L]+this.velocity[L]*Math.min(r,35);this.error[L]=(k===3||k===5?vf(F,W):W)-F}C&&(F+=this.error[L]*C),k===7&&C&&(F=Math.max(0,F)),(_||C)&&k<3&&(F=wo(F,Math.min(p[L],g[L],i4[k]),Math.max(p[L],g[L],s4[k])));let V=F-A[L];this.velocity[L]=r>0?((k===3||k===5)&&Math.abs(V)>Math.PI?vf(A[L],F)-A[L]:V)/r:0,A[L]=F}return A}};var ut=n=>document.getElementById(n),Lr=n=>n<0?"\u5916\u7901 "+-n:"#"+String(n).padStart(3,"0"),fm=86400,um=(n,e)=>e-n.born<fm?Math.floor((e-n.born)/3600)+" \u5C0F\u65F6":Math.floor((e-n.born)/fm)+" \u5929";function bs(n,e=!1){let t=new Date((n+28800)*1e3).toISOString();return e?t.slice(0,10):t.slice(5,10).replace("-","/")+" "+xn(n)}var Gv=(n,e,t)=>Math.max(0,Math.min(100,Math.floor((t-n)*100/(e-n)))),So=n=>n===2?"\u5C0F\u4E11\u9C7C":It[n][0];function Nt(n,e){let t=ut(n);t.textContent!==e&&(t.textContent=e)}function Pe(n,e="",t=""){let i=document.createElement(n);return t&&(i.className=t),i.textContent=e,i}function ys(n,e){ut(n).hidden=!e,Nt(n,e)}function r4(n){let e=Pe("div","","incubation"),t=Pe("i");return t.style.width=n+"%",e.append(t),e}function hm(n,e){let t=e>=n.laid,i=t?Gv(n.laid,n.hatch,e):Gv(n.paired,n.laid,e),s=t?n.hatch:n.laid,r=t?"\u5B75\u5316":"\u4EA7\u5375",o=s-e,a=o<3600?"\u7EA6 "+Math.max(1,Math.ceil(o/60))+" \u5206\u949F\u540E"+r:"\u9884\u8BA1 "+bs(s)+" "+r;return{laid:t,percent:i,eta:a,status:t?"\u5B75\u5316\u4E2D":"\u7ED3\u4F34\u6C42\u5076"}}function Wv(n,e,t,i,s){let r,o,a=0,c=!1,l=0,u="",h="water",d="";try{d=localStorage.getItem("tide-last-family-event")||""}catch{}let p=ut("nick"),g=ut("renameForm"),v=ut("submitName"),m=(k,F)=>(F?F+" ":"")+Lr(k),f=k=>m(r.life.fish[k]?.uid??k,r.names[k]),_=(k,F)=>{let V=k.kin?.[F],W=k[F];return!V||r.life.fish[W]?.uid===V.uid?f(W):m(V.uid,r.life.succession.log.find(Y=>Y.uid===V.uid)?.name||V.name)},x=k=>"\u6BCD "+_(k,"mother")+"  \xB7  \u7236 "+_(k,"father");function y(k){let F=typeof k=="boolean"?k?"life":"water":k;h=F;for(let V of["water","garden","life","family"])ut(V+"Body").hidden=V!==F,ut(V+"Tab").setAttribute("aria-pressed",String(V===F));ut("ecoBody").scrollTop=0,M()}ut("waterTab").onclick=()=>y(!1),ut("gardenTab").onclick=()=>y("garden"),ut("lifeTab").onclick=()=>y(!0),ut("familyTab").onclick=()=>y("family");function b(k){l=k,y("family")}function S(k,F){let V=Pe("button",F?"\u5B75\u5316\u9884\u6F14":"\u6210\u957F\u56DE\u770B","filmBtn");return V.onclick=()=>{let W=Bp(r.life,k);W?t(W):e("\u8FD9\u7A9D\u7684\u8BB0\u5F55\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9")},V}function E(){let k=r.life,F=mo(k),V=ut("portrait"),W=ut("clutches"),Y=F.find(ne=>ne.id===l)||F[0];l=Y?.id||0;let Q=JSON.stringify([l,Math.floor(k.now/3600),k.serial,k.hatched,k.departed,k.succession.deaths,k.events.at(-1),r.names]);if(Q===u)return;if(u=Q,V.replaceChildren(),W.replaceChildren(),Nt("albumCount",F.length+" \u7A9D \xB7 "+k.departed+" \u5C3E\u8FC1\u51FA"),!Y){V.append(Pe("p","\u7B2C\u4E00\u5BF9\u4EB2\u9C7C\u7ED3\u4F34\u540E\uFF0C\u8FD9\u91CC\u4F1A\u8BB0\u4E0B\u5B83\u4EEC\u7684\u6545\u4E8B\u3002","empty"));return}if(F.length>1){let ne=Pe("select");ne.setAttribute("aria-label","\u9009\u62E9\u5BB6\u65CF");for(let _e of F){let Oe=Pe("option","\u7B2C "+_e.id+" \u7A9D \xB7 "+So(_e.k)+"\u3000"+(_e.nest?hm(_e.nest,k.now).status:_e.kids.some(De=>k.now<De.depart)?"\u5728\u7F38":"\u5DF2\u8FC1\u51FA"));Oe.value=String(_e.id),Oe.selected=_e.id===l,ne.add(Oe)}ne.onchange=()=>b(+ne.value),W.append(ne)}let{id:ae,k:de,mother:Z,father:O,kids:q,nest:ee}=Y,oe=Pe("div","","albumHead");oe.append(Pe("b",So(de)+" \xB7 \u7B2C "+ae+" \u7A9D"),Pe("small",It[de][1])),V.append(oe);function ce(ne,_e,Oe,De,N){let I=Pe(De?"button":"div","","profile"),$=Pe("img");return $.alt="",$.src=i(ne,N?.marking??k.fish[ne.id]?.marking??ne.marking,!!ne.born,N?.genes??ne.genes,k.now),I.append($,Pe("strong",_e),Pe("small",Oe)),De&&(I.onclick=De),I}let ie=Pe("div","","relatives pair");for(let ne of[Z,O]){let _e=ne===Z?"mother":"father",Oe=ee||q[0],De=Oe.kin?.[_e]||k.fish[ne],N=k.fish[ne].uid===De.uid,I=(ne===Z?"\u6BCD":"\u7236")+" \xB7 \u7B2C "+De.generation+" \u4EE3";ie.append(ce({k:de,id:De.uid},_(Oe,_e),I+(N?" \xB7 \u8DDF\u968F \u203A":" \xB7 \u7559\u5F71"),N?()=>s(ne):null,De))}let Ve=Pe("div","","relatives offspring");if(V.append(ie,Pe("div","","branch"),Ve),ee){let ne=k.now>=ee.laid,_e=Pe("button","","unborn");if(ne)for(let Oe=0;Oe<ee.count;Oe++)_e.append(Pe("i"));_e.append(Pe("span",ne?ee.count+" \u679A\u5375 \xB7 \u770B\u5DE2\u4F4D \u203A":"\u7ED3\u4F34\u6C42\u5076 \xB7 \u770B\u5DE2\u4F4D \u203A")),_e.onclick=()=>n({type:"nest",id:ae}),Ve.append(_e)}else for(let ne of q){let _e=k.now>=ne.depart,Oe=Object.keys(k.fish).find(I=>k.fish[I].uid===ne.id),De=Oe?"\u5DF2\u56DE\u6E38 \xB7 \u8DDF\u968F \u203A":_e?ne.returned?"\u56DE\u6E38\u7559\u5F71":"\u5DF2\u8FC1\u51FA":qs(ne,k.now)+" \xB7 \u8DDF\u968F \u203A",N=Oe?()=>s(+Oe):_e?null:()=>n({type:"young",id:ne.id});Ve.append(ce(ne,Oe?f(+Oe):_e?m(ne.id,ne.name):f(ne.id),"\u7B2C "+ne.generation+" \u4EE3 \xB7 "+De,N))}let z=ee||q[0],ze=ee?ee.hatch:q[0].born,Ee=Pe("div","","milestones"),ge=(ne,_e)=>{if(!_e)return;let Oe=Pe("div","","");Oe.append(Pe("small",ne),Pe("time",(_e>k.now?"\u9884\u8BA1 ":"")+bs(_e))),Ee.append(Oe)};ge("\u7ED3\u4F34",z.paired),ge("\u4EA7\u5375",z.laid),(!ee||k.now>=ee.laid)&&ge("\u5B75\u5316",ze);for(let ne of q)ge(Lr(ne.id)+" \u6210\u5E74",ne.mature),ge(Lr(ne.id)+" \u8FC1\u51FA",ne.depart),ge(Lr(ne.id)+" \u56DE\u6E38",ne.returned);V.append(Ee);let pe=Bp(k,ae);pe&&V.append(S(ae,!!ee));let He=ee?pe?.young:q;if(He?.length&&z.kin){let ne=Pe("details","","inheritance");ne.append(Pe("summary",ee?"\u5B50\u4EE3\u7279\u5F81\u9884\u89C8":"\u5B50\u4EE3\u7684\u9057\u4F20\u7279\u5F81"));let{mother:_e,father:Oe}=z.kin;for(let De of He){let N=Pe("div","","traitBio"),I=Pe("img");I.alt="",I.src=i(De,De.marking,!1,De.genes);let $=Pe("div");$.append(Pe("strong",Lr(De.id)+" \xB7 \u7B2C "+De.generation+" \u4EE3 \xB7 \u6210\u5E74\u793A\u610F"),Pe("small",Wa(De.genes))),N.append(I,$),ne.append(N,Pe("p",gl(De.genes,_e.genes,Oe.genes),"traitSummary"));let re=Pe("div","","traitChart"),ue=Pe("div","","traitLegend");ue.append(Pe("span","\u6BCD\u9C7C"),Pe("span","\u7236\u9C7C"),Pe("span","\u5B50\u4EE3")),ne.append(ue);for(let[se,Ie]of[["hue","\u51B7\u6696"],["density","\u7EB9\u5BC6"],["build","\u4F53\u5BBD"],["bold","\u80C6\u91CF"],["curiosity","\u597D\u5947"],["activity","\u6D3B\u8DC3"],["aggression","\u9886\u5730\u6027"]]){let ye=Pe("div");ye.append(Pe("small",Ie));let Ne=Pe("span");for(let[ke,ve]of[["\u6BCD\u9C7C",_e.genes],["\u7236\u9C7C",Oe.genes],["\u5B50\u4EE3",De.genes]]){let Me=Pe("i"),We=Math.round(100*ve[se]);Me.title=ke+" "+We,Me.style.left=We+"%",Ne.append(Me)}ye.append(Ne,Pe("b",String(Math.round(De.genes[se]*100)))),re.append(ye)}ne.append(re)}ne.append(Pe("p","\u5404\u9879\u6309 0 \u5230 100 \u663E\u793A\uFF0C\u8D8A\u9760\u53F3\u8272\u8C03\u8D8A\u6696\u3001\u82B1\u7EB9\u8D8A\u5BC6\u3001\u4F53\u578B\u8D8A\u5706\u6DA6\u6216\u76F8\u5E94\u6027\u683C\u8D8A\u660E\u663E\u3002"+(ee?"\u9884\u89C8\u4F7F\u7528\u8FD9\u7A9D\u9C7C\u7684\u9884\u5B9A\u7279\u5F81\uFF0C\u4E0D\u63D0\u524D\u5B75\u5316\u3002":""),"albumNote")),V.append(ne)}q.length&&V.append(Pe("p","\u5B50\u4EE3\u753B\u50CF\u968F\u5E74\u9F84\u53D8\u5316\u3002\u70B9\u5F00\u9057\u4F20\u7279\u5F81\uFF0C\u53EF\u770B\u6210\u5E74\u540E\u7684\u82B1\u7EB9\u793A\u610F\uFF0C\u548C\u53CC\u4EB2\u5BF9\u7167\u3002","albumNote"))}function A(){let{now:k,fish:F,succession:V}=r.life,W=Object.values(F),Y=W.filter(ae=>ae.elder<=k).length;Nt("generation","\u7B2C "+Math.max(...W.map(ae=>ae.generation))+" \u4EE3"),Nt("ageStats",W.length+" \u5C3E\u5E38\u9A7B\u9C7C \xB7 "+Y+" \u5C3E\u8001\u5E74\u9C7C"),Nt("reefStats",V.outer.length+" \u5C3E\u5728\u5916\u7901 \xB7 "+V.returns+" \u5C3E\u56DE\u6E38 \xB7 "+V.immigrants+" \u5C3E\u8FC1\u5165"),Nt("turnovers",V.deaths?"\u4E16\u4EE3\u66F4\u66FF \xB7 "+V.deaths+" \u6B21":"\u56DE\u6E38\u4E0E\u66F4\u66FF");let Q=ut("successionLog");Q.replaceChildren(),V.log.length||Q.append(Pe("p","\u5E38\u9A7B\u9C7C\u81EA\u7136\u7EC8\u8001\u540E\uFF0C\u6D45\u6E7E\u4F1A\u4F18\u5148\u8FCE\u56DE\u540C\u79CD\u7684\u6210\u5E74\u5B50\u4EE3\u3002\u62A4\u5375\u7684\u4EB2\u9C7C\u4F1A\u7B49\u5230\u8FD9\u4E00\u7A9D\u5B75\u5316\u3002","albumNote"));for(let ae of[...V.log].reverse()){let de=Pe("div","","replacement"),Z=m(ae.uid,ae.name),O=m(ae.successor,ae.successorName);de.append(Pe("small",bs(ae.at,!0)+" \xB7 "+So(ae.k)),Pe("span",Z+" \u81EA\u7136\u7EC8\u8001\uFF0C\u4EAB\u5E74 "+Math.floor((ae.at-ae.born)/fm)+" \u5929"));let q=F[ae.slot].uid===ae.successor,ee=Pe(q?"button":"span","\u7B2C "+ae.nextGeneration+" \u4EE3 \xB7 "+O+" "+ae.origin+(q?"\u3000\u8DDF\u968F \u203A":""));q&&(ee.onclick=()=>s(ae.slot)),de.append(ee),Q.append(de)}}function w(){let k=r?.life?.events?.at(-1),F=ut("lifeTab").querySelector("i"),V=r?.life?.succession?.log.at(-1),W=V&&(!k||V.at>k.at)?"succession-"+V.uid:k?[k.at,k.nest,k.type,k.child].join("-"):"";if((h==="life"||h==="family")&&!ut("ecoPanel").hidden&&W!==d){d=W;try{localStorage.setItem("tide-last-family-event",W)}catch{}}F.hidden=!(W&&W!==d),ut("habitat").classList.toggle("news",!F.hidden)}function M(){if(!r||(w(),ut("ecoPanel").hidden))return;if(h==="family"){A(),E();return}if(ut("lifeBody").hidden)return;let{now:k,nests:F,young:V,events:W,hatched:Y,departed:Q}=r.life;Nt("nurseryCount",F.length+" \u7A9D \xB7 "+V.length+" \u5C3E\u5728\u7F38"),Nt("historyCount","\u7D2F\u8BA1\u5B75\u5316 "+Y+" \u5C3E \xB7 \u8FC1\u51FA "+Q+" \u5C3E");let ae=ut("nests"),de=ut("children"),Z=ut("lifeEvents");F.length?ae.replaceChildren(...F.map(O=>{let{laid:q,percent:ee,eta:oe,status:ce}=hm(O,k),ie=Pe("button","","nest"),Ve=Pe("div","","nestTitle"),z=Pe("span",ce);Ve.append(Pe("b",So(O.k)+" \xB7 \u7B2C "+O.id+" \u7A9D"),z);let ze=Pe("div","","nestFoot");ze.append(Pe("small",oe),Pe("span","\u770B\u5DE2\u4F4D \u203A")),ie.append(Ve,Pe("small",x(O)+(q?"  \xB7  "+O.count+" \u679A\u5375":"")),r4(ee),ze),ie.onclick=()=>n({type:"nest",id:O.id});let Ee=Pe("section","","nestBlock"),ge=Pe("div","","nestActions"),pe=Pe("button","\u67E5\u770B\u5BB6\u8C31");return pe.onclick=()=>b(O.id),ge.append(pe),q&&ge.append(S(O.id,!0)),Ee.append(ie,ge),Ee})):ae.replaceChildren(Pe("p","\u76EE\u524D\u6CA1\u6709\u65B0\u7A9D\u3002\u914D\u5BF9\u4F1A\u5728\u6668\u95F4\u548C\u508D\u665A\u8FDB\u884C\uFF0C\u826F\u597D\u7684\u6C34\u8D28\u548C\u5145\u8DB3\u7684\u98DF\u7269\u6709\u5229\u4E8E\u7E41\u80B2\u3002","empty")),ut("youngHead").hidden=!V.length,de.replaceChildren(...[...V].reverse().map(O=>{let q=Pe("button","","fry");q.append(Pe("span",r.names[O.id]||So(O.k)+" "+Lr(O.id)),Pe("small",qs(O,k)+" \xB7 "+um(O,k)+" \u203A")),q.onclick=()=>n({type:"young",id:O.id});let ee=Pe("div","","kidRow"),oe=Pe("button","\u5BB6\u8C31");return oe.onclick=()=>b(O.nest),ee.append(q,oe),ee})),Z.replaceChildren(...[...W].reverse().map(O=>{let q=Pe("li"),ee=O.child&&r.life.archive?.find(ie=>ie.id===O.child)?.name,oe=O.child?ee?ee+" "+Lr(O.child):f(O.child):"\u7B2C "+O.nest+" \u7A9D",ce=O.type==="\u5B75\u5316"?" "+O.count+" \u5C3E":O.type==="\u4EA7\u5375"?" "+O.count+" \u679A":"";return q.append(Pe("time",bs(O.at)),Pe("span",So(O.k)+" \xB7 "+oe+" "+O.type+ce)),q}))}function C(k){a=k,ut("rename").hidden=!c||!k,Nt("rename",r.names[k]?"\u6539\u540D":"\u53D6\u540D")}function T(k,F){Nt("name",r.names[F]||It[k][0]),Nt("latin",r.names[F]?It[k][0]:It[k][1]),Nt("desc",It[k][2]),C(F)}function R(k,F){if(!r||!k)return;let{now:V,fish:W,nests:Y}=r.life,Q=W[k.id];T(k.k,k.id),ut("vitals").hidden=!1,ut("familyBack").hidden=!0;let ae=Q&&Y.find(O=>O.mother===k.id||O.father===k.id);ys("lifeLine",Q?Q.sex+" \xB7 "+Q.origin+" \xB7 "+qs(Q,V)+" \xB7 \u6A21\u62DF\u5E74\u9F84 "+um(Q,V)+" \xB7 \u751F\u4E8E "+bs(Q.born,!0)+(ae?" \xB7 \u7B2C "+ae.id+" \u7A9D"+(V<ae.laid?"\u6C42\u5076\u4E2D":"\u62A4\u5375\u4E2D"):""):""),ys("traitsLine",Wa(Q?.genes));let de=!!Q&&Number.isFinite(F?.trust);if(ut("socialBar").hidden=!de,de){Nt("rapport","\u719F\u6089\u5EA6 "+Math.round(F.trust*100)+"%"+(F.home?" \xB7 "+F.home:""));let O=ut("bestFriend"),q=F.friend;O.hidden=!q,q&&(Nt("bestFriend","\u540C\u4F34 "+f(q)+" \u203A"),O.onclick=()=>s(q));let ee=[q?"\u4E0E "+f(q)+" \u7684\u4EB2\u5BC6\u5EA6 "+Math.round(100*F.bond)+"%":"",F.rival?"\u6700\u8FD1\u4E0E "+f(F.rival)+" \u4E89\u8FC7\u9886\u5730":""];ys("socialLine",ee.filter(Boolean).join("\u3002")||"\u5403\u4E0B\u9C7C\u98DF\u3001\u56DE\u5E94\u62DB\u624B\u540E\u9760\u8FD1\uFF0C\u90FD\u80FD\u589E\u52A0\u5BF9\u6295\u5582\u8005\u7684\u719F\u6089\u5EA6\u3002")}else ys("socialLine","");let Z=[];if(F?.foodMemory>.07){let O=F.foodX<565?"\u5DE6\u4FA7":F.foodX>1035?"\u53F3\u4FA7":"\u4E2D\u90E8",q=F.foodY<290?"\u4E0A\u5C42":F.foodY>590?"\u4E0B\u5C42":"\u4E2D\u5C42";Z.push("\u8BB0\u5F97"+O+q+"\u7684\u6295\u5582\u70B9")}F?.fearMemory>.09&&Z.push("\u4ECD\u5728\u907F\u5F00\u53D7\u60CA\u533A\u57DF"),ys("memoryLine",Z.join("\uFF0C"))}function P(){if(!o||!r)return;let{now:k,nests:F,young:V}=r.life,W=o.type==="nest"?F.find(Q=>Q.id===o.id):null,Y=o.type==="young"?V.find(Q=>Q.id===o.id):null;if(!(!W&&!Y))if(ut("socialBar").hidden=ut("socialLine").hidden=!0,ys("traitsLine",Y?.genes?Wa(Y.genes)+"\u3002"+gl(Y.genes,Y.kin?.mother?.genes,Y.kin?.father?.genes):""),ut("vitals").hidden=!0,ut("next").hidden=!0,ut("familyBack").hidden=!1,W){let{laid:Q,status:ae,percent:de,eta:Z}=hm(W,k);C(0),Nt("name",So(W.k)),Nt("latin","\u7B2C "+W.id+" \u7A9D"),Nt("mood",ae+" "+(de||"\u4E0D\u8DB3 1")+"%"),Nt("bioLine",Z),Nt("which","\u89C2\u5BDF\u5DE2\u4F4D"),ys("lifeLine",x(W)),ys("memoryLine",Q?"\u5DF2\u4EA7 "+W.count+" \u679A\u5375 \xB7 "+bs(W.laid):"\u914D\u5BF9\u4E8E "+bs(W.paired)),Nt("desc",Q?"\u4EB2\u9C7C\u4F1A\u8F6E\u6D41\u9760\u8FD1\u5DE2\u4F4D\uFF0C\u5375\u5185\u7684\u80DA\u80CE\u9010\u6E10\u663E\u5F62\u3002":"\u7559\u610F\u4EB2\u9C7C\u76F8\u5411\u6E38\u52A8\u7684\u5F27\u7EBF\u3002\u4FDD\u6301\u6C34\u8D28\u7A33\u5B9A\uFF0C\u7B49\u5F85\u5B83\u4EEC\u4EA7\u5375\u3002"),Nt("personality",""),Nt("mealLog","")}else T(Y.k,Y.id),Nt("mood",qs(Y,k)+" \xB7 "+Y.sex),Nt("bioLine","\u7B2C "+Y.nest+" \u7A9D \xB7 \u51FA\u751F "+um(Y,k)+" \xB7 \u4F53\u957F "+Math.round(100*Si(Y,k))+"%"),Nt("which",Lr(Y.id)),ys("lifeLine",x(Y)),ys("memoryLine","\u5B75\u5316\u4E8E "+bs(Y.born,!0)+" "+xn(Y.born)),Nt("desc",Aa(Bn(Y,k))),Nt("personality","\u4F53\u957F\u4EE5\u53CC\u4EB2\u5E73\u5747\u4F53\u957F\u4E3A\u57FA\u51C6\u3002"),Nt("mealLog",k<Y.mature?"\u9884\u8BA1 "+bs(Y.mature,!0)+" \u6027\u6210\u719F":"\u9884\u8BA1 "+bs(Y.depart,!0)+" \u8FC1\u5F80\u5916\u7901")}function L(){g.hidden=!0,o=null,a=0,ut("vitals").hidden=!1,ut("familyBack").hidden=!0}let U=0;return ut("rename").onclick=()=>{U=r.life.fish[a]?.uid??a,g.hidden=!1,p.value=r.names[a]||"",p.focus(),p.select()},ut("cancelName").onclick=()=>{g.hidden=!0},g.onsubmit=async k=>{k.preventDefault();let F=a,V=p.value.trim();if(!(!c||!F||v.disabled)){if(!/^[\p{L}\p{N}\p{M} ·_-]*$/u.test(V)||[...V].length>12){e("\u540D\u5B57\u9650 12 \u4E2A\u5B57\uFF0C\u53EF\u7528\u4E2D\u82F1\u6587\u3001\u6570\u5B57\u3001\u7A7A\u683C\u548C\u95F4\u9694\u53F7");return}v.disabled=!0;try{let W=await fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"name",id:F,name:V,uid:U})});if(!W.ok){e(W.status===409?"\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9":W.status===429?"\u64CD\u4F5C\u592A\u5FEB\uFF0C\u8BF7\u7A0D\u7B49\u4E00\u4E0B":"\u540D\u5B57\u6CA1\u6709\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6743\u9650\u6216\u540D\u5B57");return}a===F&&(g.hidden=!0),e(V?"\u5DF2\u4FDD\u5B58\u540D\u5B57":"\u5DF2\u6062\u590D\u7269\u79CD\u540D")}catch{e("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u540D\u5B57\u6CA1\u6709\u4FDD\u5B58")}finally{v.disabled=!1}}},{paint:M,tab:y,adult:R,end:L,openAlbum:b,update(k,F){!g.hidden&&U!==(k.life.fish[a]?.uid??a)&&(g.hidden=!0,e("\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\uFF0C\u5DF2\u53D6\u6D88\u6539\u540D")),r=k,c=F,M(),P()},observe(k){L(),o=k,P(),ut("bioDetails").open=!0}}}var ai=n=>document.getElementById(n),To=n=>Math.round(n*100)+"%",o4=n=>Number(n.toFixed(1)).toLocaleString("zh-CN"),a4=["","quality","oxygen","waste","algae"],c4=["","\u6C34\u8D28\u6307\u6570","\u6EB6\u6C27\u6307\u6570","\u5E9F\u7269\u8D1F\u8377","\u9644\u7740\u85FB\u7C7B"],l4=[["phyto","\u6D6E\u6E38\u690D\u7269","#75e1c6"],["zoo","\u6D6E\u6E38\u52A8\u7269","#b7ddfc"],["prey","\u5C0F\u578B\u730E\u7269","#f7c68e"],["nutrients","\u8425\u517B\u76D0","#afa7f8"]],u4=[["hunger","\u9971\u8179","#f4cf95"],["energy","\u4F53\u529B","#77ddff"],["health","\u5065\u5EB7","#84eac8"]],qv=n=>{let e=Math.floor(n*1440);return e<60?e+" \u5206\u949F":e<1440?Math.floor(e/60)+" \u5C0F\u65F6 "+e%60+" \u5206\u949F":Math.floor(e/1440)+" \u5929 "+Math.floor(e/60)%24+" \u5C0F\u65F6"};function Tl(n,e){let t=e.map(([i,s,r])=>{let o=document.createElement("div"),a=document.createElement("span"),c=document.createElement("b"),l=document.createElement("i"),u=document.createElement("u");return o.className="measure",o.style.setProperty("--paint",r),a.append(document.createTextNode(s),c),l.append(u),o.append(a,l),ai(n).append(o),h=>{let d=i==="hunger"?1-h[i]:h[i];u.style.width=c.textContent=To(d)}});return i=>t.forEach(s=>s(i))}function Gt(n,e){let t=ai(n);t.textContent!==String(e)&&(t.textContent=String(e))}function h4(n){return[[n.bold,"\u5927\u80C6","\u8C28\u614E"],[n.curiosity,"\u597D\u5947","\u5B89\u9759"],[n.activity,"\u6D3B\u6CFC","\u6C89\u7A33"],[n.aggression,"\u597D\u6597","\u6E29\u548C"]].sort((t,i)=>Math.abs(i[0]-.5)-Math.abs(t[0]-.5)).slice(0,2).map(([t,i,s])=>t>.5?i:s).join("\u3001")}function Xv(n,e,t){let i=Tl("foodFlux",[["forage","\u9975\u9C7C\u7FA4","#80f5ec"],["hunters","\u730E\u9C7C\u7FA4","#f8cb8c"],["recyclers","\u5206\u89E3\u8005","#ace0b0"],["competition","\u7ADE\u4E89\u5F3A\u5EA6","#e5a1bc"]]),s=Tl("energyFlux",[["refuge","\u8349\u7901\u5E87\u62A4","#83e7d4"],["hunt","\u6355\u98DF\u5F3A\u5EA6","#facb8d"],["production","\u5149\u5408\u5F3A\u5EA6","#c8ef9c"],["recycle","\u5206\u89E3\u5F3A\u5EA6","#bad2eb"]]),r=Tl("gardenMeters",[["coral","\u73CA\u745A\u751F\u957F","#ffa59b"],["grass","\u6D77\u8349\u4E30\u5EA6","#80eac3"],["film","\u7901\u9762\u85FB\u819C","#d5e598"],["plankton","\u6D6E\u6E38\u751F\u7269","#8be2ff"]]),o=Tl("foodWeb",l4),a=Tl("vitals",u4),c=[],l={},u,h=-1,d=1,p=0,g=y=>l[y]?.mode||"\u89C2\u5BDF\u4E2D",v=Array.from({length:3},()=>{let y=document.createElement("button"),b=document.createElement("span"),S=document.createElement("small"),E=document.createElement("i");return E.textContent="\u203A",y.append(b,S,E),ai("highlights").appendChild(y),y.onclick=()=>n(Number(y.dataset.index)),{b:y,name:b,tag:S}});function m(y=!1){if(!u||ai("ecoPanel").hidden)return;let b=performance.now();if(y||b-p>7500){p=b;let S=new Set,E=c.map((w,M)=>{let C=g(w.id),T=/喷墨|扬沙|更换贝壳|追食|啄食|回应招手|结伴并游|好奇靠近|巡守领地|追逐同伴|潜入沙地|拂沙起游|换壳|清洁|换气|追赶|驱赶|进食|潜沙|求偶|躲避|逃|抢食|争/.test(C)?4:/啃|采|埋|回巢|护|觅|共生|摆动|休息|捕|探索/.test(C)?2:0;return{i:M,f:w,score:T+Math.sin(w.id*4.941+Math.floor(b/7500))*.42}}).filter(({i:w})=>e(w)).sort((w,M)=>M.score-w.score),A=0;for(let{i:w,f:M}of E){if(S.has(M.k))continue;S.add(M.k);let{name:C,b:T}=v[A++];if(T.dataset.index=String(w),C.textContent=u.names?.[M.id]||It[M.k][0],A===v.length)break}}for(let{b:S,tag:E}of v){let A=c[Number(S.dataset.index)];S.hidden=!A,A&&E.textContent!==g(A.id)&&(E.textContent=g(A.id))}}function f(){let y=c[h],b=u?.fish[y?.id];if(!b||h<0)return;let S=c.find((M,C)=>M.id===l[y.id]?.target&&e(C));t.adult(y,l[y.id]),Gt("mood",g(y.id)),a(b);let E=u.life.fish[y.id],A=E?.uid??y.id,w=A<0?"\u5916\u7901 "+-A:"\u4E2A\u4F53 "+String(A).padStart(3,"0");Gt("bioLine",w+(E?" \xB7 \u7B2C "+E.generation+" \u4EE3":"")+" \xB7 "+b.kind+" \xB7 "+h4(b)),Gt("personality","\u5165\u7F38\u7EA6 "+qv(b.ageDays)+"\uFF0C\u4E3B\u8981\u98DF\u7269\u4E3A"+b.diet+"\u3002"+(S?"\u6B63\u5728\u4E0E"+It[S.k][0]+"\u4E92\u52A8\u3002":"")),Gt("mealLog","\u4EBA\u5DE5\u9975\u6599 "+(b.fed-(E?.fedBase||0))+" \u7C92 \xB7 \u81EA\u7136\u6444\u98DF\u7EA6\u5408 "+o4(Math.max(0,b.natural-(E?.naturalBase||0)))+" \u7C92 \xB7 \u4F53\u51B5 "+To(b.mass))}function _(){if(!u||ai("ecoPanel").hidden)return;let y=a4[d],b=u[y];Gt("statName",c4[d]),Gt("statVal",To(b));let S=["",b>.77?"\u6E05\u6F88":b>.55?"\u8F7B\u5FAE\u6D51\u6D4A":"\u51CF\u5C11\u6295\u5582",b>.68?"\u6C27\u6C14\u5145\u8DB3":b>.46?"\u6EB6\u6C27\u4E00\u822C":"\u6EB6\u6C27\u504F\u4F4E",b<.25?"\u8D1F\u8377\u8F83\u4F4E":b<.57?"\u5206\u89E3\u4E2D":"\u8D1F\u8377\u504F\u9AD8",b>.7?"\u751F\u957F\u65FA\u76DB":b>.24?"\u53EF\u4F9B\u5543\u98DF":"\u85FB\u91CF\u504F\u5C11"];Gt("statText",S[d]);let A=(u.history?.filter(R=>R[0]>=u.lastUpdate-86400&&R[0]<u.lastUpdate)??[]).map(R=>[R[0],R[d]]);A.push([u.lastUpdate,b]);let w=u.lastUpdate-A[0][0],M=w>=900;ai("noTrend").hidden=M,Gt("timeStart",M?xn(A[0][0]):"\u5F00\u59CB\u8BB0\u5F55"),Gt("timeEnd",xn(u.lastUpdate));let C=R=>52-44*R;ai("latest").setAttribute("cx","296"),ai("latest").setAttribute("cy",String(C(b)));let T=M?A.map(([R,P],L)=>{let U=4+292*(R-A[0][0])/w;return(!L||R-A[L-1][0]>1850?"M":"L")+U.toFixed(1)+" "+C(P).toFixed(2)}).join(" "):"";ai("curve").setAttribute("d",T),ai("area").setAttribute("d",M&&T.lastIndexOf("M")===0?T+" L296 58 L4 58 Z":""),document.querySelectorAll("[data-stat]").forEach(R=>R.setAttribute("aria-pressed",String(Number(R.dataset.stat)===d)))}function x(){if(!u||ai("ecoPanel").hidden)return;Gt("ecoTime","\u6D66\u4E1C \xB7 "+xn(u.lastUpdate)+" \u66F4\u65B0"),Gt("ecoDay","\u7B2C "+(Math.floor(u.day)+1)+" \u5929");let y=u.system;if(y){let M=u.web,C=y.regulation>.01?"\u6362\u6C34\u589E\u6C27\u4E2D":M.balance<.78?"\u9010\u6B65\u6062\u590D":"\u6C34\u4F53\u7A33\u5B9A";Gt("equilibrium",To(M.balance)),Gt("healthTitle",C),Gt("serverPulse",y.health==="error"?"\u4E3B\u5B58\u6863\u5199\u5165\u5931\u8D25":y.health==="archive"?"\u8F6E\u6362\u5907\u4EFD\u672A\u5B8C\u6210":(y.recovered?"\u4ECE\u5907\u4EFD\u6062\u590D \xB7 ":"")+xn(y.lastSave/1e3)+" \u5DF2\u4FDD\u5B58"),Gt("serverMeta","\u5DF2\u8FD0\u884C "+qv(y.age/86400)+" \xB7 \u5185\u5B58 "+y.MB+" MB \xB7 "+y.snapshots+" \u4EFD\u5907\u4EFD"),Gt("reefStatus",y.regulation>.01?"\u81EA\u52A8\u6362\u6C34\u4E0E\u589E\u6C27\u5F3A\u5EA6 "+To(y.regulation)+"\u3002\u6B8B\u9975\u51CF\u5C11\u3001\u6EB6\u6C27\u6062\u590D\u540E\u4F1A\u9010\u6E10\u51CF\u5F31\u3002":"\u6D77\u6C34\u81EA\u7136\u4EA4\u6362\u3002\u5E9F\u7269\u8FC7\u591A\u6216\u7F3A\u6C27\u65F6\uFF0C\u6D45\u6E7E\u4F1A\u589E\u52A0\u6362\u6C34\u548C\u589E\u6C27\uFF0C\u5FC5\u8981\u65F6\u6682\u505C\u6295\u5582\u3002")}let b=u.web;b&&(i(b),s(b),Gt("balanceText","\u5E73\u8861\u6307\u6570 "+To(b.balance)),Gt("catchName","\u6355\u98DF "+b.captures.toLocaleString("zh-CN")+" \u5C3E"+(b.lastCatch?" \xB7 \u6700\u8FD1 "+xn(b.lastCatch):"")),Gt("webHint",b.competition>.38?"\u540C\u4E00\u98DF\u7269\u6709\u591A\u4E2A\u53D6\u98DF\u8005\uFF0C\u6BCF\u6761\u9C7C\u5206\u5230\u7684\u98DF\u7269\u4F1A\u51CF\u5C11\u3002":b.recycle>.57?"\u5206\u89E3\u8005\u6B63\u5728\u6D88\u8017\u788E\u5C51\uFF0C\u91CA\u653E\u8425\u517B\u76D0\u3002":u.light<.12?"\u5929\u8272\u6E10\u6697\uFF0C\u730E\u9C7C\u4E0D\u5BB9\u6613\u770B\u6E05\u5C0F\u9C7C\uFF0C\u6355\u98DF\u7684\u673A\u4F1A\u4E5F\u968F\u4E4B\u51CF\u5C11\u3002":"\u5149\u7EBF\u8D8A\u4EAE\uFF0C\u730E\u9C7C\u8D8A\u5BB9\u6613\u53D1\u73B0\u5C0F\u9C7C\u3002\u8302\u5BC6\u7684\u6D77\u8349\u548C\u73CA\u745A\u4E3A\u5C0F\u9C7C\u63D0\u4F9B\u63A9\u62A4\u3002"));let S=u.habitat;S&&(r(S),Gt("flowLabel",(S.flow<.35?"\u5FAE\u6D41":S.flow<.61?"\u7F13\u6D41":"\u6D8C\u6D41")+" \xB7 "+To(S.flow)),Gt("gardenClock",xn(u.lastUpdate)+" \u66F4\u65B0"),Gt("gardenText",(u.light>.21?"\u9633\u5149\u900F\u8FC7\u6C34\u9762\uFF0C\u6D77\u8349\u968F\u6C34\u6D41\u6447\u6446\u3002":"\u5929\u8272\u6E10\u6697\uFF0C\u7559\u610F\u6C34\u91CC\u4E00\u95EA\u4E00\u95EA\u7684\u84DD\u8272\u5FAE\u5149\u3002")+"\u73CA\u745A\u548C\u6D77\u8349\u6309\u771F\u5B9E\u65F6\u95F4\u7F13\u6162\u751F\u957F\u3002\u8FD9\u91CC\u663E\u793A\u7684\u662F\u7F38\u5185\u6A21\u62DF\u6307\u6570\u3002")),o(u),_();let E=c.filter((M,C)=>M.k<8&&e(C)),A=E.filter(M=>u.fish[M.id].hunger<=.055).length;Gt("fullFish",A+"/"+E.length),Gt("totalEaten",u.consumed),Gt("totalWaste",u.uneaten);let w=u.waste>.42||u.quality<.63||u.oxygen<.52?"\u5EFA\u8BAE\u5148\u6682\u505C\u6295\u5582\u3002\u6B8B\u9975\u5206\u89E3\u4F1A\u6D88\u8017\u6C27\u6C14\uFF0C\u91CA\u653E\u7684\u517B\u5206\u53EF\u4F9B\u85FB\u7C7B\u751F\u957F\u3002":E.length&&A===E.length?"\u5F53\u524D\u753B\u9762\u91CC\u7684\u9C7C\u5DF2\u5403\u9971\u3002\u7B49\u5B83\u4EEC\u518D\u6B21\u89C5\u98DF\u65F6\u518D\u6295\u5582\u5427\u3002":E.length&&A>=E.length*.6?"\u591A\u6570\u9C7C\u5DF2\u5403\u9971\uFF0C\u53EF\u4EE5\u5148\u505C\u4E00\u505C\u3002\u5403\u5269\u7684\u9975\u7C92\u4F1A\u589E\u52A0\u6C34\u4E2D\u5E9F\u7269\u3002":u.light>.26?"\u9633\u5149\u6B63\u8BA9\u85FB\u7C7B\u751F\u957F\u3002\u5C0F\u9C7C\u4F1A\u5543\u98DF\u85FB\u7C7B\u6216\u6355\u6349\u6D6E\u6E38\u52A8\u7269\uFF0C\u6B8B\u9975\u4E5F\u4F1A\u9010\u6E10\u5206\u89E3\u3002":"\u5149\u7EBF\u53D8\u5F31\uFF0C\u85FB\u7C7B\u4EA7\u6C27\u653E\u7F13\u3002\u9C7C\u7FA4\u4F1A\u8F6E\u6D41\u4F11\u606F\uFF0C\u591C\u5149\u866B\u9010\u6E10\u4EAE\u8D77\u3002";Gt("tip",w),m()}for(let y of document.querySelectorAll("[data-stat]"))y.onclick=()=>{d=Number(y.dataset.stat),_()};return{open(y){ai("ecoPanel").hidden=!y,ai("habitat").setAttribute("aria-expanded",String(y)),document.body.classList.toggle("observing",y),y&&(x(),m(!0),t.paint())},initial(y,b,S){c=y,u=b,l=S||{},x(),m(!0),f()},readings(y){u=y,x(),f()},movement(y){Object.assign(l,y),m(),h>=0&&y[c[h]?.id]&&f()},selected(y){y!==h&&(ai("bioDetails").open=!1),h=y,f()},get states(){return l},get water(){return u}}}function Yv(n,e,t){let i=new Rn(1,1),s=95,r=new zn(new Float32Array(s*3),3);i.setAttribute("styleS",r);let o=new zs(i,new Ye({transparent:!0,depthWrite:!1,uniforms:{sun:t,t:e},vertexShader:`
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
   }`}),s);o.frustumCulled=!1,o.renderOrder=1110,o.visible=!1,n.add(o);let a=new ft,{cos:c,sin:l}=Math,u=0,h=0,d=0;return(p,g,v,m,f,_)=>{let x=0,y=(S,E,A,w,M,C,T,R)=>{T<.004||x>=s||(a.makeScale(w,M,1).setPosition(S,E,A),o.setMatrixAt(x,a),r.setXYZ(x++,C,T,R))},b=p/15;g.forEach(({obj:S},E)=>{let{k:A,id:w}=v[E];if(!S.visible||!(A===10||A===12))return;let M=m[w];if(!M)return;let C=S.position,T=S.scale.x,R=1-Math.exp(-_*5.8);if(A===12){if(u+=(M.ink-u)*R,S.material.uniforms.ink&&(S.material.uniforms.ink.value=u),u>.01)for(let P=0;P<(f===0?4:9);P++){let L=P/9,U=P*2.4+b*.26,k=T*(.52+.62*L+.23*u);y(C.x-T*(.22+L*.45)+c(U)*T*.25,C.y+(.02+L*.31)*T+.09*T*l(U),C.z+T*.19,k,k*.9,0,u*(.56-.26*L),U)}}else{if(d+=(M.sand-d)*R,h+=(M.buried-h)*R,S.material.uniforms.buried&&(S.material.uniforms.buried.value=h),h>.01)for(let P=0;P<5;P++){let L=P/4;y(C.x+T*(L-.5)*.56,C.y-T*(.067+.016*c(17*L)),C.z+T*.45,T*.67,T*.34,2,h*.72,P)}if(d>.01){let P=[14,36,67][f];for(let L=0;L<P;L++){let U=(L*.618+b*(.46+.03*(L%7)))%1,k=L%4===0?T*(.17+.27*U):1+L%3;y(C.x+l(27*L)*T*(.38+.46*U),C.y+T*(-.094+.24*U+.08*l(L)),C.z+52,k,k*.75,1,d*l(U*Math.PI)*(L%4===0?.23:.73),U)}}}}),o.visible=x>0,o.count=x,x&&(o.instanceMatrix.needsUpdate=!0,r.needsUpdate=!0)}}var _t=n=>document.getElementById(n),f4=[691200,1179648,2073600],d4=["\u6674\u663C","\u843D\u65E5","\u6708\u591C","\u6668\u66E6"],$v="tide-012-";function Il(n,e){try{return Number(localStorage.getItem($v+n)??e)}catch{return e}}function El(n,e){try{localStorage.setItem($v+n,String(e))}catch{}}var Zv;function tn(n="",e=2400){clearTimeout(Zv),_t("notice").textContent=n,_t("notice").hidden=!n,e&&(Zv=setTimeout(()=>{_t("notice").hidden=!0},e))}var bf={value:new wt(1,0,0,0)},Mf={value:0},xm={value:0},Zn=Il("pudong",-1),Hn=Il("quality",1),Eo=!1,Al;[0,1,2].includes(Hn)||(Hn=1);[-1,0,1,2,3].includes(Zn)||(Zn=-1);var gm=cm.map((n,e)=>lm(e,Il("fps-"+e,n))),ec=Il("knock",1)!==0,Co=()=>Hn,Jv=()=>ec,tc=Il("adaptive",1)!==0,Js=0,yf=0,Cl=0,Rl=0,Pl=0,ic=()=>Math.max(0,Hn-(Js>0?1:0)),vm=()=>[1,.85,.72][Js];function nc(){Js=yf=Cl=Rl=Pl=0,_t("perf").textContent="\u6B63\u5728\u6D4B\u91CF\u5E27\u7387\u2026"}function Kv(n){if(!Cl)return Cl=n,!1;yf++;let e=n-Cl;if(e<4e3)return!1;let t=yf*1e3/e;if(Cl=n,yf=0,!tc)return _t("perf").textContent="\u5F53\u524D "+Math.round(t)+" \u5E27/\u79D2",!1;Rl=t<Ao()*.92?Rl+1:0,Pl=t>Ao()*.97?Pl+1:0;let i=Js;return(Rl>=2||t<Ao()*.79)&&Js<2&&Js++,Pl>=12&&Js>0&&Js--,_t("perf").textContent="\u5F53\u524D "+Math.round(t)+" \u5E27/\u79D2 \xB7 \u5206\u8FA8\u7387 "+Math.round(vm()*100)+"%",i===Js?!1:(Rl=Pl=0,!0)}var _f={value:new wt},ym={value:new Ge(.5,1)},Ao=()=>gm[Hn],Qv=()=>f4[Hn],wf=()=>Hn===0;function _s(n=!1){_t("settings").hidden=!n,_t("tune").setAttribute("aria-expanded",String(n))}async function Sf(n){if(!n){Al?.pause();return}if(Eo){Al??=new Audio("lagoon.mp3"),Al.loop=!0,Al.volume=.42;try{await Al.play()}catch{!document.hidden&&Eo&&(Eo=!1,_t("sound").setAttribute("aria-checked","false"),tn("\u58F0\u97F3\u672A\u80FD\u64AD\u653E\uFF0C\u8BF7\u91CD\u65B0\u5F00\u542F"))}}}function ey(n,e,t){function i(){_t("auto").setAttribute("aria-pressed",String(Zn===-1)),document.querySelectorAll("[data-sky]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.sky===Zn))),document.querySelectorAll("[data-quality]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.quality===Hn))),document.querySelectorAll("[data-fps]").forEach(r=>r.setAttribute("aria-pressed",String(+r.dataset.fps===Ao()))),_t("budget").textContent=kv[Hn]+" \u5E38\u4F4F \xB7 \u6700\u591A "+[2,6,12][Hn]+" \u5C3E\u5B50\u4EE3"}function s(r){Zn=r,El("pudong",r),i(),iy(),e()}_t("auto").onclick=()=>s(-1);for(let r of document.querySelectorAll("[data-sky]"))r.onclick=()=>s(+r.dataset.sky);for(let r of document.querySelectorAll("[data-quality]"))r.onclick=()=>{Hn=+r.dataset.quality,nc(),El("quality",Hn),i(),n(),e()};for(let r of document.querySelectorAll("[data-fps]"))r.onclick=()=>{gm[Hn]=lm(Hn,Number(r.dataset.fps)),El("fps-"+Hn,gm[Hn]),nc(),i(),n(!1),e()};_t("adaptive").setAttribute("aria-checked",String(tc)),_t("adaptive").onclick=()=>{tc=!tc,El("adaptive",Number(tc)),_t("adaptive").setAttribute("aria-checked",String(tc)),nc(),n(!1),e()},_t("knock").setAttribute("aria-checked",String(ec)),_t("knock").onclick=()=>{ec=!ec,El("knock",Number(ec)),_t("knock").setAttribute("aria-checked",String(ec)),e()},_t("sound").onclick=()=>{Eo=!Eo,_t("sound").setAttribute("aria-checked",String(Eo)),Sf(Eo),e()},_t("tune").onclick=()=>{t(),_s(_t("settings").hidden),e()},i()}var dm=new wt,pm=new wt,mm=new Ge,jv=!1,Tf=qa(Date.now()/1e3,null),ty=performance.now();function ny(n){n&&(Tf=n,ty=performance.now(),iy())}function iy(){let{location:n,rise:e,set:t,weather:i,status:s,stage:r,estimated:o}=Tf,a=s==="cached",c=Zn<0?i?(a?"\u7F13\u5B58 \xB7 ":"")+i.name+" "+Math.round(i.temp)+"\xB0":r:d4[Zn];_t("dayName").textContent=c,_t("skyIcon").setAttribute("href",Zn<0&&i&&i.code>=51?"#rainIcon":Zn===2||Zn===-1&&r==="\u591C\u95F4"?"#moonIcon":Zn<0&&i&&i.cloud>=35?"#cloudIcon":"#sunIcon"),_t("city").textContent=n,_t("wx").textContent=i?i.name+"  "+i.temp.toFixed(1)+" \xB0C":"\u5929\u6C14\u6682\u4E0D\u53EF\u7528",_t("meteo").textContent=i?"\u4E91\u91CF "+Math.round(i.cloud)+"%  \xB7  \u98CE\u901F "+i.wind.toFixed(1)+" m/s  \xB7  "+xn(i.observed)+(a?" \u7F13\u5B58":" \u6570\u636E"):"\u7EE7\u7EED\u6309\u4E0A\u6D77\u65F6\u95F4\u5207\u6362\u5149\u5F71",_t("dawn").textContent=(o?"\u7EA6 ":"")+xn(e),_t("dusk").textContent=(o?"\u7EA6 ":"")+xn(t),_t("auto").textContent=Zn<0?"\u540C\u6B65\u6D66\u4E1C \xB7 "+r:"\u6062\u590D\u6D66\u4E1C\u5B9E\u666F",_t("wxPanel").classList.toggle("manual",Zn>=0),sy()}function sy(){let n=xn(Tf.now+(performance.now()-ty)*.001);_t("localTime").textContent!==n&&(_t("localTime").textContent=n)}function ry(n,e,t){_t("settings").hidden||sy();let{mix:i,cloud:s,rain:r,wind:o,fog:a,x:c,height:l}=Tf;Zn<0?(dm.fromArray(i),pm.set(s,r,o,a),mm.set(c,l)):(dm.set(0,0,0,0).setComponent(Zn,1),pm.set(0,0,0,0),mm.set(.5,1));let u=jv?1-Math.exp(-n*1.65):1;bf.value.lerp(dm,u),_f.value.lerp(pm,u),ym.value.lerp(mm,u),jv=!0;let h=_f.value,{y:d,z:p,w:g}=bf.value;Mf.value=p,e.value=1-.082*d-.328*p-.031*g-(.073*h.x+.039*h.y+.03*h.w)*(1-.55*p),xm.value=Math.max(0,Math.log2(t)*.82)}var{PI:Ef,sin:Ms,cos:Dr,min:bm,max:oy,sqrt:p4,abs:_m}=Math,ay=2*Ef,jn=B,Af=`
uniform vec4 habitat;
uniform vec2 tide;
float current(vec3 p,float seconds){
 float phase=p.x*.005-p.z*.0047+p.y*.002;
 return (.55+.87*tide.x)*(sin(phase+seconds*.76)+.34*sin(phase*1.7+seconds*1.29));
}`,cy=`
uniform float t;
uniform vec4 conditions;
attribute vec4 bud;
`+Af+`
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
}`,m4=`
attribute vec3 aux,pigment,root;
varying vec3 P,N,C,A;
`+cy+`
void main(){
 vec3 p=drift(position,root,maturity());
 P=p;N=normal;C=pigment;A=aux;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,g4=`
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
}`,x4=`
attribute vec3 root;
attribute vec2 tint;
uniform float px;
uniform vec4 skyMix;
varying vec3 C;
varying float alpha;
`+cy+`
void main(){
 float growth=maturity();
 vec3 p=drift(position,root,growth);
 float h=skyMix.z;
 float pulse=.81+.19*sin(t*1.06-p.y*.041+p.x*.022);
 alpha=(.48+.42*pulse)*h*growth;
 C=mix(vec3(.985,.28,.49),vec3(.084,.919,1.),tint.x);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p+vec3(0.,0.,1.),1.);
 gl_PointSize=max(1.,min(64.,px*tint.y*(.68+.32*pulse)*growth));
}`,v4=`
varying vec3 C;
varying float alpha;
void main(){
 vec2 d=gl_PointCoord*2.-1.;
 float r=dot(d,d);
 if(r>1.)discard;
 float falloff=max(0.,1.-r);
 gl_FragColor=vec4(C,alpha*(.31*falloff*falloff*falloff+.29*(1.-smoothstep(0.,.026,r))));
}`;function ly(n,e,t,i,s,r,o,a,c){let l=new Yn,u=[],h=[],d=[],p=[],g=[],v=[],m=[],f=[],_=[],x=31523;function y(){return x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296}function b(V){return new jn((V>>16)/255,(V>>8&255)/255,(V&255)/255)}function S(V,W,Y,Q,ae,de,Z,O,q,ee,oe=!1,ce=-1){let ie=new Fc(W,Y,Q),Ve=b(Z[0]),z=b(Z[1]),ze=Z[2],Ee=.87+.23*y(),ge=new jn(0,0,1),pe=[];for(let He=0;He<=O;He++){let ne=He/O,_e=ie.getPoint(ne),Oe=ie.getTangent(ne);_m(ge.dot(Oe))>.978&&(ge=new jn(1,0,0));let De=new jn().crossVectors(Oe,ge).normalize();ge=new jn().crossVectors(De,Oe).normalize();let N=bm(1,_m(_e.y-V.y)*V.x),I=oe?ae*(.76+.38*Ms(ne*Ef)+.24*Ms(Ef*ne*2.3))*(1-.956*ne**13):ae+(de-ae)*ne,$=Ve.clone().lerp(z,bm(.999,.065+.9*N+.14*ne)).multiplyScalar(Ee);pe.push({p:_e,side:De,front:ge,size:I,tone:$,h:N})}return l.grid(O,q,ze,(He,ne)=>{let{p:_e,side:Oe,front:De,size:N,tone:I,h:$}=pe[Math.round(He*O)],re=ne*ay,ue=_e.clone().addScaledVector(Oe,N*Dr(re)).addScaledVector(De,N*Ms(re));return u.push(I.x,I.y,I.z),h.push(ee.x,V.y,V.z),v.push(W.x,W.y,W.z,ce),[ue.x,ue.y,ue.z,oe?He:de<1?oy($*.77,He):$*.77,ne]}),(oe||de<1.12&&y()<.43)&&(d.push(Q.x,Q.y,Q.z),p.push(ze,(oe?26:14)*(.75+y()*.5)),g.push(ee.x,V.y,V.z),m.push(W.x,W.y,W.z,ce)),ie}function E(V,W,Y){let{x:Q,y:ae,z:de}=V;l.grid(4,9,-1,(Z,O)=>{let q=ay*O,ee=(Z-.5)*Ef,oe=1+.18*Dr(3*q+Q)+.11*Ms(5*q+ae+Z*3),ce=Dr(ee)*oe,ie=Q+W*ce*Dr(q),Ve=ae+Y*(Ms(ee)-.22+.17*ce*Dr(q*4+Q)),z=.29+.17*Ms(q*3+Q)+Z*.43;return u.push(.11+.25*z,.14+.16*z,.225+.15*z),h.push(Q,ae,.002),v.push(Q,ae,de,-1),[ie,Ve,de+W*.71*ce*Ms(q),Z,O]})}function A(V,W,Y,Q,ae,de,Z){let O=new jn(1/Q,900-W,.089),q=new jn(V,O.y,Y);function ee(ce,ie,Ve,z,ze,Ee){let ge=(y()-.5)*.39,pe=ce.clone().add(new jn(Ms(ie)*Ve,Dr(ie)*Ve,(y()-.45)*Ve*.43)),He=ce.clone().lerp(pe,.54).add(new jn(Dr(ie)*ge*Ve,-Ms(ie)*ge*Ve,(y()-.5)*.17*Ve)),ne=ze===0,_e=ne?.86*(_m(pe.x*.077+pe.y*.119)%1)**2-.18:-1,Oe=S(O,ce,He,pe,z,ne?.63:z*.72,de,ze>=2?4:3,ze>1?5:4,q,!1,_e);if(ne)return;let De=Ee*(.36+y()*.42);ee(pe,ie*.58+.21*ae+(y()-.52)*.44,Ve*(.68+.14*y()),z*.729,ze-1,-Ee),ee(Oe.getPoint(.5+.24*y()),oy(-1.41,bm(1.41,ie*.78+De)),Ve*(.65+.24*y()),z*.67,ze-1,Ee)}E(q,.145*Q,.075*Q);let oe=q.clone().add(new jn(Q*.115*ae,.137*Q,3));S(O,q,q.clone().lerp(oe,.56),oe,Q*.061,Q*.029,de,3,6,q);for(let ce=-1;ce<=1;ce++)ee(oe,ae+.76*ce,Q*(ce===0?.315:.286),Q*.024,Z,ce<0?-1:1)}function w(V,W,Y,Q,ae,de,Z){let O=new jn(1/ae,900-W,.11),q=new jn(V,O.y,Y);E(q,Q*.88,Q*.32);for(let ee=0;ee<de;ee++){let oe=ee*2.39996,ce=p4((ee+.33)/de),ie=Dr(oe)*Q*ce,Ve=Ms(oe)*Q*ce*.53,z=new jn(V+.62*ie,O.y-1-.15*Ve,Y+Ve),ze=ae*(1.15-.51*ce)*(.84+y()*.27),Ee=new jn(V+ie+ze*(.25-y()*.39),z.y+ze,z.z+Ve*.59),ge=z.clone().lerp(Ee,.49).add(new jn(ze*(.38-y()*.66),0,ze*.083));S(O,z,ge,Ee,ze*(.071+.064*y()),0,Z,ee<8?6:7,6,q,!0,ce>.81?(ce-.82)*4-.17:-1)}}let M=[8858957,16755841,.04],C=[5580644,16427479,.24],T=[739666,6605997,.97],R=[8208697,16757858,.125];A(1464,595,74,143,-.38,M,3),w(411,715,236,29,57,10,C),w(1458,770,298,37,64,12,T),w(78,793,264,46,83,10,M),f.push(l.ix.length),_.push(d.length/3),A(137,539,93,101,.44,R,3),w(572,772,152,25,46,10,T),w(1247,746,256,25,42,9,M),w(1561,626,212,31,55,10,C),f.push(l.ix.length),_.push(d.length/3),A(38,694,247,112,.59,C,3),w(236,833,314,38,58,14,T),w(1344,836,320,32,60,13,C),w(1545,790,308,37,83,12,M),f.push(l.ix.length),_.push(d.length/3);let P=l.finish();P.setAttribute("pigment",new it(u,3)),P.setAttribute("root",new it(h,3)),P.setAttribute("bud",new it(v,4));let L={t:e,daylight:t,skyMix:i,conditions:s,px:r,habitat:o,tide:a,reef:{value:c}},U=new tt(P,new Ye({uniforms:L,vertexShader:m4,fragmentShader:g4,side:vt}));U.renderOrder=3,n.add(U);let k=new Ct;k.setAttribute("position",new it(d,3)),k.setAttribute("root",new it(g,3)),k.setAttribute("tint",new it(p,2)),k.setAttribute("bud",new it(m,4));let F=new bi(k,new Ye({uniforms:L,vertexShader:x4,fragmentShader:v4,transparent:!0,depthWrite:!1,blending:Hs}));return F.renderOrder=1150,n.add(F),(V,W)=>{P.setDrawRange(0,f[V]),F.visible=W>.003,k.setDrawRange(0,_[V])}}var oc={value:1},Dl={value:new B(1,.4,.5)},hy=Dl.value.clone(),Tm={value:0},uy={value:0},wm={value:1},sc=new wt(.35,.35,.18,.45),Ll={value:sc.clone()},fy=sc.clone(),rc={value:new Ge(.5,0)},dy=.5,py={value:new Ge(0,.22)},my=!1,gy=wm,Sm=n=>{};function xy(n){oc.value=n===0?0:n===2?2:1,Sm(oc.value)}function vy(n){my=[95,96,99].includes(n?.weather?.code)}function Em(n){if(!n)return;let e=(i,s)=>Number.isFinite(i)?Math.max(0,Math.min(1,i)):s;hy.set(e(n.quality,1),e(n.phyto,.4),e(n.algae,.5));let t=n.habitat;fy.set(e(t?.coral,sc.x),e(t?.grass,sc.y),e(t?.film,sc.z),e(t?.plankton,sc.w)),dy=e(t?.flow,.5)}var Mm=410228;function Ai(){return Mm=Math.imul(Mm,1664525)+1013904223>>>0,Mm/4294967296}var y4=`
varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,b4=`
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
}`;function _4(){let n=[],e=[];function t(r,o){let a=n.length/3,c=o.map(([l,u])=>new Ge(l,900-u));for(let l of c)n.push(l.x,l.y,r);for(let l of Vc.triangulateShape(c,[]))e.push(...l.map(u=>u+a))}t(239,[[1117,786],[1148,771],[1154,760],[1170,756],[1172,747],[1188,744],[1200,730],[1218,725],[1220,710],[1241,702],[1261,688],[1297,684],[1326,763],[1326,859],[1226,859],[1213,821],[1173,810],[1144,810],[1144,800],[1116,795]]),t(72,[[0,519],[32,515],[68,512],[113,511],[116,490],[136,480],[174,481],[197,492],[239,490],[264,495],[294,489],[319,495],[348,509],[371,513],[401,525],[362,536],[317,555],[303,565],[334,569],[290,584],[244,590],[251,605],[300,617],[330,633],[313,671],[191,696],[0,696]]),t(168,[[0,655],[45,683],[112,707],[146,724],[163,754],[194,772],[223,798],[245,826],[267,858],[313,891],[316,900],[0,900]]),t(126,[[1220,786],[1264,754],[1284,748],[1324,747],[1344,733],[1368,718],[1438,715],[1393,690],[1481,678],[1530,648],[1581,641],[1600,629],[1600,900],[1250,900]]),t(51,[[1600,0],[1379,0],[1364,16],[1329,23],[1321,65],[1298,79],[1316,106],[1308,131],[1338,164],[1368,158],[1398,139],[1446,164],[1477,217],[1523,239],[1537,243],[1555,317],[1544,344],[1565,378],[1550,402],[1558,459],[1600,483]]);let i=new Ct;i.setAttribute("position",new it(n,3)),i.setIndex(e);let s=new tt(i,new Fs({colorWrite:!1,side:vt,depthWrite:!0}));return s.renderOrder=-990,s}async function yy(n,e,t,i,s,r,o){let a=await new Wc().loadAsync("reef.png");a.anisotropy=2;let c={image:{value:a},skyMix:i,focus:s,conditions:r,sunArc:o,t:e,daylight:t,quality:oc,cellDensity:Dl,flash:uy,habitat:Ll},l=new tt(new Rn(1600.5,900.5),new Ye({vertexShader:y4,fragmentShader:b4,uniforms:c,depthWrite:!1}));l.position.set(800,450,-810),l.renderOrder=-1e3,n.add(l,_4());let u=ly(n,e,t,i,r,wm,Ll,rc,a),h=0,d=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;l.onBeforeRender=()=>{let p=e.value,g=Math.min(.25,Math.max(.001,p-h));h=p;let v=1-Math.exp(-g*.54);Dl.value.lerp(hy,v),Ll.value.lerp(fy,v),rc.value.set(rc.value.x+(dy-rc.value.x)*v,i.value.z),wm.value=gy.value,py.value.set(s.value,.22+.37*(o.value.x-.5)),Tm.value=r.value.z*.74+r.value.y*.26;let m=(p+39)%67;uy.value=!d&&my&&oc.value>0&&m<2?Math.sin(m*Math.PI*.5)**3*r.value.y:0,u(oc.value,i.value.z)}}function by(n,e,t,i){gy=i;let s=new Ct,r=[],o=[];for(let l=0;l<780;l++){let u=l%10===9,h=Math.floor(l/10)%5;r.push(u?[98,366,1173,1417,1504][h]+48*Ai():1600*Ai(),900*Ai(),u&&h===0?272+Ai()*154:-440+Ai()*830),o.push(Ai(),Ai(),u?1:l%13===0?2:0)}s.setAttribute("position",new it(r,3)),s.setAttribute("attr",new it(o,3));let a=new Ye({transparent:!0,depthWrite:!1,blending:Hs,uniforms:{t:e,daylight:t,px:i,cellDensity:Dl,swell:Tm,optics:py,habitat:Ll,tide:rc},vertexShader:`
 ${Af}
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
 }`}),c=new bi(s,a);return c.frustumCulled=!1,c.renderOrder=1200,n.add(c),c}function _y(n,e,t){let i=new Yn,s=[],r=[],o=[],a=[[46,-10,31,192,95],[143,-7,16,80,58],[460,-12,23,84,80],[1274,-13,22,126,67],[1520,0,31,201,136],[1596,70,8,145,27],[973,-13,13,56,72]];for(let[u,h]of[[0,.55],[.55,.82],[.82,1]]){for(let[d,p,g,v,m]of a)for(let f=Math.floor(u*g);f<Math.floor(h*g);f++){let _=2*Ai()-1,x=d+_*m*.68,y=(.32+Ai()*.78)*v,b=(Ai()-.5)*y*.93,S=(.021+Ai()*.055)*y,E=Ai()*20,A=370+Ai()*32,w=Math.abs(_)**2*1.21-.58+.07*Math.sin(E);i.grid(10,3,E,(M,C)=>{let T=S*(.12+Math.pow(Math.sin(Math.PI*(.07+.925*M)),.56))*(1-.76*M**9);return r.push(y,Math.sin(E)*.38,b/y),o.push(x,p,w),[x+M*b+M*y*.125*Math.sin(E+M*3.75)+(C-.5)*T*(.73+.31*Math.cos(E+M*6)),p+y*M,A+Math.sin(C*Math.PI)*T*.23+M*8]})}s.push(i.ix.length)}let c=i.finish();c.setAttribute("stem",new it(r,3)),c.setAttribute("runner",new it(o,3));let l=new tt(c,new Ye({side:vt,uniforms:{t:e,daylight:t,swell:Tm,cellDensity:Dl,habitat:Ll,tide:rc},vertexShader:`
 ${Af}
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
 }`}));Sm=u=>l.geometry.setDrawRange(0,s[u]),Sm(oc.value),l.renderOrder=1,n.add(l)}var he=n=>document.getElementById(n),Qn=document.body,kn=he("view"),Gn=(n,e,t)=>Math.min(Math.max(n,e),t),Ci,Ur,er,Ts={value:0},ci={value:1},Nl={value:1},Ot=0,Bt=0,Pm=1,Tt=1,$t=1,Bi=800,Vi=450,un=1,Hi=800,Gi=450,yn=-1,Rt=[],ct=[],nr=new Qa,Es=!1,$n,Pf,My;It.push(...Da);var Cf=0,Oi=0,tr=[],Or="",Qs=!1,Ks=0,kl=0,If=0,Iy,Ly,Dy,ky,Nr=!1,Do,Jn=!1,ss,Kn=null,km,nn,Uy=0,lc=new rn,Fr=new rn,Fl=new rn,Ny,As,ko,ns=-1;function Fy(n){let e=ct.findIndex(t=>t.id===n);e<0||(ln(!1),Rt[e].obj.visible||(ns=e,ir()),zl(e))}function M4(n){Io=0,Uy=n.nest.id,ln(!1),is(!1),Fr.visible=Fl.visible=lc.visible=!1,nn.open(n,ct)}var zy="hunter";function Oy(){!Je.water?.web||nn.active||(Io=0,zy=Jn||"hunter",ln(!1),is(!1),Fr.visible=Fl.visible=lc.visible=!1,nn.openChase(Je.water.web))}function By(n){let e=nn.chasing;nn.end(),Fr.visible=Fl.visible=lc.visible=!0,ln(),n&&e?Uo(zy):n&&(Je.open(!0),Wi.openAlbum(Uy)),cn()}var Rf=!1;function Vy(){if(!Ci||!Es||Rf)return;let n=nn.active?nn.filename:"\u73CA\u745A\u6D45\u6E7E";Rf=!0,requestAnimationFrame(()=>{try{Ci.render(Ur,er),kn.toBlob(e=>{if(Rf=!1,!e){tn("\u7167\u7247\u672A\u751F\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");return}let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="\u6F6E\u6C50-"+n+"-"+new Date(Date.now()+288e5).toISOString().slice(0,19).replace(/[T:]/g,"-")+".png",document.body.append(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(t.href),6e4),tn("\u7167\u7247\u5DF2\u751F\u6210 \xB7 "+kn.width+" \xD7 "+kn.height)},"image/png")}catch{Rf=!1,tn("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u8FD9\u5F20\u7167\u7247")}})}var Wi=Wv(Df,tn,M4,(n,e,t,i,s)=>km(n,e,t,i,s),Fy),Je=Xv(n=>{Je.open(!1),zl(n)},n=>Rt[n]?.obj.visible,Wi),wy=!1,Im="",Lm=null,Io=0,li=tv({water:()=>Je.water,animals:()=>ct,wake:cn,notify:tn,inspect:n=>As.launch(String(n)),portrait:n=>km(Je.water?.life.young.find(e=>e.id===n.uid)??n,n.marking,["\u4ED4\u9C7C","\u5E7C\u9C7C"].includes(n.stage),n.genes,Je.water?.life.now),go(n){let e=Je.water.life,t=Object.keys(e.fish).find(i=>e.fish[i].uid===n);t?Fy(+t):e.young.some(i=>i.id===n)?Df({type:"young",id:n}):tn("\u8FD9\u6761\u9C7C\u5DF2\u79BB\u5F00\u6D45\u6E7E\uFF0C\u53EF\u5728\u65CF\u8C31\u67E5\u770B")},showNest:n=>{ln(!1),Je.open(!0),Wi.openAlbum(n)}});function Lf(n=null){Lm=n,he("pressEntry").hidden=Kn?.type==="nest",he("lineButton").hidden=n===null}function Hy(){let n=Je.water?.web;if(!n||!Jn)return;let e=Jn==="hunter",t=Jn+":"+Je.water.lastUpdate;if(t===Im)return;Im=t;let i=a=>Math.round(a*100)+"%";he("name").textContent=e?"\u84DD\u80CC\u91D1\u5C3E\u730E\u9C7C":"\u94F6\u9CDE\u5C0F\u9C7C\u7FA4",he("latin").textContent="\u7901\u95F4\u98DF\u7269\u7F51",he("mood").textContent=e?"\u6355\u98DF\u8005":"\u9975\u9C7C",he("which").textContent="\u8DDF\u968F\u79CD\u7FA4",he("switchShoal").textContent=e?"\u770B\u94F6\u9CDE\u9C7C\u7FA4":"\u770B\u730E\u9C7C";let s=document.createElement("strong");s.textContent=e?"\u730E\u9C7C\u4E30\u5EA6 "+i(n.hunters)+"\u3000\u6355\u98DF\u5F3A\u5EA6 "+i(n.hunt):"\u9975\u9C7C\u4E30\u5EA6 "+i(n.forage)+"\u3000\u8349\u7901\u5E87\u62A4 "+i(n.refuge);let r=e?"\u5B83\u6CBF\u9C7C\u7FA4\u8FB9\u7F18\u8FFD\u9010\u6389\u961F\u7684\u94F6\u9CDE\u5C0F\u9C7C\u3002\u5E38\u9A7B\u9C7C\u3001\u5E7C\u9C7C\u548C\u9C7C\u5375\u90FD\u4E0D\u5728\u5B83\u7684\u98DF\u8C31\u91CC\u3002":"\u5B83\u4EEC\u4EE5\u6D6E\u6E38\u751F\u7269\u4E3A\u98DF\uFF0C\u501F\u6D77\u8349\u548C\u73CA\u745A\u8EB2\u907F\u730E\u9C7C\u3002\u753B\u9762\u4E2D\u7684\u9C7C\u6570\u4F1A\u968F\u753B\u8D28\u8C03\u6574\u3002",o=document.createElement("small");o.textContent="\u6A21\u62DF\u79CD\u7FA4\uFF0C\u65E0\u4E2A\u4F53\u7F16\u53F7"+(n.lastCatch?" \xB7 \u6700\u8FD1\u6355\u98DF "+xn(n.lastCatch):""),he("shoalInfo").replaceChildren(s,r,document.createElement("br"),o)}function Uo(n){ln(!1),is(!1),Jn=n,Im="",Qn.classList.add("tracking"),he("card").classList.remove("lifted"),he("card").classList.add("shoalCard"),he("card").hidden=!1,Hy(),un=n==="hunter"?Ot<Bt?2.74:3.94:Ot<Bt?1.42:2.93,cn()}function w4(){if(wy)return;wy=!0;let n=new URLSearchParams(location.search),e=o=>n.getAll(o).length===1?n.get(o):"",t=e("nest"),i=e("fish"),s=e("reef");if(s&&ko?.launch(s))return;let r=e("dive");if(r){if(As.launch(r))return;if(/^-?[1-9][0-9]{0,12}$/.test(r)){li.family(+r);return}}if(e("shoal")==="chase")Oy();else if(e("shoal")==="hunter"||e("shoal")==="school")Uo(e("shoal"));else if(e("lab")==="1")li.compare();else if(e("archive")==="photos")li.gallery();else if(i&&/^-?[1-9][0-9]{0,12}$/.test(i))li.family(+i);else if(e("archive")==="1")li.family();else if(t&&/^[1-9][0-9]{0,14}$/.test(t)){let o=Je.water.life,a=+t;if(mo(o).some(c=>c.id===a))Je.open(!0),Wi.openAlbum(a);else{let c=[...o.events].reverse().findIndex(u=>u.nest===a);if(c<0){li.family(void 0,a);return}Je.open(!0),Wi.tab(!0);let l=he("lifeEvents").children[c];l&&(l.style.outline="2px solid #8feade",l.scrollIntoView({block:"center"}))}}}function Gy(n,e,t){ln(!1),Hi=n,Gi=e,un=t,Uf()}he("coralView").onclick=()=>Gy(1414,529,Ot<Bt?2.05:2.85);he("grassView").onclick=()=>Gy(121,771,Ot<Bt?2.16:2.8);he("watchChase").onclick=Oy;he("huntView").onclick=()=>Uo("school");he("seeHunter").onclick=()=>Uo("hunter");he("switchShoal").onclick=()=>Uo(Jn==="hunter"?"school":"hunter");he("openPedigree").onclick=()=>li.family();he("openPhotos").onclick=li.gallery;he("testWater").onclick=()=>{Je.water&&li.compare()};he("lineButton").onclick=()=>{Lm!==null&&li.family(Lm)};function Df(n){ln(!1),is(!1),Qn.classList.add("tracking"),Kn=n,he("card").classList.toggle("eggCard",n.type==="nest"),Wi.observe(n),Lf(n.type==="young"?n.id:null),he("card").hidden=!1,un=n.type==="young"?Gn(Ot/(Tt*154),3.2,6.4):Gn(Ot/(Tt*209),1.73,5.8),cn()}function S4(){if(!Kn)return;let n=ss.position(Kn);if(!n){let e=Je.water?.life?.young?.find(i=>i.nest===Kn.id);if(Kn.type==="nest"&&e){Df({type:"young",id:e.id}),tn("\u9C7C\u5375\u5DF2\u5B75\u5316\uFF0C\u6B63\u5728\u8DDF\u968F\u65B0\u751F\u4ED4\u9C7C");return}let t=Kn.type==="nest"?"\u6C42\u5076\u7ED3\u675F\uFF0C\u4EB2\u9C7C\u6682\u7F13\u7E41\u6B96":"\u8FD9\u6761\u9C7C\u5DF2\u8FC1\u5F80\u5916\u7901";ln(),tn(t);return}Hi=n.x,Gi=n.y+Math.min(Bt*.19,he("card").offsetHeight*.58)/(un*Tt),he("card").classList.remove("lifted")}function Sy(n){if(yn>=0&&Je.water){let e=ct[yn]?.id;Je.water.life.fish[e]?.uid!==n.life.fish[e]?.uid&&(ln(),tn("\u6D45\u6E7E\u8FCE\u6765\u65B0\u4E00\u4EE3\uFF0C\u53EF\u5728\u5BB6\u65CF\u76F8\u518C\u67E5\u770B"))}ss.update(n.life,ct),Wi.update(n,Nr);for(let e=0;e<ct.length;e++){let t=ct[e],i=n.life.fish[t.id];i&&(t.genes=i.genes,Qi(Rt[e],i,n.life.now))}}function Ty(n){ny(n),vy(n)}var Wy=n=>n.k>=9?Mr(n,Ts,ci,Mf):n.k===8?_r(n,Ts,ci):Di(n,Ts,ci);function ir(){let n=0,e=ns>=0&&!xf(ct[ns],ns,Co())?ct.findIndex((t,i)=>t.k===ct[ns].k&&xf(t,i,Co())):-1;Rt.forEach((t,i)=>{t.obj.visible=i!==e&&(i===ns||xf(ct[i],i,Co())),t.obj.visible&&n++}),ss.setLevel(Co()),he("count").textContent="18 \u7C7B \xB7 "+n+" \u4E2A"+(ss.count?" + "+ss.count+" \u5C3E\u5B50\u4EE3":""),yn>=0&&(he("next").hidden=wf()||ct.filter((t,i)=>t.k===ct[yn].k&&Rt[i].obj.visible).length<2),xy(ic()),Iy.geometry.setDrawRange(0,[300,540,780][ic()])}function uc(){Or="",tn(),Qn.classList.remove("aiming");for(let n of["feed","tap","wave"])he(n).setAttribute("aria-pressed","false")}function kf(){Qs=!1,he("tour").setAttribute("aria-pressed","false"),he("tourCaption").hidden=!0,Ss=-1}function Am(n){let e=Or===n;Je.open(!1),_s(),kf(),uc(),!(e||!Nr)&&(Or=n,he(n).setAttribute("aria-pressed","true"),Qn.classList.add("aiming"),tn(n==="wave"?"\u70B9\u4E00\u4E0B\u9C7C\u7FA4\u9644\u8FD1\uFF0C\u5411\u5B83\u4EEC\u62DB\u624B":n==="tap"?"\u70B9\u4E00\u4E0B\u6C34\u9762\uFF0C\u8F7B\u6572\u7F38\u58C1":"\u70B9\u4E00\u4E0B\u6C34\u9762\uFF0C\u6492\u4E0B\u9C7C\u98DF",0),cn())}async function T4(n){let e=Or,t=Gn(Bi+(n.clientX-Ot/2)/(Tt*$t),0,1600),i=Gn(Vi+(n.clientY-Bt/2)/(Tt*$t),0,900);uc(),e==="tap"&&Jv()&&!zv(n.clientX/Ot*2-1)&&tn("\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u64AD\u653E\u6572\u51FB\u58F0");try{let s=await fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:e,x:t,y:i,tier:Co()})});if(s.status===429)tn("\u7A0D\u7B49\u7247\u523B\uFF0C\u8BA9\u9C7C\u7FA4\u7F13\u4E00\u7F13");else if(s.status===409&&e==="feed")tn("\u6D45\u6E7E\u6B63\u5728\u6362\u6C34\u589E\u6C27\uFF0C\u6C34\u8D28\u6062\u590D\u540E\u518D\u6295\u5582");else if(!s.ok)tn("\u4E92\u52A8\u672A\u751F\u6548\uFF0C\u8BF7\u68C0\u67E5\u6816\u5C9B\u767B\u5F55\u72B6\u6001");else if(e==="wave"){let{count:r}=await s.json();tn(r?r+" \u6761\u9C7C\u6CE8\u610F\u5230\u4E86\u4F60":"\u9644\u8FD1\u6CA1\u6709\u9C7C\u56DE\u5E94\uFF0C\u8BD5\u8BD5\u9760\u8FD1\u6E38\u52A8\u7684\u9C7C\u7FA4")}}catch{tn("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u4E92\u52A8\u672A\u9001\u8FBE")}}var Ey=["nest",9,"silver",1,"fan",8,"pearl",10,"grass",3,11,0,12,6,4,14,2,16,7],Ss=-1,Um=0,Ro=!0;try{Ro=localStorage.getItem("tide-subtitles")!=="0"}catch{}function Ay(n){let e=Je.water?.life,t=(r,o)=>Rt[o]?.obj.visible,i=n==="pearl"?ct.findIndex((r,o)=>t(r,o)&&e?.fish[r.id]?.genes?.rare):-1;if(i>=0)return i;let s=[];for(let r=0;r<ct.length;r++)t(ct[r],r)&&ct[r].k===n&&s.push(r);return s[Um%s.length]??-1}function E4(n){if(!Qs||!Rt.length)return;Ks+=n,Ks>22&&(Ks=0,kl=(kl+1)%Ey.length,Ss=-1,kl||Um++);let e=Ey[kl],t=Je.water?.life,i=t?.nests.find(g=>g.laid<=t.now),s=t?.young[0],r=Gn(Math.min(Ks/6,(22-Ks)/5),0,1),o=r*r*(3-2*r),a=800,c=450,l=1.35,u="",h="";if(e==="nest"&&(i||s)){let g=i||s;a=g.x,c=g.y-(i?10:55),l=Ot<Bt?1.9:3.05,u=i?"\u5B88\u5728\u5375\u65C1":"\u65B0\u751F\u7684\u6D45\u6E7E",h=i?"\u7B2C "+g.id+" \u7A9D \xB7 "+g.count+" \u679A"+It[g.k][0]+"\u5375":"\u7B2C "+g.nest+" \u7A9D \xB7 "+It[g.k][0]+"\u5E7C\u9C7C"}else if(e==="silver")a=Do.x,c=330,l=Ot<Bt?1.28:2.12,u="\u94F6\u9CDE\u6C34\u9053",h="\u7559\u610F\u9C7C\u7FA4\u8FB9\u7F18\u7684\u8FFD\u9010";else if(e==="fan"||e==="grass"){let g=e==="fan";a=g?1414:128,c=g?529:772,l=Ot<Bt?1.77:2.36,a+=Math.sin(Ks*.16)*26,u=g?"\u6D77\u6247\u7901":"\u6D77\u8349\u6E7E",h=g?"\u679D\u68A2\u968F\u6D77\u6D41\u8212\u5C55":"\u6C14\u6CE1\u6B63\u4ECE\u6D77\u8349\u95F4\u5347\u8D77"}else{(Ss<0||!Rt[Ss]?.obj.visible)&&(Ss=Ay(e==="nest"?2:e),Ss<0&&(Ss=Ay(6)));let g=Rt[Ss],v=ct[Ss];if(!g||!v)return;let m=t?.fish[v.id],f=g.obj;a=f.position.x,c=900-f.position.y,l=Gn(Math.min(Ot*.37,Bt*.34)/(Tt*v.L),1.15,2.6),u=Je.water.names?.[v.id]||It[v.k][0],h=(m?.genes?.rare?"\u73CD\u73E0\u5F02\u8272 \xB7 ":m?"\u7B2C "+m.generation+" \u4EE3 \xB7 ":"")+It[v.k][1]}Hi=a,Gi=c,un=1+(l-1)*o;let d=he("tourCaption"),p=Ro&&Ks>4&&Ks<12;d.hidden===p&&(d.hidden=!p),p&&he("tourTitle").textContent!==u&&(he("tourTitle").textContent=u),p&&he("tourDesc").textContent!==h&&(he("tourDesc").textContent=h)}function zr(n=""){he("warning").textContent=n,he("warning").hidden=!n}function cn(){Qn.classList.remove("quiet"),clearTimeout(My),My=setTimeout(()=>{he("catalog").hidden&&he("settings").hidden&&he("ecoPanel").hidden&&!Or&&Qn.classList.add("quiet")},4500)}function Lo(){Ot=innerWidth,Bt=innerHeight,Pm=Math.min(window.devicePixelRatio||1,Math.sqrt(Qv()/(Ot*Bt)),2)*vm(),Ci.setDrawingBufferSize(Ot,Bt,Pm),Tt=Math.max(Ot/1600,Bt/900)}function A4(){let n=Ot/(2*$t*Tt),e=Bt/(2*$t*Tt);Bi=Gn(Bi,n,1600-n),Vi=Gn(Vi,e,900-e),er.left=Bi-n,er.right=Bi+n,er.top=900-Vi+e,er.bottom=900-Vi-e,er.updateProjectionMatrix(),Nl.value=$t*Tt*Pm,xg(Nl.value)}function Uf(){let n=Ot/(2*un*Tt),e=Bt/(2*un*Tt);Hi=Gn(Hi,n,1600-n),Gi=Gn(Gi,e,900-e)}function ac(n,e=Ot/2,t=Bt/2){kf(),_s();let i=Gn(n,1,Kn?8:4.5);yn===-1&&(Hi+=(e-Ot/2)*(1/un-1/i)/Tt,Gi+=(t-Bt/2)*(1/un-1/i)/Tt),un=i,Uf(),cn()}function Cm(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):Qn.requestFullscreen?Qn.requestFullscreen().catch(()=>zr("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F")):Qn.webkitRequestFullscreen?Qn.webkitRequestFullscreen():(zr("\u8BF7\u7528\u6D4F\u89C8\u5668\u7684\u5168\u5C4F\u6A21\u5F0F\u89C2\u770B"),setTimeout(()=>zr(),3200))}function is(n){Je.open(!1),_s(),uc(),n&&!he("list").childElementCount&&C4(),he("catalog").hidden=!n,Qn.classList.toggle("browsing",n),cn()}function ln(n=!0){ns>=0&&(ns=-1,ir()),Jn=!1,Kn=null,he("card").classList.remove("shoalCard","eggCard"),Lf(),Wi.end(),Je.open(!1),Je.selected(-1),kf(),_s(),uc(),yn=-1,Qn.classList.remove("tracking"),he("card").hidden=!0,n&&(un=1,Hi=800,Gi=450),cn()}function zl(n){if(n<0||!Rt[n])return;ns>=0&&n!==ns&&(ns=-1,ir()),Jn=!1,Kn=null,he("card").classList.remove("shoalCard","eggCard"),Lf(),Wi.end(),kf(),is(!1),yn=n,Qn.classList.add("tracking");let e=ct[n],t=e.k,i=It[t];he("name").textContent=i[0],he("latin").textContent=i[1],he("desc").textContent=i[2];let s=ct.filter((r,o)=>r.k===t&&Rt[o].obj.visible);he("next").hidden=wf()||s.length===1,he("which").textContent=he("next").hidden?"\u8DDF\u968F\u4E2D":"\u8DDF\u968F\u4E2D  \xB7  "+(s.indexOf(e)+1)+" / "+s.length,Je.selected(n),Lf(Je.water?.life.fish[e.id]?.uid??null),he("card").hidden=!1,un=Gn(Math.min(Ot*.35,Bt*.32)/(Tt*e.L),1.58,4.35),cn()}function C4(){Ci.setDrawingBufferSize(192,132,1),Ci.setClearColor(0,0);for(let i=0;i<It.length;i++){let s=new Xt,r=new Mn(-.68,.68,.47,-.47,.1,4400);r.position.set(0,0,1900);let a=Wy({k:i,L:1,seed:.55});a.pose(0,900,122,0,0,.09,i===10?.65:i===9?.45:i===12?.89:0,.23),a.obj.position.set(i===13?-.14:i===10?.18:0,i===8?.17:i===3?-.09:0,0),a.obj.scale.setScalar({8:.64,3:.94,9:1.03,10:.87,11:.86,13:.81,15:.9}[i]||1.07),s.add(a.obj),Ci.render(s,r);let c=new Image;c.alt="",c.src=kn.toDataURL("image/png");let l=document.createElement("button");l.append(c,document.createTextNode(It[i][0])),he("list").appendChild(l),l.onclick=()=>{let u=1/0,h=-1;ct.forEach((d,p)=>{if(d.k!==i||!Rt[p].obj.visible)return;let g=Rt[p].obj.position,v=Math.abs(g.x-800)+Math.abs(g.y-450)*.65-g.z*.2;v<u&&(u=v,h=p)}),zl(h)},a.obj.material.dispose()}let n=new Xt,e=new Mn(-56,56,38.5,-38.5,.1,4e3);e.position.z=1500;let t=ds({value:1},4);n.add(t.school);for(let[i,s]of[["hunter","\u84DD\u80CC\u91D1\u5C3E\u730E\u9C7C"],["school","\u94F6\u9CDE\u5C0F\u9C7C\u7FA4"]]){let r=document.createElement("button"),o=document.createElement("small");r.className="podLink",o.textContent="\u98DF\u7269\u7F51 \xB7 \u8DDF\u968F\u79CD\u7FA4 \u203A";let a=i==="hunter",c=new Image,l=a?[[0,0,47,.05]]:[[9,24,18,.05],[-27,5,17,-.12],[16,-5,22,.12],[-15,-24,15,.08]];t.mesh.instanceCount=l.length,l.forEach(([u,h,d,p],g)=>{t.coords.setXYZW(g,u,900-h,d,p),t.swim.setXYZW(g,.09,g*2.18,a?1:0,.14)}),t.coords.needsUpdate=t.swim.needsUpdate=!0,Ci.render(n,e),c.alt="",c.src=kn.toDataURL("image/png"),r.append(c,s,o),r.onclick=()=>Uo(i),he("list").append(r)}t.school.material.dispose(),t.mesh.dispose(),Lo()}function qy(){if(document.hidden)return;let n=new EventSource("./live");$n=n,n.addEventListener("lagoon",e=>{if(n!==$n)return;let t=JSON.parse(e.data);nr=new Qa(t.dt*1e3),ct=t.fish,Ss=-1,Cf=t.tickBase||0,Ty(t.sky),tr=t.events,Nr=t.canTouch,he("feed").hidden=he("tap").hidden=he("wave").hidden=!Nr,he("hoverOption").hidden=!Nr||!matchMedia("(any-hover: hover)").matches,!Nr&&Or&&uc();for(let i of Rt)lc.remove(i.obj),i.obj.material.dispose();Rt=ct.map(i=>{let s=Wy(i);return lc.add(s.obj),s}),Sy(t.eco),he("foodLeft").hidden=!0,ir(),Je.initial(ct,t.eco,t.behavior),Em(t.eco),Do.sync(t.eco,Oi,!0)}),n.addEventListener("sky",e=>{n===$n&&Ty(JSON.parse(e.data))}),n.addEventListener("ecology",e=>{if(n!==$n)return;let t=JSON.parse(e.data),i=ss.count;if(!nn.active&&!As?.active&&!ko?.active&&Je.water){let s=t.life.events.at(-1);s&&s.at>Je.water.life.now?li.request("\u7B2C "+s.nest+" \u7A9D \xB7 "+s.type+"\u65F6\u7684\u6D45\u6E7E"):t.web.captures>Je.water.web.captures&&(Io=performance.now()+1850)}Sy(t),Je.readings(t),Em(t),Do.sync(t,Oi),ss.count!==i&&ir()}),n.addEventListener("names",e=>{if(n!==$n||!Je.water)return;let t={...Je.water,names:JSON.parse(e.data)};Wi.update(t,Nr),Je.readings(t)}),n.addEventListener("behavior",e=>{n===$n&&Je.movement(JSON.parse(e.data))}),n.addEventListener("bites",e=>{if(n===$n)for(let{serial:t,bite:i}of JSON.parse(e.data)){let s=tr.find(r=>r.serial===t);s&&!s.bites.some(r=>r.i===i.i)&&s.bites.push(i)}}),n.addEventListener("wave",e=>{if(n!==$n||nn.active||document.hidden)return;Po=JSON.parse(e.data),Po.until=performance.now()+1750;let t=he("greeting");t.hidden=!1;for(let i of t.getAnimations({subtree:!0}))i.currentTime=0}),n.addEventListener("action",e=>{if(n!==$n)return;let t=JSON.parse(e.data);t.type==="feed"&&t.ids.length===0&&tn("\u9644\u8FD1\u7684\u9C7C\u5DF2\u5403\u9971\uFF0C\u6B8B\u9975\u4F1A\u8FDB\u5165\u5206\u89E3\u5FAA\u73AF"),tr=tr.filter(i=>i.expires>t.start&&(t.type==="feed"||i.type!=="tap")).concat(t)}),n.onmessage=e=>{if(n!==$n)return;let t=atob(e.data),i=new Uint8Array(t.length);for(let r=0;r<i.length;r++)i[r]=t.charCodeAt(r);let s=Array.from(new Float32Array(i.buffer));nr.frames.length&&s[0]+Cf<nr.frames.at(-1).packet[0]-4194304&&(Cf+=8388608),s[0]+=Cf,s.length===1+Rt.length*8&&(Es||(Es=!0,zr(),clearTimeout(Pf),Qn.classList.add("ready"),cn(),w4()),nr.push(s,performance.now()))},n.onerror=async()=>{if(!(n!==$n||document.hidden)){Es=!1,zr("\u6B63\u5728\u91CD\u8FDE\u6816\u5C9B\u2026");try{let e=await fetch("./health",{cache:"no-store"});if(e.status===401||e.status===403){n.close(),location.replace("/");return}}catch{}n.readyState===2&&setTimeout(()=>{$n===n&&qy()},2400)}}}var Ul=0,Rm=0,cc=0,Dm=0,Po=null;function Xy(n){if(document.hidden){cc=0;return}cc=requestAnimationFrame(Xy);let e=Hv(n,If,Ao());if(!e)return;If=e,Es&&Kv(n)&&(Lo(),ir());let t=Ul?Gn((n-Ul)/1e3,0,.1):0;if(Ul=n,Ts.value=(n-Dm)*.001,ko?.active){ko.draw(t);return}if(nr.frames.length){let r=nr.read(n,Ao());if(Oi=r[0],tr.length){tr=tr.filter(c=>c.expires>Oi);let o=0;for(let c of tr)if(c.type==="feed"){let l=0;for(let u of c.bites||[])if(Oi>=u.at&&l++,Oi>=u.at&&Oi-u.at<5){let h=Rt[ct.findIndex(d=>d.id===u.by)];h&&(h.lastBite=u.at)}o+=gf-l}let a=he("foodLeft");a.hidden=!o,o&&a.textContent!==String(o)&&(a.textContent=String(o))}for(let o=0;o<Rt.length;o++){if(!Rt[o].obj.visible)continue;if(Rt[o].lastBite){let c=Rt[o],l=Gn((Oi-c.lastBite)/5,0,1);c.obj.material.uniforms.gulp.value=Math.sin(l*Math.PI),l===1&&(c.lastBite=0)}let a=o*8+1;ct[o].k===8&&Rt[o].quality(ct[o].L*Nl.value),Rt[o].pose(r[a],r[a+1],r[a+2],r[a+3]%(2*Math.PI),r[a+4],r[a+5]%(200*Math.PI),r[a+6],r[a+7])}ss.animate(Oi,Kn)}if(nn.active){let r=nn.draw(t,Ot,Bt,Tt);Hi=r.x,Gi=r.y,un=r.z}else{if(Do.move(Oi,ic(),t),Jn){let r=Do.focus(Jn);if(r){Hi=r.x;let o=he("card"),a=r.y>(o.classList.contains("lifted")?638:700);o.classList.toggle("lifted",a),Gi=r.y+(a?-1:1)*Math.min(Bt*.22,o.offsetHeight*.6)/(un*Tt)}Hy()}S4(),E4(t)}if(yn!==-1&&Rt[yn]){let r=Rt[yn].obj;Hi=r.position.x;let o=he("card"),a=900-r.position.y>(o.classList.contains("lifted")?637:687);o.classList.toggle("lifted",a);let c=Math.min(o.offsetHeight*.58,Bt*.21)/(un*Tt);Gi=900-r.position.y+(a?-c:c)+(ct[yn].k===8?.22*r.scale.x:0)}Uf();let i=1-Math.exp(-t*(nn.active?8:Qs?.89:yn===-1?6:3.7));$t+=(un-$t)*i,Bi+=(Hi-Bi)*i,Vi+=(Gi-Vi)*i;let s=Math.round($t*10)/10+"\xD7";if(he("home").textContent!==s&&(he("home").textContent=s),A4(),Po){let r=he("greeting");n>=Po.until||nn.active?(Po=null,r.hidden=!0):r.style.transform="translate("+(Ot*.5+(Po.x-Bi)*Tt*$t)+"px,"+(Bt*.5+(Po.y-Vi)*Tt*$t)+"px)"}if(nr.frames.length&&(ry(t,ci,$t),nn.active?ci.value=Math.max(.88,ci.value):(Ly(Oi,tr,Rt,ct,wf()),Dy(Rt,ct,ic()),ky(Oi,Rt,ct,Je.states,ic(),t))),As.active){As.draw(t);return}if(Ci.render(Ur,er),!nn.active&&Es){if(Io&&n>Io&&(Io=0,li.request("\u94F6\u9CDE\u6C34\u9053 \xB7 \u6355\u98DF\u65F6\u7684\u6D45\u6E7E")),!Io&&n>Cy){Cy=n+12e4;let o=Object.values(Je.states).find(a=>/护卵|求偶|结伴并游/.test(a.mode));o&&li.request(o.mode+"\u65F6\u7684\u6D45\u6E7E")}li.capture(kn)}}var Cy=9e3,ws=new Map,kr=0;function Ry(){let[n,e]=Array.from(ws.values());return Math.hypot(n.x-e.x,n.y-e.y)}function Py(n){return Do.hit(Bi+(n.clientX-Ot/2)/(Tt*$t),Vi+(n.clientY-Bt/2)/(Tt*$t),(n.pointerType==="touch"?18:11)/(Tt*$t))}function R4(){Ov(()=>nr),ey((o=!0)=>{o&&ln(),If=0,Lo(),ir(),_s(!0)},cn,()=>{Je.open(!1),uc()}),he("habitat").onclick=()=>{let o=he("ecoPanel").hidden;ln(!1),is(!1),Je.open(o),cn()},he("familyBack").onclick=()=>{ln(),Je.open(!0),Wi.tab(!0),cn()},he("closeEco").onclick=()=>{Je.open(!1),cn()},he("bioDetails").ontoggle=()=>{cn()},he("wave").onclick=()=>Am("wave"),he("feed").onclick=()=>Am("feed"),he("tap").onclick=()=>Am("tap");let n=he("titles");n.setAttribute("aria-checked",String(Ro)),n.onclick=()=>{Ro=!Ro,n.setAttribute("aria-checked",String(Ro));try{localStorage.setItem("tide-subtitles",Ro?"1":"0")}catch{}},he("tour").onclick=()=>{let o=!Qs;ln(),Qs=o,Ks=0,kl=0,Um=0,he("tour").setAttribute("aria-pressed",String(Qs)),Qs&&tn("\u81EA\u52A8\u5DE1\u6E38\u4E2D \xB7 \u8F7B\u89E6\u753B\u9762\u5373\u53EF\u505C\u6B62")},he("album").onclick=()=>{ln(!1),is(!0)},he("dismiss").onclick=()=>is(!1),he("screen").onclick=Cm,he("snapshot").onclick=Vy,he("diveEntry").onclick=()=>As.open(ct[yn],Kn,Jn),he("pressEntry").onclick=()=>Ny.open(Je.water,ct[yn],Kn,Jn),he("out").onclick=()=>ac(un/1.4),he("in").onclick=()=>ac(un*1.4),he("home").onclick=()=>ln(),he("next").onclick=()=>{for(let o=1;o<=ct.length;o++){let a=(o+yn)%ct.length;if(Rt[a].obj.visible&&ct[a].k===ct[yn].k){zl(a);return}}},he("stop").onclick=()=>ln(),addEventListener("resize",Lo),addEventListener("keydown",o=>{if(!(ko?.active||As?.active||he("soundings").open||he("rubbing").open)){if(o.target===he("nick")){o.key==="Escape"&&(he("renameForm").hidden=!0);return}if(nn.active){o.key==="Escape"&&By(!0),o.key===" "&&!(o.target instanceof HTMLButtonElement)&&(o.preventDefault(),nn.toggle()),o.key.toLowerCase()==="f"&&Cm();return}cn(),o.key==="Escape"&&(he("ecoPanel").hidden?he("catalog").hidden?he("settings").hidden?ln():_s():is(!1):Je.open(!1)),o.key.toLowerCase()==="f"&&Cm(),(o.key==="+"||o.key==="=")&&ac(un*1.35),o.key==="-"&&ac(un/1.35)}});let e=!1,t,i=-1/0;try{e=localStorage.getItem("tide-curiosity")==="1"}catch{}let s=he("curious");s.setAttribute("aria-checked",String(e)),s.onclick=()=>{e=!e,s.setAttribute("aria-checked",String(e));try{localStorage.setItem("tide-curiosity",e?"1":"0")}catch{}};let r=()=>e&&Nr&&Es&&!document.hidden&&!Qs&&!Or&&!nn.active&&yn<0&&!Kn&&!Jn&&!ws.size&&he("catalog").hidden&&he("ecoPanel").hidden&&he("settings").hidden;kn.addEventListener("pointermove",o=>{if(clearTimeout(t),o.pointerType!=="mouse"||o.buttons||!r()||performance.now()-i<12e3)return;let{clientX:a,clientY:c}=o;t=setTimeout(()=>{if(!r()||document.elementFromPoint(a,c)!==kn)return;let l=Gn(Bi+(a-Ot/2)/(Tt*$t),0,1600),u=Gn(Vi+(c-Bt/2)/(Tt*$t),0,900);i=performance.now(),fetch("./interact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:"hover",tier:Co(),x:l,y:u})}).catch(()=>{})},1400)});for(let o of["pointerleave","pointerdown","wheel"])kn.addEventListener(o,()=>clearTimeout(t));kn.addEventListener("wheel",o=>{o.preventDefault(),!nn.active&&ac(un*Math.exp(-.0019*o.deltaY),o.clientX,o.clientY)},{passive:!1}),kn.addEventListener("pointerdown",o=>{if(!nn.active){if(he("ecoPanel").hidden||(Je.open(!1),cn()),!he("settings").hidden){_s(),cn(),kr=25;return}if(Qs){ln(),kr=25;return}kn.setPointerCapture(o.pointerId),ws.set(o.pointerId,{x:o.clientX,y:o.clientY,pod:Py(o)}),kr=0,ws.size===2&&(Rm=Ry(),kr=20),cn()}}),addEventListener("pointermove",o=>{cn();let a=ws.get(o.pointerId);if(!a)return;let c=o.clientX-a.x,l=o.clientY-a.y;if(a.x=o.clientX,a.y=o.clientY,kr+=Math.hypot(c,l),ws.size===2){let u=Ry();ac(un*u/Math.max(1,Rm)),Rm=u,kr=30}else kr>4&&yn===-1&&!Jn&&(Hi-=c/(Tt*$t),Gi-=l/(Tt*$t),Uf())}),kn.addEventListener("pointercancel",o=>ws.delete(o.pointerId)),kn.addEventListener("pointerup",o=>{let a=ws.get(o.pointerId);if(ws.delete(o.pointerId),!a||nn.active||ws.size||kr>6)return;if(!he("catalog").hidden){is(!1);return}if(Or){T4(o);return}if(!ss)return;let c=ss.hit(Bi+(o.clientX-Ot/2)/(Tt*$t),Vi+(o.clientY-Bt/2)/(Tt*$t),15/(Tt*$t));if(c){Df(c);return}let l=1,u=-1;Rt.forEach(({obj:d},p)=>{if(!d.visible)return;let g=(d.position.x-Bi)*Tt*$t+Ot/2,v=(900-Vi-d.position.y)*Tt*$t+Bt/2,m=d.scale.x*Tt*$t,f=ct[p].k===8?_g(o.clientX-g,o.clientY-v,m,d.rotation.z):Math.hypot((g-o.clientX)/Math.max(17,m*.51),(v-o.clientY)/Math.max(16,m*(ct[p].k===11?.54:.3)));f<l&&(u=p,l=f)});let h=a.pod||Py(o);h&&h.score<l?Uo(h.kind):u>=0?zl(u):(yn>=0||Kn||Jn)&&ln()}),kn.addEventListener("webglcontextlost",o=>{o.preventDefault(),zr("\u753B\u9762\u6062\u590D\u4E2D\u2026")}),kn.addEventListener("webglcontextrestored",()=>location.reload())}async function P4(){Ci=new Ih({canvas:kn,alpha:!0,antialias:!0,powerPreference:"low-power"}),Ur=new Xt,er=new Mn(0,1600,900,0,.1,4e3),er.position.z=1500;let n=yy(Ur,Ts,ci,bf,xm,_f,ym);Lo(),_y(Ur,Ts,ci),Iy=by(Ur,Ts,ci,Nl),Ur.add(Fr,lc,Fl),Do=sf(Fr,ci),km=Pv(Ci),Ny=vv(Ci),As=Rv(Ci,()=>Je.water,()=>ct,cn),ko=Fx(Ci,{water:()=>Je.water,animals:()=>ct,wake:cn,report:tn,online:()=>Es,exit(){Ul=0,nc(),Lo(),ir()},album:i=>{ln(!1),Je.open(!0),Wi.openAlbum(i)},inspect:i=>{As.launch(i)||tn("\u8FD9\u4F4D\u4F4F\u5BA2\u6682\u65F6\u4E0D\u5728\u6D45\u6E7E")},sound:()=>he("sound").getAttribute("aria-checked")==="true",toggleSound:()=>he("sound").click()}),he("descend").onclick=()=>{nn.active||As.active||(ln(!1),is(!1),_s(),ko?.launch())},nn=lv(Ur,ci,By,Vy),Ly=Nv(Fr,Mf,Nl),Dy=Fv(Fr,Ts,ci),ky=Yv(Fr,Ts,ci),ss=Hh(Fl,Ts,ci),R4(),await n;function e(){$n?.close(),$n=null,Es=!1,nr=new Qa,cancelAnimationFrame(cc),cc=0,Sf(!1),clearTimeout(Pf)}function t(){document.hidden||($n||qy(),cc||(performance.now()-Dm>72e5&&(Dm=performance.now()),nc(),Lo(),ir(),Ul=If=0,cc=requestAnimationFrame(Xy)),Sf(!0),clearTimeout(Pf),Pf=setTimeout(()=>{Es||zr("\u6B63\u5728\u8FDE\u63A5\u5C0F\u4E3B\u673A\u2026")},6100))}document.addEventListener("visibilitychange",()=>document.hidden?e():t()),addEventListener("pagehide",e),addEventListener("pageshow",i=>{i.persisted&&t()}),t()}P4().catch(n=>{console.error(n),Qn.classList.add("ready"),zr("\u573A\u666F\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u6216\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668")});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
