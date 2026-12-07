(()=>{var zp=0,Vu=1,Hp=2;var Na=1,Gp=2,co=3,Li=0,hn=1,Nt=2,ss=0,Rs=1,Ct=2,Wu=3,Xu=4,Vp=5;var cr=100,Wp=101,Xp=102,qp=103,Yp=104,Kp=200,Zp=201,Jp=202,$p=203,qu=204,Yu=205,jp=206,Qp=207,em=208,tm=209,nm=210,im=211,sm=212,rm=213,om=214,$l=0,jl=1,Ql=2,Vr=3,ec=4,tc=5,nc=6,ic=7,Ec=0,am=1,lm=2,si=0,Da=1,Ua=2,Fa=3,ka=4,Oa=5,Ba=6,za=7,Iu="attached",cm="detached",Ku=300,hr=301,ho=302,Ac=303,Rc=304,Ms=1e3,ni=1001,Ss=1002,Qt=1003,Cc=1004;var ur=1005;var Kt=1006,uo=1007;var On=1008;var Xn=1009,Zu=1010,Ju=1011,fo=1012,Pc=1013,mi=1014,jn=1015,un=1016,Ic=1017,Lc=1018,dr=1020,$u=35902,ju=35899,Qu=1021,ed=1022,ri=1023,Yi=1026,rs=1027,po=1028,Nc=1029,Cs=1030,Dc=1031;var Uc=1033,Ha=33776,Ga=33777,Va=33778,Wa=33779,Fc=35840,kc=35841,Oc=35842,Bc=35843,zc=36196,Hc=37492,Gc=37496,Vc=37488,Wc=37489,Xa=37490,Xc=37491,qc=37808,Yc=37809,Kc=37810,Zc=37811,Jc=37812,$c=37813,jc=37814,Qc=37815,eh=37816,th=37817,nh=37818,ih=37819,sh=37820,rh=37821,oh=36492,ah=36494,lh=36495,ch=36283,hh=36284,qa=36285,uh=36286,dh=2200,fh=2201,hm=2202,Zs=2300,Js=2301,Zl=2302,Lu=2303,qs=2400,Ys=2401,Zo=2402,ph=2500,um=2501,td=0,Ya=1,mo=2,dm=3200;var go=0,fm=1,gi="",jt="srgb",Un="srgb-linear",Jo="linear",Tt="srgb";var Jl=7680;var pm=519,mm=512,gm=513,xm=514,nd=515,_m=516,ym=517,id=518,sd=519,rd=35044,od=35048;var ad="300 es",ii=2e3,Wr=2001;function A0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function R0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vm(){let i=Xr("canvas");return i.style.display="block",i}var qf={},qr=null;function $o(...i){let e="THREE."+i.shift();qr?qr("log",e,...i):console.log(e,...i)}function Mm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=Mm(i);let e="THREE."+i.shift();if(qr)qr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=Mm(i);let e="THREE."+i.shift();if(qr)qr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ks(...i){let e=i.join(" ");e in qf||(qf[e]=!0,ke(...i))}function Sm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bm={[$l]:$l,[Ql]:nc,[ec]:ec,[Vr]:tc,[jl]:jl,[nc]:Ql,[ic]:ic,[tc]:Vr},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yf=1234567,Xo=Math.PI/180,$s=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function ld(i,e){return(i%e+e)%e}function C0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function P0(i,e,t){return i!==e?(t-i)/(e-i):0}function qo(i,e,t){return(1-t)*i+t*e}function I0(i,e,t,n){return qo(i,e,1-Math.exp(-t*n))}function L0(i,e=1){return e-Math.abs(ld(i,e*2)-e)}function N0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function D0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function U0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function F0(i,e){return i+Math.random()*(e-i)}function k0(i){return i*(.5-Math.random())}function O0(i){i!==void 0&&(Yf=i);let e=Yf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function B0(i){return i*Xo}function z0(i){return i*$s}function H0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function G0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function V0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),d=r((e-n)/2),u=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hd(i,e){if(e.constructor===Float32Array)return i;let t=mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ud(i,e){if(e.constructor===Float32Array)return i;let t=mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var gh={DEG2RAD:Xo,RAD2DEG:$s,generateUUID:xi,clamp:ct,euclideanModulo:ld,mapLinear:C0,inverseLerp:P0,lerp:qo,damp:I0,pingpong:L0,smoothstep:N0,smootherstep:D0,randInt:U0,randFloat:F0,randFloatSpread:k0,seededRandom:O0,degToRad:B0,radToDeg:z0,isPowerOfTwo:H0,ceilPowerOfTwo:G0,floorPowerOfTwo:cd,setQuaternionFromProperEuler:V0,normalize:ud,denormalize:hd},ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(d!==x||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*x;p<0&&(u=-u,f=-f,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let v=Math.acos(p),M=Math.sin(v);m=Math.sin(m*v)/M,a=Math.sin(a*v)/M,l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+x*a}else{l=l*m+u*a,c=c*m+f*a,h=h*m+g*a,d=d*m+x*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-a*f,e[t+2]=c*g+h*f+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return iu.copy(this).projectOnVector(e),this.sub(iu)}reflect(e){return this.sub(iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},iu=new I,Kf=new ln,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=s[0],p=s[3],m=s[6],v=s[1],M=s[4],y=s[7],b=s[2],E=s[5],_=s[8];return r[0]=o*x+a*v+l*b,r[3]=o*p+a*M+l*E,r[6]=o*m+a*y+l*_,r[1]=c*x+h*v+d*b,r[4]=c*p+h*M+d*E,r[7]=c*m+h*y+d*_,r[2]=u*x+f*v+g*b,r[5]=u*p+f*M+g*E,r[8]=u*m+f*y+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*r,f=c*r-o*l,g=t*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(su.makeScale(e,t)),this}rotate(e){return Ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(su.makeRotation(-e)),this}translate(e,t){return Ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},su=new et,Zf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function W0(){let i={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Un]:{primaries:e,whitePoint:n,transfer:Jo,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Zf,fromXYZ:Jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var at=W0();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,sc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=Xr("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X0=0,Yr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ru(s[o].image)):r.push(ru(s[o]))}else r=ru(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var q0=0,ou=new I,cn=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ni,s=ni,r=Kt,o=On,a=ri,l=Xn,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=xi(),this.name="",this.source=new Yr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ku)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case ni:e.x=e.x<0?0:1;break;case Ss:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case ni:e.y=e.y<0?0:1;break;case Ss:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Ku;cn.DEFAULT_ANISOTROPY=1;var Lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,b=(m+1)/2,E=(h+u)/4,_=(d+x)/4,S=(g+p)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=_/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=S/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jo=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oc=class extends cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ge=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,d,u,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,x,p)}set(e,t,n,s,r,o,a,l,c,h,d,u,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;t[0]=u-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,f=o*d,g=a*h,x=a*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*d,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-u*d,t[8]=g*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y0,e,K0)}lookAt(e,t,n){let s=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),ms.crossVectors(n,Zn),ms.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),ms.crossVectors(n,Zn)),ms.normalize(),yl.crossVectors(Zn,ms),s[0]=ms.x,s[4]=yl.x,s[8]=Zn.x,s[1]=ms.y,s[5]=yl.y,s[9]=Zn.y,s[2]=ms.z,s[6]=yl.z,s[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],v=n[3],M=n[7],y=n[11],b=n[15],E=s[0],_=s[4],S=s[8],L=s[12],P=s[1],D=s[5],B=s[9],q=s[13],C=s[2],O=s[6],G=s[10],k=s[14],$=s[3],Y=s[7],Z=s[11],se=s[15];return r[0]=o*E+a*P+l*C+c*$,r[4]=o*_+a*D+l*O+c*Y,r[8]=o*S+a*B+l*G+c*Z,r[12]=o*L+a*q+l*k+c*se,r[1]=h*E+d*P+u*C+f*$,r[5]=h*_+d*D+u*O+f*Y,r[9]=h*S+d*B+u*G+f*Z,r[13]=h*L+d*q+u*k+f*se,r[2]=g*E+x*P+p*C+m*$,r[6]=g*_+x*D+p*O+m*Y,r[10]=g*S+x*B+p*G+m*Z,r[14]=g*L+x*q+p*k+m*se,r[3]=v*E+M*P+y*C+b*$,r[7]=v*_+M*D+y*O+b*Y,r[11]=v*S+M*B+y*G+b*Z,r[15]=v*L+M*q+y*k+b*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],v=l*f-c*u,M=a*f-c*d,y=a*u-l*d,b=o*f-c*h,E=o*u-l*h,_=o*d-a*h;return t*(x*v-p*M+m*y)-n*(g*v-p*b+m*E)+s*(g*M-x*b+m*_)-r*(g*y-x*E+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],v=t*a-n*o,M=t*l-s*o,y=t*c-r*o,b=n*l-s*a,E=n*c-r*a,_=s*c-r*l,S=h*x-d*g,L=h*p-u*g,P=h*m-f*g,D=d*p-u*x,B=d*m-f*x,q=u*m-f*p,C=v*q-M*B+y*D+b*P-E*L+_*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/C;return e[0]=(a*q-l*B+c*D)*O,e[1]=(s*B-n*q-r*D)*O,e[2]=(x*_-p*E+m*b)*O,e[3]=(u*E-d*_-f*b)*O,e[4]=(l*P-o*q-c*L)*O,e[5]=(t*q-s*P+r*L)*O,e[6]=(p*y-g*_-m*M)*O,e[7]=(h*_-u*y+f*M)*O,e[8]=(o*B-a*P+c*S)*O,e[9]=(n*P-t*B-r*S)*O,e[10]=(g*E-x*y+m*v)*O,e[11]=(d*y-h*E-f*v)*O,e[12]=(a*L-o*D-l*S)*O,e[13]=(t*D-n*L+s*S)*O,e[14]=(x*M-g*b-p*v)*O,e[15]=(h*b-d*M+u*v)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,u=r*c,f=r*h,g=r*d,x=o*h,p=o*d,m=a*d,v=l*c,M=l*h,y=l*d,b=n.x,E=n.y,_=n.z;return s[0]=(1-(x+m))*b,s[1]=(f+y)*b,s[2]=(g-M)*b,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(u+m))*E,s[6]=(p+v)*E,s[7]=0,s[8]=(g+M)*_,s[9]=(p-v)*_,s[10]=(1-(u+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Tr.set(s[0],s[1],s[2]).length(),a=Tr.set(s[4],s[5],s[6]).length(),l=Tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ci.copy(this);let c=1/o,h=1/a,d=1/l;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,t.setFromRotationMatrix(ci),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ii)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Wr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ii)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Wr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Tr=new I,ci=new Ge,Y0=new I(0,0,0),K0=new I(1,1,1),ms=new I,yl=new I,Zn=new I,$f=new Ge,jf=new ln,Ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $f.makeRotationFromQuaternion(e),this.setFromRotationMatrix($f,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jf.setFromEuler(this),this.setFromQuaternion(jf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Z0=0,Qf=new I,Er=new ln,Bi=new Ge,vl=new I,Lo=new I,J0=new I,$0=new ln,ep=new I(1,0,0),tp=new I(0,1,0),np=new I(0,0,1),ip={type:"added"},j0={type:"removed"},Ar={type:"childadded",child:null},au={type:"childremoved",child:null},Gt=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Ei,n=new ln,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new et}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(ep,e)}rotateY(e){return this.rotateOnAxis(tp,e)}rotateZ(e){return this.rotateOnAxis(np,e)}translateOnAxis(e,t){return Qf.copy(e).applyQuaternion(this.quaternion),this.position.add(Qf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ep,e)}translateY(e){return this.translateOnAxis(tp,e)}translateZ(e){return this.translateOnAxis(np,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vl.copy(e):vl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Lo,vl,this.up):Bi.lookAt(vl,Lo,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Bi),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ip),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j0),au.child=e,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ip),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,e,J0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,$0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Gt.DEFAULT_UP=new I(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q0={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qe;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Ml={h:0,s:0,l:0};function lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=ld(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lu(o,r,e+1/3),this.g=lu(o,r,e),this.b=lu(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=wm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return at.workingToColorSpace(Pn.copy(this),e),Math.round(ct(Pn.r*255,0,255))*65536+Math.round(ct(Pn.g*255,0,255))*256+Math.round(ct(Pn.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=jt){at.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,s=Pn.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(Ml);let n=qo(gs.h,Ml.h,t),s=qo(gs.s,Ml.s,t),r=qo(gs.l,Ml.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new le;le.NAMES=wm;var ea=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new le(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ta=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new I,zi=new I,cu=new I,Hi=new I,Rr=new I,Cr=new I,sp=new I,hu=new I,uu=new I,du=new I,fu=new Lt,pu=new Lt,mu=new Lt,Xi=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hi.subVectors(s,t),zi.subVectors(n,t),cu.subVectors(e,t);let o=hi.dot(hi),a=hi.dot(zi),l=hi.dot(cu),c=zi.dot(zi),h=zi.dot(cu),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return fu.setScalar(0),pu.setScalar(0),mu.setScalar(0),fu.fromBufferAttribute(e,t),pu.fromBufferAttribute(e,n),mu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(fu,r.x),o.addScaledVector(pu,r.y),o.addScaledVector(mu,r.z),o}static isFrontFacing(e,t,n,s){return hi.subVectors(n,t),zi.subVectors(e,t),hi.cross(zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),hi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Rr.subVectors(s,n),Cr.subVectors(r,n),hu.subVectors(e,n);let l=Rr.dot(hu),c=Cr.dot(hu);if(l<=0&&c<=0)return t.copy(n);uu.subVectors(e,s);let h=Rr.dot(uu),d=Cr.dot(uu);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Rr,o);du.subVectors(e,r);let f=Rr.dot(du),g=Cr.dot(du);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Cr,a);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return sp.subVectors(r,s),a=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(sp,a);let m=1/(p+x+u);return o=x*m,a=u*m,t.copy(n).addScaledVector(Rr,o).addScaledVector(Cr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sl.copy(n.boundingBox)),Sl.applyMatrix4(e.matrixWorld),this.union(Sl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(No),bl.subVectors(this.max,No),Pr.subVectors(e.a,No),Ir.subVectors(e.b,No),Lr.subVectors(e.c,No),xs.subVectors(Ir,Pr),_s.subVectors(Lr,Ir),Gs.subVectors(Pr,Lr);let t=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Gs.z,Gs.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Gs.z,0,-Gs.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Gs.y,Gs.x,0];return!gu(t,Pr,Ir,Lr,bl)||(t=[1,0,0,0,1,0,0,0,1],!gu(t,Pr,Ir,Lr,bl))?!1:(wl.crossVectors(xs,_s),t=[wl.x,wl.y,wl.z],gu(t,Pr,Ir,Lr,bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new I,new I,new I,new I,new I,new I,new I,new I],ui=new I,Sl=new vn,Pr=new I,Ir=new I,Lr=new I,xs=new I,_s=new I,Gs=new I,No=new I,bl=new I,wl=new I,Vs=new I;function gu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vs.fromArray(i,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),h=n.dot(Vs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var sn=new I,Tl=new ne,ex=0,It=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ex++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?mh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Tl.fromBufferAttribute(this,t),Tl.applyMatrix3(e),this.setXY(t,Tl.x,Tl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ud(e,this.array)}};var na=class extends It{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends It{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends It{constructor(e,t,n){super(new Float32Array(e),t,n)}},tx=new vn,Do=new I,xu=new I,Hn=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):tx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Do,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(xu)),this.expandByPoint(Do.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nx=0,ti=new Ge,_u=new Gt,Nr=new I,Jn=new vn,Uo=new vn,yn=new I,At=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(A0(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,t,n){return ti.makeTranslation(e,t,n),this.applyMatrix4(ti),this}scale(e,t,n){return ti.makeScale(e,t,n),this.applyMatrix4(ti),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(Jn.min,Uo.min),Jn.expandByPoint(yn),yn.addVectors(Jn.max,Uo.max),Jn.expandByPoint(yn)):(Jn.expandByPoint(Uo.min),Jn.expandByPoint(Uo.max))}Jn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)yn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(yn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)yn.fromBufferAttribute(a,c),l&&(Nr.fromBufferAttribute(e,c),yn.add(Nr)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new It(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new I,l[L]=new I;let h=new I,d=new I,u=new I,f=new ne,g=new ne,x=new ne,p=new I,m=new I;function v(L,P,D){c[L]=c[P]=c[D]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,P),x.fromBufferAttribute(r,D),d.sub(h),u.sub(h),g.sub(f),x.sub(f);let B=1/(g.x*x.y-x.x*g.y);isFinite(B)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(B),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(B),a[L].add(p),a[P].add(p),a[D].add(p),l[L].add(m),l[P].add(m),l[D].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,P=M.length;L<P;++L){let D=M[L],B=D.start,q=D.count;for(let C=B,O=B+q;C<O;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new I,b=new I,E=new I,_=new I;function S(L){E.fromBufferAttribute(s,L),_.copy(E);let P=a[L];y.copy(P),y.sub(E.multiplyScalar(E.dot(P))).normalize(),b.crossVectors(_,P);let B=b.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,B)}for(let L=0,P=n.count;L<P;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new It(u,h,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},js=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rd,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=rp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function rp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new I,bs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?mh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){$o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new It(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){$o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ud(e,this.data.array)}},yu=new I,ix=new I,sx=new et,di=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yu.subVectors(n,t).cross(ix.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(yu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sx.getNormalMatrix(e),s=this.coplanarPoint(yu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},rx=0,bn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Rs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qu,this.blendDst=Yu,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jl,this.stencilZFail=Jl,this.stencilZPass=Jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new di().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Qs=class extends bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dr,Fo=new I,Ur=new I,Fr=new I,kr=new ne,ko=new ne,Tm=new Ge,El=new I,Oo=new I,Al=new I,op=new ne,vu=new ne,ap=new ne,Zr=class extends Gt{constructor(e=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",Dr===void 0){Dr=new At;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new js(t,5);Dr.setIndex([0,1,2,0,2,3]),Dr.setAttribute("position",new bs(n,3,0,!1)),Dr.setAttribute("uv",new bs(n,2,3,!1))}this.geometry=Dr,this.material=e,this.center=new ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ur.setFromMatrixScale(this.matrixWorld),Tm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ur.multiplyScalar(-Fr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Rl(El.set(-.5,-.5,0),Fr,o,Ur,s,r),Rl(Oo.set(.5,-.5,0),Fr,o,Ur,s,r),Rl(Al.set(.5,.5,0),Fr,o,Ur,s,r),op.set(0,0),vu.set(1,0),ap.set(1,1);let a=e.ray.intersectTriangle(El,Oo,Al,!1,Fo);if(a===null&&(Rl(Oo.set(-.5,.5,0),Fr,o,Ur,s,r),vu.set(0,1),a=e.ray.intersectTriangle(El,Al,Oo,!1,Fo),a===null))return;let l=e.ray.origin.distanceTo(Fo);l<e.near||l>e.far||t.push({distance:l,point:Fo.clone(),uv:Xi.getInterpolation(Fo,El,Oo,Al,op,vu,ap,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Rl(i,e,t,n,s,r){kr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ko.x=r*kr.x-s*kr.y,ko.y=s*kr.x+r*kr.y):ko.copy(kr),i.copy(e),i.x+=ko.x,i.y+=ko.y,i.applyMatrix4(Tm)}var Vi=new I,Mu=new I,Cl=new I,Pl=new I,er=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Mu.copy(e).add(t).multiplyScalar(.5),Cl.copy(t).sub(e).normalize(),Pl.copy(this.origin).sub(Mu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Cl),a=Pl.dot(this.direction),l=-Pl.dot(Cl),c=Pl.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Mu).addScaledVector(Cl,u),f}intersectSphere(e,t){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,g=t.x-o.x,x=t.y-o.y,p=t.z-o.z,m=n.x-o.x,v=n.y-o.y,M=n.z-o.z,y=Math.abs(l),b=Math.abs(c),E=Math.abs(h),_,S,L,P,D,B,q,C,O,G,k,$;if(y>=b&&y>=E?(L=l,B=d,O=g,$=m,l>=0?(_=c,S=h,P=u,D=f,q=x,C=p,G=v,k=M):(_=h,S=c,P=f,D=u,q=p,C=x,G=M,k=v)):b>=E?(L=c,B=u,O=x,$=v,c>=0?(_=h,S=l,P=f,D=d,q=p,C=g,G=M,k=m):(_=l,S=h,P=d,D=f,q=g,C=p,G=m,k=M)):(L=h,B=f,O=p,$=M,h>=0?(_=l,S=c,P=d,D=u,q=g,C=x,G=m,k=v):(_=c,S=l,P=u,D=d,q=x,C=g,G=v,k=m)),L===0)return null;let Y=_/L,Z=S/L,se=1/L,we=P-Y*B,Le=D-Z*B,j=q-Y*O,Se=C-Z*O,Ce=G-Y*$,We=k-Z*$,Te=Ce*Se-We*j,Xe=we*We-Le*Ce,Ht=j*Le-Se*we;if(s){if(Te<0||Xe<0||Ht<0)return null}else if((Te<0||Xe<0||Ht<0)&&(Te>0||Xe>0||Ht>0))return null;let Ke=Te+Xe+Ht;if(Ke===0)return null;let ut=se*(Te*B+Xe*O+Ht*$);return(Ke>0?ut<0:ut>0)?null:this.at(ut/Ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lp=new Ge,Ws=new er,Il=new Hn,cp=new I,Ll=new I,Nl=new I,Dl=new I,Su=new I,Ul=new I,hp=new I,Fl=new I,Q=class extends Gt{constructor(e=new At,t=new rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ul.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Su.fromBufferAttribute(d,e),o?Ul.addScaledVector(Su,h):Ul.addScaledVector(Su.sub(t),h))}t.add(Ul)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(r),Ws.copy(e.ray).recast(e.near),!(Il.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Il,cp)===null||Ws.origin.distanceToSquared(cp)>(e.far-e.near)**2))&&(lp.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(lp),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,b=M;y<b;y+=3){let E=a.getX(y),_=a.getX(y+1),S=a.getX(y+2);s=kl(this,m,e,n,c,h,d,E,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);s=kl(this,o,e,n,c,h,d,v,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let p=u[g],m=o[p.materialIndex],v=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=v,b=M;y<b;y+=3){let E=y,_=y+1,S=y+2;s=kl(this,m,e,n,c,h,d,E,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let v=p,M=p+1,y=p+2;s=kl(this,o,e,n,c,h,d,v,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function ox(i,e,t,n,s,r,o,a){let l;if(e.side===hn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Li,a),l===null)return null;Fl.copy(a),Fl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fl);return c<t.near||c>t.far?null:{distance:c,point:Fl.clone(),object:i}}function kl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ll),i.getVertexPosition(l,Nl),i.getVertexPosition(c,Dl);let h=ox(i,e,t,n,Ll,Nl,Dl,hp);if(h){let d=new I;Xi.getBarycoord(hp,Ll,Nl,Dl,d),s&&(h.uv=Xi.getInterpolatedAttribute(s,a,l,c,d,new ne)),r&&(h.uv1=Xi.getInterpolatedAttribute(r,a,l,c,d,new ne)),o&&(h.normal=Xi.getInterpolatedAttribute(o,a,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new I,materialIndex:0};Xi.getNormal(Ll,Nl,Dl,u.normal),h.face=u,h.barycoord=d}return h}var Bo=new Lt,up=new Lt,dp=new Lt,ax=new Lt,fp=new Ge,Ol=new I,bu=new Hn,pp=new Ge,wu=new er,tr=class extends Q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Iu,this.bindMatrix=new Ge,this.bindMatrixInverse=new Ge,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ol),this.boundingBox.expandByPoint(Ol)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ol),this.boundingSphere.expandByPoint(Ol)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bu.copy(this.boundingSphere),bu.applyMatrix4(s),e.ray.intersectsSphere(bu)!==!1&&(pp.copy(s).invert(),wu.copy(e.ray).applyMatrix4(pp),!(this.boundingBox!==null&&wu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Lt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Iu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cm?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;up.fromBufferAttribute(s.attributes.skinIndex,e),dp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Bo.copy(t),t.set(0,0,0,0)):(Bo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Bo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=dp.getComponent(r);if(o!==0){let a=up.getComponent(r);fp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ax.copy(Bo).applyMatrix4(fp),o)}}return t.isVector4&&(t.w=Bo.w),t.applyMatrix4(this.bindMatrixInverse)}},Jr=class extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ws=class extends cn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Qt,h=Qt,d,u){super(null,o,a,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mp=new Ge,lx=new Ge,sa=class i{constructor(e=[],t=[]){this.uuid=xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ge)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ge;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:lx;mp.multiplyMatrices(a,t[r]),mp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ws(t,e,e,ri,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(ke("Skeleton: No bone found with UUID:",r),o=new Jr),this.bones.push(o),this.boneInverses.push(new Ge().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ki=class extends It{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new Ge,gp=new Ge,Bl=[],xp=new vn,cx=new Ge,zo=new Q,Ho=new Hn,ra=class extends Q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),xp.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(xp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),Ho.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(n),e.ray.intersectsSphere(Ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),gp.multiplyMatrices(n,Or),zo.matrixWorld=gp,zo.raycast(e,Bl);for(let o=0,a=Bl.length;o<a;o++){let l=Bl[o];l.instanceId=r,l.object=this,t.push(l)}Bl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ws(new Float32Array(s*this.count),s,this.count,po,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xs=new Hn,hx=new ne(.5,.5),zl=new I,Ts=class{constructor(e=new di,t=new di,n=new di,s=new di,r=new di,o=new di){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,f-h,m-g,b-v).normalize(),s[1].setComponents(c+o,f+h,m+g,b+v).normalize(),s[2].setComponents(c+a,f+d,m+x,b+M).normalize(),s[3].setComponents(c-a,f-d,m-x,b-M).normalize(),n)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,f-u,m-p,b-y).normalize();else if(s[4].setComponents(c-l,f-u,m-p,b-y).normalize(),t===ii)s[5].setComponents(c+l,f+u,m+p,b+y).normalize();else if(t===Wr)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=hx.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(zl.x=s.normal.x>0?e.max.x:e.min.x,zl.y=s.normal.y>0?e.max.y:e.min.y,zl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_p=new Ge,ac=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_p.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ts),n[s].setFromProjectionMatrix(_p,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ts),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Zi=class extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lc=new I,cc=new I,yp=new Ge,Go=new er,Hl=new Hn,Tu=new I,vp=new I,Ji=class extends Gt{constructor(e=new At,t=new Zi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)lc.fromBufferAttribute(t,s-1),cc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=lc.distanceTo(cc);e.setAttribute("lineDistance",new it(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(s),Hl.radius+=r,e.ray.intersectsSphere(Hl)===!1)return;yp.copy(s).invert(),Go.copy(e.ray).applyMatrix4(yp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){let m=h.getX(x),v=h.getX(x+1),M=Gl(this,e,Go,l,m,v,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(g-1),p=h.getX(f),m=Gl(this,e,Go,l,x,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=c){let m=Gl(this,e,Go,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Gl(this,e,Go,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(lc.fromBufferAttribute(a,s),cc.fromBufferAttribute(a,r),t.distanceSqToSegment(lc,cc,Tu,vp)>n)return;Tu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Tu);if(!(c<e.near||c>e.far))return{distance:c,point:vp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Mp=new I,Sp=new I,nr=class extends Ji{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mp.fromBufferAttribute(t,s),Sp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mp.distanceTo(Sp);e.setAttribute("lineDistance",new it(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oa=class extends Ji{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},$r=class extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bp=new Ge,Nu=new er,Vl=new Hn,Wl=new I,ir=class extends Gt{constructor(e=new At,t=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(s),Vl.radius+=r,e.ray.intersectsSphere(Vl)===!1)return;bp.copy(s).invert(),Nu.copy(e.ray).applyMatrix4(bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,x=f;g<x;g++){let p=c.getX(g);Wl.fromBufferAttribute(d,p),wp(Wl,p,l,s,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,x=f;g<x;g++)Wl.fromBufferAttribute(d,g),wp(Wl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wp(i,e,t,n,s,r,o){let a=Nu.distanceSqToPoint(i);if(a<t){let l=new I;Nu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var aa=class extends cn{constructor(e=[],t=hr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},la=class extends cn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $i=class extends cn{constructor(e,t,n=mi,s,r,o,a=Qt,l=Qt,c,h=Yi,d=1){if(h!==Yi&&h!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ca=class extends $i{constructor(e,t=mi,n=hr,s,r,o=Qt,a=Qt,l,c=Yi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pi=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2));function g(x,p,m,v,M,y,b,E,_,S,L){let P=y/_,D=b/S,B=y/2,q=b/2,C=E/2,O=_+1,G=S+1,k=0,$=0,Y=new I;for(let Z=0;Z<G;Z++){let se=Z*D-q;for(let we=0;we<O;we++){let Le=we*P-B;Y[x]=Le*v,Y[p]=se*M,Y[m]=C,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[p]=0,Y[m]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(we/_),d.push(1-Z/S),k+=1}}for(let Z=0;Z<S;Z++)for(let se=0;se<_;se++){let we=u+se+O*Z,Le=u+se+O*(Z+1),j=u+(se+1)+O*(Z+1),Se=u+(se+1)+O*Z;l.push(we,Le,Se),l.push(Le,j,Se),$+=6}a.addGroup(f,$,L),f+=$,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ua=class i extends At{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new I,h=new ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rt=class i extends At{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],p=n/2,m=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(f,2));function v(){let y=new I,b=new I,E=0,_=(t-e)/n;for(let S=0;S<=r;S++){let L=[],P=S/r,D=P*(t-e)+e;for(let B=0;B<=s;B++){let q=B/s,C=q*l+a,O=Math.sin(C),G=Math.cos(C);b.x=D*O,b.y=-P*n+p,b.z=D*G,d.push(b.x,b.y,b.z),y.set(O,_,G).normalize(),u.push(y.x,y.y,y.z),f.push(q,1-P),L.push(g++)}x.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let P=x[L][S],D=x[L+1][S],B=x[L+1][S+1],q=x[L][S+1];(e>0||L!==0)&&(h.push(P,D,q),E+=3),(t>0||L!==r-1)&&(h.push(D,B,q),E+=3)}c.addGroup(m,E,0),m+=E}function M(y){let b=g,E=new ne,_=new I,S=0,L=y===!0?e:t,P=y===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,p*P,0),u.push(0,P,0),f.push(.5,.5),g++;let D=g;for(let B=0;B<=s;B++){let C=B/s*l+a,O=Math.cos(C),G=Math.sin(C);_.x=L*G,_.y=p*P,_.z=L*O,d.push(_.x,_.y,_.z),u.push(0,P,0),E.x=O*.5+.5,E.y=G*.5*P+.5,f.push(E.x,E.y),g++}for(let B=0;B<s;B++){let q=b+B,C=D+B;y===!0?h.push(C,C+1,q):h.push(C+1,C,q),S+=3}c.addGroup(m,S,y===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bt=class i extends Rt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},da=class i extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new I,y=new I,b=new I;for(let E=0;E<t.length;E+=3)f(t[E+0],M),f(t[E+1],y),f(t[E+2],b),l(M,y,b,v)}function l(v,M,y,b){let E=b+1,_=[];for(let S=0;S<=E;S++){_[S]=[];let L=v.clone().lerp(y,S/E),P=M.clone().lerp(y,S/E),D=E-S;for(let B=0;B<=D;B++)B===0&&S===E?_[S][B]=L:_[S][B]=L.clone().lerp(P,B/D)}for(let S=0;S<E;S++)for(let L=0;L<2*(E-S)-1;L++){let P=Math.floor(L/2);L%2===0?(u(_[S][P+1]),u(_[S+1][P]),u(_[S][P])):(u(_[S][P+1]),u(_[S+1][P+1]),u(_[S+1][P]))}}function c(v){let M=new I;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new I;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=p(v)/2/Math.PI+.5,b=m(v)/Math.PI+.5;o.push(y,1-b)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],b=o[v+4],E=Math.max(M,y,b),_=Math.min(M,y,b);E>.9&&_<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,M){let y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let v=new I,M=new I,y=new I,b=new I,E=new ne,_=new ne,S=new ne;for(let L=0,P=0;L<r.length;L+=9,P+=6){v.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),E.set(o[P+0],o[P+1]),_.set(o[P+2],o[P+3]),S.set(o[P+4],o[P+5]),b.copy(v).add(M).add(y).divideScalar(3);let D=p(b);x(E,P+0,v,D),x(_,P+2,M,D),x(S,P+4,y,D)}}function x(v,M,y,b){b<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=b/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},jr=class i extends da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ne:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new Ge;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends $n{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hc=class extends Qr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Tp=new I,Ep=new I,Eu=new dd,Au=new dd,Ru=new dd,eo=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ep.subVectors(s[0],s[1]).add(s[0]),c=Ep);let d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Eu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,x,p),Au.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,x,p),Ru.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Eu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Au.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ru.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Eu.calc(l),Au.calc(l),Ru.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ap(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function ux(i,e){let t=1-i;return t*t*e}function dx(i,e){return 2*(1-i)*i*e}function fx(i,e){return i*i*e}function Yo(i,e,t,n){return ux(i,e)+dx(i,t)+fx(i,n)}function px(i,e){let t=1-i;return t*t*t*e}function mx(i,e){let t=1-i;return 3*t*t*i*e}function gx(i,e){return 3*(1-i)*i*i*e}function xx(i,e){return i*i*i*e}function Ko(i,e,t,n,s){return px(i,e)+mx(i,t)+gx(i,n)+xx(i,s)}var fa=class extends $n{constructor(e=new ne,t=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uc=class extends $n{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y),Ko(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pa=class extends $n{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dc=class extends $n{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends $n{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(e,s.x,r.x,o.x),Yo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends $n{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Yo(e,s.x,r.x,o.x),Yo(e,s.y,r.y,o.y),Yo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Ap(a,l.x,c.x,h.x,d.x),Ap(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},fc=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:eo,CubicBezierCurve:fa,CubicBezierCurve3:uc,EllipseCurve:Qr,LineCurve:pa,LineCurve3:dc,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ga,SplineCurve:xa}),pc=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_a=class extends pc{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pa(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ma(this.currentPoint.clone(),new ne(e,t),new ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new fa(this.currentPoint.clone(),new ne(e,t),new ne(n,s),new ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new xa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Qr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gn=class extends _a{constructor(e){super(e),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _a().fromJSON(s))}return this}};function _x(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Em(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=bx(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,d=l;for(let u=t;u<s;u+=t){let f=i[u],g=i[u+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return ya(r,o,t,a,l,c,0),o}function Em(i,e,t,n,s){let r;if(s===Dx(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Rp(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Rp(o/n|0,i[o],i[o+1],r);return r&&to(r,r.next)&&(Ma(r),r=r.next),r}function sr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(to(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Ma(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ya(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Rx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?vx(i,n,s,r):yx(i)){e.push(l.i,i.i,c.i),Ma(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Mx(sr(i),e),ya(i,e,t,n,s,r,2)):o===2&&Sx(i,e,t,n,s,r):ya(sr(i),e,t,n,s,r,1);break}}}function yx(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),u=Math.max(s,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Vo(s,a,r,l,o,c,g.x,g.y)&&Yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vx(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Yt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,u=o.y,f=Math.min(a,l,c),g=Math.min(h,d,u),x=Math.max(a,l,c),p=Math.max(h,d,u),m=Du(f,g,e,t,n),v=Du(x,p,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=m&&y&&y.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Vo(a,h,l,d,c,u,M.x,M.y)&&Yt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Vo(a,h,l,d,c,u,y.x,y.y)&&Yt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Vo(a,h,l,d,c,u,M.x,M.y)&&Yt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Vo(a,h,l,d,c,u,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Mx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!to(n,s)&&Rm(n,t,t.next,s)&&va(n,s)&&va(s,n)&&(e.push(n.i,t.i,s.i),Ma(t),Ma(t.next),t=i=s),t=t.next}while(t!==i);return sr(t)}function Sx(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ix(o,a)){let l=Cm(o,a);o=sr(o,o.next),l=sr(l,l.next),ya(o,e,t,n,s,r,0),ya(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function bx(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Em(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Px(c))}s.sort(wx);for(let r=0;r<s.length;r++)t=Tx(s[r],t);return t}function wx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Tx(i,e){let t=Ex(i,e);if(!t)return e;let n=Cm(t,i);return sr(n,n.next),sr(t,t.next)}function Ex(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(to(i,t))return t;do{if(to(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Am(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);va(t,i)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&Ax(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function Ax(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function Rx(i,e,t,n){let s=i;do s.z===0&&(s.z=Du(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cx(s)}function Cx(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Du(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Px(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Am(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Vo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Am(i,e,t,n,s,r,o,a)}function Ix(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Lx(i,e)&&(va(i,e)&&va(e,i)&&Nx(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||to(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function to(i,e){return i.x===e.x&&i.y===e.y}function Rm(i,e,t,n){let s=ql(Yt(i,e,t)),r=ql(Yt(i,e,n)),o=ql(Yt(t,n,i)),a=ql(Yt(t,n,e));return!!(s!==r&&o!==a||s===0&&Xl(i,t,e)||r===0&&Xl(i,n,e)||o===0&&Xl(t,i,n)||a===0&&Xl(t,e,n))}function Xl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ql(i){return i>0?1:i<0?-1:0}function Lx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Rm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function va(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function Nx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Cm(i,e){let t=Uu(i.i,i.x,i.y),n=Uu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Rp(i,e,t,n){let s=Uu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Uu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dx(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Fu=class{static triangulate(e,t,n=2){return _x(e,t,n)}},wi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cp(e),Pp(n,e);let o=e.length;t.forEach(Cp);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Pp(n,t[l]);let a=Fu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Cp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Pp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ai=class i extends At{constructor(e=new Gn([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Ux,M,y=!1,b,E,_,S;if(m){M=m.getSpacedPoints(h),y=!0,u=!1;let ae=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(h,ae),E=new I,_=new I,S=new I}u||(p=0,f=0,g=0,x=0);let L=a.extractPoints(c),P=L.shape,D=L.holes;if(!wi.isClockWise(P)){P=P.reverse();for(let ae=0,me=D.length;ae<me;ae++){let de=D[ae];wi.isClockWise(de)&&(D[ae]=de.reverse())}}function q(ae){let de=10000000000000001e-36,Pe=ae[0];for(let be=1;be<=ae.length;be++){let st=be%ae.length,ze=ae[st],mt=ze.x-Pe.x,gt=ze.y-Pe.y,wt=mt*mt+gt*gt,F=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(Pe.x),Math.abs(Pe.y)),tn=de*F*F;if(wt<=tn){ae.splice(st,1),be--;continue}Pe=ze}}q(P),D.forEach(q);let C=D.length,O=P;for(let ae=0;ae<C;ae++){let me=D[ae];P=P.concat(me)}function G(ae,me,de){return me||Ze("ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(me,de)}let k=P.length;function $(ae,me,de){let Pe,be,st,ze=ae.x-me.x,mt=ae.y-me.y,gt=de.x-ae.x,wt=de.y-ae.y,F=ze*ze+mt*mt,tn=ze*wt-mt*gt;if(Math.abs(tn)>Number.EPSILON){let ft=Math.sqrt(F),Ft=Math.sqrt(gt*gt+wt*wt),ye=me.x-mt/ft,$t=me.y+ze/ft,qe=de.x-wt/Ft,je=de.y+gt/Ft,R=((qe-ye)*wt-(je-$t)*gt)/(ze*wt-mt*gt);Pe=ye+ze*R-ae.x,be=$t+mt*R-ae.y;let w=Pe*Pe+be*be;if(w<=2)return new ne(Pe,be);st=Math.sqrt(w/2)}else{let ft=!1;ze>Number.EPSILON?gt>Number.EPSILON&&(ft=!0):ze<-Number.EPSILON?gt<-Number.EPSILON&&(ft=!0):Math.sign(mt)===Math.sign(wt)&&(ft=!0),ft?(Pe=-mt,be=ze,st=Math.sqrt(F)):(Pe=ze,be=mt,st=Math.sqrt(F/2))}return new ne(Pe/st,be/st)}let Y=[];for(let ae=0,me=O.length,de=me-1,Pe=ae+1;ae<me;ae++,de++,Pe++)de===me&&(de=0),Pe===me&&(Pe=0),Y[ae]=$(O[ae],O[de],O[Pe]);let Z=[],se,we=Y.concat();for(let ae=0,me=C;ae<me;ae++){let de=D[ae];se=[];for(let Pe=0,be=de.length,st=be-1,ze=Pe+1;Pe<be;Pe++,st++,ze++)st===be&&(st=0),ze===be&&(ze=0),se[Pe]=$(de[Pe],de[st],de[ze]);Z.push(se),we=we.concat(se)}let Le;if(p===0)Le=wi.triangulateShape(O,D);else{let ae=[],me=[];for(let de=0;de<p;de++){let Pe=de/p,be=f*Math.cos(Pe*Math.PI/2),st=g*Math.sin(Pe*Math.PI/2)+x;for(let ze=0,mt=O.length;ze<mt;ze++){let gt=G(O[ze],Y[ze],st);Xe(gt.x,gt.y,-be),Pe===0&&ae.push(gt)}for(let ze=0,mt=C;ze<mt;ze++){let gt=D[ze];se=Z[ze];let wt=[];for(let F=0,tn=gt.length;F<tn;F++){let ft=G(gt[F],se[F],st);Xe(ft.x,ft.y,-be),Pe===0&&wt.push(ft)}Pe===0&&me.push(wt)}}Le=wi.triangulateShape(ae,me)}let j=Le.length,Se=g+x;for(let ae=0;ae<k;ae++){let me=u?G(P[ae],we[ae],Se):P[ae];y?(_.copy(b.normals[0]).multiplyScalar(me.x),E.copy(b.binormals[0]).multiplyScalar(me.y),S.copy(M[0]).add(_).add(E),Xe(S.x,S.y,S.z)):Xe(me.x,me.y,0)}for(let ae=1;ae<=h;ae++)for(let me=0;me<k;me++){let de=u?G(P[me],we[me],Se):P[me];y?(_.copy(b.normals[ae]).multiplyScalar(de.x),E.copy(b.binormals[ae]).multiplyScalar(de.y),S.copy(M[ae]).add(_).add(E),Xe(S.x,S.y,S.z)):Xe(de.x,de.y,d/h*ae)}for(let ae=p-1;ae>=0;ae--){let me=ae/p,de=f*Math.cos(me*Math.PI/2),Pe=g*Math.sin(me*Math.PI/2)+x;for(let be=0,st=O.length;be<st;be++){let ze=G(O[be],Y[be],Pe);Xe(ze.x,ze.y,d+de)}for(let be=0,st=D.length;be<st;be++){let ze=D[be];se=Z[be];for(let mt=0,gt=ze.length;mt<gt;mt++){let wt=G(ze[mt],se[mt],Pe);y?Xe(wt.x,wt.y+M[h-1].y,M[h-1].x+de):Xe(wt.x,wt.y,d+de)}}}Ce(),We();function Ce(){let ae=s.length/3;if(u){let me=0,de=k*me;for(let Pe=0;Pe<j;Pe++){let be=Le[Pe];Ht(be[2]+de,be[1]+de,be[0]+de)}me=h+p*2,de=k*me;for(let Pe=0;Pe<j;Pe++){let be=Le[Pe];Ht(be[0]+de,be[1]+de,be[2]+de)}}else{for(let me=0;me<j;me++){let de=Le[me];Ht(de[2],de[1],de[0])}for(let me=0;me<j;me++){let de=Le[me];Ht(de[0]+k*h,de[1]+k*h,de[2]+k*h)}}n.addGroup(ae,s.length/3-ae,0)}function We(){let ae=s.length/3,me=0;Te(O,me),me+=O.length;for(let de=0,Pe=D.length;de<Pe;de++){let be=D[de];Te(be,me),me+=be.length}n.addGroup(ae,s.length/3-ae,1)}function Te(ae,me){let de=ae.length;for(;--de>=0;){let Pe=de,be=de-1;be<0&&(be=ae.length-1);for(let st=0,ze=h+p*2;st<ze;st++){let mt=k*st,gt=k*(st+1),wt=me+Pe+mt,F=me+be+mt,tn=me+be+gt,ft=me+Pe+gt;Ke(wt,F,tn,ft)}}}function Xe(ae,me,de){l.push(ae),l.push(me),l.push(de)}function Ht(ae,me,de){ut(ae),ut(me),ut(de);let Pe=s.length/3,be=v.generateTopUV(n,s,Pe-3,Pe-2,Pe-1);pt(be[0]),pt(be[1]),pt(be[2])}function Ke(ae,me,de,Pe){ut(ae),ut(me),ut(Pe),ut(me),ut(de),ut(Pe);let be=s.length/3,st=v.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);pt(st[0]),pt(st[1]),pt(st[3]),pt(st[1]),pt(st[2]),pt(st[3])}function ut(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function pt(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Fx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fc[s.type]().fromJSON(s)),new i(n,e.options)}},Ux={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ne(r,o),new ne(a,l),new ne(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ne(o,1-l),new ne(c,1-d),new ne(u,1-g),new ne(x,1-m)]:[new ne(a,1-l),new ne(h,1-d),new ne(f,1-g),new ne(p,1-m)]}};function Fx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Sa=class i extends da{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ba=class i extends At{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new I,u=new ne,f=new I,g=new I,x=new I,p=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=t;v++){let M=n+v*h*s,y=Math.sin(M),b=Math.cos(M);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*y,d.y=e[E].y,d.z=e[E].x*b,o.push(d.x,d.y,d.z),u.x=v/t,u.y=E/(e.length-1),a.push(u.x,u.y);let _=l[3*E+0]*y,S=l[3*E+1],L=l[3*E+0]*b;c.push(_,S,L)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let y=M+v*e.length,b=y,E=y+e.length,_=y+e.length+1,S=y+1;r.push(b,E,S),r.push(_,S,E)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ri=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=e/a,u=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){let v=m*u-o;for(let M=0;M<c;M++){let y=M*d-r;g.push(y,-v,0),x.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let M=v+c*m,y=v+c*(m+1),b=v+1+c*(m+1),E=v+1+c*m;f.push(M,y,E),f.push(y,b,E)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var no=class i extends At{constructor(e=new Gn([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(r,3)),this.setAttribute("uv",new it(o,2));function c(h){let d=s.length/3,u=h.extractPoints(t),f=u.shape,g=u.holes;wi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let v=g[p];wi.isClockWise(v)===!0&&(g[p]=v.reverse())}let x=wi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let v=g[p];f=f.concat(v)}for(let p=0,m=f.length;p<m;p++){let v=f[p];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,m=x.length;p<m;p++){let v=x[p],M=v[0]+d,y=v[1]+d,b=v[2]+d;n.push(M,y,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return kx(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function kx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Vn=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new I,u=new I,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let v=[],M=m/n,y=o+M*a,b=e*Math.cos(y),E=Math.sqrt(e*e-b*b),_=0;m===0&&o===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let L=S/t,P=s+L*r;d.x=-E*Math.cos(P),d.y=b,d.z=E*Math.sin(P),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(L+_,1-M),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){let M=h[m][v+1],y=h[m][v],b=h[m+1][v],E=h[m+1][v+1];(m!==0||o>0)&&f.push(M,y,E),(m!==n-1||l<Math.PI)&&f.push(y,b,E)}this.setIndex(f),this.setAttribute("position",new it(g,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fn=class i extends At{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new I,f=new I,g=new I;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(v),f.y=(e+t*Math.cos(p))*Math.sin(v),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let m=(s+1)*x+p-1,v=(s+1)*(x-1)+p-1,M=(s+1)*(x-1)+p,y=(s+1)*x+p;l.push(m,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var wa=class i extends At{constructor(e=new ga(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new ne,h=new I,d=[],u=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(f,2));function x(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),v(),m()}function p(M){h=e.getPointAt(M/t,h);let y=o.normals[M],b=o.binormals[M];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,S=Math.sin(_),L=-Math.cos(_);l.x=L*y.x+S*b.x,l.y=L*y.y+S*b.y,l.z=L*y.z+S*b.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let b=(s+1)*(M-1)+(y-1),E=(s+1)*M+(y-1),_=(s+1)*M+y,S=(s+1)*(M-1)+y;g.push(b,E,S),g.push(E,_,S)}}function v(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new fc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ip(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ip(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=fr(i[t]);for(let s in n)e[s]=n[s]}return e}function Ip(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ox(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var os={clone:fr,merge:In},Bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bx,this.fragmentShader=zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=Ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new le().setHex(s.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},io=class extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rr=class extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kn=class extends rr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var so=class extends bn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new le(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ci=class extends bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=Ec,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mc=class extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Hx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Lp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Gx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xc=class extends Pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qs,endingEnd:qs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ys:r=e,a=2*t-n;break;case Zo:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ys:o=e,l=2*n-t;break;case Zo:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,v=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-f)*p+(1.5+f)*x+.5*g,y=f*p-f*x;for(let b=0;b!==a;++b)r[b]=m*o[h+b]+v*o[c+b]+M*o[l+b]+y*o[d+b];return r}},Ta=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*d+o[l+u]*h;return r}},_c=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yc=class extends Pi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),x=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*g;return r}let u=a*2,f=e-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],m=f*u+g*2,v=d[m],M=d[m+1],y=e*u+g*2,b=h[y],E=h[y+1],_=Wx(n,t,v,b,s);r[g]=Pm(_,x,M,E,p)}return r}};function Pm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Vx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Wx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Pm(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Vx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vs(t,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vs(e.times,Array),values:vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Wo(e.settings)&&(n.settings={inTangents:vs(e.settings.inTangents,Array),outTangents:vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case Js:t=this.InterpolantFactoryMethodLinear;break;case Zl:t=this.InterpolantFactoryMethodSmooth;break;case Lu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Js;case this.InterpolantFactoryMethodSmooth:return Zl;case this.InterpolantFactoryMethodBezier:return Lu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Wo(this.settings)&&(Np(this.settings.inTangents,e),Np(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Wo(this.settings)&&(Dp(this.settings.inTangents,e),Dp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&R0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[u+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Np(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Dp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Js;var ji=class extends Wn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Zs;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Ea.prototype.ValueTypeName="color";var Qi=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Qi.prototype.ValueTypeName="number";var vc=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},es=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}};es.prototype.ValueTypeName="quaternion";es.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Wn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Zs;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Es.prototype.ValueTypeName="vector";var or=class{constructor(e="",t=-1,n=[],s=ph){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(qx(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Hx(l);l=Lp(l,1,h),c=Lp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Qi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Xx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qi;case"vector":case"vector2":case"vector3":case"vector4":return Es;case"color":return Ea;case"quaternion":return es;case"bool":case"boolean":return ji;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function qx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Xx(i.type);if(i.times===void 0){let n=[],s=[];Gx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Wo(i.settings)&&(t.settings={inTangents:vs(i.settings.inTangents,Float32Array),outTangents:vs(i.settings.outTangents,Float32Array)}),t}var Ti={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Up(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Up(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Up(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Mc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Im=new Mc,Ii=class{constructor(e){this.manager=e!==void 0?e:Im,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ii.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},ku=class extends Error{constructor(e,t){super(e),this.response=t}},ro=class extends Ii{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ti.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Wi[e]!==void 0){Wi[e].push({onLoad:t,onProgress:n,onError:s});return}Wi[e]=[],Wi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Wi[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0,x=0,p=new ReadableStream({start(m){v();function v(){d.read().then(({done:M,value:y})=>{if(M)m.close();else{x+=y.byteLength;let b=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,_=h.length;E<_;E++){let S=h[E];S.onProgress&&S.onProgress(b)}m.enqueue(y),v()}},M=>{m.error(M)})}}});return new Response(p)}else throw new ku(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ti.add(`file:${e}`,c);let h=Wi[e];delete Wi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Wi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Wi[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Br=new WeakMap,Sc=class extends Ii{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ti.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Br.get(o);d===void 0&&(d=[],Br.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Xr("img");function l(){h(),t&&t(this);let d=Br.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Br.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Ti.remove(`image:${e}`);let u=Br.get(this)||[];for(let f=0;f<u.length;f++){let g=u[f];g.onError&&g.onError(d)}Br.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ti.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var ar=class extends Ii{constructor(e){super(e)}load(e,t,n,s){let r=new cn,o=new Sc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},lr=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Aa=class extends lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Cu=new Ge,Fp=new I,kp=new I,oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Fp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fp),kp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Wr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yl=new I,Kl=new ln,bi=new I,Ra=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yl,Kl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,Kl,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Yl,Kl,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,Kl,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ys=new I,Op=new ne,Bp=new ne,an=class extends Ra{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,Op,Bp),t.subVectors(Bp,Op)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ou=class extends oo{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=$s*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ca=class extends lr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ou}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Bu=class extends oo{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},Pa=class extends lr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ns=class extends Ra{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zu=class extends oo{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new zu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var is=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Pu=new WeakMap,Ia=class extends Ii{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ti.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{Pu.has(o)===!0?(s&&s(Pu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ti.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Pu.set(l,c),Ti.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ti.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var zr=-90,Hr=1,ao=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(zr,Hr,e,t);s.layers=this.layers,this.add(s);let r=new an(zr,Hr,e,t);r.layers=this.layers,this.add(r);let o=new an(zr,Hr,e,t);o.layers=this.layers,this.add(o);let a=new an(zr,Hr,e,t);a.layers=this.layers,this.add(a);let l=new an(zr,Hr,e,t);l.layers=this.layers,this.add(l);let c=new an(zr,Hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},bc=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},La=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Yx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Yx(){this._document.hidden===!1&&this.reset()}var wc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){ln.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;ln.multiplyQuaternionsFlat(e,o,e,t,e,n),ln.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},pd="\\[\\]\\.:\\/",Kx=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",Zx="[^"+pd.replace("\\.","")+"]",Jx=/((?:WC+[\/:])*)/.source.replace("WC",md),$x=/(WCOD+)?/.source.replace("WCOD",Zx),jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),Qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),e_=new RegExp("^"+Jx+$x+jx+Qx+"$"),t_=["material","materials","bones","map"],Hu=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kx,"")}static parseTrackName(e){let t=e_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);t_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Hu;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:qs,endingEnd:qs};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=fh,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case um:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case ph:default:for(let h=0,d=l.length;h!==d;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===hm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===dh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Ys,s.endingEnd=Ys):(e?s.endingStart=this.zeroSlopeAtStart?Ys:qs:s.endingStart=Zo,t?s.endingEnd=this.zeroSlopeAtEnd?Ys:qs:s.endingEnd=Zo)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},n_=new Float32Array(1),lo=class extends fi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let d=0;d!==r;++d){let u=s[d],f=u.name,g=h[f];if(g!==void 0)++g.referenceCount,o[d]=g;else{if(g=o[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}let x=t&&t._propertyBindings[d].binding.parsedPath;g=new wc(Ut.create(n,f,x),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),o[d]=g}a[d].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let d=a.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ta(new Float32Array(2),new Float32Array(2),1,n_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?or.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ph),l!==void 0){let d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Tc(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?or.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Gu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function gd(i,e,t,n){let s=i_(n);switch(t){case Qu:return i*e;case po:return i*e/s.components*s.byteLength;case Nc:return i*e/s.components*s.byteLength;case Cs:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case ed:return i*e*3/s.components*s.byteLength;case ri:return i*e*4/s.components*s.byteLength;case Uc:return i*e*4/s.components*s.byteLength;case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:case Bc:return Math.max(i,16)*Math.max(e,8)/4;case Fc:case Oc:return Math.max(i,8)*Math.max(e,8)/2;case zc:case Hc:case Vc:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gc:case Xa:case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oh:case ah:case lh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ch:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qa:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i_(i){switch(i){case Xn:case Zu:return{byteLength:1,components:1};case fo:case Ju:case un:return{byteLength:2,components:1};case Ic:case Lc:return{byteLength:2,components:4};case mi:case Pc:case jn:return{byteLength:4,components:1};case $u:case ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Qm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function r_(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var o_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a_=`#ifdef USE_ALPHAHASH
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
#endif`,l_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d_=`#ifdef USE_AOMAP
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
#endif`,f_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p_=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,m_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,__=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y_=`#ifdef USE_IRIDESCENCE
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
#endif`,v_=`#ifdef USE_BUMPMAP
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
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,C_=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,P_=`vec3 transformedNormal = objectNormal;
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
#endif`,I_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U_="gl_FragColor = linearToOutputTexel( gl_FragColor );",F_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,O_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,G_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q_=`#ifdef USE_GRADIENTMAP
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
}`,Y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J_=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,$_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,j_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ny=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,iy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,sy=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ry=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,oy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ay=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ly=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,my=`#if defined( USE_POINTS_UV )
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
#endif`,gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_y=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yy=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,My=`#ifdef USE_MORPHTARGETS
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
#endif`,Sy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,wy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ry=`#ifdef USE_NORMALMAP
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
#endif`,Cy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Py=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ny=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ky=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Oy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,By=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Gy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Wy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,Yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ky=`#ifdef USE_SKINNING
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
#endif`,Zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qy=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ev=`#ifdef USE_TRANSMISSION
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,nv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ov=`uniform sampler2D t2D;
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
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uv=`#include <common>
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
}`,dv=`#if DEPTH_PACKING == 3200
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
}`,fv=`#define DISTANCE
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
}`,pv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`uniform float scale;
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
}`,_v=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,vv=`uniform vec3 diffuse;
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
}`,Mv=`#define LAMBERT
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
}`,Sv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,bv=`#define MATCAP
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
}`,wv=`#define MATCAP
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
}`,Tv=`#define NORMAL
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
}`,Ev=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Av=`#define PHONG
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
}`,Rv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Cv=`#define STANDARD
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
}`,Pv=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Iv=`#define TOON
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
}`,Lv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Nv=`uniform float size;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Uv=`#include <common>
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
}`,Fv=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,kv=`uniform float rotation;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:o_,alphahash_pars_fragment:a_,alphamap_fragment:l_,alphamap_pars_fragment:c_,alphatest_fragment:h_,alphatest_pars_fragment:u_,aomap_fragment:d_,aomap_pars_fragment:f_,batching_pars_vertex:p_,batching_vertex:m_,begin_vertex:g_,beginnormal_vertex:x_,bsdfs:__,iridescence_fragment:y_,bumpmap_pars_fragment:v_,clipping_planes_fragment:M_,clipping_planes_pars_fragment:S_,clipping_planes_pars_vertex:b_,clipping_planes_vertex:w_,color_fragment:T_,color_pars_fragment:E_,color_pars_vertex:A_,color_vertex:R_,common:C_,defaultnormal_vertex:P_,displacementmap_pars_vertex:I_,displacementmap_vertex:L_,emissivemap_fragment:N_,emissivemap_pars_fragment:D_,colorspace_fragment:U_,colorspace_pars_fragment:F_,envmap_fragment:k_,envmap_common_pars_fragment:O_,envmap_pars_fragment:B_,envmap_pars_vertex:z_,envmap_physical_pars_fragment:$_,envmap_vertex:H_,fog_vertex:G_,fog_pars_vertex:V_,fog_fragment:W_,fog_pars_fragment:X_,gradientmap_pars_fragment:q_,lightmap_pars_fragment:Y_,lights_lambert_fragment:K_,lights_lambert_pars_fragment:Z_,lights_pars_begin:J_,lights_toon_fragment:j_,lights_toon_pars_fragment:Q_,lights_phong_fragment:ey,lights_phong_pars_fragment:ty,lights_physical_fragment:ny,lights_physical_pars_fragment:iy,lights_fragment_begin:sy,lights_fragment_maps:ry,lights_fragment_end:oy,lightprobes_pars_fragment:ay,logdepthbuf_fragment:ly,logdepthbuf_pars_fragment:cy,logdepthbuf_pars_vertex:hy,logdepthbuf_vertex:uy,map_fragment:dy,map_pars_fragment:fy,map_particle_fragment:py,map_particle_pars_fragment:my,metalnessmap_fragment:gy,metalnessmap_pars_fragment:xy,morphinstance_vertex:_y,morphcolor_vertex:yy,morphnormal_vertex:vy,morphtarget_pars_vertex:My,morphtarget_vertex:Sy,normal_fragment_begin:by,normal_fragment_maps:wy,normal_pars_fragment:Ty,normal_pars_vertex:Ey,normal_vertex:Ay,normalmap_pars_fragment:Ry,clearcoat_normal_fragment_begin:Cy,clearcoat_normal_fragment_maps:Py,clearcoat_pars_fragment:Iy,iridescence_pars_fragment:Ly,opaque_fragment:Ny,packing:Dy,premultiplied_alpha_fragment:Uy,project_vertex:Fy,dithering_fragment:ky,dithering_pars_fragment:Oy,roughnessmap_fragment:By,roughnessmap_pars_fragment:zy,shadowmap_pars_fragment:Hy,shadowmap_pars_vertex:Gy,shadowmap_vertex:Vy,shadowmask_pars_fragment:Wy,skinbase_vertex:Xy,skinning_pars_vertex:qy,skinning_vertex:Yy,skinnormal_vertex:Ky,specularmap_fragment:Zy,specularmap_pars_fragment:Jy,tonemapping_fragment:$y,tonemapping_pars_fragment:jy,transmission_fragment:Qy,transmission_pars_fragment:ev,uv_pars_fragment:tv,uv_pars_vertex:nv,uv_vertex:iv,worldpos_vertex:sv,background_vert:rv,background_frag:ov,backgroundCube_vert:av,backgroundCube_frag:lv,cube_vert:cv,cube_frag:hv,depth_vert:uv,depth_frag:dv,distance_vert:fv,distance_frag:pv,equirect_vert:mv,equirect_frag:gv,linedashed_vert:xv,linedashed_frag:_v,meshbasic_vert:yv,meshbasic_frag:vv,meshlambert_vert:Mv,meshlambert_frag:Sv,meshmatcap_vert:bv,meshmatcap_frag:wv,meshnormal_vert:Tv,meshnormal_frag:Ev,meshphong_vert:Av,meshphong_frag:Rv,meshphysical_vert:Cv,meshphysical_frag:Pv,meshtoon_vert:Iv,meshtoon_frag:Lv,points_vert:Nv,points_frag:Dv,shadow_vert:Uv,shadow_frag:Fv,sprite_vert:kv,sprite_frag:Ov},Ae={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Di={basic:{uniforms:In([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:In([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:In([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:In([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:In([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new le(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:In([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:In([Ae.points,Ae.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:In([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:In([Ae.common,Ae.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:In([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:In([Ae.sprite,Ae.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:In([Ae.common,Ae.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:In([Ae.lights,Ae.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Di.physical={uniforms:In([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var xh={r:0,b:0,g:0},Bv=new Ge,eg=new et;eg.set(-1,0,0,0,1,0,0,0,1);function zv(i,e,t,n,s,r){let o=new le(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function g(v){let M=!1,y=f(v);y===null?p(o,a):y&&y.isColor&&(p(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,M){let y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new Q(new pi(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:fr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(eg),c.material.toneMapped=at.getTransfer(y.colorSpace)!==Tt,(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Q(new Ri(2,2),new yt({name:"BackgroundMaterial",uniforms:fr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=at.getTransfer(y.colorSpace)!==Tt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,M){v.getRGB(xh,fd(i)),t.buffers.color.setClear(xh.r,xh.g,xh.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,p(o,a)},render:g,addToRenderList:x,dispose:m}}function Hv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(D,B,q,C,O){let G=!1,k=d(D,C,q,B);r!==k&&(r=k,c(r.object)),G=f(D,C,q,O),G&&g(D,C,q,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(D,B,q,C),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,B,q,C){let O=C.wireframe===!0,G=n[B.id];G===void 0&&(G={},n[B.id]=G);let k=D.isInstancedMesh===!0?D.id:0,$=G[k];$===void 0&&($={},G[k]=$);let Y=$[q.id];Y===void 0&&(Y={},$[q.id]=Y);let Z=Y[O];return Z===void 0&&(Z=u(l()),Y[O]=Z),Z}function u(D){let B=[],q=[],C=[];for(let O=0;O<t;O++)B[O]=0,q[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:q,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,B,q,C){let O=r.attributes,G=B.attributes,k=0,$=q.getAttributes();for(let Y in $)if($[Y].location>=0){let se=O[Y],we=G[Y];if(we===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(we=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(we=D.instanceColor)),se===void 0||se.attribute!==we||we&&se.data!==we.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function g(D,B,q,C){let O={},G=B.attributes,k=0,$=q.getAttributes();for(let Y in $)if($[Y].location>=0){let se=G[Y];se===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(se=D.instanceColor));let we={};we.attribute=se,se&&se.data&&(we.data=se.data),O[Y]=we,k++}r.attributes=O,r.attributesNum=k,r.index=C}function x(){let D=r.newAttributes;for(let B=0,q=D.length;B<q;B++)D[B]=0}function p(D){m(D,0)}function m(D,B){let q=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;q[D]=1,C[D]===0&&(i.enableVertexAttribArray(D),C[D]=1),O[D]!==B&&(i.vertexAttribDivisor(D,B),O[D]=B)}function v(){let D=r.newAttributes,B=r.enabledAttributes;for(let q=0,C=B.length;q<C;q++)B[q]!==D[q]&&(i.disableVertexAttribArray(q),B[q]=0)}function M(D,B,q,C,O,G,k){k===!0?i.vertexAttribIPointer(D,B,q,O,G):i.vertexAttribPointer(D,B,q,C,O,G)}function y(D,B,q,C){x();let O=C.attributes,G=q.getAttributes(),k=B.defaultAttributeValues;for(let $ in G){let Y=G[$];if(Y.location>=0){let Z=O[$];if(Z===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let se=Z.normalized,we=Z.itemSize,Le=e.get(Z);if(Le===void 0)continue;let j=Le.buffer,Se=Le.type,Ce=Le.bytesPerElement,We=Se===i.INT||Se===i.UNSIGNED_INT||Z.gpuType===Pc;if(Z.isInterleavedBufferAttribute){let Te=Z.data,Xe=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,Ht=Z.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Ke=0;Ke<Y.locationSize;Ke++)m(Y.location+Ke,Te.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Ke=0;Ke<Y.locationSize;Ke++)p(Y.location+Ke);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ke=0;Ke<Y.locationSize;Ke++)M(Y.location+Ke,we/Y.locationSize,Se,se,Xe*Ce,(Ht+we/Y.locationSize*Ke)*Ce,We)}else{if(Z.isInstancedBufferAttribute){for(let Te=0;Te<Y.locationSize;Te++)m(Y.location+Te,Z.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Te=0;Te<Y.locationSize;Te++)p(Y.location+Te);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Te=0;Te<Y.locationSize;Te++)M(Y.location+Te,we/Y.locationSize,Se,se,we*Ce,we/Y.locationSize*Te*Ce,We)}}else if(k!==void 0){let se=k[$];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(Y.location,se);break;case 3:i.vertexAttrib3fv(Y.location,se);break;case 4:i.vertexAttrib4fv(Y.location,se);break;default:i.vertexAttrib1fv(Y.location,se)}}}}v()}function b(){L();for(let D in n){let B=n[D];for(let q in B){let C=B[q];for(let O in C){let G=C[O];for(let k in G)h(G[k].object),delete G[k];delete C[O]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let B=n[D.id];for(let q in B){let C=B[q];for(let O in C){let G=C[O];for(let k in G)h(G[k].object),delete G[k];delete C[O]}}delete n[D.id]}function _(D){for(let B in n){let q=n[B];for(let C in q){let O=q[C];if(O[D.id]===void 0)continue;let G=O[D.id];for(let k in G)h(G[k].object),delete G[k];delete O[D.id]}}}function S(D){for(let B in n){let q=n[B],C=D.isInstancedMesh===!0?D.id:0,O=q[C];if(O!==void 0){for(let G in O){let k=O[G];for(let $ in k)h(k[$].object),delete k[$];delete O[G]}delete q[C],Object.keys(q).length===0&&delete n[B]}}}function L(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function Gv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Vv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ri&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===un&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Xn&&_!==jn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:E}}function Wv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new di,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let v=r?0:n,M=v*4,y=m.clippingState||null;l.value=y,y=h(g,u,M,f);for(let b=0;b!==M;++b)y[b]=t[b];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,y=f;M!==x;++M,y+=4)o.copy(d[M]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Ja=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new aa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:ss});r.uniforms.tEquirect.value=t;let o=new Q(s,r),a=t.minFilter;return t.minFilter===On&&(t.minFilter=Kt),new ao(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Lm=256,Xv=3,qv=20,tg=256,ng=16,Yv=3,Kv=new I,Zv=new le,yh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ao(1,10,null),this._boxMesh=new Q(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Kv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Zv));let p=new ao(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lm,cd(e))}_fromTexture(e,t){e.mapping===hr||e.mapping===ho?this._setSize(e.image.length===0?Lm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Nm(e,!1,!1),n=Math.log2(e)-Xv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===hr||e.mapping===ho?(this._cubemapMaterial===null&&(this._cubemapMaterial=Um()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jv(),this._integrationMaterial=$v());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ng);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Yv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(tg*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=jv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Nm(i,e,t){return new Ja(i,{minFilter:On,generateMipmaps:e,type:un,colorSpace:Un,depthBuffer:t})}function $a(i,e,t){return new yt({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:hn,blending:ss,depthTest:!1,depthWrite:!1})}function Jv(){return $a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $v(){return $a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ng}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jv(){return $a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Dm(){return $a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Um(){return $a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ac||f===Rc)if(e.has(u)){let g=e.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Ja(g.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Ac||f===Rc,x=f===hr||f===ho;if(g||x){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new yh(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let v=u.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new yh(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===Ac?u.mapping=hr:f===Rc&&(u.mapping=ho),u}function l(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function eM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ks("WebGLRenderer: "+n+" extension not supported."),s}}}function tM(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(g){let x=g.attributes;for(let p in x)e.update(x[p],i.ARRAY_BUFFER)}function d(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let v=x!==null?x.array.length:p.array.length/3-1,M=p.count>=65535?ia:na,y=new M(Math.ceil(v/3)*6,1),b=y.array;if(x!==null){let _=x.array;m=x.version;for(let S=0,L=0;S<v;S+=3){let P=_[S+0],D=_[S+1],B=_[S+2];b[L++]=P,b[L++]=D,b[L++]=D,b[L++]=B,b[L++]=B,b[L++]=P}}else{m=p.version;for(let _=0,S=0;_<v;_+=3){let L=_+0,P=_+1,D=_+2;b[S++]=L,b[S++]=P,b[S++]=P,b[S++]=D,b[S++]=D,b[S++]=L}}y.version=m;let E=r.get(g);E&&e.remove(E),r.set(g,y)}function u(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function nM(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*o,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sM(i,e,t){let n=new WeakMap,s=new Lt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let L=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*b*4*d),_=new jo(E,y,b,d);_.type=jn,_.needsUpdate=!0;let S=M*4;for(let P=0;P<d;P++){let D=p[P],B=m[P],q=v[P],C=y*b*4*P;for(let O=0;O<D.count;O++){let G=O*S;f===!0&&(s.fromBufferAttribute(D,O),E[C+G+0]=s.x,E[C+G+1]=s.y,E[C+G+2]=s.z,E[C+G+3]=0),g===!0&&(s.fromBufferAttribute(B,O),E[C+G+4]=s.x,E[C+G+5]=s.y,E[C+G+6]=s.z,E[C+G+7]=0),x===!0&&(s.fromBufferAttribute(q,O),E[C+G+8]=s.x,E[C+G+9]=s.y,E[C+G+10]=s.z,E[C+G+11]=q.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new ne(y,b)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function rM(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var oM={[Da]:"LINEAR_TONE_MAPPING",[Ua]:"REINHARD_TONE_MAPPING",[Fa]:"CINEON_TONE_MAPPING",[ka]:"ACES_FILMIC_TONE_MAPPING",[Ba]:"AGX_TONE_MAPPING",[za]:"NEUTRAL_TONE_MAPPING",[Oa]:"CUSTOM_TONE_MAPPING"};function aM(i,e,t,n,s,r){let o=new en(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new At;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let d=new io({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Q(h,d),f=new ns(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,v=null,M=[],y=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),l!==null&&l.setSize(b,E);for(let _=0;_<M.length;_++){let S=M[_];S.setSize&&S.setSize(b,E)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let E=o.width,_=o.height;M.length>0&&a===null&&(a=new en(E,_,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new en(E,_,{type:un,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(L=>L.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new $i(E,_),r===!0&&(c.format=rs,c.type=dr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let L=0;L<M.length;L++){let P=M[L];P.setSize&&P.setSize(E,_),S&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,E){if(p||b.toneMapping===si&&M.length===0)return!1;if(v=E,E!==null){let _=E.width,S=E.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return y===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=si,!0},this.hasRenderPass=function(){return y},this.end=function(b,E){b.toneMapping=m,p=!0;let _=o,S=a;for(let L=0;L<M.length;L++){let P=M[L];P.enabled!==!1&&(P.render(b,S,_,E),P.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,d.defines={},at.getTransfer(g)===Tt&&(d.defines.SRGB_TRANSFER="");let L=oM[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(v),b.render(u,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var ig=new cn,sg=new $i(1,1),rg=new ca(1),og=new jo,ag=new oc,lg=new aa,Fm=[],km=[],Om=new Float32Array(16),Bm=new Float32Array(9),zm=new Float32Array(4);function _o(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Fm[s];if(r===void 0&&(r=new Float32Array(s),Fm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mh(i,e){let t=km[e];t===void 0&&(t=new Int32Array(e),km[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function uM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function dM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;zm.set(n),i.uniformMatrix2fv(this.addr,!1,zm),fn(t,n)}}function fM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;Bm.set(n),i.uniformMatrix3fv(this.addr,!1,Bm),fn(t,n)}}function pM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;Om.set(n),i.uniformMatrix4fv(this.addr,!1,Om),fn(t,n)}}function mM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function xM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function _M(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function yM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function MM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function SM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function Sh(i){return i.version===0&&(i.compareFunction=sd,i.needsUpdate=!0),i}function bM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sh(sg):r=ig,t.setTexture2D(e||r,s)}function wM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ag,s)}function TM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sh(rg):r=lg,t.setTextureCube(e||r,s)}function EM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||og,s)}function AM(i){switch(i){case 5126:return lM;case 35664:return cM;case 35665:return hM;case 35666:return uM;case 35674:return dM;case 35675:return fM;case 35676:return pM;case 5124:case 35670:return mM;case 35667:case 35671:return gM;case 35668:case 35672:return xM;case 35669:case 35673:return _M;case 5125:return yM;case 36294:return vM;case 36295:return MM;case 36296:return SM;case 35678:case 36198:case 36298:case 36306:case 35682:return bM;case 35679:case 36299:case 36307:return wM;case 35680:case 36300:case 36308:case 36293:return TM;case 36289:case 36303:case 36311:case 36292:return EM}}function RM(i,e){i.uniform1fv(this.addr,e)}function CM(i,e){let t=_o(e,this.size,2);i.uniform2fv(this.addr,t)}function PM(i,e){let t=_o(e,this.size,3);i.uniform3fv(this.addr,t)}function IM(i,e){let t=_o(e,this.size,4);i.uniform4fv(this.addr,t)}function LM(i,e){let t=_o(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function NM(i,e){let t=_o(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function DM(i,e){let t=_o(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function UM(i,e){i.uniform1iv(this.addr,e)}function FM(i,e){i.uniform2iv(this.addr,e)}function kM(i,e){i.uniform3iv(this.addr,e)}function OM(i,e){i.uniform4iv(this.addr,e)}function BM(i,e){i.uniform1uiv(this.addr,e)}function zM(i,e){i.uniform2uiv(this.addr,e)}function HM(i,e){i.uniform3uiv(this.addr,e)}function GM(i,e){i.uniform4uiv(this.addr,e)}function VM(i,e,t){let n=this.cache,s=e.length,r=Mh(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Sh(sg):o=ig;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function WM(i,e,t){let n=this.cache,s=e.length,r=Mh(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ag,r[o])}function XM(i,e,t){let n=this.cache,s=e.length,r=Mh(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Sh(rg):o=lg;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function qM(i,e,t){let n=this.cache,s=e.length,r=Mh(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||og,r[o])}function YM(i){switch(i){case 5126:return RM;case 35664:return CM;case 35665:return PM;case 35666:return IM;case 35674:return LM;case 35675:return NM;case 35676:return DM;case 5124:case 35670:return UM;case 35667:case 35671:return FM;case 35668:case 35672:return kM;case 35669:case 35673:return OM;case 5125:return BM;case 36294:return zM;case 36295:return HM;case 36296:return GM;case 35678:case 36198:case 36298:case 36306:case 35682:return VM;case 35679:case 36299:case 36307:return WM;case 35680:case 36300:case 36308:case 36293:return XM;case 36289:case 36303:case 36311:case 36292:return qM}}var yd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=AM(t.type)}},vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=YM(t.type)}},Md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},xd=/(\w+)(\])?(\[|\.)?/g;function Hm(i,e){i.seq.push(e),i.map[e.id]=e}function KM(i,e,t){let n=i.name,s=n.length;for(xd.lastIndex=0;;){let r=xd.exec(n),o=xd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hm(t,c===void 0?new yd(a,i,e):new vd(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Md(a),Hm(t,d)),t=d}}}var xo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);KM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Gm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ZM=37297,JM=0;function $M(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Vm=new et;function jM(i){at._getMatrix(Vm,at.workingColorSpace,i);let e=`mat3( ${Vm.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Jo:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+$M(i.getShaderSource(e),a)}else return r}function QM(i,e){let t=jM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var e1={[Da]:"Linear",[Ua]:"Reinhard",[Fa]:"Cineon",[ka]:"ACESFilmic",[Ba]:"AgX",[za]:"Neutral",[Oa]:"Custom"};function t1(i,e){let t=e1[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _h=new I;function n1(){at.getLuminanceCoefficients(_h);let i=_h.x.toFixed(4),e=_h.y.toFixed(4),t=_h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function s1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Za(i){return i!==""}function Xm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sd(i){return i.replace(o1,a1)}function a1(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sd(t)}var l1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ym(i){return i.replace(l1,c1)}function c1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Km(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var h1={[Na]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};function u1(i){return h1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var d1={[ho]:"ENVMAP_MODE_REFRACTION"};function f1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":d1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p1={[Ec]:"ENVMAP_BLENDING_MULTIPLY",[am]:"ENVMAP_BLENDING_MIX",[lm]:"ENVMAP_BLENDING_ADD"};function m1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p1[i.combine]||"ENVMAP_BLENDING_NONE"}function g1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=u1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=f1(t),d=m1(t),u=i1(t),f=s1(r),g=s.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Za).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Za).join(`
`),p.length>0&&(p+=`
`)):(x=[Km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),p=[Km(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?ht.tonemapping_pars_fragment:"",t.toneMapping!==si?t1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,QM("linearToOutputTexel",t.outputColorSpace),n1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Za).join(`
`)),o=Sd(o),o=Xm(o,t),o=qm(o,t),a=Sd(a),a=Xm(a,t),a=qm(a,t),o=Ym(o),a=Ym(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=m+x+o,M=m+p+a,y=Gm(s,s.VERTEX_SHADER,v),b=Gm(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(P){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(y)||"",q=s.getShaderInfoLog(b)||"",C=D.trim(),O=B.trim(),G=q.trim(),k=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,b);else{let Y=Wm(s,y,"vertex"),Z=Wm(s,b,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+C+`
`+Y+`
`+Z)}else C!==""?ke("WebGLProgram: Program Info Log:",C):(O===""||G==="")&&($=!1);$&&(P.diagnostics={runnable:k,programLog:C,vertexShader:{log:O,prefix:x},fragmentShader:{log:G,prefix:p}})}s.deleteShader(y),s.deleteShader(b),_=new xo(s,g),S=r1(s,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,ZM)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=JM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=b,this}var x1=0,bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wd(e),t.set(e,n)),n}},wd=class{constructor(e){this.id=x1++,this.code=e,this.usedTimes=0}};function _1(i){return i===Cs||i===Xa||i===qa}function y1(i,e,t,n,s,r){let o=new Qo,a=new bd,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,L,P,D,B){let q=P.fog,C=D.geometry,O=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?P.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||O,G),$=u[_.type],Y=n.precision;_.precision!==null&&(Y=n.getMaxPrecision(_.precision),Y!==_.precision&&ke("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let Z=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,se=Z!==void 0?Z.length:0,we=0;C.morphAttributes.position!==void 0&&(we=1),C.morphAttributes.normal!==void 0&&(we=2),C.morphAttributes.color!==void 0&&(we=3);let Le,j,Se,Ce;if($){let Ee=Di[$];Le=Ee.vertexShader,j=Ee.fragmentShader}else{Le=_.vertexShader,j=_.fragmentShader;let Ee=a.getVertexShaderStage(_),Pt=a.getFragmentShaderStage(_);a.update(_,Ee,Pt),Se=Ee.id,Ce=Pt.id}let We=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Xe=D.isInstancedMesh===!0,Ht=D.isBatchedMesh===!0,Ke=!!_.map,ut=!!_.matcap,pt=!!k,ae=pt&&k.isPMREMTexture===!0,me=!!_.aoMap,de=!!_.lightMap,Pe=!!_.bumpMap&&_.wireframe===!1,be=!!_.normalMap,st=!!_.displacementMap,ze=!!_.emissiveMap,mt=!!_.metalnessMap,gt=!!_.roughnessMap,wt=_.anisotropy>0,F=_.clearcoat>0,tn=_.diffuseRoughness>0,ft=_.dispersion>0,Ft=_.retroreflectivity>0,ye=_.iridescence>0,$t=_.sheen>0,qe=_.transmission>0,je=wt&&!!_.anisotropyMap,R=F&&!!_.clearcoatMap,w=F&&!!_.clearcoatNormalMap,W=F&&!!_.clearcoatRoughnessMap,ce=tn&&!!_.diffuseRoughnessMap,oe=ye&&!!_.iridescenceMap,fe=ye&&!!_.iridescenceThicknessMap,ve=$t&&!!_.sheenColorMap,te=$t&&!!_.sheenRoughnessMap,ie=!!_.specularMap,ge=!!_.specularColorMap,N=!!_.specularIntensityMap,re=qe&&!!_.transmissionMap,ee=qe&&!!_.thicknessMap,xe=!!_.gradientMap,ue=!!_.alphaMap,pe=_.alphaTest>0,He=!!_.alphaHash,lt=!!_.extensions,he=si;_.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(he=i.toneMapping);let Ve=ae?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ot={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Le,fragmentShader:j,defines:_.defines,customVertexShaderID:Se,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:Ht,batchingColor:Ht&&D._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&D.instanceColor!==null,instancingMorph:Xe&&D.morphTexture!==null,outputColorSpace:We===null?i.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ke,matcap:ut,envMap:pt,envMapMode:pt&&k.mapping,envMapPMREM:ae,envMapMaxLod:ae?Ve.length-1:null,envMapSize:ae?Ve[0].width:null,aoMap:me,lightMap:de,bumpMap:Pe,normalMap:be,displacementMap:st,emissiveMap:ze,normalMapObjectSpace:be&&_.normalMapType===fm,normalMapTangentSpace:be&&_.normalMapType===go,packedNormalMap:be&&_.normalMapType===go&&_1(_.normalMap.format),metalnessMap:mt,roughnessMap:gt,anisotropy:wt,anisotropyMap:je,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:tn,diffuseRoughnessMap:ce,dispersion:ft,retroreflection:Ft,iridescence:ye,iridescenceMap:oe,iridescenceThicknessMap:fe,sheen:$t,sheenColorMap:ve,sheenRoughnessMap:te,specularMap:ie,specularColorMap:ge,specularIntensityMap:N,transmission:qe,transmissionMap:re,thicknessMap:ee,gradientMap:xe,opaque:_.transparent===!1&&_.blending===Rs&&_.alphaToCoverage===!1,alphaMap:ue,alphaTest:pe,alphaHash:He,combine:_.combine,mapUv:Ke&&f(_.map.channel),aoMapUv:me&&f(_.aoMap.channel),lightMapUv:de&&f(_.lightMap.channel),bumpMapUv:Pe&&f(_.bumpMap.channel),normalMapUv:be&&f(_.normalMap.channel),displacementMapUv:st&&f(_.displacementMap.channel),emissiveMapUv:ze&&f(_.emissiveMap.channel),metalnessMapUv:mt&&f(_.metalnessMap.channel),roughnessMapUv:gt&&f(_.roughnessMap.channel),anisotropyMapUv:je&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(_.sheenRoughnessMap.channel),specularMapUv:ie&&f(_.specularMap.channel),specularColorMapUv:ge&&f(_.specularColorMap.channel),specularIntensityMapUv:N&&f(_.specularIntensityMap.channel),transmissionMapUv:re&&f(_.transmissionMap.channel),thicknessMapUv:ee&&f(_.thicknessMap.channel),alphaMapUv:ue&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(be||wt),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Ke||ue),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&be===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Te,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:we,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:B.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Ke&&_.map.isVideoTexture===!0&&at.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&at.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nt,flipSided:_.side===hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:lt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&_.extensions.multiDraw===!0||Ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(p(S,_),m(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function m(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let S=u[_.type],L;if(S){let P=Di[S];L=os.clone(P.uniforms)}else L=_.uniforms;return L}function M(_,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new g1(i,S,_,s),c.push(L),h.set(S,L)),L}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:E}}function v1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function M1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,x,p,m){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},i[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=o(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=p,v.group=m),e++,v}function l(u,f,g,x,p,m,v){v.reversedDepth===!0&&(p=-p);let M=a(u,f,g,x,p,m);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(u,f,g,x,p,m){let v=a(u,f,g,x,p,m);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||M1),n.length>1&&n.sort(f||Zm),s.length>1&&s.sort(f||Zm)}function d(){for(let u=e,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function S1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Jm,i.set(n,[o])):s>=r.length?(o=new Jm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function b1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new le};break;case"SpotLight":t={position:new I,direction:new I,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new le,groundColor:new le};break;case"RectAreaLight":t={color:new le,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function w1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var T1=0;function E1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function A1(i){let e=new b1,t=w1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new Ge,o=new Ge;function a(c){let h=0,d=0,u=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,v=0,M=0,y=0,b=0,E=0,_=0,S=0,L=0,P=0;c.sort(E1);for(let B=0,q=c.length;B<q;B++){let C=c[B],O=C.color,G=C.intensity,k=C.distance,$=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Cs?$=C.shadow.map.texture:$=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*G,d+=O.g*G,u+=O.b*G;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(C.sh.coefficients[Y],G);P++}else if(C.isSunLight){let Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,se=t.get(C);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[g]=se,n.sunShadowMap[g]=$;let we=Z.getViewportCount();for(let Le=0;Le<we;Le++)n.sunShadowMatrix[x+Le]=Z.getMatrix(Le),n.sunShadowCascade[x+Le]=Z._cascadeData[Le];x+=we,g++}n.sun[f]=Y,f++}else if(C.isDirectionalLight){let Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Z=C.shadow,se=t.get(C);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,n.directionalShadow[p]=se,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=C.shadow.matrix,b++}n.directional[p]=Y,p++}else if(C.isSpotLight){let Y=e.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(O).multiplyScalar(G),Y.distance=k,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,n.spot[v]=Y;let Z=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,Z.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[v]=Z.matrix,C.castShadow){let se=t.get(C);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,n.spotShadow[v]=se,n.spotShadowMap[v]=$,_++}v++}else if(C.isRectAreaLight){let Y=e.get(C);Y.color.copy(O).multiplyScalar(G),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=Y,M++}else if(C.isPointLight){let Y=e.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){let Z=C.shadow,se=t.get(C);se.shadowIntensity=Z.intensity,se.shadowBias=Z.bias,se.shadowNormalBias=Z.normalBias,se.shadowRadius=Z.radius,se.shadowMapSize=Z.mapSize,se.shadowCameraNear=Z.camera.near,se.shadowCameraFar=Z.camera.far,n.pointShadow[m]=se,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=C.shadow.matrix,E++}n.point[m]=Y,m++}else if(C.isHemisphereLight){let Y=e.get(C);Y.skyColor.copy(C.color).multiplyScalar(G),Y.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[y]=Y,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==M||D.hemiLength!==y||D.numSunShadows!==g||D.numDirectionalShadows!==b||D.numPointShadows!==E||D.numSpotShadows!==_||D.numSpotMaps!==S||D.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=M,n.point.length=m,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,D.sunLength=f,D.directionalLength=p,D.pointLength=m,D.spotLength=v,D.rectAreaLength=M,D.hemiLength=y,D.numSunShadows=g,D.numDirectionalShadows=b,D.numPointShadows=E,D.numSpotShadows=_,D.numSpotMaps=S,D.numLightProbes=P,n.version=T1++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,p=0,m=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(y.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function $m(i){let e=new A1(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function R1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new $m(i),e.set(s,[a])):r>=o.length?(a=new $m(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,I1=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],L1=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],jm=new Ge,Ka=new I,_d=new I;function N1(i,e,t){let n=new Ts,s=new ne,r=new ne,o=new Lt,a=new mc,l=new gc,c={},h=t.maxTextureSize,d={[Li]:hn,[hn]:Li,[Nt]:Nt},u=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:C1,fragmentShader:P1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Q(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Na;let m=this.type;this.render=function(E,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Gp&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Na);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ss),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let q=m!==this.type;q&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=E.length;C<O;C++){let G=E[C],k=G.shadow;if(k===void 0){ke("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let $=k.getFrameExtents();s.multiply($),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,k.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=Y,k.map===null||q===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===co){if(G.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new en(s.x,s.y,{format:Cs,type:un,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new $i(s.x,s.y,jn),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=Yi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qt,k.map.depthTexture.magFilter=Qt}else G.isPointLight?(k.map=new Ja(s.x),k.map.depthTexture=new ca(s.x,mi)):(k.map=new en(s.x,s.y),k.map.depthTexture=new $i(s.x,s.y,mi)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=Yi,this.type===Na?(k.map.depthTexture.compareFunction=Y?id:nd,k.map.depthTexture.minFilter=Kt,k.map.depthTexture.magFilter=Kt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Qt,k.map.depthTexture.magFilter=Qt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let Z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,S);let se=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let we=0;we<Z;we++){let Le=k.getCamera(we);if(G.isPointLight){let j=k.camera,Se=k.matrix,Ce=G.distance||j.far;Ce!==j.far&&(j.far=Ce,j.updateProjectionMatrix()),Ka.setFromMatrixPosition(G.matrixWorld),j.position.copy(Ka),_d.copy(j.position),_d.add(I1[we]),j.up.copy(L1[we]),j.lookAt(_d),j.updateMatrixWorld(),Se.makeTranslation(-Ka.x,-Ka.y,-Ka.z),jm.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(jm,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,we),i.clear();else{we===0&&(i.setRenderTarget(k.map),i.clear());let j=k.getViewport(we);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),B.viewport(o)}n=k.getFrustum(we),y(_,S,Le,G,se,this.type)}k.isPointLightShadow!==!0&&this.type===co&&v(k,S),k.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,P,D)};function v(E,_){let S=e.update(x);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new en(s.x,s.y,{format:Cs,type:un}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,S,f,x,null)}function M(E,_,S,L){let P=null,D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)P=D;else if(P=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=P.uuid,q=_.uuid,C=c[B];C===void 0&&(C={},c[B]=C);let O=C[q];O===void 0&&(O=P.clone(),C[q]=O,_.addEventListener("dispose",b)),P=O}if(P.visible=_.visible,P.wireframe=_.wireframe,L===co?P.side=_.shadowSide!==null?_.shadowSide:_.side:P.side=_.shadowSide!==null?_.shadowSide:d[_.side],P.alphaMap=_.alphaMap,P.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,P.map=_.map,P.clipShadows=_.clipShadows,P.clippingPlanes=_.clippingPlanes,P.clipIntersection=_.clipIntersection,P.displacementMap=_.displacementMap,P.displacementScale=_.displacementScale,P.displacementBias=_.displacementBias,P.wireframeLinewidth=_.wireframeLinewidth,P.linewidth=_.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=i.properties.get(P);B.light=S}return P}function y(E,_,S,L,P,D){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===co)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let C=e.update(E),O=E.material;if(Array.isArray(O)){let G=C.groups;for(let k=0,$=G.length;k<$;k++){let Y=G[k],Z=O[Y.materialIndex];if(Z&&Z.visible){let se=M(E,Z,L,D);E.onBeforeShadow(i,E,_,S,C,se,Y),i.renderBufferDirect(S,null,C,se,E,Y),E.onAfterShadow(i,E,_,S,C,se,Y)}}}else if(O.visible){let G=M(E,O,L,D);E.onBeforeShadow(i,E,_,S,C,G,null),i.renderBufferDirect(S,null,C,G,E,null),E.onAfterShadow(i,E,_,S,C,G,null)}}let q=E.children;for(let C=0,O=q.length;C<O;C++)y(q[C],_,S,L,P,D)}function b(E){E.target.removeEventListener("dispose",b);for(let S in c){let L=c[S],P=E.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function D1(i,e){function t(){let N=!1,re=new Lt,ee=null,xe=new Lt(0,0,0,0);return{setMask:function(ue){ee!==ue&&!N&&(i.colorMask(ue,ue,ue,ue),ee=ue)},setLocked:function(ue){N=ue},setClear:function(ue,pe,He,lt,he){he===!0&&(ue*=lt,pe*=lt,He*=lt),re.set(ue,pe,He,lt),xe.equals(re)===!1&&(i.clearColor(ue,pe,He,lt),xe.copy(re))},reset:function(){N=!1,ee=null,xe.set(-1,0,0,0)}}}function n(){let N=!1,re=!1,ee=null,xe=null,ue=null;return{setReversed:function(pe){if(re!==pe){let He=e.get("EXT_clip_control");pe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),re=pe;let lt=ue;ue=null,this.setClear(lt)}},getReversed:function(){return re},setTest:function(pe){pe?Te(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(pe){ee!==pe&&!N&&(i.depthMask(pe),ee=pe)},setFunc:function(pe){if(re&&(pe=bm[pe]),xe!==pe){switch(pe){case $l:i.depthFunc(i.NEVER);break;case jl:i.depthFunc(i.ALWAYS);break;case Ql:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case ec:i.depthFunc(i.EQUAL);break;case tc:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=pe}},setLocked:function(pe){N=pe},setClear:function(pe){ue!==pe&&(ue=pe,re&&(pe=1-pe),i.clearDepth(pe))},reset:function(){N=!1,ee=null,xe=null,ue=null,re=!1}}}function s(){let N=!1,re=null,ee=null,xe=null,ue=null,pe=null,He=null,lt=null,he=null;return{setTest:function(Ve){N||(Ve?Te(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(Ve){re!==Ve&&!N&&(i.stencilMask(Ve),re=Ve)},setFunc:function(Ve,ot,Ee){(ee!==Ve||xe!==ot||ue!==Ee)&&(i.stencilFunc(Ve,ot,Ee),ee=Ve,xe=ot,ue=Ee)},setOp:function(Ve,ot,Ee){(pe!==Ve||He!==ot||lt!==Ee)&&(i.stencilOp(Ve,ot,Ee),pe=Ve,He=ot,lt=Ee)},setLocked:function(Ve){N=Ve},setClear:function(Ve){he!==Ve&&(i.clearStencil(Ve),he=Ve)},reset:function(){N=!1,re=null,ee=null,xe=null,ue=null,pe=null,He=null,lt=null,he=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,M=null,y=null,b=null,E=null,_=null,S=new le(0,0,0),L=0,P=!1,D=null,B=null,q=null,C=null,O=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,$=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),k=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),k=$>=2);let Z=null,se={},we=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),j=new Lt().fromArray(we),Se=new Lt().fromArray(Le);function Ce(N,re,ee,xe){let ue=new Uint8Array(4),pe=i.createTexture();i.bindTexture(N,pe),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<ee;He++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(re+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return pe}let We={};We[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),We[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),We[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Te(i.DEPTH_TEST),o.setFunc(Vr),Pe(!1),be(Vu),Te(i.CULL_FACE),me(ss);function Te(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Xe(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Ht(N,re){return u[N]!==re?(i.bindFramebuffer(N,re),u[N]=re,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Ke(N,re){let ee=g,xe=!1;if(N){ee=f.get(re),ee===void 0&&(ee=[],f.set(re,ee));let ue=N.textures;if(ee.length!==ue.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,He=ue.length;pe<He;pe++)ee[pe]=i.COLOR_ATTACHMENT0+pe;ee.length=ue.length,xe=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,xe=!0);xe&&i.drawBuffers(ee)}function ut(N){return x!==N?(i.useProgram(N),x=N,!0):!1}let pt={[cr]:i.FUNC_ADD,[Wp]:i.FUNC_SUBTRACT,[Xp]:i.FUNC_REVERSE_SUBTRACT};pt[qp]=i.MIN,pt[Yp]=i.MAX;let ae={[Kp]:i.ZERO,[Zp]:i.ONE,[Jp]:i.SRC_COLOR,[qu]:i.SRC_ALPHA,[nm]:i.SRC_ALPHA_SATURATE,[em]:i.DST_COLOR,[jp]:i.DST_ALPHA,[$p]:i.ONE_MINUS_SRC_COLOR,[Yu]:i.ONE_MINUS_SRC_ALPHA,[tm]:i.ONE_MINUS_DST_COLOR,[Qp]:i.ONE_MINUS_DST_ALPHA,[im]:i.CONSTANT_COLOR,[sm]:i.ONE_MINUS_CONSTANT_COLOR,[rm]:i.CONSTANT_ALPHA,[om]:i.ONE_MINUS_CONSTANT_ALPHA};function me(N,re,ee,xe,ue,pe,He,lt,he,Ve){if(N===ss){p===!0&&(Xe(i.BLEND),p=!1);return}if(p===!1&&(Te(i.BLEND),p=!0),N!==Vp){if(N!==m||Ve!==P){if((v!==cr||b!==cr)&&(i.blendEquation(i.FUNC_ADD),v=cr,b=cr),Ve)switch(N){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ct:i.blendFunc(i.ONE,i.ONE);break;case Wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",N);break}else switch(N){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ct:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wu:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",N);break}M=null,y=null,E=null,_=null,S.set(0,0,0),L=0,m=N,P=Ve}return}ue=ue||re,pe=pe||ee,He=He||xe,(re!==v||ue!==b)&&(i.blendEquationSeparate(pt[re],pt[ue]),v=re,b=ue),(ee!==M||xe!==y||pe!==E||He!==_)&&(i.blendFuncSeparate(ae[ee],ae[xe],ae[pe],ae[He]),M=ee,y=xe,E=pe,_=He),(lt.equals(S)===!1||he!==L)&&(i.blendColor(lt.r,lt.g,lt.b,he),S.copy(lt),L=he),m=N,P=!1}function de(N,re){N.side===Nt?Xe(i.CULL_FACE):Te(i.CULL_FACE);let ee=N.side===hn;re&&(ee=!ee),Pe(ee),N.blending===Rs&&N.transparent===!1?me(ss):me(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let xe=N.stencilWrite;a.setTest(xe),xe&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ze(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function be(N){N!==zp?(Te(i.CULL_FACE),N!==B&&(N===Vu?i.cullFace(i.BACK):N===Hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),B=N}function st(N){N!==q&&(k&&i.lineWidth(N),q=N)}function ze(N,re,ee){N?(Te(i.POLYGON_OFFSET_FILL),(C!==re||O!==ee)&&(C=re,O=ee,o.getReversed()&&(re=-re,ee=-ee),i.polygonOffset(re,ee))):Xe(i.POLYGON_OFFSET_FILL)}function mt(N){N?Te(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function gt(N){N===void 0&&(N=i.TEXTURE0+G-1),Z!==N&&(i.activeTexture(N),Z=N)}function wt(N,re,ee){ee===void 0&&(Z===null?ee=i.TEXTURE0+G-1:ee=Z);let xe=se[ee];xe===void 0&&(xe={type:void 0,texture:void 0},se[ee]=xe),(xe.type!==N||xe.texture!==re)&&(Z!==ee&&(i.activeTexture(ee),Z=ee),i.bindTexture(N,re||We[N]),xe.type=N,xe.texture=re)}function F(){let N=se[Z];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tn(){try{i.compressedTexImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function Ft(){try{i.texSubImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function ye(){try{i.texSubImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function je(){try{i.texStorage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function R(){try{i.texStorage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function w(){try{i.texImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function W(){try{i.texImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function ce(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function oe(N,re){d[N]!==re&&(i.pixelStorei(N,re),d[N]=re)}function fe(N){j.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),j.copy(N))}function ve(N){Se.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Se.copy(N))}function te(N,re){let ee=c.get(re);ee===void 0&&(ee=new WeakMap,c.set(re,ee));let xe=ee.get(N);xe===void 0&&(xe=i.getUniformBlockIndex(re,N.name),i.uniformBlockBinding(re,xe,xe),ee.set(N,xe))}function ie(N,re,ee){let ue=c.get(re).get(N);l[ue]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,ee),l[ue]=ee)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,se={},u={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,v=null,M=null,y=null,b=null,E=null,_=null,S=new le(0,0,0),L=0,P=!1,D=null,B=null,q=null,C=null,O=null,j.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Te,disable:Xe,bindFramebuffer:Ht,drawBuffers:Ke,useProgram:ut,setBlending:me,setMaterial:de,setFlipSided:Pe,setCullFace:be,setLineWidth:st,setPolygonOffset:ze,setScissorTest:mt,activeTexture:gt,bindTexture:wt,unbindTexture:F,compressedTexImage2D:tn,compressedTexImage3D:ft,texImage2D:w,texImage3D:W,pixelStorei:oe,getParameter:ce,updateUBOMapping:te,uniformBlockBinding:ie,texStorage2D:je,texStorage3D:R,texSubImage2D:Ft,texSubImage3D:ye,compressedTexSubImage2D:$t,compressedTexSubImage3D:qe,scissor:fe,viewport:ve,reset:ge}}function U1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return p?new OffscreenCanvas(R,w):Xr("canvas")}function v(R,w,W){let ce=1,oe=je(R);if((oe.width>W||oe.height>W)&&(ce=W/Math.max(oe.width,oe.height)),ce<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let fe=Math.floor(ce*oe.width),ve=Math.floor(ce*oe.height);u===void 0&&(u=m(fe,ve));let te=w?m(fe,ve):u;return te.width=fe,te.height=ve,te.getContext("2d").drawImage(R,0,0,fe,ve),ke("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+fe+"x"+ve+")."),te}else return"data"in R&&ke("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),R;return R}function M(R){return R.generateMipmaps}function y(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,w,W,ce,oe,fe=!1){if(R!==null){if(i[R]!==void 0)return i[R];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ve;ce&&(ve=e.get("EXT_texture_norm16"),ve||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===i.RED&&(W===i.FLOAT&&(te=i.R32F),W===i.HALF_FLOAT&&(te=i.R16F),W===i.UNSIGNED_BYTE&&(te=i.R8),W===i.UNSIGNED_SHORT&&ve&&(te=ve.R16_EXT),W===i.SHORT&&ve&&(te=ve.R16_SNORM_EXT)),w===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.R8UI),W===i.UNSIGNED_SHORT&&(te=i.R16UI),W===i.UNSIGNED_INT&&(te=i.R32UI),W===i.BYTE&&(te=i.R8I),W===i.SHORT&&(te=i.R16I),W===i.INT&&(te=i.R32I)),w===i.RG&&(W===i.FLOAT&&(te=i.RG32F),W===i.HALF_FLOAT&&(te=i.RG16F),W===i.UNSIGNED_BYTE&&(te=i.RG8),W===i.UNSIGNED_SHORT&&ve&&(te=ve.RG16_EXT),W===i.SHORT&&ve&&(te=ve.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RG8UI),W===i.UNSIGNED_SHORT&&(te=i.RG16UI),W===i.UNSIGNED_INT&&(te=i.RG32UI),W===i.BYTE&&(te=i.RG8I),W===i.SHORT&&(te=i.RG16I),W===i.INT&&(te=i.RG32I)),w===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RGB8UI),W===i.UNSIGNED_SHORT&&(te=i.RGB16UI),W===i.UNSIGNED_INT&&(te=i.RGB32UI),W===i.BYTE&&(te=i.RGB8I),W===i.SHORT&&(te=i.RGB16I),W===i.INT&&(te=i.RGB32I)),w===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),W===i.UNSIGNED_INT&&(te=i.RGBA32UI),W===i.BYTE&&(te=i.RGBA8I),W===i.SHORT&&(te=i.RGBA16I),W===i.INT&&(te=i.RGBA32I)),w===i.RGB&&(W===i.UNSIGNED_SHORT&&ve&&(te=ve.RGB16_EXT),W===i.SHORT&&ve&&(te=ve.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),w===i.RGBA){let ie=fe?Jo:at.getTransfer(oe);W===i.FLOAT&&(te=i.RGBA32F),W===i.HALF_FLOAT&&(te=i.RGBA16F),W===i.UNSIGNED_BYTE&&(te=ie===Tt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&ve&&(te=ve.RGBA16_EXT),W===i.SHORT&&ve&&(te=ve.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function _(R,w){let W;return R?w===null||w===mi||w===dr?W=i.DEPTH24_STENCIL8:w===jn?W=i.DEPTH32F_STENCIL8:w===fo&&(W=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===mi||w===dr?W=i.DEPTH_COMPONENT24:w===jn?W=i.DEPTH_COMPONENT32F:w===fo&&(W=i.DEPTH_COMPONENT16),W}function S(R,w){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Qt&&R.minFilter!==Kt?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function L(R){let w=new WeakRef(R);n.get(R).__ref=w,g.add(w),x.register(R,w,w)}function P(R){let w=n.get(R).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function D(R){q(R.target)}function B(R){C(R.target)}function q(R){R.removeEventListener("dispose",D),P(R),G(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function C(R){R.removeEventListener("dispose",B),P(R),$(R)}function O(){for(let R of g){let w=R.deref();w!==void 0&&(w.isRenderTarget===!0?C(w):q(w))}g.clear(),d.clear()}function G(R){let w=n.get(R);if(w.__webglInit===void 0)return;let W=R.source,ce=f.get(W);if(ce){let oe=ce[w.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&k(R),Object.keys(ce).length===0&&f.delete(W)}n.remove(R)}function k(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let W=R.source,ce=f.get(W);delete ce[w.__cacheKey],o.memory.textures--}function $(R){let w=n.get(R);w.__depthDisposeCallback&&w.__depthDisposeCallback();let W=R.depthTexture;if(W&&W.renderTarget===R&&q(W),R.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(w.__webglFramebuffer[oe]))for(let fe=0;fe<w.__webglFramebuffer[oe].length;fe++)i.deleteFramebuffer(w.__webglFramebuffer[oe][fe]);else i.deleteFramebuffer(w.__webglFramebuffer[oe]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[oe])}else{if(Array.isArray(w.__webglFramebuffer))for(let oe=0;oe<w.__webglFramebuffer.length;oe++)i.deleteFramebuffer(w.__webglFramebuffer[oe]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let oe=0;oe<w.__webglColorRenderbuffer.length;oe++)w.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[oe]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ce=R.textures;for(let oe=0,fe=ce.length;oe<fe;oe++){let ve=n.get(ce[oe]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),o.memory.textures--),n.remove(ce[oe])}n.remove(R)}let Y=0;function Z(){Y=0}function se(){return Y}function we(R){Y=R}function Le(){let R=Y;return R>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function j(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.mipmapsAutoUpdate),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function Se(R,w){let W=n.get(R);if(R.isVideoTexture&&$t(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let ce=R.image;if(ce===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{de(W,R,w);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+w)}function Ce(R,w){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){de(W,R,w);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+w)}function We(R,w){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){de(W,R,w);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+w)}function Te(R,w){let W=n.get(R);if(R.version>0&&W.__version!==R.version){Pe(W,R,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+w)}let Xe={[Ms]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Ss]:i.MIRRORED_REPEAT},Ht={[Qt]:i.NEAREST,[Cc]:i.NEAREST_MIPMAP_NEAREST,[ur]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[uo]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},Ke={[mm]:i.NEVER,[sd]:i.ALWAYS,[gm]:i.LESS,[nd]:i.LEQUAL,[xm]:i.EQUAL,[id]:i.GEQUAL,[_m]:i.GREATER,[ym]:i.NOTEQUAL};function ut(R,w){if(w.type===jn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Kt||w.magFilter===uo||w.magFilter===ur||w.magFilter===On||w.minFilter===Kt||w.minFilter===uo||w.minFilter===ur||w.minFilter===On)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Xe[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Xe[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Xe[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ht[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ht[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ke[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qt||w.minFilter!==ur&&w.minFilter!==On||w.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function pt(R,w){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",D),L(w));let ce=w.source,oe=f.get(ce);oe===void 0&&(oe={},f.set(ce,oe));let fe=j(w);if(fe!==R.__cacheKey){oe[fe]===void 0&&(oe[fe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),oe[fe].usedTimes++;let ve=oe[R.__cacheKey];ve!==void 0&&(oe[R.__cacheKey].usedTimes--,ve.usedTimes===0&&k(w)),R.__cacheKey=fe,R.__webglTexture=oe[fe].texture}return W}function ae(R,w,W){return Math.floor(Math.floor(R/W)/w)}function me(R,w,W,ce){let fe=R.updateRanges;if(fe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,W,ce,w.data);else{fe.sort((N,re)=>N.start-re.start);let ve=0;for(let N=1;N<fe.length;N++){let re=fe[ve],ee=fe[N],xe=re.start+re.count,ue=ae(ee.start,w.width,4),pe=ae(re.start,w.width,4);ee.start<=xe+1&&ue===pe&&ae(ee.start+ee.count-1,w.width,4)===ue?re.count=Math.max(re.count,ee.start+ee.count-re.start):(++ve,fe[ve]=ee)}fe.length=ve+1;let te=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let N=0,re=fe.length;N<re;N++){let ee=fe[N],xe=Math.floor(ee.start/4),ue=Math.ceil(ee.count/4),pe=xe%w.width,He=Math.floor(xe/w.width),lt=ue,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,pe,He,lt,he,W,ce,w.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function de(R,w,W){let ce=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=i.TEXTURE_3D);let oe=pt(R,w),fe=w.source;t.bindTexture(ce,R.__webglTexture,i.TEXTURE0+W);let ve=n.get(fe);if(fe.version!==ve.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let he=at.getPrimaries(at.workingColorSpace),Ve=w.colorSpace===gi?null:at.getPrimaries(w.colorSpace),ot=w.colorSpace===gi||he===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ie=v(w.image,!1,s.maxTextureSize);ie=qe(w,ie);let ge=r.convert(w.format,w.colorSpace),N=r.convert(w.type),re=E(w.internalFormat,ge,N,w.normalized,w.colorSpace,w.isVideoTexture);ut(ce,w);let ee,xe=w.mipmaps,ue=w.isVideoTexture!==!0,pe=ve.__version===void 0||oe===!0,He=fe.dataReady,lt=S(w,ie);if(w.isDepthTexture)re=_(w.format===rs,w.type),pe&&(ue?t.texStorage2D(i.TEXTURE_2D,1,re,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,re,ie.width,ie.height,0,ge,N,null));else if(w.isDataTexture)if(xe.length>0){ue&&pe&&t.texStorage2D(i.TEXTURE_2D,lt,re,xe[0].width,xe[0].height);for(let he=0,Ve=xe.length;he<Ve;he++)ee=xe[he],ue?He&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ee.width,ee.height,ge,N,ee.data):t.texImage2D(i.TEXTURE_2D,he,re,ee.width,ee.height,0,ge,N,ee.data);w.generateMipmaps=!1}else ue?(pe&&t.texStorage2D(i.TEXTURE_2D,lt,re,ie.width,ie.height),He&&me(w,ie,ge,N)):t.texImage2D(i.TEXTURE_2D,0,re,ie.width,ie.height,0,ge,N,ie.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ue&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,re,xe[0].width,xe[0].height,ie.depth);for(let he=0,Ve=xe.length;he<Ve;he++)if(ee=xe[he],w.format!==ri)if(ge!==null)if(ue){if(He)if(w.layerUpdates.size>0){let ot=gd(ee.width,ee.height,w.format,w.type);for(let Ee of w.layerUpdates){let Pt=ee.data.subarray(Ee*ot/ee.data.BYTES_PER_ELEMENT,(Ee+1)*ot/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Ee,ee.width,ee.height,1,ge,Pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ee.width,ee.height,ie.depth,ge,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,re,ee.width,ee.height,ie.depth,0,ee.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,ee.width,ee.height,ie.depth,ge,N,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,re,ee.width,ee.height,ie.depth,0,ge,N,ee.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ue&&pe&&t.texStorage2D(i.TEXTURE_2D,lt,re,xe[0].width,xe[0].height);for(let he=0,Ve=xe.length;he<Ve;he++)ee=xe[he],w.format!==ri?ge!==null?ue?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,ee.width,ee.height,ge,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,he,re,ee.width,ee.height,0,ee.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?He&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ee.width,ee.height,ge,N,ee.data):t.texImage2D(i.TEXTURE_2D,he,re,ee.width,ee.height,0,ge,N,ee.data)}else if(w.isDataArrayTexture)if(ue){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,re,ie.width,ie.height,ie.depth),He)if(w.layerUpdates.size>0){let he=gd(ie.width,ie.height,w.format,w.type);for(let Ve of w.layerUpdates){let ot=ie.data.subarray(Ve*he/ie.data.BYTES_PER_ELEMENT,(Ve+1)*he/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ve,ie.width,ie.height,1,ge,N,ot)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ge,N,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,ie.width,ie.height,ie.depth,0,ge,N,ie.data);else if(w.isData3DTexture)ue?(pe&&t.texStorage3D(i.TEXTURE_3D,lt,re,ie.width,ie.height,ie.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ge,N,ie.data)):t.texImage3D(i.TEXTURE_3D,0,re,ie.width,ie.height,ie.depth,0,ge,N,ie.data);else if(w.isFramebufferTexture){if(pe)if(ue)t.texStorage2D(i.TEXTURE_2D,lt,re,ie.width,ie.height);else{let he=ie.width,Ve=ie.height;for(let ot=0;ot<lt;ot++)t.texImage2D(i.TEXTURE_2D,ot,re,he,Ve,0,ge,N,null),he>>=1,Ve>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let he=i.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),ie.parentNode!==he){he.appendChild(ie),d.add(w),he.onpaint=Ve=>{let ot=Ve.changedElements;for(let Ee of d)ot.includes(Ee.image)&&(Ee.needsUpdate=!0)},he.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let ot=i.RGBA,Ee=i.RGBA,Pt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ot,Ee,Pt,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(ue&&pe){let he=je(xe[0]);t.texStorage2D(i.TEXTURE_2D,lt,re,he.width,he.height)}for(let he=0,Ve=xe.length;he<Ve;he++)ee=xe[he],ue?He&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ge,N,ee):t.texImage2D(i.TEXTURE_2D,he,re,ge,N,ee);w.generateMipmaps=!1}else if(ue){if(pe){let he=je(ie);t.texStorage2D(i.TEXTURE_2D,lt,re,he.width,he.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,N,ie)}else t.texImage2D(i.TEXTURE_2D,0,re,ge,N,ie);M(w)&&w.mipmapsAutoUpdate===!0&&y(ce),ve.__version=fe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Pe(R,w,W){if(w.image.length!==6)return;let ce=pt(R,w),oe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+W);let fe=n.get(oe);if(oe.version!==fe.__version||ce===!0){t.activeTexture(i.TEXTURE0+W);let ve=at.getPrimaries(at.workingColorSpace),te=w.colorSpace===gi?null:at.getPrimaries(w.colorSpace),ie=w.colorSpace===gi||ve===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ge=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,re=[];for(let Ee=0;Ee<6;Ee++)!ge&&!N?re[Ee]=v(w.image[Ee],!0,s.maxCubemapSize):re[Ee]=N?w.image[Ee].image:w.image[Ee],re[Ee]=qe(w,re[Ee]);let ee=re[0],xe=r.convert(w.format,w.colorSpace),ue=r.convert(w.type),pe=E(w.internalFormat,xe,ue,w.normalized,w.colorSpace),He=w.isVideoTexture!==!0,lt=fe.__version===void 0||ce===!0,he=oe.dataReady,Ve=S(w,ee);ut(i.TEXTURE_CUBE_MAP,w);let ot;if(w.isDepthTexture){if(pe=_(w.format===rs,w.type),lt)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,ee.width,ee.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,pe,ee.width,ee.height,0,xe,ue,null)}else if(ge){He&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,pe,ee.width,ee.height);for(let Ee=0;Ee<6;Ee++){ot=re[Ee].mipmaps;for(let Pt=0;Pt<ot.length;Pt++){let xn=ot[Pt];w.format!==ri?xe!==null?He?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pt,0,0,xn.width,xn.height,xe,xn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pt,pe,xn.width,xn.height,0,xn.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pt,0,0,xn.width,xn.height,xe,ue,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pt,pe,xn.width,xn.height,0,xe,ue,xn.data)}}}else{if(ot=w.mipmaps,He&&lt){ot.length>0&&Ve++;let Ee=je(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,pe,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(N){He?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,re[Ee].width,re[Ee].height,xe,ue,re[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,pe,re[Ee].width,re[Ee].height,0,xe,ue,re[Ee].data);for(let Pt=0;Pt<ot.length;Pt++){let fs=ot[Pt].image[Ee].image;He?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pt+1,0,0,fs.width,fs.height,xe,ue,fs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pt+1,pe,fs.width,fs.height,0,xe,ue,fs.data)}}else{He?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,xe,ue,re[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,pe,xe,ue,re[Ee]);for(let Pt=0;Pt<ot.length;Pt++){let xn=ot[Pt];He?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pt+1,0,0,xe,ue,xn.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pt+1,pe,xe,ue,xn.image[Ee])}}}M(w)&&w.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),fe.__version=oe.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function be(R,w,W,ce,oe,fe){let ve=r.convert(W.format,W.colorSpace),te=r.convert(W.type),ie=E(W.internalFormat,ve,te,W.normalized,W.colorSpace),ge=n.get(w),N=n.get(W);if(N.__renderTarget=w,!ge.__hasExternalTextures){let re=Math.max(1,w.width>>fe),ee=Math.max(1,w.height>>fe);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,fe,ie,re,ee,w.depth,0,ve,te,null):t.texImage2D(oe,fe,ie,re,ee,0,ve,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,oe,N.__webglTexture,0,Ft(w)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,oe,N.__webglTexture,fe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(R,w,W){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let ce=w.depthTexture,oe=ce&&ce.isDepthTexture?ce.type:null,fe=_(w.stencilBuffer,oe),ve=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(w),fe,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(w),fe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,fe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,R)}else{let ce=w.textures;for(let oe=0;oe<ce.length;oe++){let fe=ce[oe],ve=r.convert(fe.format,fe.colorSpace),te=r.convert(fe.type),ie=E(fe.internalFormat,ve,te,fe.normalized,fe.colorSpace);ye(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(w),ie,w.width,w.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(w),ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(R,w,W){let ce=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(w.depthTexture);oe.__renderTarget=w;let fe=ce?w.depthTexture.image[0]:w.depthTexture.image;(!oe.__webglTexture||fe.width!==w.width||fe.height!==w.height)&&(fe.width=w.width,fe.height=w.height,w.depthTexture.needsUpdate=!0),ce?Te(w.depthTexture,0):Se(w.depthTexture,0);let ve=oe.__webglTexture,te=Ft(w),ie=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ge=w.depthTexture.format===rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Yi)ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ie,ve,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ie,ve,0);else if(w.depthTexture.format===rs)ye(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ie,ve,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,ge,ie,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(R){let w=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let ce=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){let oe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",oe)};ce.addEventListener("dispose",oe),w.__depthDisposeCallback=oe}w.__boundDepthTexture=ce}if(R.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let ce=0;ce<6;ce++)ze(w.__webglFramebuffer[ce],R,ce);else R.texture.mipmaps.length>0?ze(w.__webglFramebuffer[0],R,0):ze(w.__webglFramebuffer,R,0);else if(W){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=i.createRenderbuffer(),st(w.__webglDepthbuffer[ce],R,!1);else{let oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,fe)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),st(w.__webglDepthbuffer,R,!1);else{let oe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(R,w,W){let ce=n.get(R);w!==void 0&&be(ce.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&mt(R)}function wt(R){let w=R.texture,W=n.get(R),ce=n.get(w);R.addEventListener("dispose",B),L(R);let oe=R.textures,fe=R.isWebGLCubeRenderTarget===!0,ve=oe.length>1;if(ve||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=w.version,o.memory.textures++),fe){W.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){W.__webglFramebuffer[te]=[];for(let ie=0;ie<w.mipmaps.length;ie++)W.__webglFramebuffer[te][ie]=i.createFramebuffer()}else W.__webglFramebuffer[te]=i.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)W.__webglFramebuffer[te]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(ve)for(let te=0,ie=oe.length;te<ie;te++){let ge=n.get(oe[te]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ye(R)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let te=0;te<oe.length;te++){let ie=oe[te];W.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[te]);let ge=r.convert(ie.format,ie.colorSpace),N=r.convert(ie.type),re=E(ie.internalFormat,ge,N,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),ee=Ft(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,re,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,W.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),st(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(fe){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),ut(i.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)be(W.__webglFramebuffer[te][ie],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ie);else be(W.__webglFramebuffer[te],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);M(w)?y(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let te=0,ie=oe.length;te<ie;te++){let ge=oe[te],N=n.get(ge),re=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,N.__webglTexture),ut(re,ge),be(W.__webglFramebuffer,R,ge,i.COLOR_ATTACHMENT0+te,re,0),M(ge)&&y(re)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ce.__webglTexture),ut(te,w),w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)be(W.__webglFramebuffer[ie],R,w,i.COLOR_ATTACHMENT0,te,ie);else be(W.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,te,0);M(w)?y(te):w.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&mt(R)}function F(R){let w=R.textures;for(let W=0,ce=w.length;W<ce;W++){let oe=w[W];if(M(oe)&&oe.mipmapsAutoUpdate===!0){let fe=b(R),ve=n.get(oe).__webglTexture;t.bindTexture(fe,ve),y(fe),t.unbindTexture()}}}let tn=[];function ft(R){if(R.samples>0){if(ye(R)===!1){let w=R.textures,W=R.width,ce=R.height,oe=i.COLOR_BUFFER_BIT,fe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(R),te=w.length>1;if(te)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let N=n.get(w[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,W,ce,0,0,W,ce,oe,i.NEAREST),l===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&tn.push(fe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let N=n.get(w[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ft(R){return Math.min(s.maxSamples,R.samples)}function ye(R){let w=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $t(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function qe(R,w){let W=R.colorSpace,ce=R.format,oe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Un&&W!==gi&&(at.getTransfer(W)===Tt?(ce!==ri||oe!==Xn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",W)),w}function je(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=Z,this.getTextureUnits=se,this.setTextureUnits=we,this.setTexture2D=Se,this.setTexture2DArray=Ce,this.setTexture3D=We,this.setTextureCube=Te,this.rebindTextures=gt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ye,this.dispose=O}function F1(i,e){function t(n,s=gi){let r,o=at.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ju)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zu)return i.BYTE;if(n===Ju)return i.SHORT;if(n===fo)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===un)return i.HALF_FLOAT;if(n===Qu)return i.ALPHA;if(n===ed)return i.RGB;if(n===ri)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===po)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===Cs)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Uc)return i.RGBA_INTEGER;if(n===Ha||n===Ga||n===Va||n===Wa)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===kc||n===Oc||n===Bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xa||n===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zc||n===Hc)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vc)return r.COMPRESSED_R11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xa)return r.COMPRESSED_RG11_EAC;if(n===Xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qc||n===Yc||n===Kc||n===Zc||n===Jc||n===$c||n===jc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$c)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ih)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oh||n===ah||n===lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oh)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===hh||n===qa||n===uh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ch)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var k1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O1=`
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

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:k1,fragmentShader:O1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Q(new Ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ed=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new Td,m={},v=t.getContextAttributes(),M=null,y=null,b=[],E=[],_=new ne,S=null,L=null,P=new an;P.viewport=new Lt;let D=new an;D.viewport=new Lt;let B=[P,D],q=new bc,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Se=b[j];return Se===void 0&&(Se=new Kr,b[j]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(j){let Se=b[j];return Se===void 0&&(Se=new Kr,b[j]=Se),Se.getGripSpace()},this.getHand=function(j){let Se=b[j];return Se===void 0&&(Se=new Kr,b[j]=Se),Se.getHandSpace()};function G(j){let Se=E.indexOf(j.inputSource);if(Se===-1)return;let Ce=b[Se];Ce!==void 0&&(Ce.update(j.inputSource,j.frame,c||o),Ce.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",$);for(let j=0;j<b.length;j++){let Se=E[j];Se!==null&&(E[j]=null,b[j].disconnect(Se))}C=null,O=null,p.reset();for(let j in m)delete m[j];if(e.setRenderTarget(M),f=null,u=null,d=null,s=null,y=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),L!==null){let j=L.camera;j.fov=L.fov,j.zoom=L.zoom,j.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",k),s.addEventListener("inputsourceschange",$),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,We=null,Te=null;v.depth&&(Te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=v.stencil?rs:Yi,We=v.stencil?dr:mi);let Xe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Xe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new en(u.textureWidth,u.textureHeight,{format:ri,type:Xn,depthTexture:new $i(u.textureWidth,u.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new en(f.framebufferWidth,f.framebufferHeight,{format:ri,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(j){for(let Se=0;Se<j.removed.length;Se++){let Ce=j.removed[Se],We=E.indexOf(Ce);We>=0&&(E[We]=null,b[We].disconnect(Ce))}for(let Se=0;Se<j.added.length;Se++){let Ce=j.added[Se],We=E.indexOf(Ce);if(We===-1){for(let Xe=0;Xe<b.length;Xe++)if(Xe>=E.length){E.push(Ce),We=Xe;break}else if(E[Xe]===null){E[Xe]=Ce,We=Xe;break}if(We===-1)break}let Te=b[We];Te&&Te.connect(Ce)}}function Y(j,Se){Se===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Se.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Se=j.near,Ce=j.far;p.texture!==null&&(p.depthNear>0&&(Se=p.depthNear),p.depthFar>0&&(Ce=p.depthFar)),q.near=D.near=P.near=Se,q.far=D.far=P.far=Ce,(C!==q.near||O!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),C=q.near,O=q.far),q.layers.mask=j.layers.mask|6,P.layers.mask=q.layers.mask&-5,D.layers.mask=q.layers.mask&-3;let We=j.parent,Te=q.cameras;Y(q,We);for(let Xe=0;Xe<Te.length;Xe++)Y(Te[Xe],We);q.projectionMatrix.copy(P.projectionMatrix),q.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&j.isPerspectiveCamera&&(L={camera:j,fov:j.fov,zoom:j.zoom}),Z(j,q,We)};function Z(j,Se,Ce){Ce===null?j.matrix.copy(Se.matrixWorld):(j.matrix.copy(Ce.matrixWorld),j.matrix.invert(),j.matrix.multiply(Se.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Se.projectionMatrix),j.projectionMatrixInverse.copy(Se.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=$s*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(j){return m[j]};let se=null;function we(j,Se){if(h=Se.getViewerPose(c||o),g=Se,h!==null){let Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let We=!1;Ce.length!==q.cameras.length&&(q.cameras.length=0,We=!0);for(let Ke=0;Ke<Ce.length;Ke++){let ut=Ce[Ke],pt=null;if(f!==null)pt=f.getViewport(ut);else{let me=d.getViewSubImage(u,ut);pt=me.viewport,Ke===0&&(e.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(y))}let ae=B[Ke];ae===void 0&&(ae=new an,ae.layers.enable(Ke),ae.viewport=new Lt,B[Ke]=ae),ae.matrix.fromArray(ut.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ut.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(pt.x,pt.y,pt.width,pt.height),Ke===0&&(q.matrix.copy(ae.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),We===!0&&q.cameras.push(ae)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ke=d.getDepthInformation(Ce[0]);Ke&&Ke.isValid&&Ke.texture&&p.init(Ke,s.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ke=0;Ke<Ce.length;Ke++){let ut=Ce[Ke].camera;if(ut){let pt=m[ut];pt||(pt=new ha,m[ut]=pt);let ae=d.getCameraImage(ut);pt.sourceTexture=ae}}}}for(let Ce=0;Ce<b.length;Ce++){let We=E[Ce],Te=b[Ce];We!==null&&Te!==void 0&&Te.update(We,Se,c||o)}se&&se(j,Se),Se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Se}),g=null}let Le=new Qm;Le.setAnimationLoop(we),this.setAnimationLoop=function(j){se=j},this.dispose=function(){}}},B1=new Ge,cg=new et;cg.set(-1,0,0,0,1,0,0,0,1);function z1(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,fd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,v,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===hn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===hn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=e.get(m),M=v.envMap,y=v.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(cg),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H1(i,e,t,n){let s={},r={};function o(v,M){let y=M.program;n.uniformBlockBinding(v,y,s[v.id])}function a(v,M){let y=s[v.id];y===void 0&&(g(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",p));let b=M.program;n.updateUBOMapping(v,b);let E=e.render.frame;r[v.id]!==E&&(c(v),r[v.id]=E)}function l(v){let M=i.createBuffer(),y=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,_=y.length;E<_;E++){let S=y[E];if(Array.isArray(S))for(let L=0,P=S.length;L<P;L++)h(S[L],E,L,b);else h(S,E,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,y,b){if(u(v,M,y,b)===!0){let E=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){let P=_[L],D=x(P,!0);d(P,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,v.__data)}}function d(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function u(v,M,y,b){let E=v.value,_=M+"_"+y;if(Array.isArray(E)){b[_]===void 0&&(b[_]=[]);let S=b[_],L=!1;for(let P=0;P<E.length;P++)f(E[P],S,P)===!0&&(L=!0);return L}return f(E,b,_)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let b=M[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function g(v){let M=v.uniforms,y=0,b=16;for(let _=0,S=M.length;_<S;_++){let L=Array.isArray(M[_])?M[_]:[M[_]];for(let P=0,D=L.length;P<D;P++){let B=L[P],q=Array.isArray(B.value)?B.value:[B.value],C=Array.isArray(M[_])||Array.isArray(B.value),O=y;for(let k=0,$=q.length;k<$;k++){let Y=q[k],Z=x(Y,C),se=y%b,we=se%Z.boundary,Le=se+we;y+=we,Le!==0&&b-Le<Z.storage&&(y+=b-Le),k===0&&(O=y),y+=Z.storage}let G=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new G((y-O)/Float32Array.BYTES_PER_ELEMENT),B.__offset=O}}let E=y%b;return E>0&&(y+=b-E),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(v){let M=v.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var G1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function V1(){return Ni===null&&(Ni=new ws(G1,16,16,Cs,un),Ni.name="DFG_LUT",Ni.minFilter=Kt,Ni.magFilter=Kt,Ni.wrapS=ni,Ni.wrapT=ni,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var vh=class{constructor(e={}){let{canvas:t=vm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Xn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=f,p=new Set([Uc,Dc,Nc]),m=new Set([Xn,mi,fo,dr,Ic,Lc]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,E=null,_=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,B=null,q=null,C=null,O=null;this._outputColorSpace=jt;let G=0,k=0,$=null,Y=-1,Z=null,se=new Lt,we=new Lt,Le=null,j=new le(0),Se=0,Ce=t.width,We=t.height,Te=1,Xe=null,Ht=null,Ke=new Lt(0,0,Ce,We),ut=new Lt(0,0,Ce,We),pt=!1,ae=new Ts,me=new ac,de=!1,Pe=!1,be=new Ge,st=new I,ze=new Lt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function wt(){return $===null?Te:1}let F=n;function tn(A,U){return t.getContext(A,U)}let ft,Ft,ye,$t,qe,je,R,w,W,ce,oe,fe,ve,te,ie,ge,N,re,ee,xe,ue,pe,He;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",ot,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),F===null){let U="webgl2";if(F=tn(U,A),F===null)throw tn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(A){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Ze("WebGLRenderer: "+A.message),A}function lt(){ft=new eM(F),ft.init(),ue=new F1(F,ft),Ft=new Vv(F,ft,e,ue),ye=new D1(F,ft),Ft.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),q=F.createFramebuffer(),C=F.createFramebuffer(),O=F.createFramebuffer(),$t=new iM(F),qe=new v1,je=new U1(F,ft,ye,qe,Ft,ue,$t),R=new Qv(P),w=new r_(F),pe=new Hv(F,w),W=new tM(F,w,$t,pe),ce=new rM(F,W,w,pe,$t),re=new sM(F,Ft,je),ie=new Wv(qe),oe=new y1(P,R,ft,Ft,pe,ie),fe=new z1(P,qe),ve=new S1,te=new R1(ft),N=new zv(P,R,ye,ce,g,l),ge=new N1(P,ce,Ft),He=new H1(F,$t,Ft,ye),ee=new Gv(F,ft,$t),xe=new nM(F,ft,$t),$t.programs=oe.programs,P.capabilities=Ft,P.extensions=ft,P.properties=qe,P.renderLists=ve,P.shadowMap=ge,P.state=ye,P.info=$t}x!==Xn&&(L=new aM(x,t.width,t.height,a,s,r));let he=new Ed(P,F);this.xr=he,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(A){A!==void 0&&(Te=A,this.setSize(Ce,We,!1))},this.getSize=function(A){return A.set(Ce,We)},this.setSize=function(A,U,K=!0){if(he.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=A,We=U,t.width=Math.floor(A*Te),t.height=Math.floor(U*Te),K===!0&&(t.style.width=A+"px",t.style.height=U+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,U)},this.getDrawingBufferSize=function(A){return A.set(Ce*Te,We*Te).floor()},this.setDrawingBufferSize=function(A,U,K){Ce=A,We=U,Te=K,t.width=Math.floor(A*K),t.height=Math.floor(U*K),this.setViewport(0,0,A,U)},this.setEffects=function(A){if(x===Xn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let U=0;U<A.length;U++)if(A[U].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(se)},this.getViewport=function(A){return A.copy(Ke)},this.setViewport=function(A,U,K,V){A.isVector4?Ke.set(A.x,A.y,A.z,A.w):Ke.set(A,U,K,V),ye.viewport(se.copy(Ke).multiplyScalar(wt()).round())},this.getScissor=function(A){return A.copy(ut)},this.setScissor=function(A,U,K,V){A.isVector4?ut.set(A.x,A.y,A.z,A.w):ut.set(A,U,K,V),ye.scissor(we.copy(ut).multiplyScalar(wt()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(A){ye.setScissorTest(pt=A)},this.setOpaqueSort=function(A){Xe=A},this.setTransparentSort=function(A){Ht=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,U=!0,K=!0){let V=0;if(A){let X=!1;if($!==null){let Me=$.texture.format;X=p.has(Me)}if(X){let Me=$.texture.type,Ne=m.has(Me),_e=N.getClearColor(),Re=N.getClearAlpha(),Fe=_e.r,nt=_e.g,xt=_e.b;Ne?(v[0]=Fe,v[1]=nt,v[2]=xt,v[3]=Re,F.clearBufferuiv(F.COLOR,0,v)):(M[0]=Fe,M[1]=nt,M[2]=xt,M[3]=Re,F.clearBufferiv(F.COLOR,0,M))}else V|=F.COLOR_BUFFER_BIT}U&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",ot,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),N.dispose(),ve.dispose(),te.dispose(),je.dispose(),qe.dispose(),R.dispose(),ce.dispose(),W.dispose(),pe.dispose(),He.dispose(),oe.dispose(),he.dispose(),he.removeEventListener("sessionstart",Ff),he.removeEventListener("sessionend",kf),Bs.stop()};function Ve(A){A.preventDefault(),$o("WebGLRenderer: Context Lost."),D=!0}function ot(){$o("WebGLRenderer: Context Restored."),D=!1;let A=$t.autoReset,U=ge.enabled,K=ge.autoUpdate,V=ge.needsUpdate,X=ge.type;lt(),$t.autoReset=A,ge.enabled=U,ge.autoUpdate=K,ge.needsUpdate=V,ge.type=X}function Ee(A){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pt(A){let U=A.target;U.removeEventListener("dispose",Pt),xn(U)}function xn(A){fs(A),qe.remove(A)}function fs(A){let U=qe.get(A).programs;U!==void 0&&(U.forEach(function(K){oe.releaseProgram(K)}),A.isShaderMaterial&&oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,U,K,V,X,Me){U===null&&(U=mt);let Ne=X.isMesh&&X.matrixWorld.determinantAffine()<0,_e=w0(A,U,K,V,X);ye.setMaterial(V,Ne);let Re=K.index,Fe=1;if(V.wireframe===!0){if(Re=W.getWireframeAttribute(K),Re===void 0)return;Fe=2}let nt=K.drawRange,xt=K.attributes.position,De=nt.start*Fe,_t=(nt.start+nt.count)*Fe;Me!==null&&(De=Math.max(De,Me.start*Fe),_t=Math.min(_t,(Me.start+Me.count)*Fe)),Re!==null?(De=Math.max(De,0),_t=Math.min(_t,Re.count)):xt!=null&&(De=Math.max(De,0),_t=Math.min(_t,xt.count));let nn=_t-De;if(nn<0||nn===1/0)return;pe.setup(X,V,_e,K,Re);let Ot,kt=ee;if(Re!==null&&(Ot=w.get(Re),kt=xe,kt.setIndex(Ot)),X.isMesh)V.wireframe===!0?(ye.setLineWidth(V.wireframeLinewidth*wt()),kt.setMode(F.LINES)):kt.setMode(F.TRIANGLES);else if(X.isLine){let An=V.linewidth;An===void 0&&(An=1),ye.setLineWidth(An*wt()),X.isLineSegments?kt.setMode(F.LINES):X.isLineLoop?kt.setMode(F.LINE_LOOP):kt.setMode(F.LINE_STRIP)}else X.isPoints?kt.setMode(F.POINTS):X.isSprite&&kt.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))kt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let An=X._multiDrawStarts,Ue=X._multiDrawCounts,Nn=X._multiDrawCount,Et=Re?w.get(Re).bytesPerElement:1,zs=qe.get(V).currentProgram.getUniforms();for(let Rn=0;Rn<Nn;Rn++)zs.setValue(F,"_gl_DrawID",Rn),kt.render(An[Rn]/Et,Ue[Rn])}else if(X.isInstancedMesh)kt.renderInstances(De,nn,X.count);else if(K.isInstancedBufferGeometry){let An=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ue=Math.min(K.instanceCount,An);kt.renderInstances(De,nn,Ue)}else kt.render(De,nn)};function Uf(A,U,K,V){B!==null&&A.isNodeMaterial&&B.setObject(V,A),de===!0&&ie.setState(A,K,!1),A.transparent===!0&&A.side===Nt&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,Io(A,U,V),A.side=Li,A.needsUpdate=!0,Io(A,U,V),A.side=Nt):Io(A,U,V)}this.compile=function(A,U,K=null){K===null&&(K=A),B!==null&&B.renderStart(A,U,K),E=te.get(K),E.init(U),S.push(E),K.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),A!==K&&A.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),B!==null&&B.updateLights(E.state.lightsArray),Pe=this.localClippingEnabled,de=ie.init(this.clippingPlanes,Pe),de===!0&&ie.setGlobalState(this.clippingPlanes,U),B!==null&&ge.render(E.state.shadowsArray,K,U);let V=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Me=X.material;if(Me)if(Array.isArray(Me))for(let Ne=0;Ne<Me.length;Ne++){let _e=Me[Ne];Uf(_e,K,U,X),V.add(_e)}else Uf(Me,K,U,X),V.add(Me)}),E=S.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(A,U,K=null){let V=this.compile(A,U,K);return new Promise(X=>{function Me(){if(V.forEach(function(Ne){let Re=qe.get(Ne).currentProgram;(Re===void 0||Re.isReady())&&V.delete(Ne)}),V.size===0){X(A);return}setTimeout(Me,10)}ft.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let tu=null;function S0(A){tu&&tu(A)}function Ff(){Bs.stop()}function kf(){Bs.start()}let Bs=new Qm;Bs.setAnimationLoop(S0),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(A){tu=A,he.setAnimationLoop(A),A===null?Bs.stop():Bs.start()},he.addEventListener("sessionstart",Ff),he.addEventListener("sessionend",kf),this.render=function(A,U){if(U!==void 0&&U.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(A,U);let K=he.enabled===!0&&he.isPresenting===!0,V=L!==null&&($===null||K)&&L.begin(P,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(U),U=he.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,U,$),E=te.get(A,S.length),E.init(U),E.state.textureUnits=je.getTextureUnits(),S.push(E),be.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?me.setFromArrayCamera(U):ae.setFromProjectionMatrix(be,ii,U.reversedDepth),Pe=this.localClippingEnabled,de=ie.init(this.clippingPlanes,Pe),b=ve.get(A,_.length),b.init(),_.push(b),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Ne=P.xr.getDepthSensingMesh();Ne!==null&&nu(Ne,U,-1/0,P.sortObjects)}nu(A,U,0,P.sortObjects),b.finish(),B!==null&&B.updateLights(E.state.lightsArray),P.sortObjects===!0&&b.sort(Xe,Ht),gt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,gt&&N.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),de===!0&&ie.beginShadows();let X=E.state.shadowsArray;if(ge.render(X,A,U),de===!0&&ie.endShadows(),(V&&L.hasRenderPass())===!1){let Ne=b.opaque,_e=b.transmissive;if(E.setupLights(),U.isArrayCamera){let Re=U.cameras;if(_e.length>0)for(let Fe=0,nt=Re.length;Fe<nt;Fe++){let xt=Re[Fe];Bf(Ne,_e,A,xt)}gt&&N.render(A);for(let Fe=0,nt=Re.length;Fe<nt;Fe++){let xt=Re[Fe];Of(b,A,xt,xt.viewport)}}else _e.length>0&&Bf(Ne,_e,A,U),gt&&N.render(A),Of(b,A,U)}$!==null&&k===0&&(je.updateMultisampleRenderTarget($),je.updateRenderTargetMipmap($)),V&&L.end(P),A.isScene===!0&&A.onAfterRender(P,A,U),pe.resetDefaultState(),Y=-1,Z=null,S.pop(),S.length>0?(E=S[S.length-1],je.setTextureUnits(E.state.textureUnits),de===!0&&ie.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,B!==null&&B.renderEnd()};function nu(A,U,K,V){if(A.visible===!1)return;if(A.layers.test(U.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(U);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let Ne=U.isArrayCamera?me:ae;if(!A.frustumCulled||A.intersectsFrustum(Ne)){V&&ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);let _e=ce.update(A),Re=A.material;Re.visible&&b.push(A,_e,Re,K,ze.z,null,U)}}else if(A.isMesh||A.isLine||A.isPoints){let Ne=U.isArrayCamera?me:ae;if(!A.frustumCulled||A.intersectsFrustum(Ne)){let _e=ce.update(A),Re=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ze.copy(A.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ze.copy(_e.boundingSphere.center)),ze.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(Re)){let Fe=_e.groups;for(let nt=0,xt=Fe.length;nt<xt;nt++){let De=Fe[nt],_t=Re[De.materialIndex];_t&&_t.visible&&b.push(A,_e,_t,K,ze.z,De,U)}}else Re.visible&&b.push(A,_e,Re,K,ze.z,null,U)}}}let Me=A.children;for(let Ne=0,_e=Me.length;Ne<_e;Ne++)nu(Me[Ne],U,K,V)}function Of(A,U,K,V){let{opaque:X,transmissive:Me,transparent:Ne}=A;E.setupLightsView(K),de===!0&&ie.setGlobalState(P.clippingPlanes,K),V&&ye.viewport(se.copy(V)),X.length>0&&xl(X,U,K),Me.length>0&&xl(Me,U,K),Ne.length>0&&xl(Ne,U,K),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Bf(A,U,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){let De=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new en(1,1,{generateMipmaps:!0,type:De?un:Xn,minFilter:On,samples:Math.max(4,Ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let Me=E.state.transmissionRenderTarget[V.id],Ne=V.viewport||se;Me.setSize(Ne.z*P.transmissionResolutionScale,Ne.w*P.transmissionResolutionScale);let _e=P.getRenderTarget(),Re=P.getActiveCubeFace(),Fe=P.getActiveMipmapLevel();P.setRenderTarget(Me),P.getClearColor(j),Se=P.getClearAlpha(),Se<1&&P.setClearColor(16777215,.5),P.clear(),gt&&N.render(K);let nt=P.toneMapping;P.toneMapping=si;let xt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),de===!0&&ie.setGlobalState(P.clippingPlanes,V),xl(A,K,V),je.updateMultisampleRenderTarget(Me),je.updateRenderTargetMipmap(Me),ft.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let _t=0,nn=U.length;_t<nn;_t++){let Ot=U[_t],{object:kt,geometry:An,material:Ue,group:Nn}=Ot;if(Ue.side===Nt&&kt.layers.test(V.layers)){let Et=Ue.side;Ue.side=hn,Ue.needsUpdate=!0,zf(kt,K,V,An,Ue,Nn),Ue.side=Et,Ue.needsUpdate=!0,De=!0}}De===!0&&(je.updateMultisampleRenderTarget(Me),je.updateRenderTargetMipmap(Me))}P.setRenderTarget(_e,Re,Fe),P.setClearColor(j,Se),xt!==void 0&&(V.viewport=xt),P.toneMapping=nt}function xl(A,U,K){let V=U.isScene===!0?U.overrideMaterial:null;for(let X=0,Me=A.length;X<Me;X++){let Ne=A[X],{object:_e,geometry:Re,group:Fe}=Ne,nt=Ne.material;nt.allowOverride===!0&&V!==null&&(nt=V),_e.layers.test(K.layers)&&zf(_e,U,K,Re,nt,Fe)}}function zf(A,U,K,V,X,Me){B!==null&&X.isNodeMaterial&&B.setObject(A,X),A.onBeforeRender(P,U,K,V,X,Me),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(P,U,K,V,A,Me),X.transparent===!0&&X.side===Nt&&X.forceSinglePass===!1?(X.side=hn,X.needsUpdate=!0,P.renderBufferDirect(K,U,V,X,A,Me),X.side=Li,X.needsUpdate=!0,P.renderBufferDirect(K,U,V,X,A,Me),X.side=Nt):P.renderBufferDirect(K,U,V,X,A,Me),A.onAfterRender(P,U,K,V,X,Me)}function Hf(A){let U=0;for(let K of A)K.texture!==null&&U++;return U}function Io(A,U,K){U.isScene!==!0&&(U=mt);let V=qe.get(A),X=E.state.lights,Me=E.state.shadowsArray,Ne=X.state.version,_e=oe.getParameters(A,X.state,Me,U,K,E.state.lightProbeGridArray),Re=oe.getProgramCacheKey(_e),Fe=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let nt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;V.envMap=R.get(A.envMap||V.environment,nt),V.envMapRotation=V.environment!==null&&A.envMap===null?U.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",Pt),Fe=new Map,V.programs=Fe,V.programVariants=new Map);let xt=Fe.get(Re);if(xt!==void 0){if(V.currentProgram===xt&&V.lightsStateVersion===Ne)return Vf(A,_e),xt}else _e.uniforms=oe.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,K,_e),A.onBeforeCompile(_e,P),xt=oe.acquireProgram(_e,Re),Fe.set(Re,xt),V.uniforms=_e.uniforms;let De=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(De.clippingPlanes=ie.uniform),Vf(A,_e),V.needsLights=E0(A),V.lightsStateVersion=Ne,V.needsLights&&(De.ambientLightColor.value=X.state.ambient,De.lightProbe.value=X.state.probe,De.sunLights.value=X.state.sun,De.sunLightShadows.value=X.state.sunShadow,De.directionalLights.value=X.state.directional,De.directionalLightShadows.value=X.state.directionalShadow,De.spotLights.value=X.state.spot,De.spotLightShadows.value=X.state.spotShadow,De.rectAreaLights.value=X.state.rectArea,De.ltc_1.value=X.state.rectAreaLTC1,De.ltc_2.value=X.state.rectAreaLTC2,De.pointLights.value=X.state.point,De.pointLightShadows.value=X.state.pointShadow,De.hemisphereLights.value=X.state.hemi,De.sunShadowMatrix.value=X.state.sunShadowMatrix,De.sunShadowCascade.value=X.state.sunShadowCascade,De.directionalShadowMatrix.value=X.state.directionalShadowMatrix,De.spotLightMatrix.value=X.state.spotLightMatrix,De.spotLightMap.value=X.state.spotLightMap,De.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Hf(E.state.lightProbeGridArray),V.currentProgram=xt,V.uniformsList=null,xt}function b0(A,U,K,V,X){let Me=qe.get(A),Ne=Me.currentProgram.id+","+V+","+X,_e=Me.programVariants.get(Ne);return _e===void 0?(_e=Io(A,U,K),Me.programVariants.set(Ne,_e)):(Me.currentProgram=_e,Me.uniformsList=null,Me.outputColorSpace=V,Me.toneMapping=X),_e}function Gf(A){if(A.uniformsList===null){let U=A.currentProgram.getUniforms();A.uniformsList=xo.seqWithValue(U.seq,A.uniforms)}return A.uniformsList}function Vf(A,U){let K=qe.get(A);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function w0(A,U,K,V,X){U.isScene!==!0&&(U=mt),je.resetTextureUnits();let Me=U.fog,Ne=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,_e=$===null?P.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:at.workingColorSpace,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Fe=R.get(V.envMap||Ne,Re),nt=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,xt=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),De=!!K.morphAttributes.position,_t=!!K.morphAttributes.normal,nn=!!K.morphAttributes.color,Ot=si;V.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ot=P.toneMapping);let kt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,An=kt!==void 0?kt.length:0,Ue=qe.get(V),Nn=E.state.lights;if(de===!0&&(Pe===!0||A!==Z)){let qt=A===Z&&V.id===Y;ie.setState(V,A,qt)}let Et=!1,zs=!1;V.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Nn.state.version||X.isBatchedMesh&&Ue.batching===!1||!X.isBatchedMesh&&Ue.batching===!0||X.isBatchedMesh&&Ue.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Ue.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Ue.instancing===!1||!X.isInstancedMesh&&Ue.instancing===!0||X.isSkinnedMesh&&Ue.skinning===!1||!X.isSkinnedMesh&&Ue.skinning===!0||X.isInstancedMesh&&Ue.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ue.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ue.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ue.instancingMorph===!1&&X.morphTexture!==null||Ue.envMap!==Fe||V.fog===!0&&Ue.fog!==Me||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ie.numPlanes||Ue.numIntersection!==ie.numIntersection)||Ue.vertexAlphas!==nt||Ue.vertexTangents!==xt||Ue.morphTargets!==De||Ue.morphNormals!==_t||Ue.morphColors!==nn||Ue.morphTargetsCount!==An||Ue.numLightProbeGrids!==Hf(E.state.lightProbeGridArray)?Et=!0:(Ue.outputColorSpace!==_e||Ue.toneMapping!==Ot)&&(zs=!0):(Et=!0,Ue.__version=V.version);let Rn=Ue.currentProgram;(Et===!0||zs===!0)&&(Rn=zs===!0?b0(V,U,X,_e,Ot):Io(V,U,X),B&&V.isNodeMaterial&&B.onUpdateProgram(V,Rn,Ue));let _l=!1,ps=!1,Hs=!1,St=Rn.getUniforms(),Sn=Ue.uniforms;if(ye.useProgram(Rn.program)&&(_l=!0,ps=!0,Hs=!0),V.id!==Y&&(Y=V.id,ps=!0),_l||Z!==A){ye.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(F,"projectionMatrix",A.projectionMatrix),St.setValue(F,"viewMatrix",A.matrixWorldInverse);let _n=St.map.cameraPosition;_n!==void 0&&_n.setValue(F,st.setFromMatrixPosition(A.matrixWorld)),Ft.logarithmicDepthBuffer&&St.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&St.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,ps=!0,Hs=!0)}if(Ue.needsLights&&(Nn.state.sunShadowMap.length>0&&St.setValue(F,"sunShadowMap",Nn.state.sunShadowMap,je),Nn.state.directionalShadowMap.length>0&&St.setValue(F,"directionalShadowMap",Nn.state.directionalShadowMap,je),Nn.state.spotShadowMap.length>0&&St.setValue(F,"spotShadowMap",Nn.state.spotShadowMap,je),Nn.state.pointShadowMap.length>0&&St.setValue(F,"pointShadowMap",Nn.state.pointShadowMap,je)),X.isSkinnedMesh){St.setOptional(F,X,"bindMatrix"),St.setOptional(F,X,"bindMatrixInverse");let qt=X.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),St.setValue(F,"boneTexture",qt.boneTexture,je))}X.isBatchedMesh&&(St.setOptional(F,X,"batchingTexture"),St.setValue(F,"batchingTexture",X._matricesTexture,je),St.setOptional(F,X,"batchingIdTexture"),St.setValue(F,"batchingIdTexture",X._indirectTexture,je),St.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&St.setValue(F,"batchingColorTexture",X._colorsTexture,je));let li=K.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&re.update(X,K,Rn),(ps||Ue.receiveShadow!==X.receiveShadow)&&(Ue.receiveShadow=X.receiveShadow,St.setValue(F,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Sn.envMapIntensity.value=U.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=V1()),ps){if(St.setValue(F,"toneMappingExposure",P.toneMappingExposure),Ue.needsLights&&T0(Sn,Hs),Me&&V.fog===!0&&fe.refreshFogUniforms(Sn,Me),fe.refreshMaterialUniforms(Sn,V,Te,We,E.state.transmissionRenderTarget[A.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let qt=y,_n=0;for(let Oi of E.state.lightProbeGridArray)Oi.texture!==null&&(qt.textures[_n]=Oi.texture,qt.min[_n]=Oi.boundingBox.min,qt.max[_n]=Oi.boundingBox.max,qt.resolution[_n]=Oi.resolution,_n++);for(let Oi in qt)qt[Oi].length=_n;Sn.probesSH.value=qt.textures,Sn.probesMin.value=qt.min,Sn.probesMax.value=qt.max,Sn.probesResolution.value=qt.resolution}xo.upload(F,Gf(Ue),Sn,je)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(xo.upload(F,Gf(Ue),Sn,je),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&St.setValue(F,"center",X.center),St.setValue(F,"modelViewMatrix",X.modelViewMatrix),St.setValue(F,"normalMatrix",X.normalMatrix),St.setValue(F,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let qt=V.uniformsGroups;for(let _n=0,Oi=qt.length;_n<Oi;_n++){let Xf=qt[_n];He.update(Xf,Rn),He.bind(Xf,Rn)}}return Rn}function T0(A,U){A.ambientLightColor.needsUpdate=U,A.lightProbe.needsUpdate=U,A.sunLights.needsUpdate=U,A.sunLightShadows.needsUpdate=U,A.directionalLights.needsUpdate=U,A.directionalLightShadows.needsUpdate=U,A.pointLights.needsUpdate=U,A.pointLightShadows.needsUpdate=U,A.spotLights.needsUpdate=U,A.spotLightShadows.needsUpdate=U,A.rectAreaLights.needsUpdate=U,A.hemisphereLights.needsUpdate=U}function E0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,U,K){let V=qe.get(A);V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),qe.get(A.texture).__webglTexture=U,qe.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,U){let K=qe.get(A);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(A,U=0,K=0){$=A,G=U,k=K;let V=null,X=!1,Me=!1;if(A){let _e=qe.get(A);if(_e.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(F.FRAMEBUFFER,_e.__webglFramebuffer),se.copy(A.viewport),we.copy(A.scissor),Le=A.scissorTest,ye.viewport(se),ye.scissor(we),ye.setScissorTest(Le),Y=-1;return}else if(_e.__webglFramebuffer===void 0)je.setupRenderTarget(A);else if(_e.__hasExternalTextures)je.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let nt=A.depthTexture;if(_e.__boundDepthTexture!==nt){if(nt!==null&&qe.has(nt)&&(A.width!==nt.image.width||A.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(A)}}let Re=A.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Me=!0);let Fe=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Fe[U])?V=Fe[U][K]:V=Fe[U],X=!0):A.samples>0&&je.useMultisampledRTT(A)===!1?V=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(Fe)?V=Fe[K]:V=Fe,se.copy(A.viewport),we.copy(A.scissor),Le=A.scissorTest}else se.copy(Ke).multiplyScalar(Te).floor(),we.copy(ut).multiplyScalar(Te).floor(),Le=pt;if(K!==0&&(V=q),ye.bindFramebuffer(F.FRAMEBUFFER,V)&&ye.drawBuffers(A,V),ye.viewport(se),ye.scissor(we),ye.setScissorTest(Le),X){let _e=qe.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,K)}else if(Me){let _e=U;for(let Re=0;Re<A.textures.length;Re++){let Fe=qe.get(A.textures[Re]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Re,Fe.__webglTexture,K,_e)}}else if(A!==null&&K!==0){let _e=qe.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_e.__webglTexture,K)}Y=-1};function Wf(A){let U=qe.get(A);return(U.__readFormat!==A.format||U.__readType!==A.type)&&(U.__readFormat=A.format,U.__readType=A.type,U.__formatReadable=Ft.textureFormatReadable(A.format),U.__typeReadable=Ft.textureTypeReadable(A.type)),U}this.readRenderTargetPixels=function(A,U,K,V,X,Me,Ne,_e=0){if(!(A&&A.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne],Array.isArray(Re)&&(Re=Re[0])),Re){ye.bindFramebuffer(F.FRAMEBUFFER,Re);try{let Fe=A.textures[_e],nt=Fe.format,xt=Fe.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);let De=Wf(Fe);if(De.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=A.width-V&&K>=0&&K<=A.height-X&&F.readPixels(U,K,V,X,ue.convert(nt),ue.convert(xt),Me)}finally{let Fe=$!==null?qe.get($).__webglFramebuffer:null;ye.bindFramebuffer(F.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,U,K,V,X,Me,Ne,_e=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne],Array.isArray(Re)&&(Re=Re[0])),Re)if(U>=0&&U<=A.width-V&&K>=0&&K<=A.height-X){ye.bindFramebuffer(F.FRAMEBUFFER,Re);let Fe=A.textures[_e],nt=Fe.format,xt=Fe.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_e);let De=Wf(Fe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.bufferData(F.PIXEL_PACK_BUFFER,Me.byteLength,F.STREAM_READ),F.readPixels(U,K,V,X,ue.convert(nt),ue.convert(xt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let nn=$!==null?qe.get($).__webglFramebuffer:null;ye.bindFramebuffer(F.FRAMEBUFFER,nn);let Ot=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Sm(F,Ot,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,_t),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Me),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(_t),F.deleteSync(Ot),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,U=null,K=0){let V=Math.pow(2,-K),X=Math.floor(A.image.width*V),Me=Math.floor(A.image.height*V),Ne=U!==null?U.x:0,_e=U!==null?U.y:0;je.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,Ne,_e,X,Me),ye.unbindTexture()},this.copyTextureToTexture=function(A,U,K=null,V=null,X=0,Me=0){let Ne,_e,Re,Fe,nt,xt,De,_t,nn,Ot=A.isCompressedTexture?A.mipmaps[Me]:A.image;if(K!==null)Ne=K.max.x-K.min.x,_e=K.max.y-K.min.y,Re=K.isBox3?K.max.z-K.min.z:1,Fe=K.min.x,nt=K.min.y,xt=K.isBox3?K.min.z:0;else{let St=Math.pow(2,-X);Ne=Math.floor(Ot.width*St),_e=Math.floor(Ot.height*St),A.isDataArrayTexture?Re=Ot.depth:A.isData3DTexture?Re=Math.floor(Ot.depth*St):Re=1,Fe=0,nt=0,xt=0}V!==null?(De=V.x,_t=V.y,nn=V.z):(De=0,_t=0,nn=0);let kt=ue.convert(U.format),An=ue.convert(U.type),Ue;U.isData3DTexture?(je.setTexture3D(U,0),Ue=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(je.setTexture2DArray(U,0),Ue=F.TEXTURE_2D_ARRAY):(je.setTexture2D(U,0),Ue=F.TEXTURE_2D),ye.activeTexture(F.TEXTURE0),ye.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),ye.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ye.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let Nn=ye.getParameter(F.UNPACK_ROW_LENGTH),Et=ye.getParameter(F.UNPACK_IMAGE_HEIGHT),zs=ye.getParameter(F.UNPACK_SKIP_PIXELS),Rn=ye.getParameter(F.UNPACK_SKIP_ROWS),_l=ye.getParameter(F.UNPACK_SKIP_IMAGES);ye.pixelStorei(F.UNPACK_ROW_LENGTH,Ot.width),ye.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ot.height),ye.pixelStorei(F.UNPACK_SKIP_PIXELS,Fe),ye.pixelStorei(F.UNPACK_SKIP_ROWS,nt),ye.pixelStorei(F.UNPACK_SKIP_IMAGES,xt);let ps=A.isDataArrayTexture||A.isData3DTexture,Hs=U.isDataArrayTexture||U.isData3DTexture;if(A.isDepthTexture){let St=qe.get(A),Sn=qe.get(U),li=qe.get(St.__renderTarget),qt=qe.get(Sn.__renderTarget);ye.bindFramebuffer(F.READ_FRAMEBUFFER,li.__webglFramebuffer),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let _n=0;_n<Re;_n++)ps&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.get(A).__webglTexture,X,xt+_n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.get(U).__webglTexture,Me,nn+_n)),F.blitFramebuffer(Fe,nt,Fe+Ne,nt+_e,De,_t,De+Ne,_t+_e,F.DEPTH_BUFFER_BIT,F.NEAREST);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||qe.has(A)){let St=qe.get(A),Sn=qe.get(U);ye.bindFramebuffer(F.READ_FRAMEBUFFER,C),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let li=0;li<Re;li++)ps?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.__webglTexture,X,xt+li):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,St.__webglTexture,X),Hs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Sn.__webglTexture,Me,nn+li):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Sn.__webglTexture,Me),X!==0?F.blitFramebuffer(Fe,nt,Fe+Ne,nt+_e,De,_t,De+Ne,_t+_e,F.COLOR_BUFFER_BIT,F.NEAREST):Hs?F.copyTexSubImage3D(Ue,Me,De,_t,nn+li,Fe,nt,Ne,_e):F.copyTexSubImage2D(Ue,Me,De,_t,Fe,nt,Ne,_e);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Hs?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Ue,Me,De,_t,nn,Ne,_e,Re,kt,An,Ot.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Ue,Me,De,_t,nn,Ne,_e,Re,kt,Ot.data):F.texSubImage3D(Ue,Me,De,_t,nn,Ne,_e,Re,kt,An,Ot):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Me,De,_t,Ne,_e,kt,An,Ot.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Me,De,_t,Ot.width,Ot.height,kt,Ot.data):F.texSubImage2D(F.TEXTURE_2D,Me,De,_t,Ne,_e,kt,An,Ot);ye.pixelStorei(F.UNPACK_ROW_LENGTH,Nn),ye.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et),ye.pixelStorei(F.UNPACK_SKIP_PIXELS,zs),ye.pixelStorei(F.UNPACK_SKIP_ROWS,Rn),ye.pixelStorei(F.UNPACK_SKIP_IMAGES,_l),Me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Ue),ye.unbindTexture()},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?je.setTextureCube(A,0):A.isData3DTexture?je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?je.setTexture2DArray(A,0):je.setTexture2D(A,0),ye.unbindTexture()},this.resetState=function(){G=0,k=0,$=null,ye.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var yo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Qn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},X1=new ns(-1,1,1,-1,0,1),Ad=class extends At{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}},q1=new Ad,Ps=class{constructor(e){this._mesh=new Q(q1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,X1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var bh=class extends Qn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=os.clone(e.uniforms),this.material=new yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ps(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ja=class extends Qn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},wh=class extends Qn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Th=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ne);this._width=n.width,this._height=n.height,t=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:un}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bh(yo),this.copyPass.material.blending=ss,this.timer=new La}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ja!==void 0&&(o instanceof ja?n=!0:o instanceof wh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Eh=class extends Qn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new le}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var hg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var vo=class i extends Qn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ne(e.x,e.y):new ne(256,256),this.clearColor=new le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new en(r,o,{type:un,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new en(r,o,{type:un,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new en(r,o,{type:un,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=hg;this.highPassUniforms=os.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ne(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=os.clone(yo.uniforms),this.blendMaterial=new yt({uniforms:this.copyUniforms,vertexShader:yo.vertexShader,fragmentShader:yo.fragmentShader,premultipliedAlpha:!0,blending:Ct,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new le,this._oldClearAlpha=1,this._basic=new rt,this._fsQuad=new Ps(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ne(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new yt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ne(.5,.5)},direction:{value:new ne(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};vo.BlurDirectionX=new ne(1,0);vo.BlurDirectionY=new ne(0,1);var Qa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ah=class extends Qn{constructor(){super(),this.isOutputPass=!0,this.uniforms=os.clone(Qa.uniforms),this.material=new io({name:Qa.name,uniforms:this.uniforms,vertexShader:Qa.vertexShader,fragmentShader:Qa.fragmentShader}),this._fsQuad=new Ps(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===Tt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Da?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ka?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===za?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Oa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Rd(i,e){if(e===td)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===mo||e===Ya){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===mo)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Mo(i){let e=new Map,t=new Map,n=i.clone();return ug(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ug(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ug(i.children[n],e.children[n],t)}var Rh=class extends Ii{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Ch(t,dt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Ch(t,dt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Zd(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=is.extractUrlBase(e);o=is.resolveURL(c,this.path)}else o=is.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ro(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===gg){try{o[dt.KHR_BINARY_GLTF]=new Jd(e)}catch(d){s&&s(d);return}r=JSON.parse(o[dt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new sf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case dt.KHR_MATERIALS_UNLIT:o[d]=new Nd;break;case dt.KHR_DRACO_MESH_COMPRESSION:o[d]=new $d(r,this.dracoLoader);break;case dt.KHR_TEXTURE_TRANSFORM:o[d]=new jd;break;case dt.KHR_MESH_QUANTIZATION:o[d]=new Qd;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function K1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Zt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ld=class{constructor(e){this.parser=e,this.name=dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new le(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Un);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new As(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Pa(h),c.distance=d;break;case"spot":c=new Ca(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ui(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Nd=class{constructor(){this.name=dt.KHR_MATERIALS_UNLIT}getMaterialType(){return rt}extendParams(e,t,n){let s=[];e.color=new le(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Un),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,jt))}return Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ud=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(r,r)}return Promise.all(s)}},Fd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Od=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new le(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Un)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,jt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Hd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new le().setRGB(r[0],r[1],r[2],Un),Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_IOR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Vd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new le().setRGB(r[0],r[1],r[2],Un),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,jt)),Promise.all(s)}},Wd=class{constructor(e){this.parser=e,this.name=dt.EXT_MATERIALS_BUMP}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Zt(this.parser,e,this.name)!==null?kn:null}extendMaterialParams(e,t){let n=Zt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},qd=class{constructor(e){this.parser=e,this.name=dt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Yd=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Kd=class{constructor(e){this.parser=e,this.name=dt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ch=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}},Zd=class{constructor(e){this.name=dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==oi.TRIANGLES&&c.mode!==oi.TRIANGLE_STRIP&&c.mode!==oi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),d=h.isGroup?h.children:[h],u=c[0].count,f=[];for(let g of d){let x=new Ge,p=new I,m=new ln,v=new I(1,1,1),M=new ra(g.geometry,g.material,u);for(let b=0;b<u;b++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,b),l.SCALE&&v.fromBufferAttribute(l.SCALE,b),M.setMatrixAt(b,x.compose(p,m,v));let y=null;for(let b in l)if(b==="_COLOR_0"){let E=l[b];M.instanceColor=new Ki(E.array,E.itemSize,E.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(y===null){let _=M.geometry;y=new At,y.name=_.name;for(let S in _.attributes)y.setAttribute(S,_.attributes[S]);for(let S in _.morphAttributes)y.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(let S of _.groups)y.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),M.geometry=y}let E=l[b];y.setAttribute(b,new Ki(E.array,E.itemSize,E.normalized))}Gt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},gg="glTF",el=12,dg={JSON:1313821514,BIN:5130562},Jd=class{constructor(e){this.name=dt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,el),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-el,r=new DataView(e,el),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===dg.JSON){let c=new Uint8Array(e,el+o,a);this.content=n.decode(c)}else if(l===dg.BIN){let c=el+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$d=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let d=tf[h]||h.toLowerCase();a[d]=o[h]}for(let h in e.attributes){let d=tf[h]||h.toLowerCase();if(o[h]!==void 0){let u=n.accessors[e.attributes[h]],f=So[u.componentType];c[d]=f.name,l[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let x=f.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}d(f)},a,c,Un,u)})})}},jd=class{constructor(){this.name=dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Qd=class{constructor(){this.name=dt.KHR_MESH_QUANTIZATION}},Ph=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,g=e*c,x=g-c,p=-2*f+3*u,m=f-u,v=1-p,M=m-u+d;for(let y=0;y!==a;y++){let b=o[x+y+a],E=o[x+y+l]*h,_=o[g+y+a],S=o[g+y]*h;r[y]=v*b+M*E+p*_+m*S}return r}},Z1=new ln,ef=class extends Ph{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Z1.fromArray(r).normalize().toArray(r),r}},oi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},So={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fg={9728:Qt,9729:Kt,9984:Cc,9985:uo,9986:ur,9987:On},pg={33071:ni,33648:Ss,10497:Ms},Cd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},tf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},J1={CUBICSPLINE:void 0,LINEAR:Js,STEP:Zs},Pd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new rr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Li})),i.DefaultMaterial}function pr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ui(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function j1(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(u)}if(s){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Q1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function eS(i){let e,t=i.extensions&&i.extensions[dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Id(t.attributes):e=i.indices+":"+Id(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Id(i.targets[n]);return e}function Id(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function nf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var nS=new Ge,sf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new K1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ar(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ia(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ro(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return pr(r,a,s),Ui(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[dt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(is.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Cd[s.type],a=So[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new It(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Cd[s.type],c=So[s.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,p;if(f&&f!==d){let m=Math.floor(u/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,M=t.cache.get(v);M||(x=new c(a,m*f,s.count*f/h),M=new js(x,f/h),t.cache.add(v,M)),p=new bs(M,l,u%f/h,g)}else a===null?x=new c(s.count*l):x=new c(a,u,s.count*l),p=new It(x,l,g);if(s.sparse!==void 0){let m=Cd.SCALAR,v=So[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,b=new v(o[1],M,s.sparse.count*m),E=new c(o[2],y,s.sparse.count*l);a!==null&&(p=new It(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,S=b.length;_<S;_++){let L=b[_];if(p.setX(L,E[_*l]),l>=2&&p.setY(L,E[_*l+1]),l>=3&&p.setZ(L,E[_*l+2]),l>=4&&p.setW(L,E[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=fg[u.magFilter]||Kt,h.minFilter=fg[u.minFilter]||On,h.wrapS=pg[u.wrapS]||Ms,h.wrapT=pg[u.wrapT]||Ms,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==Kt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(u){return new Promise(function(f,g){t.parse(u,f,g)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(f,g){let x=f;t.isImageBitmapLoader===!0&&(x=function(p){let m=new cn(p);m.needsUpdate=!0,f(m)}),t.load(is.resolveURL(u,r.path),x,void 0,g)})})}let d=h.then(function(u){return c===!0&&a.revokeObjectURL(l),Ui(u,o),u.userData.mimeType=o.mimeType||tS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[dt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[dt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new $r,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zi,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return rr}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[dt.KHR_MATERIALS_UNLIT]){let d=s[dt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new le(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Un),a.opacity=u[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,jt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Nt);let h=r.alphaMode||Pd.OPAQUE;if(h===Pd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Pd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==rt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ne(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==rt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==rt){let d=r.emissiveFactor;a.emissive=new le().setRGB(d[0],d[1],d[2],Un)}return r.emissiveTexture!==void 0&&o!==rt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,jt)),Promise.all(c).then(function(){let d=new o(a);return r.name&&(d.name=r.name),Ui(d,r),t.associations.set(d,{materials:e}),r.extensions&&pr(s,d,r),d})}createUniqueName(e){let t=Ut.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return mg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=eS(c),d=s[h];if(d)o.push(d.promise);else{let u;c.extensions&&c.extensions[dt.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=mg(new At,c,t),c.mode===oi.TRIANGLE_STRIP?u=u.then(f=>Rd(f,Ya)):c.mode===oi.TRIANGLE_FAN&&(u=u.then(f=>Rd(f,mo))),s[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?$1(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let f=0,g=h.length;f<g;f++){let x=h[f],p=o[f],m,v=c[f];if(p.mode===oi.TRIANGLES||p.mode===oi.TRIANGLE_STRIP||p.mode===oi.TRIANGLE_FAN||p.mode===void 0){let M=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&y?new tr(x,v):new Q(x,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===oi.LINES)m=new nr(x,v);else if(p.mode===oi.LINE_STRIP)m=new Ji(x,v);else if(p.mode===oi.LINE_LOOP)m=new oa(x,v);else if(p.mode===oi.POINTS)m=new ir(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Q1(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ui(m,r),p.extensions&&pr(s,m,p),t.assignFinalMaterial(m),d.push(m)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&pr(s,d[0],r),d[0];let u=new Qe;r.extensions&&pr(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new an(gh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ns(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ui(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let d=o[c];if(d){a.push(d);let u=new Ge;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new sa(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){let f=s.channels[d],g=s.samplers[f.sampler],x=f.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],g=d[2],x=d[3],p=d[4],m=[];for(let M=0,y=u.length;M<y;M++){let b=u[M],E=f[M],_=g[M],S=x[M],L=p[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let P=n._createAnimationTracks(b,E,_,S,L);if(P)for(let D=0;D<P.length;D++)m.push(P[D])}let v=new or(r,void 0,m);return Ui(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],d=c[1],u=c[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,nS)});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,g=d[0];h.pivot=new I().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Jr:c.length>1?h=new Qe:c.length===1?h=c[0]:h=new Gt,h!==c[0])for(let d=0,u=c.length;d<u;d++)h.add(c[d]);if(r.name&&(h.userData.name=r.name,h.name=o),Ui(h,r),r.extensions&&pr(n,h,r),r.matrix!==void 0){let d=new Ge;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Qe;n.name&&(r.name=s.createUniqueName(n.name)),Ui(r,n),n.extensions&&pr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,d=l.length;h<d;h++){let u=l[h];u.parent!==null?r.add(Mo(u)):r.add(u)}let c=h=>{let d=new Map;for(let[u,f]of s.associations)(u instanceof bn||u instanceof cn)&&d.set(u,f);return h.traverse(u=>{let f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Is[r.path]===Is.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(Is[r.path]){case Is.weights:h=Qi;break;case Is.rotation:h=es;break;case Is.translation:case Is.scale:h=Es;break;default:n.itemSize===1?h=Qi:h=Es;break}let d=s.interpolation!==void 0?J1[s.interpolation]:Js,u=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let x=new h(l[f]+"."+Is[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=nf(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof es?ef:Ph;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function iS(i,e,t){let n=e.attributes,s=new vn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new I(l[0],l[1],l[2]),new I(c[0],c[1],c[2])),a.normalized){let h=nf(So[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new I,l=new I;for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){let x=nf(So[u.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Hn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function mg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=tf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return at.workingColorSpace!==Un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Ui(i,e),iS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?j1(i,e.targets,t):i})}var xg={heavy:{fps:30,frames:26,cols:5,fw:684,fh:549,anchor:[147,528],charH:520,loop:!1,impact:10},hit:{fps:30,frames:18,cols:6,fw:594,fh:563,anchor:[305,555],charH:520,loop:!1},idle:{fps:30,frames:36,cols:13,fw:304,fh:551,anchor:[33,542],charH:520,loop:!0},jump:{fps:30,frames:30,cols:12,fw:341,fh:674,anchor:[33,667],charH:520,loop:!1,phases:[4,13,22]},kick:{fps:30,frames:28,cols:4,fw:930,fh:544,anchor:[164,534],charH:520,loop:!1,impact:8},knockdown:{fps:30,frames:32,cols:6,fw:645,fh:556,anchor:[330,533],charH:520,loop:!1,impact:11},light1:{fps:30,frames:19,cols:8,fw:478,fh:539,anchor:[40,527],charH:520,loop:!1,impact:3},ult:{fps:30,frames:54,cols:7,fw:536,fh:579,anchor:[72,528],charH:520,loop:!1,impact:26},walk:{fps:30,frames:27,cols:9,fw:412,fh:555,anchor:[35,539],charH:520,loop:!0},win:{fps:30,frames:45,cols:9,fw:410,fh:591,anchor:[33,584],charH:520,loop:!1}};var sS=window.__ASSET_ROOT||"../",Ln=i=>window.__ASSETS&&window.__ASSETS[i]||sS+i,rS=(i,e)=>`video2d/game/data/sprites/${i}/${e}.webp`,oS=[[349,162],[355,159],[363,160],[391,266],[400,263],[411,272],[358,107],[295,184],[268,188],[258,214],[268,219],[289,200],[289,200],[330,200],[340,207],[340,219],[449,172],[498,167],[498,167],[500,166],[500,166],[500,166],[500,166],[500,166],[500,166],[500,166],[500,166],[500,166],[500,166],[431,204],[432,201],[433,203],[468,209],[455,246],[411,281],[372,180],[364,175],[349,161],[349,162],[349,162]],Wt={duanyu:{name:"\u6BB5\u8A89",bust:"assets/anime/portraits/duanyu-bust.webp",injured:"assets/anime/portraits/duanyu-injured.webp",roar:"assets/anime/portraits/duanyu-roar.webp",full:"assets/anime/portraits/duanyu-full.webp",aura:[.35,.85,1],glow:"#5fe0ff",superName:"\u516D\u8109\u795E\u5251",clips:{idle:{fps:16,frames:48,cols:11,fw:363,fh:425,anchor:[178,420],charH:416,loop:!0},walk:{fps:30,frames:28,cols:16,fw:252,fh:426,anchor:[110,421],charH:416,loop:!0},jump:{fps:30,frames:30,cols:7,fw:519,fh:611,anchor:[263,606],charH:520},light1:{fps:36,frames:12,cols:12,fw:316,fh:478,anchor:[89,473],charH:416,impact:4},heavy:{fps:36,frames:25,cols:5,fw:731,fh:457,anchor:[319,452],charH:416,impact:13},hit:{fps:30,frames:18,cols:6,fw:614,fh:601,anchor:[469,596],charH:520},ult:{fps:30,frames:40,cols:8,fw:512,fh:463,anchor:[271,457],charH:448,impact:17,finger:oS}},use:{idle:"idle",walk:"walk",fly:"jump",light:"light1",smash:"heavy",blast:"ult",super:"ult",hit:"hit"},flyFrame:13,blastSpeed:2.3,smashSpeed:1.25,superHold:22},qiaofeng:{name:"\u4E54\u5CF0",bust:"assets/anime/portraits/qiaofeng-bust.webp",injured:"assets/anime/portraits/qiaofeng-injured.webp",roar:"assets/anime/portraits/qiaofeng-roar.webp",full:"assets/anime/portraits/qiaofeng-full.webp",aura:[1,.7,.2],glow:"#ffb43a",superName:"\u964D\u9F99\u5341\u516B\u638C",clips:{idle:{fps:30,frames:36,cols:12,fw:331,fh:529,anchor:[185,524],charH:520,loop:!0},jump:{fps:30,frames:30,cols:11,fw:355,fh:627,anchor:[185,623],charH:520},light1:{fps:30,frames:9,cols:9,fw:440,fh:528,anchor:[185,523],charH:520,impact:2},kanglong:{fps:30,frames:31,cols:7,fw:546,fh:529,anchor:[283,524],charH:520,impact:13},hit:{fps:30,frames:18,cols:11,fw:371,fh:532,anchor:[225,527],charH:520}},use:{idle:"idle",walk:"idle",fly:"jump",light:"light1",smash:"kanglong",blast:"kanglong",super:"kanglong",hit:"hit"},flyFrame:13,blastSpeed:2.4,smashSpeed:1.5,superHold:14}},mr=i=>({bust:`assets/anime/portraits/${i}-bust.webp`,injured:`assets/anime/portraits/${i}-bust.webp`,roar:`assets/anime/portraits/${i}-bust.webp`,full:`assets/anime/portraits/${i}-full.webp`,clips:{},use:{}});Object.assign(Wt,{liyuanba:{...mr("liyuanba"),name:"\u674E\u5143\u9738",aura:[1,.55,.12],glow:"#ffaa30",superName:"\u64C2\u9F13\u74EE\u91D1\u9524",blurb:"\u53CC\u9524 \xB7 \u7EDD\u62DB\u300C\u64C2\u9F13\u74EE\u91D1\u9524\u300D"},zhaoyun:{...mr("zhaoyun"),name:"\u8D75\u4E91",aura:[.7,.88,1],glow:"#cfe8ff",superName:"\u4E03\u63A2\u76D8\u86C7\u67AA",blurb:"\u94F6\u67AA \xB7 \u7EDD\u62DB\u300C\u4E03\u63A2\u76D8\u86C7\u67AA\u300D"},huarong:{...mr("huarong"),name:"\u82B1\u8363",aura:[.35,1,.5],glow:"#6aff8a",superName:"\u767E\u6B65\u7A7F\u6768",blurb:"\u795E\u7BAD \xB7 \u7EDD\u62DB\u300C\u767E\u6B65\u7A7F\u6768\u300D"},huangfeihong:{...mr("huangfeihong"),name:"\u9EC4\u98DE\u9E3F",aura:[1,.32,.26],glow:"#ff6a50",superName:"\u4F5B\u5C71\u65E0\u5F71\u811A",blurb:"\u6D2A\u62F3 \xB7 \u7EDD\u62DB\u300C\u4F5B\u5C71\u65E0\u5F71\u811A\u300D"},xuliang:{...mr("xuliang"),name:"\u5F90\u826F",aura:[.8,.7,1],glow:"#c8b0ff",superName:"\u91D1\u4E1D\u5927\u73AF\u5200",blurb:"\u767D\u7709 \xB7 \u7EDD\u62DB\u300C\u91D1\u4E1D\u5927\u73AF\u5200\u300D"},fangshuan:{...mr("fangshuan"),name:"\u623F\u4E66\u5B89",aura:[1,.82,.4],glow:"#ffd060",superName:"\u5927\u5934\u94C1\u5934\u529F",blurb:"\u5927\u5934\u9B3C \xB7 \u7EDD\u62DB\u300C\u5927\u5934\u94C1\u5934\u529F\u300D"}});var Mi=[[1,.21,.26],[1,.7,.15],[.26,.91,.36],[.1,.9,.94],[.22,.5,1],[.75,.32,1]],zn=1/60,Gg=180,il=8,_g=1,hf=1.8,Mr=72,aS=48,wo=3e3,Ao=1e3,ls=300,vt=(i,e,t)=>Math.max(e,Math.min(t,i)),T=(i,e)=>i+Math.random()*(e-i),Xt=(i,e,t)=>i+(e-i)*t,H=(i=0,e=0,t=0)=>new I(i,e,t),zt=H(0,1,0),sl=H(),lS=H(),cS=H(),uf=new ln;function Ih(i,e){let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function hS(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Ih(t,n),c=Ih(t+1,n),h=Ih(t,n+1),d=Ih(t+1,n+1);return l+(c-l)*o+(h-l)*a+(l-c-h+d)*o*a}function df(i,e){let t=0,n=.5,s=1;for(let r=0;r<5;r++)t+=n*hS(i*s,e*s),s*=2.03,n*=.5;return t}var Vg=`
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise(p);p*=2.03;a*=.5;}return s;}`,uS=document.getElementById("c"),ul=document.getElementById("fx2d"),pn=ul.getContext("2d"),$h=new vh({canvas:uS,antialias:!0,powerPreference:"high-performance"}),br="ontouchstart"in window||navigator.maxTouchPoints>0,Wg=Math.min(window.devicePixelRatio||1,br?1.25:1.5);$h.setPixelRatio(Wg);$h.toneMapping=si;var Oe=new ta,Be=new an(50,1,.1,2e3),pl=new Th($h,new en(1,1,{type:un,samples:4}));pl.addPass(new Eh(Oe,Be));var Hh=new vo(new ne(256,256),.35,.4,1);pl.addPass(Hh);pl.addPass(new Ah);var Xg=400,dS=.58;function fS(){if(document.getElementById("rotcss"))return;let i=o=>o.replace(/(-?[\d.]+)(d|s|l)?v([hw])\b/g,(a,l,c,h)=>l+(c||"")+"v"+(h==="h"?"w":"h")),e=o=>o.split(",").map(a=>(a=a.trim(),a&&(/^(html|:root)/.test(a)?"body.rotland "+a+" .__none":/^body\b/.test(a)?a.replace(/^body/,"body.rotland"):"body.rotland "+a))).join(","),t=o=>o.split(",").map(a=>(a=a.trim(),/^body\b/.test(a)?a.replace(/^body/,"body:not(.rotland)"):"body:not(.rotland) "+a)).join(","),n=o=>o.replace(/(min|max)-(width|height)/g,(a,l,c)=>l+"-"+(c==="width"?"height":"width")).replace(/orientation:\s*(portrait|landscape)/g,(a,l)=>"orientation:"+(l==="portrait"?"landscape":"portrait")),s="";for(let o of document.styleSheets){let a;try{a=o.cssRules}catch{continue}for(let l=0;l<a.length;l++){let c=a[l];if(c.type===1&&/v[hw]\b/.test(c.style.cssText)){let h="";for(let d=0;d<c.style.length;d++){let u=c.style[d],f=c.style.getPropertyValue(u);/v[hw]\b/.test(f)&&(h+=u+":"+i(f)+(c.style.getPropertyPriority(u)?" !important":"")+";")}h&&(s+=e(c.selectorText)+"{"+h+`}
`)}else if(c.type===4){let h="";for(let d of c.cssRules)d.type===1&&(h+=e(d.selectorText)+"{"+i(d.style.cssText)+`}
`,d.selectorText=t(d.selectorText));s+="@media "+n(c.conditionText||c.media.mediaText)+"{"+h+`}
`}}}let r=document.createElement("style");r.id="rotcss",r.textContent=s,document.head.appendChild(r)}var Af=!1;try{Af=localStorage.getItem("tq_land")==="1"}catch{}var ml=()=>document.body.classList.contains("rotland"),jh=()=>ml()?innerHeight:innerWidth,ff=()=>ml()?innerWidth:innerHeight;function Lh(i,e){return ml()?[e,innerWidth-i]:[i,e]}function qg(){return br&&ff()>jh()*1.05}function Yg(){return qg()?Math.round(ff()*dS):ff()}function ol(){let i=document.body;br&&fS(),i.classList.toggle("rotland",!!(Af&&br&&innerHeight>innerWidth)),i.style.setProperty("--lw",innerHeight+"px"),i.style.setProperty("--lh",innerWidth+"px"),i.classList.toggle("portrait",qg());let e=document.getElementById("landBtn");e&&(e.textContent=ml()?"\u27F2 \u7AD6\u5C4F":"\u27F3 \u6A2A\u5C4F");let t=jh(),n=Yg();$h.setSize(t,n,!1),pl.setSize(t,n),Hh.resolution.set(t/2,n/2),Be.aspect=t/n,Be.fov=t/n<1?68:50,Be.updateProjectionMatrix(),ul.width=t,ul.height=n,Xg=n*Wg/(2*Math.tan(Be.fov*Math.PI/360))}addEventListener("resize",ol);var pS=new ar;function gr(i){return new Promise((e,t)=>pS.load(Ln(i),n=>{n.colorSpace=jt,n.generateMipmaps=!1,n.minFilter=Kt,n.magFilter=Kt,e(n)},void 0,()=>t(new Error("\u52A0\u8F7D\u5931\u8D25 "+i))))}function gl(i,e,t=!0){let n=document.createElement("canvas");n.width=n.height=i,e(n.getContext("2d"),i);let s=new la(n);return t&&(s.colorSpace=jt),s}var Po={};Po.soft=gl(128,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.4,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)},!1);Po.shadow=gl(128,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(0,0,0,.75)"),t.addColorStop(.6,"rgba(0,0,0,.35)"),t.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=t,i.fillRect(0,0,e,e)},!1);Po.crater=gl(256,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(35,22,12,.95)"),t.addColorStop(.45,"rgba(60,40,22,.85)"),t.addColorStop(.62,"rgba(120,95,60,.7)"),t.addColorStop(.75,"rgba(70,50,30,.5)"),t.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=t,i.fillRect(0,0,e,e),i.strokeStyle="rgba(25,15,8,.8)",i.lineWidth=3;for(let n=0;n<14;n++){let s=Math.random()*6.28,r=e/2,o=e/2;i.beginPath(),i.moveTo(r,o);for(let a=0;a<6;a++)s+=T(-.5,.5),r+=Math.cos(s)*e*.09,o+=Math.sin(s)*e*.09,i.lineTo(r,o);i.stroke()}},!1);var Kg="3d/assets_env/",ks={tex:{},meta:null},mS=new le().setStyle("#d8b98e"),yg=H(-.45,.32,-.83).normalize(),Ro=[],Zg=[],pf=[],xr=Mr+10,vg;function gS(i,e={}){return gr(Kg+i).then(t=>(e.repeat&&(t.wrapS=t.wrapT=Ss,t.repeat.set(e.repeat,e.repeat),t.generateMipmaps=!0,t.minFilter=On,t.anisotropy=4),e.mip&&(t.generateMipmaps=!0,t.minFilter=On),ks.tex[i]=t,t))}async function xS(i){let e=await fetch(Ln(Kg+"env.json"));ks.meta=await e.json();let t=ks.meta;return["sky_pano.jpg","ground.jpg","platform.webp","fx_explosion.jpg","fx_burst.jpg","fx_hit.jpg","fx_aura.jpg","dust.webp",...t.mountains.map(s=>s.file),...t.pillars.map(s=>s.file),...t.pines.map(s=>s.file),...t.clouds.map(s=>s.file)].map(s=>gS(s,s==="ground.jpg"?{repeat:48}:{mip:/pillars|pines|mountains|clouds/.test(s)}).then(i))}var Rf=new Ri(1,1);Rf.translate(0,.5,0);function Nh(i,e,t,n,s,r,o={}){let a=new rt({map:i,transparent:!0,alphaTest:o.alphaTest??.25,depthWrite:!0,side:Nt,fog:!0});o.tint&&a.color.copy(o.tint);let l=new Q(Rf,a);return l.position.set(n,s,r),l.scale.set(e*(o.flip?-1:1),t,1),Oe.add(l),Zg.push(l),l}function Mg(){let i=Be.position.x,e=Be.position.z;for(let t of Zg)t.rotation.y=Math.atan2(i-t.position.x,e-t.position.z);for(let t of pf){t.userData.a+=t.userData.w*zn;let n=t.userData.a,s=t.userData.r;t.position.x=Math.cos(n)*s,t.position.z=Math.sin(n)*s}}function Gh(i,e){let t=Math.hypot(i,e);if(t<xr)return(df(i/9,e/9)-.5)*.3*vt((t-16)/30,0,1);let n=t-xr;return-Math.pow(n,1.55)*.9*(.7+df(i/30,e/30)*.6)}function _S(){let i=ks.meta,e=ks.tex;Oe.fog=new ea(mS,140,820),Oe.background=new le().setRGB(...i.skyTop);let t=1100,n=i.skyPano,s=2*Math.PI*t*n.h/n.w,o=-70+.44*s,a=new Rt(t,t,s,96,1,!0),l=new Q(a,new yt({side:hn,depthWrite:!1,fog:!1,uniforms:{map:{value:e["sky_pano.jpg"]},uTop:{value:new le().setRGB(...i.skyTop)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"uniform sampler2D map; uniform vec3 uTop; varying vec2 vUv; void main(){ vec3 c=texture2D(map,vec2(1.-vUv.x,vUv.y)).rgb; c=mix(c,uTop,smoothstep(.9,1.,vUv.y)); gl_FragColor=vec4(c,1.); }"}));l.position.y=o-s/2,l.renderOrder=-10,Oe.add(l);let c=(1-.2)*Math.PI*2;yg=H(Math.sin(c),.14,Math.cos(c)).normalize(),Oe.add(new Aa(16771012,5982773,1.5));let h=new As(16766880,2.2);h.position.copy(yg).multiplyScalar(100),Oe.add(h);let d=new rt({color:new le().setStyle("#ead3ad"),fog:!0}),u=new Q(new ua(2200,64),d);u.rotation.x=-Math.PI/2,u.position.y=-58,Oe.add(u);let f=200,g=300,x=new Ri(g,g,f,f);x.rotateX(-Math.PI/2);let p=x.attributes.position,m=new Float32Array(p.count*3),v=new le(1,1,1),M=new le().setRGB(.42,.36,.3),y=new le().setRGB(.25,.21,.18),b=new le;for(let C=0;C<p.count;C++){let O=p.getX(C),G=p.getZ(C),k=Math.hypot(O,G),$=Gh(O,G);p.setY(C,$),b.copy(v).multiplyScalar(.82+df(O/14,G/14)*.3),k>xr-3&&b.lerp(M,vt((k-xr+3)/6,0,1)),$<-12&&b.lerp(y,vt((-$-12)/40,0,1)),m[C*3]=b.r,m[C*3+1]=b.g,m[C*3+2]=b.b}x.setAttribute("color",new It(m,3)),x.computeVertexNormals(),vg=new Ci({vertexColors:!0,map:e["ground.jpg"]}),Oe.add(new Q(x,vg));let E=9,_=new Q(new Rt(E,E+.6,.7,64),[new Ci({color:new le().setRGB(.38,.34,.3)}),new Ci({map:e["platform.webp"],transparent:!0,alphaTest:.1}),new Ci({color:4473924})]);_.position.y=-.28,Oe.add(_);let S=(C,O)=>C[(O%C.length+C.length)%C.length],L=i.pillars,P=i.pines,D=i.mountains,B=i.clouds,q=0;for(let[C,O,G,k]of[[880,16,520,760],[620,13,380,560],[380,10,220,330]])for(let $=0;$<O;$++,q++){let Y=$/O*Math.PI*2+T(-.12,.12)+C*.001,Z=S(D,q),se=T(G,k),we=se*Z.h/Z.w,Le=Math.cos(Y)*C,j=Math.sin(Y)*C,Se=new rt({map:e[Z.file],transparent:!0,depthWrite:!1,fog:!0,side:Nt}),Ce=new Q(Rf,Se);Ce.position.set(Le,-58-we*.22,j),Ce.scale.set(se*(Math.random()<.5?-1:1),we,1),Ce.rotation.y=Math.atan2(-Le,-j),Ce.renderOrder=-5+(C>700?-2:C>500?-1:0),Oe.add(Ce)}for(let C=0;C<120;C++){let O=S(B,C),G=T(0,Math.PI*2),k=T(xr+25,900),$=T(70,220)*(k/500+.4),Y=$*O.h/O.w,Z=new Zr(new Qs({map:e[O.file],transparent:!0,depthWrite:!1,fog:!0}));Z.position.set(Math.cos(G)*k,T(-62,-20)+Y*.2,Math.sin(G)*k),Z.scale.set($,Y,1),Oe.add(Z),C%3===0&&(Z.userData={a:G,r:k,w:T(-.004,.004)},pf.push(Z))}for(let C=0;C<14;C++){let O=S(B,C+3),G=T(0,Math.PI*2),k=T(300,800),$=T(120,260),Y=$*O.h/O.w,Z=new Zr(new Qs({map:e[O.file],transparent:!0,depthWrite:!1,fog:!0,opacity:.9}));Z.position.set(Math.cos(G)*k,T(70,180),Math.sin(G)*k),Z.scale.set($,Y,1),Oe.add(Z),Z.userData={a:G,r:k,w:T(-.006,.006)},pf.push(Z)}for(let C=0;C<22;C++){let O=S(L,C+3),G=C/22*Math.PI*2+T(-.08,.08),k=xr+T(4,26),$=T(48,95),Y=$*O.w/O.h,Z=Math.cos(G)*k,se=Math.sin(G)*k,we=-T(40,62);if(Nh(e[O.file],Y,$,Z,we,se,{flip:Math.random()<.5}),Math.random()<.55){let Le=S(P,C),j=T(8,14);Nh(e[Le.file],j*Le.w/Le.h,j,Z+T(-1,1),we+$-2,se)}}for(let C=0;C<12;C++){let O,G,k=0;do{let Le=T(0,Math.PI*2),j=T(22,Mr-6);O=Math.cos(Le)*j,G=Math.sin(Le)*j,k++}while(k<60&&Ro.some(Le=>Math.hypot(Le.x-O,Le.z-G)<14));let $=S(L,C),Y=T(10,24),Z=Y*$.w/$.h,se=e[$.file].clone();se.needsUpdate=!0;let we=Nh(se,Z,Y,O,-.3,G,{flip:Math.random()<.5,alphaTest:.3});Ro.push({x:O,z:G,r:Z*.36,h:Y,mesh:we,tex:se,alive:!0,color:new le().setRGB(.5,.43,.35)})}for(let C=0;C<34;C++){let O=S(P,C),G=T(0,Math.PI*2),k=T(Mr-8,xr+2),$=T(6,12),Y=$*O.w/O.h,Z=Math.cos(G)*k,se=Math.sin(G)*k;Ro.some(we=>Math.hypot(we.x-Z,we.z-se)<we.r+3)||Nh(e[O.file],Y,$,Z,Gh(Z,se)-.2,se,{flip:Math.random()<.5})}}function Jg(i){return new yt({uniforms:{map:{value:i},uRep:{value:new ne(1,1)},uOff:{value:new ne},uTexel:{value:new ne(.002,.002)},uFlash:{value:0},uFlashCol:{value:new le(1,1,1)},uOpacity:{value:1},uRim:{value:0},uRimCol:{value:new le(1,1,1)}},vertexShader:"uniform vec2 uRep,uOff; varying vec2 vUv; void main(){vUv=uv*uRep+uOff; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D map; uniform vec2 uRep,uOff,uTexel; uniform float uFlash,uOpacity,uRim; uniform vec3 uFlashCol,uRimCol; varying vec2 vUv;
      void main(){
        vec4 t=texture2D(map,vUv); float a=t.a;
        if(uRim>0.01 && a<.5){
          float m=0.;
          for(int i=0;i<12;i++){ float g=float(i)*.5236; vec2 o=vec2(cos(g),sin(g))*uTexel; m=max(m,texture2D(map,clamp(vUv+o,uOff,uOff+uRep)).a); }
          float rim=clamp(m-a,0.,1.)*uRim;
          if(rim>.04){ gl_FragColor=vec4(uRimCol*2.6, rim*uOpacity); return; }
        }
        if(a<.12) discard;
        vec3 c=mix(t.rgb,uFlashCol,uFlash);
        gl_FragColor=vec4(c,a*uOpacity);
      }`,transparent:!0,side:Nt})}var En=new Ri(1,1),yS=new Ri(1,1,32,1),vS={vertexShader:"varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Vg+`uniform float uTime,uInt,uFront; uniform vec3 uCol; uniform sampler2D map; varying vec2 vUv;
    void main(){
      vec2 uv=vUv;
      float n=noise(vec2(uv.x*6.,uv.y*4.-uTime*4.));
      uv.x+=(n-.5)*.06*(1.-uv.y*.3);
      uv.y+=(noise(vec2(uv.x*5.,uv.y*3.-uTime*6.))-.5)*.05;
      if(mod(floor(uTime*12.),2.)>.5) uv.x=1.-uv.x;
      float l=texture2D(map,uv).r;
      float a=l*min(uInt,1.)*(uFront>.5?.06:.5);
      gl_FragColor=vec4(uCol*a*1.05,1.);
    }`};function Sg(i,e){return i[0]+i[1]+i[2]>2.4&&(i=[1,.82,.45]),new yt({...vS,uniforms:{uTime:{value:0},uInt:{value:0},uFront:{value:e?1:0},uCol:{value:new I(...i)},map:{value:ks.tex["fx_aura.jpg"]}},transparent:!0,depthWrite:!1,blending:Ct})}var Vh=class{constructor(e,t,n=Po.soft){this.max=e,this.n=0,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.c=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.a0=new Float32Array(e),this.drag=new Float32Array(e),this.grav=new Float32Array(e);let s=new At;this.aPos=new It(new Float32Array(e*3),3),this.aCol=new It(new Float32Array(e*3),3),this.aSize=new It(new Float32Array(e),1),this.aAlpha=new It(new Float32Array(e),1),[this.aPos,this.aCol,this.aSize,this.aAlpha].forEach(r=>r.setUsage(od)),s.setAttribute("position",this.aPos),s.setAttribute("color",this.aCol),s.setAttribute("size",this.aSize),s.setAttribute("alpha",this.aAlpha),this.mat=new yt({uniforms:{uScale:{value:400},map:{value:n}},vertexShader:`attribute float size,alpha; attribute vec3 color; uniform float uScale; varying vec3 vC; varying float vA;
        void main(){vC=color; vA=alpha; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=min(size*uScale/-mv.z, 90.); gl_Position=projectionMatrix*mv;}`,fragmentShader:"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ float m=texture2D(map,gl_PointCoord).a; if(m*vA<.004) discard; gl_FragColor=vec4(vC, m*vA); }",transparent:!0,depthWrite:!1,blending:t?Ct:Rs}),this.pts=new ir(s,this.mat),this.pts.frustumCulled=!1,Oe.add(this.pts)}spawn(e,t,n,s,r,o,a){if(this.n>=this.max)return;let l=this.n++;this.p[l*3]=e,this.p[l*3+1]=t,this.p[l*3+2]=n,this.v[l*3]=s,this.v[l*3+1]=r,this.v[l*3+2]=o;let c=a.color||[1,1,1];this.c[l*3]=c[0],this.c[l*3+1]=c[1],this.c[l*3+2]=c[2],this.life[l]=this.maxLife[l]=a.life||.6,this.s0[l]=a.size||.3,this.s1[l]=a.size1??this.s0[l]*.2,this.a0[l]=a.alpha??1,this.drag[l]=a.drag??.94,this.grav[l]=a.grav||0}update(e){let t=0;for(let a=0;a<this.n;a++){let l=this.life[a]-e;if(l<=0)continue;if(t!==a){for(let h=0;h<3;h++)this.p[t*3+h]=this.p[a*3+h],this.v[t*3+h]=this.v[a*3+h],this.c[t*3+h]=this.c[a*3+h];this.maxLife[t]=this.maxLife[a],this.s0[t]=this.s0[a],this.s1[t]=this.s1[a],this.a0[t]=this.a0[a],this.drag[t]=this.drag[a],this.grav[t]=this.grav[a]}this.life[t]=l;let c=Math.pow(this.drag[t],e*60);this.v[t*3]*=c,this.v[t*3+1]=this.v[t*3+1]*c-this.grav[t]*e,this.v[t*3+2]*=c,this.p[t*3]+=this.v[t*3]*e,this.p[t*3+1]+=this.v[t*3+1]*e,this.p[t*3+2]+=this.v[t*3+2]*e,this.grav[t]>0&&this.p[t*3+1]<.05&&(this.p[t*3+1]=.05,this.v[t*3+1]*=-.3),t++}this.n=t;let n=this.aPos.array,s=this.aCol.array,r=this.aSize.array,o=this.aAlpha.array;for(let a=0;a<this.n;a++){let l=1-this.life[a]/this.maxLife[a];n[a*3]=this.p[a*3],n[a*3+1]=this.p[a*3+1],n[a*3+2]=this.p[a*3+2],s[a*3]=this.c[a*3],s[a*3+1]=this.c[a*3+1],s[a*3+2]=this.c[a*3+2],r[a]=Xt(this.s0[a],this.s1[a],l),o[a]=this.a0[a]*(l<.1?l/.1:1-(l-.1)/.9)}this.pts.geometry.setDrawRange(0,this.n),[this.aPos,this.aCol,this.aSize,this.aAlpha].forEach(a=>{a.needsUpdate=!0}),this.mat.uniforms.uScale.value=Xg}clear(){this.n=0}},Je,rn,kh=[];function bt(i){return kh.push(i),i.mesh&&Oe.add(i.mesh),i}function bg(i){for(let e=kh.length-1;e>=0;e--){let t=kh[e];t.t+=i,(t.update(t,i)===!1||t.t>=t.dur)&&(t.mesh&&(Oe.remove(t.mesh),t.mesh.traverse(n=>{n.material&&!n.material.shared&&n.material.dispose()})),kh.splice(e,1))}}var MS=i=>new yt({uniforms:{uCol:{value:new I(...i)},uA:{value:1},uW:{value:.2}},vertexShader:"varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 uCol; uniform float uA,uW; varying vec2 vUv; void main(){ float r=length(vUv-.5)*2.; float b=smoothstep(1.-uW,1.-uW*.4,r)*smoothstep(1.,1.-uW*.3,r); gl_FragColor=vec4(uCol*b*uA,1.); }",transparent:!0,depthWrite:!1,blending:Ct,side:Nt});function tt(i,e,t=6,n=.45,s=!1,r=.25,o=2.4){o*=.5;let a=new Q(En,MS(e));return a.position.copy(i),s&&(a.rotation.x=-Math.PI/2),a.material.uniforms.uW.value=r,bt({mesh:a,t:0,dur:n,update(l){let c=l.t/l.dur,h=t*(1-Math.pow(1-c,3))+.2;a.scale.set(h,h,h),s||a.quaternion.copy(Be.quaternion),a.material.uniforms.uA.value=o*(1-c)}})}var SS=(i,e,t=1.4)=>new yt({uniforms:{map:{value:i},uCol:{value:new I(...e)},uA:{value:1},uGain:{value:t}},vertexShader:"varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map; uniform vec3 uCol; uniform float uA,uGain; varying vec2 vUv; void main(){ vec3 t=texture2D(map,vUv).rgb; float l=max(t.r,max(t.g,t.b)); vec3 c=mix(t, uCol*l*1.4, .35)+vec3(pow(l,4.))*.6; gl_FragColor=vec4(c*uGain*uA,1.); }",transparent:!0,depthWrite:!1,blending:Ct});function Wh(i,e,t,n,s,r={}){let o=new Q(En,SS(ks.tex[i],t,(r.gain??1.4)*.7));o.position.copy(e);let a=T(0,6),l=r.spin??T(-1.5,1.5),c=r.grow??.8,h=r.start??.55;return bt({mesh:o,t:0,dur:s,update(d){let u=d.t/d.dur;o.quaternion.copy(Be.quaternion),o.rotateZ(a+d.t*l);let f=n*(h+(1-Math.pow(1-u,3))*c);o.scale.set(f,f,f),o.material.uniforms.uA.value=r.hold?u<.5?1:1-(u-.5)*2:1-u*u}})}var bS=i=>new yt({uniforms:{uCol:{value:new I(...i)},uK:{value:0},uSeed:{value:Math.random()*10}},vertexShader:"varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 uCol; uniform float uK,uSeed; varying vec2 vUv;
    float h(float n){ return fract(sin(n)*43758.5453); }
    void main(){ vec2 p=vUv-.5; float r=length(p)*2.; float a=atan(p.y,p.x)/6.2831853+.5;
      float n=9.; float i=floor(a*n); float f=fract(a*n);
      float len=mix(.45,1.,h(i+uSeed)); float tri=1.-abs(f-.5)*2.;                // \u6BCF\u6839\u5C16\u523A\u957F\u77ED\u4E0D\u4E00
      float R=mix(.22,len,pow(tri,1.6))*(.75+.35*uK);
      float hole=uK*uK*.9;                                                        // \u540E\u534A\u6BB5\u4E2D\u95F4\u9542\u7A7A\uFF0C\u50CF\u70B8\u5F00
      float inS=step(r,R)*step(hole*R,r); if(inS<.5) discard;
      float d=R-r; vec3 c = d<.06 ? vec3(.08,.04,.03) : (r<R*.55 ? vec3(1.,.98,.9) : mix(vec3(1.,.95,.75),uCol,.6));
      gl_FragColor=vec4(c,1.); }`,transparent:!0,depthWrite:!1,depthTest:!1}),$g=i=>new yt({uniforms:{uCol:{value:new I(...i)},uA:{value:1},uT:{value:0},uGain:{value:1},map:{value:null},uOff:{value:new ne}},vertexShader:"varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 uCol; uniform float uA,uT; varying vec2 vUv; void main(){ vec2 p=vUv-.5; float r=length(p)*2.; float a=atan(p.y,p.x);
    float R=.62+.06*sin(a*7.+uT*30.)+.04*sin(a*13.-uT*44.);
    if(r>R) discard; vec3 c = r>R-.07 ? uCol*.35 : (r<R*.5 ? vec3(1.,1.,.96) : mix(vec3(1.),uCol*1.1+.15,smoothstep(.45,.6,r/R)));
    gl_FragColor=vec4(c,uA); }`,transparent:!0,depthWrite:!1});function Jt(i,e,t=3,n=.16){let s=new Q(En,bS(e));s.position.copy(i),s.renderOrder=50;let r=T(0,6),o=t*.55;return n=Math.min(n,.14),bt({mesh:s,t:0,dur:n,update(a){let l=a.t/a.dur;s.quaternion.copy(Be.quaternion),s.rotateZ(r);let c=o*(l<.25?.7+l*1.2:1);s.scale.set(c,c,c),s.material.uniforms.uK.value=l}})}var wS=new Vn(1,24,16),TS=()=>new yt({uniforms:{uCol:{value:new I(.25,.6,1)},uA:{value:1},uT:{value:0}},vertexShader:"varying vec3 vN,vV,vP; void main(){ vP=position; vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.); vV=-mv.xyz; gl_Position=projectionMatrix*mv; }",fragmentShader:`uniform vec3 uCol; uniform float uA,uT; varying vec3 vN,vV,vP; void main(){ float f=1.-abs(dot(normalize(vN),normalize(vV)));
    float edge=smoothstep(.78,.84,f); vec2 h=vP.xy*5.+vec2(0.,uT*.6); vec2 g=abs(fract(h)-.5); float grid=smoothstep(.44,.48,max(g.x,g.y))*.35;
    float a=clamp(edge*.85+grid*smoothstep(.3,.8,f),0.,1.)*clamp(uA*2.2,0.,1.); gl_FragColor=vec4(mix(uCol,vec3(.85,.97,1.),edge*.4),a); }`,transparent:!0,depthWrite:!1});function Xh(i,e,t=6,n=1){Wh("fx_explosion.jpg",i,e,t*1.5,n,{start:.25,grow:1,spin:T(-.4,.4),hold:!0,gain:1}),Wh("fx_burst.jpg",i,e.map(s=>Math.min(1,s*.9+.1)),t*.9,n*.3,{start:.4,grow:.9,gain:.8}),tt(i,e,t*2.6,n*.6,!1,.12),i.y<t&&tt(H(i.x,.3,i.z),e,t*3.2,n*.8,!0,.1);for(let s=0;s<70;s++){let r=H(T(-1,1),T(-1,1),T(-1,1)).normalize().multiplyScalar(T(6,26));Je.spawn(i.x,i.y,i.z,r.x,r.y,r.z,{color:e.map(o=>o*(s%3?1.4:1.8)),life:T(.4,1.1),size:T(.15,.45),size1:.02,drag:.92})}if(i.y<4)for(let s=0;s<22;s++){let r=H(T(-1,1),T(0,1),T(-1,1)).normalize().multiplyScalar(T(3,10));rn.spawn(i.x+r.x*.3,.4,i.z+r.z*.3,r.x,r.y*.4,r.z,{color:[.5,.43,.35],life:T(1,1.8),size:T(1,2),size1:T(2.5,4.5),alpha:.4,drag:.94})}z.flash=Math.max(z.flash,.1),Ye(1.2),J.boom()}var jg=new rt({map:Po.crater,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});jg.shared=!0;function ei(i,e,t){let n=new Q(En,jg.clone());n.rotation.x=-Math.PI/2,n.rotation.z=T(0,6),n.position.set(i,Math.max(.07,Gh(i,e)+.12),e),n.scale.set(t,t,1),bt({mesh:n,t:0,dur:14,update(s){n.material.opacity=s.t>11?1-(s.t-11)/3:1}}),tt(H(i,.3,e),[1,.85,.6],t*2.4,.5,!0,.15);for(let s=0;s<26;s++)us(H(i+T(-1,1),.3,e+T(-1,1)),H(T(-7,7),T(5,13),T(-7,7)),new le().setRGB(.35,.26,.16),T(.12,.35));for(let s=0;s<30;s++){let r=T(0,6.28);rn.spawn(i+Math.cos(r)*t*.3,.4,e+Math.sin(r)*t*.3,Math.cos(r)*T(4,10),T(.5,3),Math.sin(r)*T(4,10),{color:[.5,.42,.32],life:T(1,1.8),size:T(1,1.8),size1:T(2.5,4),alpha:.45,drag:.93})}}var Qg=new jr(1,0),al=new Map;function us(i,e,t,n){let s=t.getHexString();if(!al.has(s)){let l=new Ci({color:t,flatShading:!0});l.shared=!0,al.set(s,l)}let r=new Q(Qg,al.get(s));r.position.copy(i),r.scale.set(n*T(.6,1.3),n*T(.6,1.3),n*T(.6,1.3));let o=e.clone(),a=H(T(-8,8),T(-8,8),T(-8,8));return bt({mesh:r,t:0,dur:T(2.5,4),update(l,c){o.y-=22*c,r.position.addScaledVector(o,c),r.position.y<n*.5&&(r.position.y=n*.5,o.y*=-.35,o.x*=.7,o.z*=.7,a.multiplyScalar(.7)),r.rotation.x+=a.x*c,r.rotation.y+=a.y*c,r.rotation.z+=a.z*c,l.t>l.dur-.5&&r.scale.multiplyScalar(.9)}})}function ES(i,e){if(!i.alive)return;i.alive=!1;let t=i.mesh,n=i.h,s=vt(e.y+.5,2,n-1.5);t.scale.y=s,i.tex.repeat.y=s/n,i.tex.offset.y=0;for(let r=0;r<34;r++){let o=T(s,n),a=T(0,6.28);us(H(i.x+Math.cos(a)*i.r*.7,o,i.z+Math.sin(a)*i.r*.7),H(T(-6,6),T(-2,8),T(-6,6)),i.color,T(.4,1.3))}for(let r=0;r<40;r++)rn.spawn(i.x+T(-2,2),T(s,n),i.z+T(-2,2),T(-4,4),T(-1,3),T(-4,4),{color:[.6,.5,.4],life:T(1.2,2.2),size:T(1.5,2.5),size1:T(3.5,5),alpha:.45,drag:.94});Ye(1),J.boom()}var Dh=(i,e)=>new yt({uniforms:{uCol:{value:new I(...i)},uT:{value:0},uA:{value:1},uCore:{value:e}},vertexShader:"varying vec3 vN,vV; varying vec2 vUv; void main(){ vUv=uv; vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.); vV=-mv.xyz; gl_Position=projectionMatrix*mv; }",fragmentShader:Vg+`uniform vec3 uCol; uniform float uT,uA,uCore; varying vec3 vN,vV; varying vec2 vUv;
    void main(){ float f=abs(dot(normalize(vN),normalize(vV))); float n=fbm(vec2(vUv.x*6.,vUv.y*3.-uT*9.));
      float core=pow(f,4.)*uCore; vec3 c=mix(uCol*(.75+n*.9),vec3(1.7),clamp(core,0.,1.));
      gl_FragColor=vec4(c*pow(f,.8)*uA,1.); }`,transparent:!0,depthWrite:!1,blending:Ct}),To=new Rt(1,1,1,24,1,!0);To.translate(0,.5,0);var AS=null,mf=null,gf=null,Si=[],xf=class{constructor(e,t,n,s){if(this.owner=e,this.target=t,this.kind=s,this.t=0,this.dur=s==="six"?1.7:1.9,this.origin=n.clone(),this.dir=sl.copy(t.chest()).sub(n).normalize().clone(),this.len=0,this.speed=85,this.hitT=0,this.connected=!1,this.tick=0,this.done=!1,this.group=new Qe,Oe.add(this.group),this.parts=[],s==="six"){if(Mi.forEach(r=>{let o=new Q(To,Dh(r.map(a=>a*1.1),.15));this.group.add(o),this.parts.push({m:o,col:r,r:.17})}),this.core=new Q(To,Dh([.5,.8,1],.5)),this.group.add(this.core),this.col=[.6,.9,1],gf){this.swords=[];for(let r=0;r<12;r++){let o=r%6,a=new yt({uniforms:{map:{value:gf},uRow:{value:o},uA:{value:0}},vertexShader:"uniform float uRow; varying vec2 vUv; void main(){vUv=vec2(uv.x,(uv.y+5.-uRow)/6.); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map; uniform float uA; varying vec2 vUv; void main(){ gl_FragColor=vec4(texture2D(map,vUv).rgb*1.25*uA,1.); }",transparent:!0,depthWrite:!1,blending:Ct,side:Nt}),l=new Q(En,a);Oe.add(l),this.swords.push({m:l,k:o,ph:r/12})}}}else if(this.core=new Q(To,Dh([1,.62,.12],1)),this.group.add(this.core),this.outer=new Q(To,Dh([1,.45,.05],.2)),this.group.add(this.outer),this.col=[1,.65,.15],mf){let r=new yt({uniforms:{map:{value:mf},uA:{value:1},uT:{value:0}},vertexShader:"uniform float uT; varying vec2 vUv; void main(){vUv=uv; vec3 p=position; p.y+=sin(uv.x*7.-uT*9.)*.045*(1.-uv.x*.6); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"uniform sampler2D map; uniform float uA; varying vec2 vUv; void main(){ vec3 t=texture2D(map,vUv).rgb; gl_FragColor=vec4(t*.82*uA,1.); }",transparent:!0,depthWrite:!1,blending:Ct,side:Nt});this.dragon=new Q(yS,r),Oe.add(this.dragon)}this.ball=new Q(En,$g(this.col)),Oe.add(this.ball),this.muzzle=Wh("fx_hit.jpg",n,this.col,1.1,this.dur,{start:.9,grow:.1,gain:.55,spin:6}),J.beam(this.dur)}update(e){this.t+=e;let t=this.target,n=t.chest();this.connected||(sl.copy(n).sub(this.origin).normalize(),this.dir.lerp(sl,.04).normalize());let r=lS.copy(n).sub(this.origin).dot(this.dir),a=cS.copy(this.origin).addScaledVector(this.dir,vt(r,0,this.len)).distanceTo(n),l=this.kind==="six"?1:1.4;if(!this.connected&&r>0&&this.len>=r&&a<l&&!t.invulnerable()&&(this.connected=!0),this.connected)if(t.invulnerable())this.connected=!1;else{if(this.len=Math.max(0,r),++this.tick%6===0){let f=t.hp;t.takeHit(this.owner,{dmg:this.kind==="six"?9:10,stun:14,beam:!0,dir:this.dir,col:this.col,noKi:!0,quiet:!0}),this.acc=(this.acc||0)+f-t.hp,this.tick%12===0&&Jt(n,this.col,2,.12),Ye(.3)}t.pos.addScaledVector(this.dir,1.5*e),t.pos.y=Math.max(0,t.pos.y)}this.connected||(this.len=Math.min(140,this.len+this.speed*e));let c=vt(this.t/.15,0,1),h=vt((this.dur-this.t)/.25,0,1),d=sl.copy(this.origin).addScaledVector(this.dir,this.len),u=uf.setFromUnitVectors(zt,this.dir);if(this.kind==="six"){let f=H(1,0,0).applyQuaternion(u),g=H(0,0,1).applyQuaternion(u);if(this.parts.forEach((x,p)=>{let m=p/6*Math.PI*2+this.t*9,v=Xt(.35,1,vt(this.len/12,0,1)),M=f.clone().multiplyScalar(Math.cos(m)).addScaledVector(g,Math.sin(m)),y=this.origin.clone().addScaledVector(M,.3),b=d.clone().addScaledVector(M,v),E=b.clone().sub(y),_=E.length();x.m.position.copy(y),x.m.quaternion.setFromUnitVectors(zt,E.normalize());let S=this.swords?.35:1;x.m.scale.set(x.r*S*c*(1+.25*Math.sin(this.t*40+p)),Math.max(.01,_),x.r*S*c),x.m.material.uniforms.uT.value=this.t,x.m.material.uniforms.uA.value=h,Math.random()<.5&&Je.spawn(b.x,b.y,b.z,T(-3,3),T(-3,3),T(-3,3),{color:x.col.map(L=>L*2.5),life:.35,size:.35,size1:.05})}),this.swords){let x=this.origin.clone().project(Be),p=d.clone().project(Be),m=Math.atan2(p.y-x.y,(p.x-x.x)*Be.aspect),v=yi.right,M=H(0,1,0).applyQuaternion(Be.quaternion);this.swords.forEach((y,b)=>{let E,_=m,S=2.6;if(this.t<.45){let L=y.k/6*Math.PI*2+this.t*10,P=1.1+this.t*2.2;E=this.origin.clone().addScaledVector(v,Math.cos(L)*P).addScaledVector(M,Math.sin(L)*P),_=L,S=2.6+this.t*3,y.m.visible=b<6}else{y.m.visible=!0;let L=((this.t-.45)*1.6+y.ph)%1,P=Math.sin(y.k*2.1+this.t*6)*.55;E=this.origin.clone().addScaledVector(this.dir,L*this.len).addScaledVector(M,P*(1-L*.5)),S=4.2+L*1.5}y.m.position.copy(E),y.m.quaternion.copy(Be.quaternion),y.m.rotateZ(_),y.m.scale.set(S,S*.17,1),y.m.material.uniforms.uA.value=h})}this.core.position.copy(this.origin),this.core.quaternion.copy(u),this.core.scale.set(.07*c,Math.max(.01,this.len),.07*c),this.core.material.uniforms.uT.value=this.t,this.core.material.uniforms.uA.value=h}else{let f=.42*c*(1+.08*Math.sin(this.t*50));this.core.position.copy(this.origin),this.core.quaternion.copy(u),this.core.scale.set(f,Math.max(.01,this.len),f),this.outer.position.copy(this.origin),this.outer.quaternion.copy(u),this.outer.scale.set(f*2,Math.max(.01,this.len),f*2);let g=this.dragon?.35:1;if(this.core.material.uniforms.uT.value=this.t,this.core.material.uniforms.uA.value=h*.8*g,this.outer.material.uniforms.uT.value=this.t,this.outer.material.uniforms.uA.value=h*.3*g,this.dragon){this.dragon.material.uniforms.uT.value=this.t,this.dragon.position.copy(d).addScaledVector(this.dir,-4.5).add(H(0,Math.sin(this.t*5)*.5,0)),this.dragon.quaternion.copy(Be.quaternion);let x=this.origin.clone().project(Be),p=d.clone().project(Be),m=Math.atan2(p.y-x.y,(p.x-x.x)*Be.aspect),v=Math.cos(m)<0;this.dragon.rotateZ(v?m+Math.PI:m);let M=vt(this.t/.35,0,1);this.dragon.scale.set((v?-1:1)*15*M,8.3*M,1),this.dragon.material.uniforms.uA.value=h}Math.random()<.5&&Je.spawn(d.x,d.y,d.z,T(-6,6),T(-6,6),T(-6,6),{color:[2,1.2,.3],life:.45,size:.35,size1:.05})}return this.ball.position.copy(d),this.ball.quaternion.copy(Be.quaternion),this.ball.rotateZ(this.t*7),this.ball.scale.setScalar((this.kind==="six"?2.2:2.8)*c*(1+.12*Math.sin(this.t*60))),this.ball.material.uniforms.uA.value=h,this.t>=this.dur?(this.acc&&rl(n,Math.round(this.acc)),this.connected?(Xh(n,this.col,this.kind==="six"?4.5:5.5,1.1),t.takeHit(this.owner,{dmg:90,knock:!0,dir:this.dir.clone().add(H(0,.3,0)).normalize(),power:34,col:this.col})):Xh(d,this.col,5,.9),this.dispose(),!1):!0}dispose(){Oe.remove(this.group),Oe.remove(this.ball),this.dragon&&Oe.remove(this.dragon),this.swords&&this.swords.forEach(e=>Oe.remove(e.m)),this.done=!0}},dl=null,rf=null,Kn=[],Ds=class{constructor(e,t,n,s,r){this.owner=e,this.target=t,this.kind=s,this.color=r,this.t=0;let o={needle:62,sword:46,bowl:30,arrow:72,spear:52,hammer:30,dart:58,pebble:64,stone:32};this.P=i0[s]||null,this.pos=n.clone(),this.vel=t.chest().sub(n).normalize().multiplyScalar(o[s]||this.P&&this.P.spd||34),this.P&&this.P.arc&&(this.vel.y+=9),this.frame=Math.floor(T(0,24)),on[s]&&s!=="saber"&&s!=="bow"?(this.mesh=on[s](),this.meshKind=!0,s==="hammer"&&this.mesh.scale.setScalar(1.3)):s==="bowl"?(rf||(rf=gl(128,(a,l)=>{a.translate(l/2,l/2);let c=a.createRadialGradient(0,0,4,0,0,l*.46);c.addColorStop(0,"#3a2412"),c.addColorStop(.62,"#6b4423"),c.addColorStop(.8,"#a8794a"),c.addColorStop(.86,"#f1e6cf"),c.addColorStop(1,"rgba(241,230,207,0)"),a.fillStyle=c,a.beginPath(),a.arc(0,0,l*.46,0,6.29),a.fill(),a.strokeStyle="rgba(40,60,120,.7)",a.lineWidth=4,a.beginPath(),a.arc(0,0,l*.34,0,6.29),a.stroke()})),this.mesh=new Q(En,new rt({map:rf,transparent:!0,depthWrite:!1,side:Nt}))):(s==="sword"||s==="needle")&&dl?this.mesh=new Q(En,new yt({uniforms:{map:{value:dl},uRep:{value:new ne(1/6,1/4)},uOff:{value:new ne},uCol:{value:new I(...r)}},vertexShader:"uniform vec2 uRep,uOff; varying vec2 vUv; void main(){vUv=uv*uRep+uOff; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map; uniform vec3 uCol; varying vec2 vUv; void main(){ vec4 t=texture2D(map,vUv); float l=dot(t.rgb,vec3(.3,.5,.2))*t.a; float hi=smoothstep(.62,1.,l); gl_FragColor=vec4(uCol*l*3.2+vec3(hi*2.5),1.); }",transparent:!0,depthWrite:!1,blending:Ct,side:Nt})):(this.mesh=new Q(En,$g(r)),this.halo=null),Oe.add(this.mesh)}update(e){this.t+=e;let t=this.target,n=this.P;if(n&&n.boomerang&&this.t>.75){let s=this.owner.chest().sub(this.pos);if(s.length()<1.2)return this.kill(),!1;this.vel.lerp(s.normalize().multiplyScalar(this.vel.length()),.12)}else if(n&&n.arc)this.vel.y-=20*e;else if(!(n&&n.nohome)){let s=sl.copy(t.chest()).sub(this.pos).normalize().multiplyScalar(this.vel.length());this.vel.lerp(s,this.kind==="sword"?.03:this.kind==="needle"?.045:this.kind==="bowl"?.035:.05)}if(this.pos.addScaledVector(this.vel,e),n&&n.zig&&(this.pos.y+=Math.sin(this.t*60)*.08),n&&n.flutter&&(this.pos.y+=Math.sin(this.t*14+this.frame)*.03,this.pos.z+=Math.cos(this.t*11+this.frame)*.03),this.meshKind)this.mesh.position.copy(this.pos),this.kind==="hammer"||this.kind==="stone"||n&&n.spin==="x"?(this.mesh.rotation.x+=.4,this.mesh.rotation.z+=.23):n&&n.spin==="z"?(this.mesh.quaternion.copy(Be.quaternion),this.mesh.rotateZ(-this.t*26)):this.mesh.quaternion.setFromUnitVectors(zt,this.vel.clone().normalize()),n&&n.grow&&this.mesh.scale.setScalar(1+this.t*(this.kind==="roar"?7:1.2)),n&&n.trail&&Math.random()<.8&&Je.spawn(this.pos.x,this.pos.y,this.pos.z,T(-.5,.5),T(-.5,.5),T(-.5,.5),{color:n.trail,life:.22,size:this.kind==="moonblade"?.5:.2,size1:.02}),(this.kind==="spear"||this.kind==="arrow")&&Math.random()<.7&&Je.spawn(this.pos.x,this.pos.y,this.pos.z,0,0,0,{color:this.color.map(s=>s*1.6),life:.22,size:.18,size1:.02});else if(this.kind==="bowl")this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(Be.quaternion),this.mesh.rotateZ(this.t*14),this.mesh.scale.set(.75*(.35+.65*Math.abs(Math.cos(this.t*11))),.75,1),Math.random()<.5&&rn.spawn(this.pos.x,this.pos.y,this.pos.z,0,0,0,{color:[.9,.85,.75],life:.25,size:.3,size1:.7,alpha:.3});else if(this.kind==="sword"||this.kind==="needle"){let s=(this.frame+Math.floor(this.t*40))%24;this.mesh.material.uniforms.uOff.value.set(s%6/6,1-(Math.floor(s/6)+1)/4),this.mesh.position.copy(this.pos);let r=this.pos.clone().project(Be),o=this.pos.clone().add(this.vel).project(Be),a=Math.atan2(o.y-r.y,(o.x-r.x)*Be.aspect);this.mesh.quaternion.copy(Be.quaternion),this.mesh.rotateZ(a),this.mesh.translateX(-1.1),this.kind==="needle"?this.mesh.scale.set(2,.34,1):this.mesh.scale.set(2.8,.62,1),Je.spawn(this.pos.x,this.pos.y,this.pos.z,T(-1,1),T(-1,1),T(-1,1),{color:this.color.map(l=>l*2),life:.3,size:.35,size1:.02})}else this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(Be.quaternion),this.mesh.rotateZ(this.t*9),this.mesh.scale.setScalar(1.9+.25*Math.sin(this.t*40)),Je.spawn(this.pos.x,this.pos.y,this.pos.z,T(-1,1),T(-1,1),T(-1,1),{color:[2.4,1.5,.4],life:.35,size:.5,size1:.05});if(this.pos.distanceTo(t.chest())<1&&!t.invulnerable()&&t.state!=="ko"){let s=this.dmg??{sword:32,needle:17,bowl:22,arrow:20,spear:58,hammer:62,dart:18,pebble:14,stone:16}[this.kind]??(n&&n.dmg)??42;if(n&&n.frost&&Cf(t),n&&n.splash){tt(this.pos,[1,.7,.3],4,.3,!1,.2,1.2);for(let o=0;o<10;o++)rn.spawn(this.pos.x,this.pos.y,this.pos.z,T(-4,4),T(0,4),T(-4,4),{color:[.9,.75,.45],life:.6,size:.5,size1:1.4,alpha:.4})}if(J.play(this.kind==="bowl"?"block":"blast_hit",.9,T(.95,1.05)*(this.kind==="bowl"?1.4:1)),t.takeHit(this.owner,{dmg:s,stun:n&&n.stun||(this.kind==="needle"?12:16),dir:this.vel.clone().normalize(),col:this.color,push:this.kind==="needle"?1.5:4}),this.kind==="bowl")for(let o=0;o<9;o++)us(this.pos.clone(),H(T(-6,6),T(2,8),T(-6,6)),new le(o%3?8016432:15655884),T(.06,.14));let r=["needle","bowl","arrow","dart","pebble","stone"].includes(this.kind);return Jt(this.pos,r?this.color.map(o=>o*.5):this.color,r?1.4:3,.16),tt(this.pos,this.color,r?1.8:3,.3,!1,.25,r?1.2:2.4),this.kill(),!1}if(n&&n.boomerang&&this.t>.6&&this.hitOnce,this.t>(n&&n.life||(n&&n.boomerang?3:2.2))||this.pos.y<0){if(this.pos.y<0){Jt(this.pos,this.color,2.5,.2);for(let s=0;s<10;s++)rn.spawn(this.pos.x,.3,this.pos.z,T(-3,3),T(1,3),T(-3,3),{color:[.5,.42,.32],life:1,size:1,size1:3,alpha:.5})}return this.kill(),!1}return!0}kill(){Oe.remove(this.mesh),this.halo&&(this.halo.t=1e9)}},e0={qiaofeng:"rock",liyuanba:"rock",fangshuan:"rock"},RS={duanyu:"port",huangfeihong:"port",xuliang:"port"};function CS(i){let e=new Qe,t=new Q(new Bt(.1,.62,4),Ie(14674164,.35));wn(t,.012),t.position.y=.31,t.scale.z=.4,e.add(t);let n=new Q(new Bt(.2,.9,6),new rt({color:new le(.25,.4,.9),transparent:!0,opacity:.3,blending:Ct,depthWrite:!1}));n.position.y=.2,e.add(n);let s=new Q(new Fn(.06,.02,6,12),new rt({color:16765024}));s.rotation.x=Math.PI/2,e.add(s);let r=new Q(new Bt(.08,.22,8),new rt({color:14686232}));return r.position.y=-.12,r.rotation.x=Math.PI,e.add(r),e}var qh={duanyu:"six",qiaofeng:"dragon",liyuanba:"quake",zhaoyun:"spear",huarong:"arrows",huangfeihong:"kicks",xuliang:"whirl",fangshuan:"headbutt"},t0={qiaofeng:"bowl",duanyu:"needle",liyuanba:"hammer",zhaoyun:"spear",huarong:"arrow",huangfeihong:"pebble",xuliang:"dart",fangshuan:"stone"},n0=new Set(["hammer","spear"]),Ie=(i,e=0)=>{let t=new so({color:i,gradientMap:cl||null});return e&&(t.emissive=new le(i).multiplyScalar(e)),t};function wn(i,e=.025){let t=new Q(i.geometry,new rt({color:1774090,side:hn}));return t.scale.setScalar(1+e/Math.max(.05,i.geometry.boundingSphere?i.geometry.boundingSphere.radius:.3)),i.add(t),i}var on={spear(){let i=new Qe,e=new Q(new Rt(.022,.026,2.5,8),Ie(12098154));e.position.y=.35,i.add(e);let t=new Q(new Bt(.06,.42,4),Ie(13161184,.06));t.position.y=1.8,t.scale.z=.35,i.add(t);let n=new Q(new Bt(.09,.22,10),Ie(13637656));n.position.y=1.52,n.rotation.x=Math.PI,i.add(n);let s=new Q(new Fn(.04,.012,6,12),Ie(13936192));return s.position.y=1.6,s.rotation.x=Math.PI/2,i.add(s),i.children.forEach(r=>{r.geometry.computeBoundingSphere(),wn(r,.012)}),i},hammer(){let i=new Qe,e=new Q(new Rt(.025,.03,.62,8),Ie(5911576));e.position.y=.12,i.add(e);let t=[];for(let o=0;o<=12;o++){let a=o/12;t.push(new ne(.16+Math.sin(a*Math.PI)*.13,(a-.5)*.42))}let n=new Q(new ba(t,14),Ie(15774760,.18));n.position.y=.58,i.add(n);let s=new Q(new Fn(.29,.025,6,16),Ie(10510352));s.position.y=.58,s.rotation.x=Math.PI/2,i.add(s);let r=new Q(new Bt(.05,.14,8),Ie(15774760,.2));return r.position.y=.86,i.add(r),i.children.forEach(o=>{o.geometry.computeBoundingSphere(),wn(o,.015)}),i},bow(){let i=new Qe,e=new Q(new Fn(.62,.02,6,24,2.3),Ie(6961690));e.rotation.z=Math.PI/2-1.15,e.position.x=-.5,i.add(e);let t=new Q(new Rt(.03,.03,.16,8),Ie(2109456));i.add(t);let n=new At().setFromPoints([H(-.5+.62*Math.cos(1.15),.62*Math.sin(1.15),0),H(-.5+.62*Math.cos(1.15),-.62*Math.sin(1.15),0)]);return i.add(new Ji(n,new Zi({color:15790304}))),e.geometry.computeBoundingSphere(),wn(e,.01),i},saber(){let i=new Qe,e=new Gn;e.moveTo(-.04,0),e.lineTo(.05,0),e.quadraticCurveTo(.12,.55,.03,.98),e.lineTo(-.07,.86),e.quadraticCurveTo(-.02,.45,-.04,0);let t=new Q(new Ai(e,{depth:.012,bevelEnabled:!1}),Ie(12108496,.03));t.position.set(0,.18,-.006),i.add(t);for(let r=0;r<9;r++){let o=new Q(new Fn(.028,.006,5,10),Ie(16764992,.3));o.position.set(-.06+r*.002,.3+r*.07,0),i.add(o)}let n=new Q(new Rt(.022,.022,.26,8),Ie(3151880));n.position.y=.02,i.add(n);let s=new Q(new Rt(.07,.07,.025,12),Ie(13936192));return s.position.y=.16,i.add(s),t.geometry.computeBoundingSphere(),wn(t,.008),i},arrow(){let i=new Qe,e=new Q(new Rt(.012,.012,1,5),Ie(13148272));i.add(e);let t=new Q(new Bt(.03,.12,4),Ie(14739696,.4));t.position.y=.56,i.add(t);let n=new Q(new Bt(.05,.18,3),Ie(4243552));return n.position.y=-.44,n.rotation.x=Math.PI,i.add(n),i},quiver(){let i=new Qe,e=new Q(new Rt(.07,.055,.5,10),Ie(6961690));i.add(e);let t=new Q(new Fn(.072,.012,6,12),Ie(13936192));t.position.y=.18,t.rotation.x=Math.PI/2,i.add(t);for(let n=0;n<5;n++){let s=on.arrow();s.scale.setScalar(.55),s.position.set(Math.cos(n*1.3)*.035,.38,Math.sin(n*1.3)*.035),s.rotation.z=(n-2)*.06,i.add(s)}return e.geometry.computeBoundingSphere(),wn(e,.01),i},dart(){let i=new Qe,e=new Q(new Bt(.045,.3,4),Ie(14673646,.4));i.add(e);let t=new Q(new Fn(.04,.01,5,10),Ie(16764992));t.position.y=-.17,i.add(t);let n=new Q(new Bt(.04,.14,6),Ie(12591136));return n.position.y=-.26,n.rotation.x=Math.PI,i.add(n),i},bawang(){let i=new Qe,e=new Q(new Rt(.03,.034,2.7,8),Ie(2759186));e.position.y=.4,i.add(e);let t=new Q(new Rt(.06,.035,.18,8),Ie(13936192,.2));t.position.y=1.78,i.add(t);let n=new Q(new Bt(.085,.55,4),Ie(12108496,.05));n.position.y=2.14,n.scale.z=.35,i.add(n);let s=new Q(new Bt(.11,.26,10),Ie(9047052));return s.position.y=1.62,s.rotation.x=Math.PI,i.add(s),i.children.forEach(r=>{r.geometry.computeBoundingSphere(),wn(r,.012)}),i},halberd(){let i=on.spear();i.children[0].material=Ie(6950928);let e=t=>{let n=new Gn;n.moveTo(0,-.12),n.quadraticCurveTo(t*.34,-.1,t*.3,.2),n.quadraticCurveTo(t*.2,.02,0,.1);let s=new Q(new Ai(n,{depth:.012,bevelEnabled:!1}),Ie(13161184,.06));return s.position.set(0,1.56,-.006),s};return i.add(e(1)),i.add(e(-1)),i.children.slice(-2).forEach(t=>{t.geometry.computeBoundingSphere(),wn(t,.01)}),i},guandao(){let i=new Qe,e=new Q(new Rt(.026,.03,2.4,8),Ie(1722922));e.position.y=.3,i.add(e);let t=new Q(new Rt(.055,.035,.16,8),Ie(13936192,.2));t.position.y=1.52,i.add(t);let n=new Gn;n.moveTo(-.04,0),n.lineTo(.06,0),n.quadraticCurveTo(.26,.5,.08,.95),n.quadraticCurveTo(.02,.7,-.12,.62),n.lineTo(-.06,.5),n.quadraticCurveTo(-.03,.25,-.04,0);let s=new Q(new Ai(n,{depth:.016,bevelEnabled:!1}),Ie(12634838,.05));s.position.set(0,1.58,-.008),i.add(s);let r=new Q(new Bt(.04,.18,4),Ie(2787914));r.position.set(-.08,1.95,0),r.rotation.z=.9,i.add(r);let o=new Q(new Bt(.09,.2,10),Ie(12589080));return o.position.y=1.4,o.rotation.x=Math.PI,i.add(o),i.children.forEach(a=>{a.geometry.computeBoundingSphere(),wn(a,.012)}),i},snake(){let i=on.spear();i.remove(i.children[1]),i.children[0].material=Ie(3810324);let e=[];for(let s=0;s<=24;s++){let r=s/24;e.push(H(Math.sin(r*Math.PI*3)*.05*(1-r),r*.62,0))}let t=new Q(new wa(new eo(e),24,.03,5),Ie(13161184,.06));t.position.y=1.62,i.add(t);let n=new Q(new Bt(.035,.12,4),Ie(13161184,.06));return n.position.y=2.28,i.add(n),[t,n].forEach(s=>{s.geometry.computeBoundingSphere(),wn(s,.01)}),i},jian(i=13161184,e=13936192){let t=new Qe,n=new Gn;n.moveTo(-.022,0),n.lineTo(.022,0),n.lineTo(.022,.74),n.lineTo(0,.82),n.lineTo(-.022,.74),n.closePath();let s=new Q(new Ai(n,{depth:.008,bevelEnabled:!1}),Ie(i,.04));s.position.set(0,.14,-.004),t.add(s);let r=new Q(new pi(.16,.03,.04),Ie(e,.15));r.position.y=.13,t.add(r);let o=new Q(new Rt(.018,.02,.2,8),Ie(3807760));o.position.y=.02,t.add(o);let a=new Q(new Vn(.026,8,6),Ie(e,.15));return a.position.y=-.09,t.add(a),s.geometry.computeBoundingSphere(),wn(s,.006),t},redsword(){let i=on.jian(13686496,12591136),e=new Q(new Bt(.04,.22,8),Ie(14688320));return e.position.y=-.2,e.rotation.x=Math.PI,i.add(e),i},dagger(){let i=on.jian(10134708,3816008);i.scale.setScalar(.6);let e=new Qe;return e.add(i),e},mace(){let i=new Qe,e=new Q(new Rt(.022,.022,.18,8),Ie(3809296));e.position.y=.02,i.add(e);let t=new Q(new Rt(.06,.06,.03,8),Ie(13936192,.2));t.position.y=.12,i.add(t);let n=new Q(new pi(.05,.66,.05),Ie(12623952,.15));n.position.y=.46,n.rotation.y=Math.PI/4,i.add(n);for(let r=0;r<4;r++){let o=new Q(new pi(.07,.02,.07),Ie(14729312,.2));o.position.y=.22+r*.16,o.rotation.y=Math.PI/4,i.add(o)}let s=new Q(new Bt(.035,.08,4),Ie(14729312,.2));return s.position.y=.83,i.add(s),i.children.forEach(r=>{r.geometry.computeBoundingSphere(),wn(r,.01)}),i},whip(){let i=new Qe,e=new Q(new Rt(.022,.022,.18,8),Ie(2103850));e.position.y=.02,i.add(e);let t=new Q(new Rt(.055,.055,.03,10),Ie(6320288,.2));t.position.y=.12,i.add(t);for(let s=0;s<9;s++){let r=new Q(new Vn(.045-s*.002,10,6),Ie(4870248,.1));r.scale.y=1.4,r.position.y=.18+s*.075,i.add(r)}let n=new Q(new Vn(.04,8,6),Ie(8425664,.25));return n.position.y=.86,i.add(n),i.children.forEach(s=>{s.geometry.computeBoundingSphere(),wn(s,.01)}),i},staff(){let i=new Qe,e=new Q(new Rt(.028,.028,2.2,8),Ie(9071152));e.position.y=.35,i.add(e);let t=new Q(new Fn(.17,.016,6,18),Ie(13936192,.25));t.position.y=1.62,i.add(t);for(let r=0;r<6;r++){let o=r/6*Math.PI*2,a=new Q(new Fn(.045,.01,5,10),Ie(14729312,.25));a.position.set(Math.cos(o)*.17,1.62+Math.sin(o)*.17,0),i.add(a)}let n=new Gn;n.moveTo(-.16,.1),n.quadraticCurveTo(0,-.05,.16,.1),n.lineTo(.08,-.08),n.lineTo(-.08,-.08),n.closePath();let s=new Q(new Ai(n,{depth:.014,bevelEnabled:!1}),Ie(12634838,.06));return s.position.set(0,-.86,-.007),s.rotation.z=Math.PI,i.add(s),i.children.forEach(r=>{r.geometry.computeBoundingSphere(),wn(r,.012)}),i},axe(){let i=new Qe,e=new Q(new Rt(.024,.028,.7,8),Ie(4860436));e.position.y=.16,i.add(e);let t=new Gn;t.moveTo(0,-.08),t.lineTo(.06,-.1),t.quadraticCurveTo(.36,-.2,.34,.1),t.quadraticCurveTo(.36,.32,.06,.2),t.lineTo(0,.18),t.closePath();let n=new Q(new Ai(t,{depth:.02,bevelEnabled:!1}),Ie(11055292,.04));n.position.set(.01,.42,-.01),i.add(n);let s=new Q(new Bt(.04,.1,6),Ie(9048080));return s.position.y=.55,i.add(s),i.children.forEach(r=>{r.geometry.computeBoundingSphere(),wn(r,.012)}),i},jar(){let i=new Q(new Vn(.15,10,8),Ie(6961690));i.scale.y=1.2;let e=new Q(new Rt(.06,.08,.08,8),Ie(13639712));return e.position.y=.2,i.add(e),i},bead(){let i=new Q(new Vn(.09,10,8),Ie(6961168,.1));return wn(i,.012)},petal(){let i=new Q(new Vn(.1,8,6),new rt({color:16726618}));return i.scale.set(1,.25,.6),i},stone(){let i=new Q(new jr(.17),Ie(9077880));return i.geometry.computeBoundingSphere(),wn(i,.02)},pebble(){return new Q(new Vn(.06,8,6),Ie(15789798,.5))}};Object.assign(on,{crescent(){let i=new Q(new Fn(.55,.07,6,20,Math.PI*1.2),new rt({color:new le(1.6,.35,.5)}));i.rotation.z=-Math.PI*.1;let e=new Qe;return e.add(i),e},moonblade(){let i=new Gn;i.absarc(0,0,.9,-1.2,1.2,!1),i.absarc(-.25,0,.8,1.05,-1.05,!0);let e=new Q(new no(i,16),new rt({color:new le(.4,1.7,.7),transparent:!0,opacity:.85,blending:Ct,side:Nt,depthWrite:!1})),t=new Qe;return t.add(e),e.rotation.y=Math.PI/2,t},swallow(){let i=new Gn;i.moveTo(.35,0),i.lineTo(-.2,.28),i.lineTo(-.08,0),i.lineTo(-.2,-.28),i.closePath();let e=new Q(new no(i),new rt({color:new le(1.6,.7,.9),side:Nt,transparent:!0,opacity:.9,blending:Ct,depthWrite:!1}));e.rotation.z=-Math.PI/2,e.rotation.y=Math.PI/2;let t=new Qe;return t.add(e),t.scale.setScalar(1.3),t},ice(){return new Q(new Bt(.12,.7,5),new rt({color:new le(.75,1.2,1.6),transparent:!0,opacity:.85}))},bolt(){let i=on.arrow();i.scale.setScalar(.5);let e=new Qe;return e.add(i),e},sleeve(){let i=on.dart();i.scale.setScalar(.7);let e=new Qe;return e.add(i),e},thunder(){return new Q(new Sa(.28,1),new rt({color:new le(1.2,1.1,2.4),wireframe:!0}))},roar(){let i=new Q(new Fn(.6,.06,6,28),new rt({color:new le(1.8,1.2,.5),transparent:!0,opacity:.8,blending:Ct,depthWrite:!1})),e=new Qe;return e.add(i),i.rotation.y=Math.PI/2,e}});var i0={bawang:{spd:46,dmg:66,trail:[2,.5,.3]},crescent:{spd:34,dmg:34,spin:"z",boomerang:!0,trail:[1.6,.3,.5]},moonblade:{spd:40,dmg:46,trail:[.4,1.8,.7],grow:!0},roar:{spd:30,dmg:22,stun:40,life:.55,grow:!0,nohome:!0},mace:{spd:32,dmg:48,spin:"x",boomerang:!0},thunder:{spd:36,dmg:40,stun:30,zig:!0,trail:[1.2,1.2,2.6]},swallow:{spd:52,dmg:20,trail:[1.6,.7,.9]},jar:{spd:22,dmg:50,arc:!0,spin:"x",splash:!0},bead:{spd:50,dmg:12,spin:"x"},ice:{spd:48,dmg:26,stun:26,frost:!0,trail:[.8,1.3,1.8]},axe:{spd:32,dmg:46,spin:"z",boomerang:!0},bolt:{spd:80,dmg:24},sleeve:{spd:70,dmg:14},dagger:{spd:60,dmg:17,trail:[1,.4,1.6]},petal:{spd:30,dmg:11,flutter:!0,trail:[1.8,.4,.7]}};function Cf(i){i.frostT=1.6;for(let e=0;e<14;e++)Je.spawn(i.chest().x+T(-.5,.5),i.chest().y+T(-1,1),i.chest().z+T(-.5,.5),T(-1,1),T(1,3),T(-1,1),{color:[.7,1.1,1.6],life:.6,size:.2,size1:.02})}var s0={zhaoyun:[{part:"spear",hand:"rh",pos:[0,.09,.02],rot:[-Math.PI/2,0,0]}],liyuanba:[{part:"hammer",hand:"rh",pos:[0,.09,.02],rot:[-Math.PI/2,0,0],s:.62},{part:"hammer",hand:"lh",pos:[0,.09,.02],rot:[-Math.PI/2,0,0],s:.62}],huarong:[{part:"bow",hand:"lh",pos:[0,.08,.02],rot:[0,Math.PI/2,0],back:{pos:[-.2,.02,.02],rot:[0,Math.PI/2,-.55]}},{part:"quiver",back:{pos:[-.19,.06,-.1],rot:[.5,0,0]}}],xuliang:[{part:"saber",hand:"rh",pos:[0,.09,.02],rot:[-Math.PI/2,0,0],back:{pos:[-.2,.34,.14],rot:[Math.PI+.5,Math.PI/2,0]}}]},wg={xiangyu:{rh:[.368,.5095,-.0412,-.7768],lh:[.3218,-.0013,.1646,.9324]},lvbu:{rh:[-.0256,.6028,.0065,-.7974],lh:[.0406,-1e-4,.0166,-.999]},guanyu:{rh:[-.698,.0843,.0843,-.7061],lh:[-.0183,-7e-4,.0504,.9985]},zhangfei:{rh:[.4013,.5237,-.0452,-.7501],lh:[.3482,-.0016,.1972,.9165]},yuefei:{rh:[.3759,.3611,-.0431,-.8523],lh:[.3478,-5e-4,.1066,.9315]},luzhishen:{rh:[.3826,.5235,-.0429,-.7602],lh:[.3337,-.0014,.1784,.9256]},linchong:{rh:[.086,.9913,-.0047,-.0999],lh:[-.0063,-.0011,.0859,.9963]},qinqiong:{rh:[.0874,.8384,-.3611,.3988],lh:[.3467,.0417,.0361,.9363]},yuchigong:{rh:[.089,.8475,-.3286,.4072],lh:[.3515,.0423,.0321,.9347]},likui:{rh:[-.0231,-.1693,-.2164,.9612],lh:[-.0765,-.0109,.4073,-.91]},mulan:{rh:[-.215,.5998,-.3423,.6906],lh:[.3862,.0081,.085,.9184]},zhanzhao:{rh:[-.1941,.5746,-.3108,.7318],lh:[.3691,.0076,.0948,.9244]},baiyutang:{rh:[-.1926,.625,-.3114,.6894],lh:[.3683,.0079,.0635,.9274]},nieyinniang:{rh:[-.1778,.748,-.2967,.5664],lh:[.3721,.0089,-.0147,.928]},hongfu:{rh:[.0056,.8228,-.0366,.5671],lh:[.032,.001,-.031,.9989]},wusong:{rh:[-.1644,.366,-.221,.8889],lh:[.2821,.0167,.0778,.9561]},yanqing:{rh:[-.0372,-.9191,.0589,.3878],lh:[-.0405,-3e-4,-.0579,.9976]}},Tg={guanyu:{rh:[[.2631,.6564,.4058,-.5791],[0,0,.05]],lh:[[-.5538,-.7824,-.1844,-.2172],[-.0053,.0497,-6e-4]]},xiangyu:{rh:[[.6515,.6539,-.1766,.3417],[.0151,.0366,-.0305]],lh:[[-.5018,-.7372,-.4521,.0208],[-.0155,.0361,.0309]]},lvbu:{rh:[[.5965,.7665,.1699,.167],[-.0015,.0499,.0027]],lh:[[.5997,.7472,.1528,.2425],[.0014,.0499,-.0028]]},zhangfei:{rh:[[.6475,.6334,-.1873,.3802],[.0172,.034,-.0323]],lh:[[-.4734,-.7396,-.4762,.0459],[-.0182,.0331,.0328]]},yuefei:{rh:[[.6597,.6607,-.2856,.216],[.0096,.036,-.0333]],lh:[[-.5506,-.6971,-.4585,.0262],[-.0101,.0359,.0333]]},linchong:{rh:[[.321,.3658,.4762,.7324],[.0083,.0493,-.0019]],lh:[[-.5283,-.7995,-.2009,-.2032],[-.0088,.0492,6e-4]]},luzhishen:{rh:[[.6489,.6437,-.1756,.3657],[.0163,.0355,-.0312]],lh:[[-.49,-.738,-.4628,.0319],[-.0166,.0348,.0318]]},mulan:{rh:[[.4681,.7207,-.1793,.4789],[.0091,.032,-.0374]],lh:[[-.4125,-.8217,-.2712,.2849],[-.0097,.0332,.0361]]},zhanzhao:{rh:[[.4702,.7184,-.1212,.4981],[.0102,.0349,-.0343]],lh:[[-.409,-.8315,-.2564,.2751],[-.0107,.0343,.0348]]},baiyutang:{rh:[[.4834,.7367,-.1557,.4466],[.0077,.035,-.0348]],lh:[[-.4366,-.8164,-.2577,.2764],[-.0079,.0349,.0349]]},hongfu:{rh:[[.5733,.8144,.0094,.0895],[-0,.0498,-.0044]],lh:[[-.5793,-.8098,.0125,.0926],[7e-4,.0498,.0043]]},nieyinniang:{rh:[[.5112,.7725,-.2328,.296],[.0011,.0369,-.0338]],lh:[[-.5012,-.7735,-.266,.2825],[-7e-4,.0354,.0353]]},likui:{rh:[[-.1546,-.1717,.2689,.935],[.0302,.0396,.0049]],lh:[[.7836,.6073,.0401,-.1251],[.0281,.0406,.0077]]},qinqiong:{rh:[[.4469,.6874,-.0896,.5654],[.0137,.0339,-.0341]],lh:[[-.3887,-.8531,-.2326,.2589],[-.0137,.0354,.0326]]},yuchigong:{rh:[[.4538,.6927,-.0568,.5576],[.013,.0363,-.0318]],lh:[[-.3911,-.85,-.2369,.2617],[-.0133,.0351,.033]]}},PS=new Set(["guanyu","xiangyu","lvbu","zhangfei","yuefei","linchong","luzhishen","mulan","zhanzhao","baiyutang","hongfu","nieyinniang","likui","qinqiong","yuchigong"]);function IS(i){let e=i.m3,t=s0[i.id];if(!(!e||!t)){e.obj.updateMatrixWorld(!0);for(let n of t){if(n.back&&e.spine){let h=e.spine,d=h.getWorldScale(H()).x||1,u=on[n.part]();u.scale.setScalar((n.s||1)/d),u.position.set(...n.back.pos).multiplyScalar(1/d),u.rotation.set(...n.back.rot),u.traverse(f=>{f.frustumCulled=!1}),n.hand||(u.userData.keep=!0),h.add(u),(e.backs=e.backs||[]).push(u)}if(!n.hand)continue;let s=e[n.hand];if(!s)continue;let r=on[n.part](),o=s.getWorldScale(H()).x||1;r.scale.setScalar((n.s||1)/o),r.position.set(...n.pos).multiplyScalar(1/o),r.rotation.set(...n.rot);let a=PS.has(i.id)&&Tg[i.id]&&Tg[i.id][n.hand],l=!a&&wg[i.id]&&wg[i.id][n.hand];if(a){r.quaternion.set(...a[0]),r.position.set(...a[1]).multiplyScalar(1/o);let h=new vn;r.traverse(u=>{u.geometry&&(u.geometry.computeBoundingBox(),h.union(u.geometry.boundingBox.clone().applyMatrix4(u.matrix)))});let d=h.max.y-h.min.y;if(d>1.2){let u=h.min.y+d*.36;r.children.forEach(f=>f.position.y-=u)}}else if(l){let h=new ln(...l);r.quaternion.premultiply(h),r.position.applyQuaternion(h)}r.traverse(h=>{h.frustumCulled=!1}),s.add(r),(e.weapons=e.weapons||[]).push(r),n.back&&(r.userData.stow=!0);let c=a?null:LS[n.part];if(!c){let h=new vn;r.traverse(u=>{if(u.geometry){u.geometry.computeBoundingBox();let f=u.geometry.boundingBox.clone();f.applyMatrix4(u.matrix),h.union(f)}});let d=h.max.y;d>.3&&(c=a?[Math.max(h.min.y,d*.3),d*1.12]:[Math.max(h.min.y,d*.45),d])}c&&(r.userData.trail=new _f(r,c,i.def.aura))}}}var LS={spear:[1,2],hammer:[.38,.8],saber:[.3,1.16]},NS=new yt({vertexShader:"attribute float aA; attribute float aE; attribute float aU; varying float vA; varying float vE; varying float vU; void main(){ vA=aA; vE=aE; vU=aU; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform vec3 uCol; varying float vA; varying float vE; varying float vU; void main(){
    float head = 1. - vU;
    float cut = mix(.98, .55, pow(head, .7));                 // \u8D8A\u5F80\u5C3E\u5DF4\u8D8A\u7A84\uFF0C\u5F62\u6210\u6708\u7259
    float body = smoothstep(cut - .02, cut + .02, vE) * (1. - smoothstep(.985, 1., vE));
    if (body < .01 || vA < .02) discard;
    float rimW = smoothstep(.9, .93, vE);                     // \u5916\u7F18\u767D\u7EBF
    vec3 c = mix(uCol, vec3(1.), rimW * .85);
    gl_FragColor = vec4(c, body * min(1., vA * 1.3) * mix(.12, 1., smoothstep(cut, .95, vE)) * (.5 + .5 * head)); }`,uniforms:{uCol:{value:new I(1,1,1)}},transparent:!0,depthWrite:!1,side:Nt}),_f=class{constructor(e,t,n){this.g=e,this.a=H(0,t[0],0),this.b=H(0,t[1],0),this.N=26,this.pts=[],this.on=0;let s=new At;this.pos=new Float32Array(this.N*2*3),this.al=new Float32Array(this.N*2);let r=new Float32Array(this.N*2),o=new Float32Array(this.N*2);for(let c=0;c<this.N;c++)r[c*2]=0,r[c*2+1]=1,o[c*2]=o[c*2+1]=c/(this.N-1);let a=[];for(let c=0;c<this.N-1;c++){let h=c*2;a.push(h,h+1,h+2,h+1,h+3,h+2)}s.setIndex(a),s.setAttribute("position",new It(this.pos,3)),s.setAttribute("aA",new It(this.al,1)),s.setAttribute("aE",new It(r,1)),s.setAttribute("aU",new It(o,1));let l=NS.clone();l.uniforms.uCol.value.set(...n.map(c=>Math.min(1,c*.95))),this.mesh=new Q(s,l),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,Oe.add(this.mesh)}update(e,t){this.g.updateWorldMatrix(!0,!1);let n=this.a.clone().applyMatrix4(this.g.matrixWorld),s=this.b.clone().applyMatrix4(this.g.matrixWorld);(e&&this.on<=0||this.pts[0]&&s.distanceTo(this.pts[0][1])>2.5)&&(this.pts.length=0);let r=this.pts[0],o=r?s.distanceTo(r[1]):0;if(this.on=e?Math.min(1,this.on+.3):Math.max(0,this.on-.07),this.pts.unshift([n,s,o]),this.pts.length>this.N&&this.pts.pop(),this.mesh.visible=t&&this.on>0,!!this.mesh.visible){for(let a=0;a<this.N;a++){let l=this.pts[Math.min(a,this.pts.length-1)];this.pos.set([l[0].x,l[0].y,l[0].z],a*6),this.pos.set([l[1].x,l[1].y,l[1].z],a*6+3);let c=1-a/(this.N-1),h=vt((l[2]-.04)/.25,0,1);this.al[a*2]=this.al[a*2+1]=Math.pow(c,1.1)*h*this.on*.7}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.aA.needsUpdate=!0}}},Pf=new Bt(.22,1,5);Pf.translate(0,.5,0);var If=new rt({color:new le(.7,1.05,1.4),transparent:!0,opacity:.85});If.shared=!0;var yf=class{constructor(e,t,n){this.owner=e,this.target=t,this.kind=n,this.t=0,this.emit=0;let s=t.pos.clone().sub(e.pos);s.y=0,s.lengthSq()<.01&&s.set(e.face,0,0),this.dir=s.normalize(),this.pos=e.pos.clone().addScaledVector(this.dir,1.4),this.pos.y=.05,this.speed=n==="rock"?21:n==="ice"?24:30,this.col=e.id==="qiaofeng"?[1,.7,.3]:e.id==="duanyu"?Mi[2]:e.def.aura,n==="blade"&&dl&&(this.mesh=new Q(En,new yt({uniforms:{map:{value:dl},uRep:{value:new ne(1/6,1/4)},uOff:{value:new ne},uCol:{value:e.id==="duanyu"?new I(.5,.95,1):new I(...e.def.aura)}},vertexShader:"uniform vec2 uRep,uOff; varying vec2 vUv; void main(){vUv=uv*uRep+uOff; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D map; uniform vec3 uCol; varying vec2 vUv; void main(){ vec4 t=texture2D(map,vUv); float l=dot(t.rgb,vec3(.3,.5,.2))*t.a; gl_FragColor=vec4(uCol*l*3.4+vec3(smoothstep(.6,1.,l)*2.5),1.); }",transparent:!0,depthWrite:!1,blending:Ct,side:Nt})),Oe.add(this.mesh))}update(e){this.t+=e;let t=this.target,n=t.pos.clone().sub(this.pos);if(n.y=0,n.lengthSq()>.01&&this.dir.lerp(n.normalize(),.025).normalize(),this.pos.addScaledVector(this.dir,this.speed*e),this.emit+=e,this.kind==="ice")for(;this.emit>.07;){this.emit-=.07;let o=H(-this.dir.z,0,this.dir.x);for(let a=0;a<2;a++){let l=new Q(Pf,If),c=T(.8,1.8);l.position.copy(this.pos).addScaledVector(o,T(-.7,.7)),l.position.y=0,l.rotation.set(T(-.3,.3),T(0,6),T(-.3,.3)),bt({mesh:l,t:0,dur:.9,update(h){let d=h.t/h.dur;l.scale.set(.6,c*Math.min(1,d*6)*(d>.7?(1-d)/.3:1),.6),l.position.y=l.scale.y*.35}})}Je.spawn(this.pos.x,.4,this.pos.z,T(-2,2),T(2,5),T(-2,2),{color:[.7,1.1,1.6],life:.4,size:.3,size1:.03})}else if(this.kind==="rock"){for(;this.emit>.06;){this.emit-=.06;let o=H(-this.dir.z,0,this.dir.x);for(let a=0;a<2;a++)us(this.pos.clone().addScaledVector(o,T(-.8,.8)).setY(.2),H(T(-2,2),T(7,12),T(-2,2)),new le().setRGB(.38,.28,.18),T(.1,.26));for(let a=0;a<4;a++)rn.spawn(this.pos.x+T(-1,1),.4,this.pos.z+T(-1,1),T(-3,3),T(1,4),T(-3,3),{color:[.55,.45,.33],life:1,size:1.2,size1:3,alpha:.5,drag:.94});Je.spawn(this.pos.x,.5,this.pos.z,T(-2,2),T(3,7),T(-2,2),{color:[2.2,1.4,.4],life:.4,size:.35,size1:.05})}Ye(.12)}else{for(;this.emit>.02;){this.emit-=.02;let o=this.owner.id==="duanyu"?Mi[Math.floor(T(0,6))]:this.col;Je.spawn(this.pos.x+T(-.3,.3),.12,this.pos.z+T(-.3,.3),T(-3,3),T(.5,3),T(-3,3),{color:o.map(a=>a*2.4),life:.35,size:.22,size1:.03})}if(this.mesh){let o=Math.floor(this.t*40)%24;this.mesh.material.uniforms.uOff.value.set(o%6/6,1-(Math.floor(o/6)+1)/4),this.mesh.position.copy(this.pos).setY(.45);let a=this.pos.clone().project(Be),l=this.pos.clone().add(this.dir).project(Be);this.mesh.quaternion.copy(Be.quaternion),this.mesh.rotateZ(Math.atan2(l.y-a.y,(l.x-a.x)*Be.aspect)),this.mesh.scale.set(4.2,.9,1)}}let s=t.pos.x-this.pos.x,r=t.pos.z-this.pos.z;if(Math.hypot(s,r)<1.5&&t.pos.y<1.8&&!t.invulnerable()&&t.state!=="ko"){if(this.kind==="ice")t.takeHit(this.owner,{dmg:46,stun:40,dir:this.dir,col:[.7,1,1.4]}),Cf(t),J.play("blast_hit",.9,1.4);else if(this.kind==="rock")t.takeHit(this.owner,{dmg:58,knock:"up",dir:H(this.dir.x*.3,1,this.dir.z*.3).normalize(),power:15,col:this.col}),ei(t.pos.x,t.pos.z,5),J.play("kick_h");else{t.takeHit(this.owner,{dmg:48,knock:"up",dir:H(this.dir.x*.5,.8,this.dir.z*.5).normalize(),power:10,col:this.col});for(let o=0;o<2;o++)mn(t.chest(),H(T(-1,1),1,0),Mi[o*3],2.4,o);J.play("blast_hit")}return Jt(t.chest(),this.col,2.6,.16),tt(H(t.pos.x,.3,t.pos.z),this.col,5,.35,!0,.15),z.hitstop=8,Ye(.9),this.kill(),!1}return this.t>1.5||Math.hypot(this.pos.x,this.pos.z)>Mr?(this.kill(),!1):!0}kill(){this.mesh&&Oe.remove(this.mesh)}};function Eg(i,e){let t=document.createElement("div");t.className="dmg ftxt skill",t.textContent=e;let n=i.def.aura;t.style.color=`rgb(${n.map(s=>Math.round(160+s*95)).join(",")})`,document.body.appendChild(t),Co.push({el:t,pos:i.chest().add(H(0,1.3,0)),t:0})}function DS(i,e){let t=Bn.side.clone();z.camOverride={t:0,dur:1,snap:!0,fn:n=>{let s=i.chest().lerp(e.chest(),.5);s.y=Math.max(s.y,1.2);let r=i.chest();return{pos:r.clone().lerp(e.chest(),.5).setY(r.y).addScaledVector(t,Xt(6.8,7.6,n)).add(H(0,1.3,0)),look:r.clone().lerp(e.chest(),.5).setY(r.y+.9)}}}}var Oh={},vf=6,US=+(new URLSearchParams(location.search).get("vg")||.32);function Ag(i){Oh[i]===void 0&&(Oh[i]=null,gr(`3d/assets_fx/sup_${i}.webp`).then(e=>{e.colorSpace=gi,e.needsUpdate=!0,Oh[i]=e}).catch(()=>{}))}var FS=i=>new yt({uniforms:{uTex:{value:i},uF:{value:0},uA:{value:1},uG:{value:1.35}},vertexShader:"varying vec2 vUv; void main(){vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D uTex; uniform float uF,uA,uG; varying vec2 vUv;
    void main(){ float N=${vf}.; float f=floor(uF); vec2 cell=vec2(mod(f,N), N-1.-floor(f/N));
      vec2 uv=(cell+clamp(vUv,.002,.998))/N; vec3 c=texture2D(uTex,uv).rgb; c=max(c-.04,0.)*1.04;
      float e=smoothstep(0.,.22,min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y)));
      gl_FragColor=vec4(c*uG*uA*e,1.); }`,transparent:!0,depthWrite:!1,blending:Ct,side:Nt});function tl(i,e,t,n={}){let s=Oh[i];if(!s||ds.has("novfx"))return null;let{dur:r=1.3,flat:o=!1,dir:a=null,gain:l=1.35,follow:c=null,from:h=0,to:d=vf*vf-1}=n,u=new Q(En,FS(s));return u.material.uniforms.uG.value=l*US,u.scale.setScalar(t),u.position.copy(e),u.renderOrder=5,o&&(u.rotation.x=-Math.PI/2),bt({mesh:u,t:0,dur:r,update(f){let g=f.t/f.dur;if(u.material.uniforms.uF.value=Math.min(d,h+g*(d-h+1)),u.material.uniforms.uA.value=g>.85?(1-g)/.15:1,c&&u.position.copy(c()),!o)if(a){let x=a.clone().setY(0).normalize(),p=x.clone().cross(H(0,1,0));u.quaternion.setFromRotationMatrix(new Ge().makeBasis(x,H(0,1,0),p))}else u.quaternion.copy(Be.quaternion)}})}function ll(i){return $e.filter(e=>e.team!==i.team&&e.state!=="ko"&&e.active)}var Vt=(i,e)=>bt({t:0,dur:i+.02,update(t){!t.done&&t.t>=i&&(t.done=!0,e())}}),Mf=i=>i&&i.state!=="ko"&&i.active!==!1&&!i.invulnerable();function Dt(i,e,t){return Mf(e)?(e.takeHit(i,{beam:!0,col:i.def.aura,...t}),!0):!1}function of(i,e,t,n,s=6){let r=0;for(let o of ll(i))Math.hypot(o.pos.x-e.x,o.pos.z-e.z)<t&&o.pos.y<s&&Dt(i,o,typeof n=="function"?n(o):n)&&r++;return r}var Mn=(i,e)=>{let t=e.clone().sub(i);return t.y=0,t.lengthSq()<.001?H(1,0,0):t.normalize()};function bo(i,e,t=16,n=6,s=.3){for(let r=0;r<t;r++){let o=H(T(-1,1),T(-.3,1),T(-1,1)).normalize().multiplyScalar(T(n*.4,n));Je.spawn(i.x,i.y,i.z,o.x,o.y,o.z,{color:e.map(a=>a*1.3),life:T(.3,.6),size:s,size1:.03,drag:.92})}}function Rg(i,e,t=!0){let n=on[i](),s=new vn().setFromObject(n),r=s.max.y-s.min.y||1;n.scale.setScalar(e/r),t&&n.traverse(a=>{a.material&&a.material.emissive&&a.material.emissive.setRGB(0,0,0)});let o=new Qe;return o.add(n),Oe.add(o),o}var nl=(i,e,t)=>{let n=e.clone().normalize(),s=n.clone().cross(t).normalize(),r=s.clone().cross(n);i.quaternion.setFromRotationMatrix(new Ge().makeBasis(s,n,r))};function kS(i,e=.55){let t=document.createElement("div");t.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:3;background:radial-gradient(circle at 50% 50%,rgba(40,0,60,.25),rgba(0,0,0,.85));opacity:0;transition:opacity .25s",document.body.appendChild(t),requestAnimationFrame(()=>t.style.opacity=e),setTimeout(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),400)},i*1e3)}function OS(i,e){let t=i.opp,n=i.def.aura,s=Mn(i.pos,t.pos),r=H(-s.z,0,s.x);switch(e){case"pofu":{let o=i.pos.clone();for(let a=0;a<24;a++){let l=a/24*Math.PI*2;Je.spawn(o.x+Math.cos(l)*1.6,.2,o.z+Math.sin(l)*1.6,0,T(3,7),0,{color:[2,.5,.15],life:.7,size:.4,size1:.05})}i.invul=120,J.play("powerup",.8,.7);for(let a=0;a<3;a++)Vt(.25+a*.32,()=>{let l=t.pos.clone(),c=i.pos.clone(),h=Mn(c,l);gn(i,[1,.3,.1],.7,.5),i.pos.copy(l).addScaledVector(h,2.2),i.pos.y=0,i.face=-Math.sign(h.x)||i.face;for(let d=0;d<30;d++){let u=c.clone().lerp(i.pos,d/30).add(H(0,T(.5,2),0));Je.spawn(u.x,u.y,u.z,T(-1,1),T(1,3),T(-1,1),{color:[2,.45,.12],life:.5,size:.35,size1:.04})}Dt(i,t,{dmg:55,stun:40,dir:h}),Jt(t.chest(),[1,.4,.2],2,.1),J.play("punch_h",.9,.8),Ye(.8)});return Vt(1.3,()=>{let a=Mn(i.pos,t.pos);i.pos.copy(t.pos).addScaledVector(a,-1.8),i.pos.y=0;let l=t.chest();tt(l,[1,.35,.15],8,.4,!1,.2,1.6),tt(H(t.pos.x,.2,t.pos.z),[1,.4,.15],9,.5,!0,.2,1.2),ei(t.pos.x,t.pos.z,5),bo(l,[1,.35,.1],30,12,.4),Dt(i,t,{dmg:140,knock:"away",dir:H(a.x,.4,a.z).normalize(),power:26}),z.hitstop=12,z.zoomPunch=1.35,Ye(2),J.play("boom",1,.8)}),!0}case"tianxia":{let o=Rg("halberd",7.5),a=s.clone().cross(zt).normalize(),l=t.pos.clone(),c=!1;return J.play("powerup",.8,.9),bt({t:0,dur:2.4,update(h){let d=h.t,u=l;if(d<1.1)o.position.set(u.x,6.5-d*1.5,u.z),o.quaternion.setFromAxisAngle(zt,d*18),o.rotateZ(Math.PI/2),Math.random()<.6&&Je.spawn(u.x+T(-3,3),5.5+T(-1,1),u.z+T(-3,3),0,-2,0,{color:[1.8,.3,.5],life:.4,size:.3,size1:.03});else if(d<1.35){let f=(d-1.1)/.25;o.position.set(u.x,Xt(4.8,.2,f*f),u.z),nl(o,H(0,-1,0),a)}if(!c&&d>=1.35){c=!0,ei(u.x,u.z,6),tt(H(u.x,.2,u.z),[1,.25,.4],12,.5,!0,.2,1.3),z.hitstop=12,Ye(2),J.play("boom",1,.9),of(i,u,3.6,{dmg:200,knock:"up",dir:H(0,1,0),power:14});for(let f of[-.5,0,.5]){let g=s.clone().applyAxisAngle(zt,f),x=new Ds(i,t,H(u.x,1,u.z).addScaledVector(g,1),"crescent",[1,.3,.5]);x.vel.copy(g).multiplyScalar(28),x.P={...i0.crescent,boomerang:!1,dmg:30},Kn.push(x)}}d>2&&o.scale.setScalar(Math.max(.01,(2.4-d)/.4)),d>2.38&&Oe.remove(o)}}),!0}case"qinglong":{let o=t.pos.clone();J.play("powerup",.8,.8),bt({t:0,dur:1.2,update(c){for(let h=0;h<6;h++){let d=c.t*9+h*.35,u=2.2-h*.1,f=.5+c.t*3+h*.12;Je.spawn(o.x+Math.cos(d)*u,f,o.z+Math.sin(d)*u,0,0,0,{color:h===0?[1,2,1.2]:[.25,1.6,.6],life:.45,size:h===0?.7:.45-h*.04,size1:.05})}}});let a=Rg("guandao",7),l=!1;return bt({t:0,dur:2.3,update(c){let h=c.t;if(h<1)a.position.set(i.pos.x,1.4,i.pos.z),nl(a,s.clone().applyAxisAngle(zt,2.4).setY(.25),zt),a.visible=h>.5;else if(h<1.4){let d=(h-1)/.4,u=Xt(2.4,-2.4,d);nl(a,s.clone().applyAxisAngle(zt,u).setY(.15),zt),a.position.set(i.pos.x,1.4,i.pos.z);let f=a.position.clone().add(s.clone().applyAxisAngle(zt,u).multiplyScalar(6));for(let g=0;g<5;g++)Je.spawn(f.x+T(-.3,.3),f.y,f.z+T(-.3,.3),0,0,0,{color:[.3,1.6,.6],life:.5,size:.5,size1:.05});!l&&d>.5&&(l=!0,mn(t.chest(),r,[.3,1,.5],7,!1),of(i,i.pos,7.5,{dmg:290,knock:"away",dir:H(s.x,.35,s.z).normalize(),power:24}),z.hitstop=12,Ye(1.8),J.play("kick_h",1,.6),J.play("boom",.8,1.1))}h>1.9&&a.scale.setScalar(Math.max(.01,(2.3-h)/.4)),h>2.28&&Oe.remove(a)}}),!0}case"roar":{J.play("boom",1,.55),qn(i.chest().add(H(0,1.4,0)),"\u559D\uFF01","#ffcf5a");for(let o=0;o<3;o++)Vt(o*.22,()=>{tt(i.chest(),[1,.7,.3],10+o*4,.45,!1,.25,1.4),tt(H(i.pos.x,.2,i.pos.z),[1,.6,.2],12+o*4,.5,!0,.2,1),Ye(1.4);for(let a of ll(i))a.pos.distanceTo(i.pos)<16&&Dt(i,a,{dmg:35,stun:70,dir:Mn(i.pos,a.pos)})});for(let o=0;o<5;o++)Vt(.85+o*.13,()=>{let a=Mn(i.pos,t.pos);i.pos.copy(t.pos).addScaledVector(a,-2.2),i.pos.y=0;let l=o===4,c=t.chest();mn(c,H(a.x,T(-.2,.2),a.z),[1,.7,.3],l?3.5:2,o%2===1),Dt(i,t,l?{dmg:70,knock:"away",dir:H(a.x,.35,a.z).normalize(),power:22}:{dmg:26,stun:30,dir:a}),J.play(l?"punch_h":"kick_l",.8,1.1)});return!0}case"jian":{J.play("whoosh",1,.8);for(let o=0;o<2;o++){let a=on.mace();a.scale.setScalar(2.2),Oe.add(a);let l=0,c=0;bt({mesh:a,t:0,dur:1.6,update(h){let d=h.t,u=t.chest(),f=i.handPos(),g=Math.sin(Math.min(1,d/1.5)*Math.PI),x=r.clone().multiplyScalar((o?1:-1)*1.6*Math.sin(d*6));a.position.copy(f).lerp(u,g).add(x).add(H(0,Math.sin(d*9+o)*.4,0)),a.rotation.x+=.5,a.rotation.z+=.3,Je.spawn(a.position.x,a.position.y,a.position.z,0,0,0,{color:[1.6,1.3,.5],life:.2,size:.3,size1:.03}),a.position.distanceTo(u)<1.4&&d-c>.18&&l<3&&(c=d,l++,Dt(i,t,{dmg:26,stun:36,dir:s}),Jt(u,[1,.85,.4],1.4,.08),J.play("punch_h",.7,1.3))}})}return Vt(1.65,()=>{let o=t.chest();mn(o,H(s.x,.9,s.z),[1,.85,.3],4.5,!1),mn(o,H(s.x,-.9,s.z),[1,.85,.3],4.5,!0),tt(o,[1,.85,.4],6,.35,!1,.2,1.4),Dt(i,t,{dmg:110,knock:"away",dir:H(s.x,.4,s.z).normalize(),power:22}),z.hitstop=10,Ye(1.5),J.play("boom",.9,1.2)}),!0}case"menshen":{i.invul=150;let o=new Q(new Vn(2.2,20,14),new rt({color:new le(.5,.45,1.4),transparent:!0,opacity:.25,blending:Ct,depthWrite:!1,side:Nt}));bt({mesh:o,t:0,dur:2.4,update(a){o.position.copy(i.pos).add(H(0,1.4,0)),o.material.opacity=.25*(1-a.t/a.dur)+.05*Math.sin(a.t*30),o.rotation.y+=.05}}),J.play("powerup",.8,.7);for(let a=0;a<4;a++)Vt(.35+a*.3,()=>{let l=t.pos.clone().add(H(T(-.6,.6),0,T(-.6,.6))),c=new Q(new Rt(.12,.25,14,6),new rt({color:new le(1.4,1.3,2.6),transparent:!0,blending:Ct,depthWrite:!1}));c.position.set(l.x,7,l.z),bt({mesh:c,t:0,dur:.3,update(h){c.material.opacity=1-h.t/h.dur,c.scale.x=c.scale.z=1+Math.random()}}),tt(H(l.x,.2,l.z),[.6,.55,1.6],5,.3,!0,.2,1.6),bo(H(l.x,1,l.z),[.6,.6,1.6],18,9),Dt(i,t,{dmg:45,stun:40,dir:s}),Ye(1),J.play("blast_hit",1,.7)});return Vt(1.7,()=>{let a=t.pos.clone();ei(a.x,a.z,4),tt(H(a.x,.2,a.z),n,9,.45,!0,.2,1.3),Dt(i,t,{dmg:100,knock:"down",dir:H(s.x*.3,-1,s.z*.3).normalize(),power:16}),z.hitstop=10,Ye(1.8),J.play("boom",1,1)}),!0}case"army":{J.play("powerup",.8,1);let o=[];for(let a=0;a<6;a++){let l=r.clone().multiplyScalar((a-2.5)*1.1).addScaledVector(s,-2-a%2*1.2),c=new Ge().makeTranslation(l.x,0,l.z),h=gn(i,[1,.35,.25],.8,2.2,c);h&&o.push({g:h,off:l,base:h.root.matrix.clone(),hit:!1,d:.5+a*.12})}return bt({t:0,dur:2.2,update(a){for(let l of o){let c=Math.max(0,a.t-l.d),h=Math.min(14,c*16),d=l.base.clone().premultiply(new Ge().makeTranslation(s.x*h,0,s.z*h));l.g.root.matrix.copy(d);let u=H().setFromMatrixPosition(d);c>0&&Math.random()<.5&&rn.spawn(u.x,.3,u.z,T(-1,1),T(0,1),T(-1,1),{color:[.7,.55,.4],life:.5,size:.6,size1:1.6,alpha:.35}),!l.hit&&Math.hypot(u.x-t.pos.x,u.z-t.pos.z)<3.2&&(l.hit=!0,Dt(i,t,{dmg:38,stun:40,dir:s}),Jt(t.chest(),[1,.4,.3],1.5,.08),J.play("punch_h",.8,1.2))}}}),Vt(1.75,()=>{let a=t.chest();i.pos.copy(t.pos).addScaledVector(s,-2),i.pos.y=0,tt(a,[1,.35,.25],6,.35,!1,.2,1.4),Dt(i,t,{dmg:80,knock:"away",dir:H(s.x,.35,s.z).normalize(),power:22}),z.hitstop=10,Ye(1.4),J.play("boom",.9,1.1)}),!0}case"swallow":{i.invul=120;for(let o=0;o<6;o++)Vt(.15+o*.17,()=>{let a=o*1.05+T(-.2,.2),l=t.pos.clone().add(H(Math.cos(a)*2,0,Math.sin(a)*2));gn(i,[1,.5,.65],.7,.4),i.pos.copy(l),i.pos.y=0;let c=t.chest();mn(c,H(Math.cos(a+1.6),T(-.5,.5),Math.sin(a+1.6)),[1,.55,.7],2.8,o%2===1);for(let h=0;h<6;h++){let d=on.swallow();d.position.copy(c).add(H(T(-1,1),T(-.5,1),T(-1,1)));let u=H(T(-4,4),T(1,5),T(-4,4));bt({mesh:d,t:0,dur:.5,update(f,g){d.position.addScaledVector(u,g),d.lookAt(d.position.clone().add(u))}})}Dt(i,t,{dmg:34,stun:34,dir:Mn(i.pos,t.pos)}),J.play("whoosh",.8,1.3+o*.05)});return Vt(1.3,()=>{let o=Mn(i.pos,t.pos);mn(t.chest(),H(o.x,1,o.z),[1,.5,.7],4.5,!1),Dt(i,t,{dmg:90,knock:"up",dir:H(o.x*.3,1,o.z*.3).normalize(),power:16}),z.hitstop=10,Ye(1.3),J.play("punch_h",1,1.2)}),!0}case"tiger":{J.play("boom",.8,.6),qn(i.chest().add(H(0,1.4,0)),"\u543C\uFF01","#ffb030"),tt(i.chest(),[1,.6,.15],8,.4,!1,.3,1.4);for(let o=0;o<40;o++){let a=T(0,6.28);Je.spawn(i.pos.x,T(.3,2.5),i.pos.z,Math.cos(a)*T(4,9),T(-1,2),Math.sin(a)*T(4,9),{color:[1.8,1,.2],life:.6,size:.3,size1:.03,drag:.9})}Vt(.25,()=>{let o=Mn(i.pos,t.pos);i.pos.copy(t.pos).addScaledVector(o,-1.3),i.pos.y=0});for(let o=0;o<10;o++)Vt(.35+o*.085,()=>{let a=t.chest().add(H(T(-.3,.3),T(-.4,.4),T(-.3,.3)));Jt(a,[1,.65,.2],1.3,.06);let l=new Ge().makeTranslation(T(-.4,.4),T(-.2,.3),T(-.4,.4));gn(i,[1,.55,.15],.5,.25,l),Dt(i,t,{dmg:16,stun:30,dir:Mn(i.pos,t.pos),push:.2}),J.play(o%2?"punch_l":"kick_l",.7,1.2+Math.random()*.3)});return Vt(1.3,()=>{let o=t.chest(),a=Mn(i.pos,t.pos);tt(o,[1,.6,.2],7,.35,!1,.2,1.6),bo(o,[1,.6,.2],30,12,.4),Dt(i,t,{dmg:120,knock:"up",dir:H(a.x*.4,1,a.z*.4).normalize(),power:20}),z.hitstop=12,z.zoomPunch=1.3,Ye(2),J.play("boom",1,.9)}),!0}case"willow":{let o=new Qe,a=new Q(new Rt(.28,.5,6,8),Ie(5913118));a.position.y=3,o.add(a);for(let d=0;d<4;d++){let u=new Q(new Bt(.35,1.4,5),Ie(4861462));u.position.set(Math.cos(d*1.6)*.4,-.4,Math.sin(d*1.6)*.4),u.rotation.set(Math.PI+T(-.5,.5),0,T(-.5,.5)),o.add(u)}for(let d=0;d<9;d++){let u=new Q(new Bt(1.1,3.4,7,1,!0),Ie(5212714)),f=d/9*6.28;u.position.set(Math.cos(f)*1.1,5.2,Math.sin(f)*1.1),u.rotation.set(Math.cos(f)*.3,0,-Math.sin(f)*.3),o.add(u)}let l=new Qe;l.add(o),Oe.add(l);let c=s.clone().cross(zt).normalize(),h=!1;return J.play("land",1,.6),bt({t:0,dur:2.6,update(d){let u=d.t,f=i.pos.clone().addScaledVector(s,.6);if(u<.7){let g=u/.7;l.position.copy(f).setY(-6+g*6.4),l.quaternion.identity();for(let x=0;x<3;x++)rn.spawn(f.x+T(-1,1),.3,f.z+T(-1,1),T(-3,3),T(2,5),T(-3,3),{color:[.6,.5,.35],life:.8,size:.8,size1:2,alpha:.5});Math.random()<.3&&us(f.clone().setY(.2),H(T(-4,4),T(5,9),T(-4,4)),new le().setRGB(.4,.3,.2),T(.1,.25)),Ye(.4)}else if(u<1.1)l.position.copy(f).setY(1),nl(l,zt.clone().multiplyScalar(Math.cos(-.6)).addScaledVector(s,Math.sin(-.6)),c);else if(u<1.45){let g=(u-1.1)/.35,x=Xt(-.6,Math.PI*.55,g*g);if(l.position.copy(f).setY(1),nl(l,zt.clone().multiplyScalar(Math.cos(x)).addScaledVector(s,Math.sin(x)),c),!h&&g>.75){h=!0;let p=i.pos.clone().addScaledVector(s,5);ei(p.x,p.z,6),tt(H(p.x,.2,p.z),[.9,.8,.4],11,.5,!0,.2,1.2);for(let m=0;m<30;m++)Je.spawn(p.x+T(-2,2),T(.5,3),p.z+T(-2,2),T(-4,4),T(1,6),T(-4,4),{color:[.5,1.2,.3],life:.7,size:.25,size1:.03});of(i,p,5.5,{dmg:280,knock:"away",dir:H(s.x,.5,s.z).normalize(),power:30}),z.hitstop=14,z.zoomPunch=1.4,Ye(2.2),J.play("boom",1,.7),J.play("kick_h",1,.6)}}u>2.1&&o.scale.setScalar(Math.max(.01,(2.6-u)/.5)),u>2.58&&Oe.remove(l)}}),!0}case"blizzard":{J.play("powerup",.7,1.3),bt({t:0,dur:2.2,update(o){for(let a=0;a<10;a++)Je.spawn(Be.position.x+T(-14,14),T(1,9),t.pos.z+T(-8,8)+(Be.position.z-t.pos.z)*.4,T(-8,-3),T(-3,-1),T(-1,1),{color:[1,1.1,1.3],life:1,size:T(.06,.14),size1:.04})}});for(let o=0;o<5;o++)Vt(.2+o*.2,()=>{let a=t.pos.clone();for(let l=0;l<5;l++){let c=new Q(Pf,If),h=l/5*6.28+o;c.position.set(a.x+Math.cos(h)*.9,0,a.z+Math.sin(h)*.9),c.rotation.set(Math.cos(h)*.35,0,-Math.sin(h)*.35);let d=T(1.2,2.4);bt({mesh:c,t:0,dur:1.6-o*.2,update(u){let f=u.t/u.dur;c.scale.set(.9,d*Math.min(1,f*8)*(f>.8?(1-f)/.2:1),.9)}})}Dt(i,t,{dmg:28,stun:60,dir:s}),Cf(t),J.play("blast_hit",.7,1.5)});return Vt(.4,()=>{let o=new Q(new pi(1.6,3.4,1.6),new rt({color:new le(.6,.9,1.3),transparent:!0,opacity:.35,depthWrite:!1}));bt({mesh:o,t:0,dur:1.15,update(a){o.position.copy(t.pos).add(H(0,1.7,0)),o.material.opacity=.35*Math.min(1,a.t*4)}})}),Vt(1.55,()=>{let o=Mn(i.pos,t.pos);i.pos.copy(t.pos).addScaledVector(o,-2.2),i.pos.y=0;let a=t.chest();for(let l=0;l<26;l++)us(a.clone(),H(T(-7,7),T(2,9),T(-7,7)),new le(.75,.9,1),T(.08,.22));tt(a,[.7,1,1.4],7,.35,!1,.2,1.4),Dt(i,t,{dmg:120,knock:"away",dir:H(o.x,.35,o.z).normalize(),power:24}),z.hitstop=12,Ye(1.6),J.play("boom",.9,1.3)}),!0}case"tornado":{i.invul=160;let o=[];for(let l=0;l<8;l++){let c=on.axe();c.scale.setScalar(.85),Oe.add(c),o.push(c)}let a=0;return J.play("whoosh",1,.6),bt({t:0,dur:2.2,update(l,c){let h=Mn(i.pos,t.pos);i.pos.distanceTo(t.pos)>1.4&&i.pos.addScaledVector(h,c*7),i.pos.y=0,o.forEach((d,u)=>{let f=l.t*14+u/8*6.28,g=1.6+.3*Math.sin(l.t*5+u);d.position.set(i.pos.x+Math.cos(f)*g,.6+u%4*.55,i.pos.z+Math.sin(f)*g),d.rotation.set(0,-f,Math.PI/2+l.t*20)});for(let d=0;d<6;d++){let u=T(0,6.28),f=T(.3,2);rn.spawn(i.pos.x+Math.cos(u)*f,T(.2,3),i.pos.z+Math.sin(u)*f,-Math.sin(u)*8,T(1,3),Math.cos(u)*8,{color:[.15,.08,.07],life:.5,size:.6,size1:1.4,alpha:.6})}Math.random()<.5&&Je.spawn(i.pos.x+T(-1.5,1.5),T(.5,2.5),i.pos.z+T(-1.5,1.5),0,2,0,{color:[1.6,.25,.1],life:.3,size:.3,size1:.03}),a+=c,a>.17&&(a=0,i.pos.distanceTo(t.pos)<2.6&&(Dt(i,t,{dmg:20,stun:30,dir:h,push:.3}),J.play("kick_l",.6,1.4))),l.t>=2.15&&o.forEach(d=>Oe.remove(d))}}),Vt(2.15,()=>{let l=t.chest();bo(l,[1,.25,.1],30,12,.4),tt(H(i.pos.x,.2,i.pos.z),[1,.2,.1],9,.4,!0,.2,1.4),Dt(i,t,{dmg:70,knock:"away",dir:H(s.x,.45,s.z).normalize(),power:24}),Ye(1.6),J.play("boom",.9,.9)}),!0}case"wrestle":{i.invul=150;let o=Mn(i.pos,t.pos);if(i.pos.copy(t.pos).addScaledVector(o,-1.1),i.pos.y=0,J.play("vanish",.8,1),!Mf(t))return!0;t.state="hit",t.stun=200,t.act=null,t.setClip(t.def.use.knock);let a=t.pos.clone(),l=0;return bt({t:0,dur:1.9,update(c){let h=c.t,d=Math.min(2,Math.floor(h/.5)),u=(h-d*.5)/.5;if(h<1.5&&t.state!=="ko"){let f=d%2?1:-1,g=Math.sin(Math.min(1,u)*Math.PI);t.pos.copy(a).addScaledVector(r,f*1.4*(1-Math.cos(Math.min(1,u)*Math.PI))*.5).setY(g*2.6),t.vel.set(0,0,0),t.stun=60}if(t.state!=="ko"&&l<3&&(Math.floor(h/.5)>l||h>=1.5)){l++,t.pos.y=0,ei(t.pos.x,t.pos.z,3),tt(H(t.pos.x,.2,t.pos.z),n,6,.35,!0,.2,1.3);for(let f=0;f<10;f++)rn.spawn(t.pos.x,.3,t.pos.z,T(-4,4),T(1,3),T(-4,4),{color:[.7,.6,.45],life:.7,size:.8,size1:2,alpha:.5});Dt(i,t,{dmg:60,stun:60,dir:H(0,-1,0)}),Ye(1.2),J.play("land",1,.8),J.play("punch_h",.8,.9)}}}),Vt(1.6,()=>{!Mf(t)&&t.state==="ko"||(t.stun=0,Dt(i,t,{dmg:90,knock:"away",dir:H(o.x,.5,o.z).normalize(),power:28}),z.hitstop=10,Ye(1.4),J.play("boom",.8,1.1))}),!0}case"cat":{i.invul=130;for(let o=0;o<3;o++)Vt(.2+o*.35,()=>{let a=(o-1)*1.2,l=t.pos.clone().add(H(Math.cos(a)*-2.2*Math.sign(s.x||1),0,Math.sin(a)*2.2));gn(i,[1,.35,.35],.7,.4),i.pos.copy(l),i.pos.y=0;let c=t.chest();for(let h=-1;h<=1;h++)mn(c.clone().addScaledVector(r,h*.35),H(s.x*.3,-1,s.z*.3+h*.1),[1,.3,.3],3.2,h===0);for(let h=0;h<2;h++)Je.spawn(c.x+T(-.2,.2),c.y+.8,c.z,0,0,0,{color:[2,1.8,.4],life:.3,size:.25,size1:.02});Dt(i,t,{dmg:66,stun:45,dir:Mn(i.pos,t.pos)}),J.play("whoosh",.9,1.5),J.play("kick_l",.7,1.6),Ye(.7)});return Vt(1.35,()=>{let o=Mn(i.pos,t.pos);i.pos.copy(t.pos).addScaledVector(o,-1.8),i.pos.y=0;let a=t.chest(),l=new Q(new Rt(.06,.06,7,6),new rt({color:new le(2,.6,.6),transparent:!0,blending:Ct,depthWrite:!1}));l.position.copy(a),l.quaternion.setFromUnitVectors(zt,o),bt({mesh:l,t:0,dur:.45,update(c){l.material.opacity=1-c.t/c.dur,l.scale.x=l.scale.z=1+c.t*6}}),Dt(i,t,{dmg:100,knock:"away",dir:H(o.x,.3,o.z).normalize(),power:24}),z.hitstop=12,Ye(1.5),J.play("punch_h",1,1.3)}),!0}case"flash":{i.invul=130;let o=[];for(let a=0;a<8;a++)Vt(.12+a*.11,()=>{let l=T(0,6.28),c=t.pos.clone().add(H(Math.cos(l)*3,0,Math.sin(l)*3)),h=t.pos.clone().add(H(-Math.cos(l)*3,0,-Math.sin(l)*3));gn(i,[1,1,1],.55,.35),i.pos.copy(h),i.pos.y=0;let d=new Q(new Rt(.03,.03,6,5),new rt({color:new le(1.8,1.9,2),transparent:!0,blending:Ct,depthWrite:!1})),u=c.clone().lerp(h,.5).setY(t.chest().y+T(-.6,.6));d.position.copy(u),d.quaternion.setFromUnitVectors(zt,h.clone().sub(c).setY(T(-1,1)).normalize()),Oe.add(d),o.push(d),Dt(i,t,{dmg:22,stun:40,dir:Mn(c,h),push:.1}),J.play("whoosh",.7,1.6)});return Vt(1.15,()=>{o.forEach(l=>{bo(l.position,[1,1,1],8,6,.25),Oe.remove(l)});let a=t.chest();tt(a,[.9,.95,1],6,.3,!1,.2,1.6),Dt(i,t,{dmg:100,knock:"away",dir:H(s.x,.4,s.z).normalize(),power:24}),z.hitstop=12,Ye(1.5),J.play("boom",.8,1.4)}),!0}case"shadow":{kS(1.5),i.invul=150,i.visible=!1,J.play("vanish",1,.7);for(let o=0;o<7;o++)Vt(.2+o*.14,()=>{let a=t.chest(),l=T(0,6.28);mn(a,H(Math.cos(l),Math.sin(l),T(-.5,.5)),[.7,.25,1],2.6,o%2===1),bo(a,[.7,.25,1],6,5,.2),Dt(i,t,{dmg:28,stun:40,dir:Mn(i.pos,t.pos),push:.1}),J.play("kick_l",.6,1.7)});return Vt(1.35,()=>{let o=Mn(i.pos,t.pos);i.pos.copy(t.pos).addScaledVector(o,1.3),i.pos.y=0,i.visible=!0,gn(i,[.7,.3,1],.8,.4);let a=t.chest();tt(a,[.7,.25,1],5,.3,!1,.2,1.6),Dt(i,t,{dmg:95,knock:"away",dir:H(-o.x,.35,-o.z).normalize(),power:22}),z.hitstop=12,Ye(1.4),J.play("punch_h",1,1.4)}),!0}case"lotus":{let o=t.pos.clone(),a=[];for(let h=0;h<24;h++){let d=on.petal();Oe.add(d),a.push({p:d,a:h/24*6.28,r:T(1.2,2.6),y:T(.3,2.6)})}let l=new Qe;for(let h=0;h<10;h++){let d=new Q(new Vn(.9,10,6),new rt({color:new le(1.5,.3,.55),transparent:!0,opacity:.75,blending:Ct,depthWrite:!1}));d.scale.set(1,.12,.4),d.position.set(Math.cos(h*.628)*.9,0,Math.sin(h*.628)*.9),d.rotation.y=-h*.628,l.add(d)}l.position.set(o.x,.1,o.z),l.scale.setScalar(.01),Oe.add(l),J.play("powerup",.7,1.4);let c=0;return bt({t:0,dur:2.2,update(h,d){if(a.forEach(u=>{u.a+=d*4,u.p.position.set(t.pos.x+Math.cos(u.a)*u.r,u.y+Math.sin(h.t*3+u.a)*.3,t.pos.z+Math.sin(u.a)*u.r),u.p.rotation.set(h.t*5+u.a,u.a,0)}),l.position.set(t.pos.x,.1,t.pos.z),l.scale.setScalar(Math.min(1,h.t/1.2)*2.4),l.rotation.y+=d,c+=d,h.t<1.5&&c>.25){c=0;let u=t.chest();mn(u,H(T(-1,1),T(-1,1),T(-1,1)),[1,.3,.5],2.4,Math.random()<.5),Dt(i,t,{dmg:24,stun:36,dir:s,push:.1}),J.play("whoosh",.6,1.5)}h.t>=2.18&&(a.forEach(u=>Oe.remove(u.p)),Oe.remove(l))}}),Vt(1.7,()=>{let h=t.chest();for(let d=0;d<40;d++)Je.spawn(t.pos.x+T(-2,2),T(.2,1),t.pos.z+T(-2,2),T(-4,4),T(4,12),T(-4,4),{color:[1.8,.35,.6],life:.8,size:.3,size1:.03});tt(H(t.pos.x,.2,t.pos.z),[1,.3,.5],9,.45,!0,.2,1.4),Dt(i,t,{dmg:120,knock:"up",dir:H(0,1,0),power:18}),z.hitstop=12,Ye(1.6),J.play("boom",.9,1.3)}),!0}}return!1}function BS(i,e){let t=i.opp,n=i.def.aura;if(Ye(.8),!OS(i,e)){if(e==="quake"){let s=i.pos.clone().addScaledVector(i.dirTo(t).setY(0).normalize(),1.5);s.y=0,tl("quake",H(s.x,3.2,s.z),10,{dur:2.8,gain:1.5}),ei(s.x,s.z,11),Ye(2.2),z.hitstop=12,z.zoomPunch=1.4,tt(H(s.x,.3,s.z),n,12,.55,!0,.2,1);for(let r=0;r<46;r++)us(H(s.x+T(-3,3),.3,s.z+T(-3,3)),H(T(-9,9),T(8,20),T(-9,9)),new le().setRGB(.42,.32,.2),T(.2,.55));for(let r=0;r<14;r++)Je.spawn(s.x+T(-2,2),.5,s.z+T(-2,2),T(-4,4),T(6,22),T(-4,4),{color:[1.6,.9,.3],life:T(.4,.8),size:T(.2,.4),size1:.05});for(let r of ll(i)){let o=r.pos.clone().sub(s);o.y=0,!(o.length()>10||r.pos.y>5)&&(o.normalize(),o.y=1.2,r.takeHit(i,{dmg:300,knock:"up",dir:o.normalize(),power:17,col:n,beam:!0}))}J.play("boom"),J.play("kick_h")}else if(e==="spear"){let s=t,r=i.dirTo(t).setY(0).normalize(),o=H(-r.z,0,r.x),a=15,l=[];for(let c=0;c<a;c++){let h=c===a-1,d=h?3.6:T(1.1,2.6),u=CS(n);u.scale.setScalar(d),Oe.add(u);let f=(c/(a-1)-.5)*2.6,g=T(2.4,3.6),x=i.chest().addScaledVector(r,h?-.8:-1+Math.cos(f)*.6).addScaledVector(o,h?0:Math.sin(f)*g).add(H(0,h?3.6:1.2+Math.cos(f)*g*.7,0));u.position.copy(i.chest()),l.push({g:u,home:x,sz:d,t0:.35+c*.11+(h?.4:0),v:null,alive:!0,dmg:h?80:Math.round(12+d*8),last:h})}J.play("powerup",.7,1.4),bt({t:0,dur:4,update(c,h){let d=!1;for(let u of l){if(!u.alive)continue;d=!0;let f=s.chest();if(c.t<u.t0){u.g.position.lerp(u.home,1-Math.pow(5e-4,h)),u.g.quaternion.setFromUnitVectors(zt,f.clone().sub(u.g.position).normalize()),Math.random()<.15&&Je.spawn(u.g.position.x,u.g.position.y,u.g.position.z,0,.5,0,{color:[.5,.6,.9],life:.2,size:.06*u.sz,size1:.01});continue}u.v||(u.v=f.clone().sub(u.g.position).normalize().multiplyScalar(u.last?34:44),J.play("whoosh",.6,1.1+Math.random()*.5));let g=f.clone().sub(u.g.position).normalize().multiplyScalar(u.v.length());u.v.lerp(g,Math.min(1,h*6)),u.g.position.addScaledVector(u.v,h),u.g.quaternion.setFromUnitVectors(zt,u.v.clone().normalize());let x=u.g.position.clone().addScaledVector(u.v,-.012);Je.spawn(x.x,x.y,x.z,0,0,0,{color:[.45,.55,.9],life:.12,size:.08*u.sz,size1:.01}),(u.g.position.distanceTo(f)<.5+u.sz*.25||c.t>u.t0+.9)&&(u.alive=!1,Oe.remove(u.g),s.state!=="ko"&&!s.invulnerable()&&u.g.position.distanceTo(f)<2&&(s.takeHit(i,u.last?{dmg:u.dmg,knock:"away",dir:H(r.x,.35,r.z).normalize(),power:24,col:n,beam:!0}:{dmg:u.dmg,stun:30,dir:r,col:n,push:.25,beam:!0}),u.last&&Jt(f,[.4,.5,.8],1.2,.06),Ye(u.last?1.4:.3),u.last&&(z.hitstop=10,tt(f,[.7,.85,1.2],6,.35,!1,.18,1.2)),J.play(u.last?"punch_h":"kick_l",.7,1.2+Math.random()*.3)))}if(!d&&c.t>.5)return!1}})}else if(e==="arrows"){let s=t.pos.clone(),r=[];tl("arrows",s.clone().add(H(0,3.4,0)),9,{dur:3.3,gain:1.4,follow:()=>i.opp.pos.clone().add(H(0,3.4,0))}),bt({t:0,dur:3.4,update(o,a){if(o.t<2.3&&Math.random()<.45){let l=i.opp.pos.clone().add(H(T(-2.4,2.4),0,T(-2.4,2.4))),c=l.clone().add(H(T(-3,3),16,T(-3,3))),h=on.arrow();h.scale.setScalar(1.3),Oe.add(h);let d=l.clone().setY(l.y+1).sub(c).normalize().multiplyScalar(48);r.push({m:h,p:c,v:d,alive:!0})}for(let l of r)if(l.alive){l.p.addScaledVector(l.v,a),l.m.position.copy(l.p),l.m.quaternion.setFromUnitVectors(zt,l.v.clone().normalize()),Math.random()<.3&&Je.spawn(l.p.x,l.p.y,l.p.z,0,0,0,{color:n.map(c=>c*.8),life:.12,size:.12,size1:.02});for(let c of ll(i))c.chest().distanceTo(l.p)<1.3&&!c.invulnerable()&&(c.takeHit(i,{dmg:13,stun:12,dir:l.v.clone().normalize(),col:n,push:.5,beam:!0}),l.alive=!1);l.alive&&l.p.y<.05&&(l.alive=!1,rn.spawn(l.p.x,.2,l.p.z,0,1,0,{color:[.7,.65,.55],life:.5,size:.5,size1:1.4,alpha:.4})),l.alive||setTimeout(()=>Oe.remove(l.m),600)}o.t>3.3&&r.forEach(l=>Oe.remove(l.m))}}),J.play("blast",.7,1.4)}else if(e==="kicks"){let s=t,r=i.dirTo(s).setY(0).normalize();tl("kicks",s.chest().add(H(0,.4,0)),5.5,{dur:2,gain:1.4,follow:()=>s.chest().add(H(0,.4,0))}),gn(i,n,.8,.4),i.pos.copy(s.pos).addScaledVector(r,-1.3),i.pos.y=s.pos.y,i.invul=130,J.play("vanish");for(let o=0;o<9;o++)setTimeout(()=>{if(s.state==="ko"||i.state==="ko")return;let a=s.chest(),l=o===8;i.pos.copy(s.pos).addScaledVector(r,-1.2),i.pos.y=s.pos.y,(o%3===0||l)&&mn(a,H(T(-1,1),T(-.4,1),0),n,l?2.8:1.8,o%2===1);let c=s.pos.clone();for(let h=0;h<(l?5:2);h++){let d=(Math.random()<.5?-1:1)*T(.7,2.5),u=l?T(0,1.2):T(-.2,.8),f=new Ge().makeTranslation(c.x,c.y+u,c.z).multiply(new Ge().makeRotationY(d)).multiply(new Ge().makeTranslation(-c.x,-c.y,-c.z));gn(i,[1,.45,.12],.55,l?.8:.55,f)}s.takeHit(i,l?{dmg:70,knock:"away",dir:H(r.x,.45,r.z).normalize(),power:25,col:n,beam:!0}:{dmg:26,stun:40,dir:r,col:n,push:.2,beam:!0}),J.play(o%2?"kick_h":"kick_l",.9,1+o*.03),Ye(l?1.2:.35),l&&(z.hitstop=10)},100+o*165)}else if(e==="whirl"){let s=t,r=i.dirTo(t).setY(0).normalize(),o=r.clone().cross(zt).normalize(),a=6.2,l=on.saber();l.scale.setScalar(a/1.15),l.traverse(x=>{x.material&&x.material.emissive&&(x.material.emissive.setRGB(0,0,0),x.material.color&&x.material.color.r>.85&&x.material.color.b>.85&&x.material.color.setRGB(.62,.68,.78))});let c=on.saber();c.scale.setScalar(a/1.15*1.06),c.traverse(x=>{x.isMesh&&(x.material=new rt({color:new le(1,.75,.25),transparent:!0,opacity:0,blending:Ct,depthWrite:!1,side:Nt}))});let h=new Qe;h.add(l),h.add(c),Oe.add(h);let d=zt.clone().multiplyScalar(Math.cos(Math.PI*.86)).addScaledVector(r,Math.sin(Math.PI*.86)),u=s.pos.clone().addScaledVector(d,-a*.95);u.y=Math.max(u.y,3);let f=!1,g=x=>{let p=zt.clone().multiplyScalar(Math.cos(x)).addScaledVector(r,Math.sin(x)).normalize(),m=p.clone().cross(o).normalize();return h.quaternion.setFromRotationMatrix(new Ge().makeBasis(m,p,o)),p};tt(u.clone().add(H(0,1,0)),[1,.8,.3],6,.5,!1,.2,1.4),J.play("powerup",.8,.8),bt({t:0,dur:2.6,update(x,p){let m=x.t,v;if(m<.95){let b=m/.95;v=Xt(.05,-.45,1-Math.pow(1-b,2)),h.position.copy(u).add(H(0,-(u.y-.7)+b*1.6,0)),c.traverse(E=>{E.isMesh&&(E.material.opacity=.07+.05*Math.sin(m*30))})}else if(m<1.2){let b=(m-.95)/.25;v=Xt(-.45,Math.PI*.86,b*b),h.position.copy(u).add(H(0,-(u.y-2.3)*(1-b),0))}else v=Math.PI*.86,h.position.copy(u);let M=g(v),y=u.clone().addScaledVector(M,a);if(m>.95&&m<1.22)for(let b=0;b<2;b++){let E=u.clone().addScaledVector(M,a*T(.6,1));Je.spawn(E.x,E.y,E.z,0,0,0,{color:[.8,.55,.2],life:.25,size:.25,size1:.04})}if(m>=.95&&(c.visible=!1),!f&&m>=1.2){f=!0;let b=s.pos.clone();b.y=0,ei(b.x,b.z,5),Ye(2),z.hitstop=12,z.zoomPunch=1.3,tt(H(b.x,.25,b.z),[1,.75,.3],11,.55,!0,.18,1.2),tl("quake",H(b.x,2.6,b.z),7,{dur:1.8,gain:1.1,from:6,to:35});for(let E=0;E<26;E++)us(H(b.x+T(-1.5,1.5),.3,b.z+T(-1.5,1.5)),H(T(-7,7),T(6,15),T(-7,7)),new le().setRGB(.42,.34,.24),T(.15,.4));mn(s.chest(),H(r.x,-1,r.z),[1,.8,.3],4.5,!1);for(let E of ll(i))Math.hypot(E.pos.x-b.x,E.pos.z-b.z)<3.6&&E.pos.y<6&&E.takeHit(i,{dmg:290,knock:"down",dir:H(r.x*.35,-1,r.z*.35).normalize(),power:18,col:n,beam:!0});J.play("boom",1,.9),J.play("kick_h",.9,.7)}if(m>2.1){let b=1-(m-2.1)/.45;h.scale.setScalar(Math.max(.01,b))}m>=2.58&&Oe.remove(h)}})}else if(e==="headbutt"){let s=t,r=!1;i.invul=60,tl("headbutt",i.chest(),5.5,{dur:1.9,gain:1.3,dir:i.dirTo(t),follow:()=>i.chest().addScaledVector(i.dirTo(s).setY(0).normalize(),-.6)}),bt({t:0,dur:1.1,update(o,a){if(r||i.state==="ko")return;let l=s.chest().sub(i.chest()),c=l.length();if(c>1.5)l.normalize(),i.pos.addScaledVector(l,Math.min(34*a,c)),i.pos.y=Math.max(0,i.pos.y),Math.random()<.7&&gn(i,n,.4,.2),rn.spawn(i.pos.x,.3,i.pos.z,0,1,0,{color:[.7,.62,.5],life:.5,size:.8,size1:2,alpha:.4});else{r=!0;let h=s.chest(),d=l.normalize();s.takeHit(i,{dmg:290,knock:"away",dir:H(d.x,.55,d.z).normalize(),power:30,col:n,beam:!0}),Ye(1.8),z.hitstop=14,z.zoomPunch=1.3,qn(h,"\u549A\uFF01","#ffe36a");for(let u=0;u<10;u++){let f=u/10*Math.PI*2;Je.spawn(h.x,h.y+.6,h.z,Math.cos(f)*6,T(2,5),Math.sin(f)*6,{color:[1.6,1.3,.3],life:.6,size:.25,size1:.08,drag:.93})}J.play("boom",.9,1.4),J.play("gong",.6,1.8)}}})}}}var Cg={};function zS(i,e,t=.5,n=.3,s=null){let r=Fi[i.id];if(!r||!i.m3)return;let o=Cg[i.id]||(Cg[i.id]=[]),a=o.find(d=>!d.busy);if(!a)if(o.length>=10)a=o.reduce((d,u)=>d.t0<u.t0?d:u),a.fx&&(a.fx.dead=!0);else{let d=Mo(r.scene),u=new rt({color:16777215,transparent:!0,opacity:.5,depthWrite:!1}),f={};d.traverse(x=>{x.isMesh&&(x.material=u,x.frustumCulled=!1),x.isBone&&(f[x.name]=x)});let g=new Qe;g.matrixAutoUpdate=!1,g.add(d),d.matrixAutoUpdate=!1,a={root:g,obj:d,mat:u,bones:f},o.push(a)}let l=i.m3.boneList||(i.m3.boneList=(()=>{let d=[];return i.m3.obj.traverse(u=>{u.isBone&&d.push(u)}),d})());for(let d of l){let u=a.bones[d.name];u&&(u.position.copy(d.position),u.quaternion.copy(d.quaternion),u.scale.copy(d.scale))}i.m3.obj.updateMatrixWorld(!0),a.root.matrix.copy(i.m3.obj.matrixWorld),s&&a.root.matrix.premultiply(s),a.obj.matrix.identity(),a.root.matrixWorldNeedsUpdate=!0,a.mat.color.setRGB(...e.map(d=>Math.min(.85,d*.62+.05))),a.busy=!0,a.t0=z.t,Oe.add(a.root);let c={t:0,dur:n,update(d){if(d.dead)return!1;a.mat.opacity=t*(1-d.t/d.dur)}};a.fx=c;let h=()=>{Oe.remove(a.root),a.busy=!1};return c.update=(d=>(u,f)=>{let g=d(u,f);return(g===!1||u.t>=u.dur)&&a.fx===c&&h(),g})(c.update),bt(c),a}function gn(i,e,t=.55,n=.35,s=null){if(i.m3)return zS(i,e,t*.6,n,s);let r=i.plane,o=Jg(r.material.uniforms.map.value);o.uniforms.uRep.value.copy(r.material.uniforms.uRep.value),o.uniforms.uOff.value.copy(r.material.uniforms.uOff.value),o.uniforms.uFlash.value=.65,o.uniforms.uFlashCol.value.setRGB(...e),o.depthWrite=!1,o.blending=Ct;let a=new Q(En,o);r.updateWorldMatrix(!0,!1),r.matrixWorld.decompose(a.position,a.quaternion,a.scale),bt({mesh:a,t:0,dur:n,update(l){o.uniforms.uOpacity.value=t*(1-l.t/l.dur)}})}var z={phase:"menu",hitstop:0,slow:0,timeScale:1,flash:0,shake:0,speedLines:0,timer:180,camOverride:null,freeze:0,t:0,comboN:0,comboT:0,slowT:0,zoomPunch:0};function Ye(i){z.shake=Math.max(z.shake,i)}var r0={p1:{kind:"punch",use:"p1",dur:.42,dmg:28,stun:24,reach:2.6,lunge:5,sfx:"punch_l",next:{P:"p2",K:"k1"}},p2:{kind:"punch",use:"p2",dur:.44,dmg:30,stun:24,reach:2.6,lunge:4,sfx:"punch_l",alt:!0,next:{P:"p3",K:"k1"}},p3:{kind:"punch",use:"p3",dur:1.05,dmg:24,stun:26,reach:2.8,lunge:4,sfx:"punch_h",multi:3,next:{K:"k2",P:"p1"}},k1:{kind:"kick",use:"k1",dur:.5,dmg:34,stun:26,reach:2.9,lunge:4,sfx:"kick_l",next:{K:"k2",P:"p1"}},k2:{kind:"kick",use:"k2",dur:.78,dmg:62,knock:"away",reach:3.1,lunge:5,sfx:"kick_h",heavy:!0},fk:{kind:"kick",use:"fk",dur:.8,dmg:66,knock:"away",reach:3.1,lunge:6,sfx:"kick_h",heavy:!0},uk:{kind:"kick",use:"uk",dur:.74,dmg:50,knock:"up",reach:2.9,lunge:4,sfx:"kick_h",heavy:!0},dk:{kind:"kick",use:"dk",dur:.74,dmg:60,knock:"down",reach:3.1,lunge:5,sfx:"kick_h",heavy:!0},dp:{kind:"punch",use:"dp",dur:.55,dmg:46,stun:30,reach:2.9,lunge:12,sfx:"punch_h",dash:!0,heavy:!0,next:{P:"p2",K:"k1"}},blast:{kind:"blast",use:"blast",dur:.5,cost:15},hidden:{kind:"hidden",use:"hidden",dur:.8,cost:10,multi:3},ground:{kind:"ground",use:"ground",dur:.75,cost:15},pull:{kind:"pull",use:"pull",dur:.85,cost:20},throw:{kind:"throw",use:"throw",dur:.9,lunge:2.2},super:{kind:"super",use:"super",cost:100},hp:{kind:"punch",use:"dp",dur:.78,dmg:92,knock:"away",reach:3.2,lunge:8,sfx:"punch_h",heavy:!0,charged:"P"},hk:{kind:"kick",use:"dk",dur:.95,dmg:88,knock:"down",reach:3.3,lunge:6,sfx:"kick_h",heavy:!0,charged:"K"},zsup:{kind:"punch",use:"zsup",dur:.75,dmg:150,knock:"away",reach:3.6,lunge:13,sfx:"punch_h",dash:!0,heavy:!0,cost:100,zs:!0}},Bh={liyuanba:{zsup:"\u9524\u7834\u5343\u94A7",hidden:"\u98DE\u9524",ground:"\u91D1\u9524\u88C2\u5730",pull:"\u64D2\u738B\u624B",throw:"\u4E3E\u9F0E\u6454",blast:"\u9524\u98CE",super:"\u64C2\u9F13\u74EE\u91D1\u9524"},zhaoyun:{zsup:"\u9F99\u80C6\u7A81\u523A",hidden:"\u63B7\u67AA",ground:"\u6A2A\u626B\u5343\u519B",pull:"\u56DE\u9A6C\u67AA",throw:"\u6311\u67AA\u6454",blast:"\u9F99\u80C6\u67AA\u6C14",super:"\u4E03\u63A2\u76D8\u86C7\u67AA"},huarong:{zsup:"\u7A7F\u6768\u4E00\u7BAD",hidden:"\u8FDE\u73E0\u7BAD",ground:"\u8D34\u5730\u7BAD",pull:"\u98DE\u7D22\u7BAD",throw:"\u8FC7\u80A9\u6454",blast:"\u7A7F\u4E91\u7BAD",super:"\u767E\u6B65\u7A7F\u6768"},huangfeihong:{zsup:"\u864E\u9E64\u53CC\u5F62",hidden:"\u5F39\u6307\u98DE\u77F3",ground:"\u626B\u5802\u817F",pull:"\u864E\u9E64\u53CC\u5F62",throw:"\u5DE5\u5B57\u4F0F\u864E",blast:"\u94C1\u7EBF\u62F3\u52B2",super:"\u4F5B\u5C71\u65E0\u5F71\u811A"},xuliang:{zsup:"\u5927\u73AF\u65A9",hidden:"\u91D1\u94B1\u9556",ground:"\u5730\u8D9F\u5200",pull:"\u7F20\u4E1D\u624B",throw:"\u7FFB\u8EAB\u6454",blast:"\u5200\u6C14",super:"\u91D1\u4E1D\u5927\u73AF\u5200"},fangshuan:{zsup:"\u94C1\u5934\u649E",hidden:"\u4E71\u6254\u77F3\u5934",ground:"\u5C41\u80A1\u58A9",pull:"\u62FD\u817F",throw:"\u62B1\u817F\u6454",blast:"\u5927\u5934\u6C14",super:"\u5927\u5934\u94C1\u5934\u529F"},qiaofeng:{zsup:"\u4EA2\u9F99\u6709\u6094",hidden:"\u98DE\u7897",ground:"\u9707\u5929\u88C2\u5730",pull:"\u64D2\u9F99\u529F",throw:"\u5951\u4E39\u6454",blast:"\u964D\u9F99\u638C\u6C14",super:"\u964D\u9F99\u5341\u516B\u638C"},duanyu:{zsup:"\u4E2D\u51B2\u5251",hidden:"\u5C11\u5546\u5251",ground:"\u4E2D\u51B2\u5251\xB7\u5730\u8D70",pull:"\u5317\u51A5\u795E\u529F",throw:"\u51CC\u6CE2\u6454",blast:"\u516D\u8109\u5251\u6C14",super:"\u516D\u8109\u795E\u5251"}},Yh={xiangyu:{name:"\u9879\u7FBD",aura:[1,.26,.14],glow:"#ff5030",superName:"\u7834\u91DC\u6C89\u821F",blurb:"\u9738\u738B\u67AA \xB7 \u7EDD\u62DB\u300C\u7834\u91DC\u6C89\u821F\u300D",donor:"zhaoyun",trait:"rage"},lvbu:{name:"\u5415\u5E03",aura:[1,.2,.42],glow:"#ff3a70",superName:"\u5929\u4E0B\u65E0\u53CC",blurb:"\u65B9\u5929\u753B\u621F \xB7 \u7EDD\u62DB\u300C\u5929\u4E0B\u65E0\u53CC\u300D",donor:"zhaoyun",trait:"might"},guanyu:{name:"\u5173\u7FBD",aura:[.2,.95,.45],glow:"#40ff80",superName:"\u9752\u9F99\u5043\u6708",blurb:"\u9752\u9F99\u5043\u6708\u5200 \xB7 \u7EDD\u62DB\u300C\u9752\u9F99\u5043\u6708\u300D",donor:"zhaoyun",trait:"counter"},zhangfei:{name:"\u5F20\u98DE",aura:[1,.62,.2],glow:"#ffb040",superName:"\u559D\u65AD\u957F\u5742",blurb:"\u4E08\u516B\u86C7\u77DB \xB7 \u7EDD\u62DB\u300C\u559D\u65AD\u957F\u5742\u300D",donor:"zhaoyun",trait:"tough"},qinqiong:{name:"\u79E6\u743C",aura:[.4,.62,1],glow:"#70a0ff",superName:"\u6492\u624B\u950F",blurb:"\u53CC\u950F \xB7 \u7EDD\u62DB\u300C\u6492\u624B\u950F\u300D",donor:"liyuanba",trait:"breaker"},yuchigong:{name:"\u5C09\u8FDF\u606D",aura:[.55,.42,1],glow:"#8a70ff",superName:"\u95E8\u795E\u62A4\u6CD5",blurb:"\u53CC\u97AD \xB7 \u7EDD\u62DB\u300C\u95E8\u795E\u62A4\u6CD5\u300D",donor:"liyuanba",trait:"wall"},yuefei:{name:"\u5CB3\u98DE",aura:[1,.32,.22],glow:"#ff5a40",superName:"\u7CBE\u5FE0\u62A5\u56FD",blurb:"\u6CA5\u6CC9\u67AA \xB7 \u7EDD\u62DB\u300C\u7CBE\u5FE0\u62A5\u56FD\u300D",donor:"zhaoyun",trait:"loyal"},mulan:{name:"\u82B1\u6728\u5170",aura:[1,.48,.62],glow:"#ff80a0",superName:"\u6728\u5170\u4ECE\u519B",blurb:"\u957F\u5251 \xB7 \u7EDD\u62DB\u300C\u6728\u5170\u4ECE\u519B\u300D",donor:"xuliang",trait:"agile"},wusong:{name:"\u6B66\u677E",aura:[1,.58,.16],glow:"#ffa030",superName:"\u666F\u9633\u5188\u6253\u864E",blurb:"\u9189\u62F3 \xB7 \u7EDD\u62DB\u300C\u666F\u9633\u5188\u6253\u864E\u300D",donor:"huangfeihong",trait:"brawler"},luzhishen:{name:"\u9C81\u667A\u6DF1",aura:[1,.82,.3],glow:"#ffd050",superName:"\u5012\u62D4\u5782\u6768\u67F3",blurb:"\u7985\u6756 \xB7 \u7EDD\u62DB\u300C\u5012\u62D4\u5782\u6768\u67F3\u300D",donor:"zhaoyun",trait:"iron"},linchong:{name:"\u6797\u51B2",aura:[.62,.88,1],glow:"#a0e0ff",superName:"\u98CE\u96EA\u5C71\u795E\u5E99",blurb:"\u957F\u67AA \xB7 \u7EDD\u62DB\u300C\u98CE\u96EA\u5C71\u795E\u5E99\u300D",donor:"zhaoyun",trait:"chill"},likui:{name:"\u674E\u9035",aura:[.95,.2,.1],glow:"#ff4020",superName:"\u9ED1\u65CB\u98CE",blurb:"\u53CC\u677F\u65A7 \xB7 \u7EDD\u62DB\u300C\u9ED1\u65CB\u98CE\u300D",donor:"liyuanba",trait:"berserk"},yanqing:{name:"\u71D5\u9752",aura:[.68,.42,1],glow:"#b080ff",superName:"\u76F8\u6251\u64D2\u738B",blurb:"\u76F8\u6251 \xB7 \u7EDD\u62DB\u300C\u76F8\u6251\u64D2\u738B\u300D",donor:"huangfeihong",trait:"grappler"},zhanzhao:{name:"\u5C55\u662D",aura:[1,.3,.3],glow:"#ff5050",superName:"\u5FA1\u732B\u4E09\u620F",blurb:"\u5DE8\u9619\u5251 \xB7 \u7EDD\u62DB\u300C\u5FA1\u732B\u4E09\u620F\u300D",donor:"xuliang",trait:"parry"},baiyutang:{name:"\u767D\u7389\u5802",aura:[.88,.95,1],glow:"#ffffff",superName:"\u767D\u5F71\u5FEB\u5200",blurb:"\u753B\u5F71\u5200 \xB7 \u7EDD\u62DB\u300C\u767D\u5F71\u5FEB\u5200\u300D",donor:"xuliang",trait:"swift"},nieyinniang:{name:"\u8042\u9690\u5A18",aura:[.65,.22,.9],glow:"#c040ff",superName:"\u77AC\u5F71\u6740",blurb:"\u53CC\u77ED\u5251 \xB7 \u7EDD\u62DB\u300C\u77AC\u5F71\u6740\u300D",donor:"xuliang",trait:"stealth"},hongfu:{name:"\u7EA2\u62C2\u5973",aura:[1,.26,.46],glow:"#ff4070",superName:"\u7EA2\u83B2\u5251\u821E",blurb:"\u957F\u5251 \xB7 \u7EDD\u62DB\u300C\u7EA2\u83B2\u5251\u821E\u300D",donor:"xuliang",trait:"dance"}},HS=new Set(["xiangyu","lvbu","guanyu","zhangfei","qinqiong","yuchigong","yuefei","mulan","wusong","luzhishen","linchong","zhanzhao","baiyutang","nieyinniang","yanqing","likui","hongfu"]);for(let[i,e]of Object.entries(Yh))HS.has(i)&&(Wt[i]={...mr(i),name:e.name,aura:e.aura,glow:e.glow,superName:e.superName,blurb:e.blurb});var GS=Object.fromEntries(Object.entries(Yh).map(([i,e])=>[i,e.donor])),Uh=i=>Yh[i]&&Yh[i].trait,_i=(i,e)=>[{part:i,hand:"rh",pos:[0,.09,.02],rot:[-Math.PI/2,0,0],s:e}],Fh=(i,e)=>[{part:i,hand:"rh",pos:[0,.09,.02],rot:[-Math.PI/2,0,0],s:e},{part:i,hand:"lh",pos:[0,.09,.02],rot:[-Math.PI/2,0,0],s:e}];Object.assign(s0,{xiangyu:_i("bawang"),lvbu:_i("halberd"),guanyu:_i("guandao"),zhangfei:_i("snake"),yuefei:_i("spear"),linchong:_i("spear"),luzhishen:_i("staff"),qinqiong:Fh("mace",.9),yuchigong:Fh("whip",.9),likui:Fh("axe",.9),nieyinniang:Fh("dagger",1),mulan:_i("jian"),zhanzhao:_i("jian"),hongfu:_i("redsword"),baiyutang:_i("saber")});Object.assign(Bh,{xiangyu:{zsup:"\u9738\u738B\u7A81\u523A",hidden:"\u9738\u738B\u63B7\u67AA",ground:"\u6A2A\u626B\u5343\u519B",pull:"\u62D4\u5C71",throw:"\u4E3E\u9F0E\u6454",blast:"\u9738\u6C14",super:"\u7834\u91DC\u6C89\u821F"},lvbu:{zsup:"\u98DE\u5C06\u7A81\u8FDB",hidden:"\u56DE\u65CB\u621F",ground:"\u7834\u519B",pull:"\u8F95\u95E8\u5C04\u621F",throw:"\u621F\u6311",blast:"\u621F\u8292",super:"\u5929\u4E0B\u65E0\u53CC"},guanyu:{zsup:"\u62D6\u5200\u8BA1",hidden:"\u5043\u6708\u5200\u6C14",ground:"\u9752\u950B\u6A2A\u65A9",pull:"\u5355\u5200\u8D74\u4F1A",throw:"\u65A9\u5C06",blast:"\u9752\u9F99\u6C14",super:"\u9752\u9F99\u5043\u6708"},zhangfei:{zsup:"\u86C7\u77DB\u7A81\u523A",hidden:"\u6012\u543C",ground:"\u72C2\u98CE\u6A2A\u626B",pull:"\u633A\u77DB\u64D2\u5C06",throw:"\u71D5\u4EBA\u6454",blast:"\u8C79\u543C",super:"\u559D\u65AD\u957F\u5742"},qinqiong:{zsup:"\u53CC\u950F\u8FDE\u51FB",hidden:"\u98DE\u950F",ground:"\u7834\u7532\u950F",pull:"\u950F\u9501",throw:"\u7FFB\u950F\u6454",blast:"\u950F\u98CE",super:"\u6492\u624B\u950F"},yuchigong:{zsup:"\u53CC\u97AD\u53CD\u51FB",hidden:"\u97AD\u5F71\u96F7",ground:"\u9707\u5730\u97AD",pull:"\u593A\u69CA",throw:"\u94C1\u97AD\u6454",blast:"\u96F7\u97AD",super:"\u95E8\u795E\u62A4\u6CD5"},yuefei:{zsup:"\u8FDE\u73AF\u67AA",hidden:"\u63B7\u67AA",ground:"\u56DE\u8EAB\u626B\u67AA",pull:"\u56DE\u9A6C\u67AA",throw:"\u6311\u67AA\u6454",blast:"\u67AA\u8292",super:"\u7CBE\u5FE0\u62A5\u56FD"},mulan:{zsup:"\u98DE\u71D5\u5251",hidden:"\u71D5\u56DE\u5251",ground:"\u56DE\u8EAB\u8FDE\u65A9",pull:"\u7275\u9A6C",throw:"\u6454\u9A6C",blast:"\u5251\u6C14",super:"\u6728\u5170\u4ECE\u519B"},wusong:{zsup:"\u4F0F\u864E\u62F3",hidden:"\u9152\u575B",ground:"\u9E33\u9E2F\u817F",pull:"\u9189\u6B65\u7275",throw:"\u8FC7\u80A9\u6454",blast:"\u864E\u5578",super:"\u666F\u9633\u5188\u6253\u864E"},luzhishen:{zsup:"\u7985\u6756\u6A2A\u626B",hidden:"\u4F5B\u73E0",ground:"\u8E0F\u5730\u91CD\u7838",pull:"\u62C9\u62FD",throw:"\u5012\u63D0\u6454",blast:"\u72EE\u5B50\u543C",super:"\u5012\u62D4\u5782\u6768\u67F3"},linchong:{zsup:"\u56DE\u9A6C\u67AA",hidden:"\u5BD2\u661F",ground:"\u51B0\u5C01",pull:"\u6311\u67AA",throw:"\u67AA\u6454",blast:"\u5BD2\u8292",super:"\u98CE\u96EA\u5C71\u795E\u5E99"},likui:{zsup:"\u4EA4\u53C9\u5288\u51FB",hidden:"\u98DE\u65A7",ground:"\u72C2\u6012\u51B2\u51FB",pull:"\u62FD\u5012",throw:"\u62A1\u6454",blast:"\u65A7\u98CE",super:"\u9ED1\u65CB\u98CE"},yanqing:{zsup:"\u95EA\u8EAB\u8FDE\u62F3",hidden:"\u8896\u5F29",ground:"\u8FF7\u8E2A\u6B65",pull:"\u501F\u529B",throw:"\u76F8\u6251\u6454",blast:"\u638C\u98CE",super:"\u76F8\u6251\u64D2\u738B"},zhanzhao:{zsup:"\u51CC\u7A7A\u65A9",hidden:"\u8896\u7BAD",ground:"\u683C\u5251\u53CD\u523A",pull:"\u64D2\u62FF",throw:"\u5251\u6454",blast:"\u5251\u6C14",super:"\u5FA1\u732B\u4E09\u620F"},baiyutang:{zsup:"\u8FFD\u98CE\u65A9",hidden:"\u98DE\u8757\u77F3",ground:"\u95EA\u6B65\u56DE\u5200",pull:"\u9501\u5589",throw:"\u7FFB\u8EAB\u6454",blast:"\u5200\u6C14",super:"\u767D\u5F71\u5FEB\u5200"},nieyinniang:{zsup:"\u77AC\u5F71\u523A",hidden:"\u98DE\u5315",ground:"\u4FA7\u6B65\u7A81\u88AD",pull:"\u5F71\u7F1A",throw:"\u80CC\u6454",blast:"\u5F71\u5203",super:"\u77AC\u5F71\u6740"},hongfu:{zsup:"\u98DE\u8679\u65A9",hidden:"\u7EA2\u62C2\u82B1\u96E8",ground:"\u8F7B\u6B65\u8FDE\u523A",pull:"\u62C2\u5C18\u7F20",throw:"\u65CB\u6454",blast:"\u7EA2\u83B2\u6C14",super:"\u7EA2\u83B2\u5251\u821E"}});Object.assign(qh,{xiangyu:"pofu",lvbu:"tianxia",guanyu:"qinglong",zhangfei:"roar",qinqiong:"jian",yuchigong:"menshen",yuefei:"army",mulan:"swallow",wusong:"tiger",luzhishen:"willow",linchong:"blizzard",likui:"tornado",yanqing:"wrestle",zhanzhao:"cat",baiyutang:"flash",nieyinniang:"shadow",hongfu:"lotus"});Object.assign(t0,{xiangyu:"bawang",lvbu:"crescent",guanyu:"moonblade",zhangfei:"roar",qinqiong:"mace",yuchigong:"thunder",yuefei:"spear",mulan:"swallow",wusong:"jar",luzhishen:"bead",linchong:"ice",likui:"axe",yanqing:"bolt",zhanzhao:"sleeve",baiyutang:"stone",nieyinniang:"dagger",hongfu:"petal"});Object.assign(e0,{xiangyu:"rock",zhangfei:"rock",yuchigong:"rock",luzhishen:"rock",likui:"rock",wusong:"rock",linchong:"ice"});for(let i of["bawang","roar","mace","thunder","jar","axe","crescent","moonblade"])n0.add(i);var o0=new URLSearchParams(location.search).has("ws3d")?[]:["wusong"];if(o0.includes("wusong")){let i=xg,e=n=>!!i[n],t=(n,s)=>e(n)?n:s;Object.assign(Wt.wusong,{sprite2d:!0,bust:"assets/anime/portraits/wusong2d-bust.webp",injured:"assets/anime/portraits/wusong2d-bust.webp",roar:"assets/anime/portraits/wusong2d-bust.webp",full:"assets/anime/portraits/wusong2d-full.webp",clips:i,flyFrame:i.jump&&i.jump.phases?i.jump.phases[1]:13,blastSpeed:2.4,smashSpeed:1.4,superHold:14,use:{idle:t("idle","light1"),walk:t("walk",t("idle","light1")),fly:t("jump",t("idle","light1")),dash:null,p1:"light1",p2:"light1",p3:t("heavy","light1"),dp:"light1",zsup:t("kick","light1"),k1:t("kick","light1"),k2:t("kick","light1"),fk:t("kick","light1"),uk:t("kick","light1"),dk:t("kick","light1"),blast:t("ult","light1"),super:t("ult",t("heavy","light1")),hidden:"light1",ground:t("kick","light1"),pull:t("heavy","light1"),throw:t("heavy","light1"),charge:null,guard:null,hit:t("hit",t("idle","light1")),knock:t("knockdown",t("hit",t("idle","light1"))),down:t("knockdown",null),win:t("win",null)}})}function VS(i,e){let t=s=>!!i.clips[s],n=e==="duanyu"?"heavy":"kanglong";i.use={idle:"idle",walk:t("walk")?"walk":"idle",fly:t("fly")?"fly":null,dash:t("fly_dash")?"fly_dash":null,p1:"light1",p2:"light1",p3:t("combo")?"combo":n,dp:"light1",zsup:t("kick_heavy")?"kick_heavy":n,k1:t("kick_light")?"kick_light":"light1",k2:t("kick_heavy")?"kick_heavy":n,fk:t("kick_heavy")?"kick_heavy":n,uk:t("kick_heavy")?"kick_heavy":n,dk:t("kick_heavy")?"kick_heavy":n,blast:e==="duanyu"?"ult":"kanglong",super:t("super")?"super":e==="duanyu"?"ult":"kanglong",hidden:t("combo")?"combo":"light1",ground:t("kick_heavy")?"kick_heavy":n,pull:e==="duanyu"?"ult":"kanglong",throw:n,charge:t("charge")?"charge":null,guard:t("guard")?"guard":null,hit:"hit",knock:t("knockback")?"knockback":"hit",down:t("knockdown")?"knockdown":null,win:t("win")?"win":null}}function Pg(i,e){if(i.impacts&&i.impacts.length)return i.impacts;let t=i.impact??Math.floor(i.frames*.4);return e&&e.multi&&i.frames>12?[Math.floor(i.frames*.25),Math.floor(i.frames*.48),Math.floor(i.frames*.72)]:[t]}var Fi={},ki={idle:["kung fu fighting stance","idle"],walk:["walk","kung fu fighting stance"],fly:["hovering","kung fu fighting stance"],dash:["flying dash","flying punch"],dodge:["quick backstep"],p1:["box_01"],p2:["box_02","box_01"],p3:["box_03","box_01"],dp:["flying dash","flying punch","box_01"],k1:["fast side kick","front_kick_01"],k2:["spinning roundhouse","front_kick_02"],fk:["front_kick_02","fast side kick"],uk:["rising uppercut","box_02"],dk:["diving stomp","front_kick_02"],blast:["double palm strike"],super_duanyu:["six meridian","thrusting invi","sword finger","double palm strike"],super_qiaofeng:["dragon palm","double palm strike"],hidden:["box_03","box_02"],ground:["ground smash","diving stomp"],pull:["dragon claw pull","double palm strike"],throw:["grab suplex","rising uppercut"],super:["double palm strike"],super_liyuanba:["hammer quake","ground smash"],hidden_liyuanba:["hammer throw","dart throw","box_03"],ground_liyuanba:["hammer charge","ground smash"],super_zhaoyun:["spear flurry","flying punch"],hidden_zhaoyun:["spear throw","box_03"],ground_zhaoyun:["spear sweep","spinning roundhouse"],super_huarong:["arrow barrage","double palm strike"],hidden_huarong:["archer quick shot","box_03"],ground_huarong:["kneeling shot","ground smash"],super_huangfeihong:["shadowless kicks","spinning roundhouse"],hidden_huangfeihong:["finger flick pebbles","box_03"],ground_huangfeihong:["low sweep kick","low saber sweep","spinning roundhouse"],super_xuliang:["saber whirlwind","shadowless kicks","spinning roundhouse"],hidden_xuliang:["dart throw","box_03"],ground_xuliang:["low saber sweep","spinning roundhouse"],super_fangshuan:["headbutt charge","flying punch"],hidden_fangshuan:["clumsy stone throw","box_03"],ground_fangshuan:["belly flop","ground smash"],hidden_qiaofeng:["bowl throwing","box_03","box_02"],hidden_duanyu:["finger flicks","six meridian","thrusting invi","double palm strike"],ground_qiaofeng:["ground smash","diving stomp","front_kick_02"],ground_duanyu:["ground sword sweep","double palm strike"],pull_qiaofeng:["dragon claw pull","dragon palm","double palm strike"],pull_duanyu:["absorbing vortex","powering up","double palm strike"],throw_qiaofeng:["grab suplex","rising uppercut","box_02"],throw_duanyu:["palm throw","double palm strike"],zsup:["flying dash","flying punch","rising uppercut"],p1_zhaoyun:["wpn1"],p2_zhaoyun:["wpn2","wpn1"],p3_zhaoyun:["wpn3","spear flurry"],dp_zhaoyun:["wpn1"],uk_zhaoyun:["wpn4"],zsup_zhaoyun:["wpn1","spear flurry"],p1_liyuanba:["wpn1"],p2_liyuanba:["wpn2","wpn1"],p3_liyuanba:["wpn3"],dp_liyuanba:["wpn2","wpn1"],uk_liyuanba:["wpn4"],zsup_liyuanba:["wpn3","hammer quake"],p1_xuliang:["wpn1"],p2_xuliang:["wpn2","wpn1"],p3_xuliang:["wpn3"],dp_xuliang:["wpn4","wpn1"],uk_xuliang:["wpn3"],zsup_xuliang:["wpn4","saber whirlwind"],p1_huarong:["wpn1"],p2_huarong:["wpn2","wpn1"],p3_huarong:["wpn3"],zsup_huarong:["wpn4","archer quick shot"],zsup_fangshuan:["headbutt charge"],zsup_huangfeihong:["spinning roundhouse"],charge:["powering up"],guard:["martial arts block"],hit:["hit_to_body_01","hit_to_head"],hit2:["hit_to_head","hit_to_body_01"],knock:["knocked flying","being knocked","fall"],down:["fall and get up","fall and kip","fall"],win:["victory","cheer"]},WS={idle:["wpn gs00"],p1:["wpn gs14"],p2:["wpn gs16"],p3:["wpn gs17"],dp:["wpn gs44"],hp:["wpn gs27"],zsup:["wpn gs34"],uk:["wpn gs35"],ground:["wpn gs33"],k1:["wpn gs37"],k2:["wpn gs36"],fk:["wpn gs36"],charge:["wpn gs43"],guard:["wpn gs18"],hit:["wpn gs21"],hit2:["wpn gs31"]};for(let i of["guanyu","xiangyu","lvbu","zhangfei","yuefei","linchong","luzhishen"])for(let[e,t]of Object.entries(WS))ki[e+"_"+i]=t;ki.idle_guanyu=["wpn gs38"];ki.idle_lvbu=["wpn gs39"];ki.idle_xiangyu=["wpn gs40"];var a0={idle:["fist idle"],hit:["fist hithead"],win:["fist taunt"],dk:["fist lowkick"],hk:["fist hurricane"],zsup:["fist knee"]};Object.entries({...a0,p1:["fist jab"],p2:["fist cross"],p3:["fist combo4"],dp:["fist hook"],uk:["fist upper"],hp:["fist upper"],k1:["fist lowkick"],k2:["fist round"],fk:["fist spinback"]}).forEach(([i,e])=>ki[i+"_wusong"]=e);Object.entries({...a0,p1:["fist jab"],p2:["fist round"],p3:["fist spinback"],dp:["fist hook"],uk:["fist hurricane"],hp:["fist combo4"],k1:["fist lowkick"],k2:["fist round"],fk:["fist spinback"]}).forEach(([i,e])=>ki[i+"_yanqing"]=e);var XS={idle:["wpn ss45"],p1:["wpn ss12"],p2:["wpn ss14"],p3:["wpn ss25"],dp:["wpn ss39"],zsup:["wpn ss31"],uk:["wpn ss33"],ground:["wpn ss15"],k2:["wpn ss37"],fk:["wpn ss37"],charge:["wpn ss40"],guard:["wpn ss16"],hit:["wpn ss19"],hit2:["wpn ss20"]};for(let i of["mulan","zhanzhao","baiyutang","hongfu","nieyinniang"])for(let[e,t]of Object.entries(XS))ki[e+"_"+i]=t;var qS={idle:["wpn ax06"],p1:["wpn ax10"],p2:["wpn ax11"],p3:["wpn ax18"],dp:["wpn ax09"],zsup:["wpn ax12"],uk:["wpn ax12"],ground:["wpn ax13"],k2:["wpn ax14"],fk:["wpn ax15"],charge:["wpn ax25"],guard:["wpn ax02"],hit:["wpn ax20"],hit2:["wpn ax21"]};for(let i of["likui","qinqiong","yuchigong"])for(let[e,t]of Object.entries(qS))ki[e+"_"+i]=t;var Sf=new Set(["idle","walk","fly","dash","charge","guard"]),YS=new Set(["p1","p2","p3","dp","blast","super","uk","hidden","zsup"]),Ig={ground:.42,pull:.38,throw:.22},Lg=new Set(["k1","k2","fk","dk"]),cl=Qh().has("real")?null:(()=>{let i=new ws(new Uint8Array([150,176,206,232,248,255]),6,1,po);return i.minFilter=i.magFilter=Kt,i.needsUpdate=!0,i})();function Qh(){return new URLSearchParams(location.search)}var Ng=new WeakSet;function KS(i,e=.055){if(Ng.has(i)||!i.attributes.normal)return;Ng.add(i);let t=i.attributes.position,n=i.attributes.normal,s=t.count;i.computeBoundingBox();let r=i.boundingBox,o=Math.max(r.max.x-r.min.x,r.max.y-r.min.y,r.max.z-r.min.z)*e,a=1/o,l=new Map,c=(x,p,m)=>x*73856093^p*19349663^m*83492791,h=new Int32Array(s),d=new Int32Array(s),u=new Int32Array(s);for(let x=0;x<s;x++){h[x]=Math.floor(t.getX(x)*a),d[x]=Math.floor(t.getY(x)*a),u[x]=Math.floor(t.getZ(x)*a);let p=c(h[x],d[x],u[x]),m=l.get(p);m||l.set(p,m=[]),m.push(x)}let f=new Float32Array(s*3),g=o*o;for(let x=0;x<s;x++){let p=t.getX(x),m=t.getY(x),v=t.getZ(x),M=[n.getX(x),n.getY(x),n.getZ(x)],y=0,b=0,E=0;for(let S=-1;S<=1;S++)for(let L=-1;L<=1;L++)for(let P=-1;P<=1;P++){let D=l.get(c(h[x]+S,d[x]+L,u[x]+P));if(D)for(let B of D){let q=t.getX(B)-p,C=t.getY(B)-m,O=t.getZ(B)-v,G=q*q+C*C+O*O;if(G>g)continue;let k=n.getX(B),$=n.getY(B),Y=n.getZ(B);if(k*M[0]+$*M[1]+Y*M[2]<-.2)continue;let Z=1-G/g;y+=k*Z,b+=$*Z,E+=Y*Z}}let _=Math.hypot(y,b,E)||1;f[x*3]=y/_,f[x*3+1]=b/_,f[x*3+2]=E/_}i.setAttribute("normal",new It(f,3))}function ZS(i){let e=new so({map:i.map||null,color:i.color?i.color.clone():new le(1,1,1),gradientMap:cl,transparent:i.transparent,alphaTest:i.alphaTest||0,side:i.side});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("vec4 sampledDiffuseColor = texture2D( map, vMapUv );","vec4 sampledDiffuseColor = texture2D( map, vMapUv, "+JS.toFixed(2)+" );").replace("#include <opaque_fragment>",`
      { vec3 alb = diffuseColor.rgb;
        float l = dot(alb, vec3(.299, .587, .114));
        alb = clamp(mix(vec3(l), alb, 1.45), 0., 1.);            // \u989C\u8272\u66F4\u9C9C
        alb *= 1.08;
        vec3 N = normalize(normal), V = normalize(vViewPosition);
        vec3 L = normalize(vec3(.45, .75, .5));                    // \u8DDF\u7740\u955C\u5934\u7684\u4E3B\u5149\uFF1A\u5DE6\u4E0A\u524D\u65B9
        float lit = smoothstep(.02, .09, dot(N, L));               // \u786C\u5206\u754C\uFF0C\u53EA\u7559\u4E00\u70B9\u70B9\u6297\u952F\u9F7F
        vec3 col = alb * mix(vec3(.5, .46, .68), vec3(1.), lit);   // \u6697\u90E8\u51B7\u7D2B\u8272
        float rim = smoothstep(.70, .76, 1. - clamp(dot(N, V), 0., 1.)) * smoothstep(.0, .3, dot(N, vec3(-.6, .2, .3)));
        col += alb * rim * .55;                                    // \u80CC\u5149\u4E00\u4FA7\u4E00\u6761\u4EAE\u8FB9
        outgoingLight = min(col, vec3(.97)) + totalEmissiveRadiance; }
      #include <opaque_fragment>`)},e}var JS=+(Qh().get("flat")??0),Dg=!Qh().has("smooth"),$S=+(new URLSearchParams(location.search).get("rimk")??1),jS=new rt({color:1182730,side:hn});function QS(i){i.updateMatrixWorld(!0);let e=[];i.traverse(t=>{t.isSkinnedMesh&&!t.userData.outline&&e.push(t)});for(let t of e){let n=t.getWorldScale(H()).x||1,s=.0034/n,r=jS.clone();r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <skinning_vertex>",`#include <skinning_vertex>
 { vec4 mvq = modelViewMatrix * vec4(transformed, 1.); transformed += normalize(objectNormal) * ${s.toFixed(6)} * clamp(-mvq.z, 2., 40.); }`)};let o=new tr(t.geometry,r);o.userData.outline=!0,o.frustumCulled=!1,o.position.copy(t.position),o.quaternion.copy(t.quaternion),o.scale.copy(t.scale),t.parent.add(o),o.bind(t.skeleton,t.bindMatrix)}}function cs(i,e){let t=null;return i.traverse(n=>{!t&&n.isBone&&e.test(n.name)&&(t=n)}),t}var Ug={qiaofeng:"bc6eef3ecf0f6ba6182b366740830118",duanyu:"e4705d71ab2c14d8cb9d53d36afb1ad0"},vr=null,Kh={},eb=br||Math.min(screen.width,screen.height)<700;async function l0(i=["duanyu","qiaofeng"]){vr||(vr=new As(16773596,1.6),Oe.add(vr),Oe.add(vr.target));for(let e of i)if(!(Fi[e]||Kh[e]||Wt[e].sprite2d)){Kh[e]=!0;try{let t=null;if(eb)try{t=await fetch(Ln(`3d/models/${e}_m.glb`))}catch{}if(!t||!t.ok)try{t=await fetch(Ln(`3d/models/${e}.glb`))}catch{}if((!t||!t.ok)&&Ug[e])try{t=await fetch("/_blob/"+Ug[e])}catch{}if(!t||!t.ok)continue;let n=await t.arrayBuffer(),s=await new Promise((M,y)=>new Rh().parse(n,"",M,y)),r=s.scene;r.updateMatrixWorld(!0);let o=new vn().setFromObject(r),a=o.max.y-o.min.y,l={scene:r,anims:s.animations,scale:hf*1.14/a,minY:o.min.y,clips:{},meta:{}};r.traverse(M=>{M.isMesh&&(M.castShadow=!1,M.frustumCulled=!1,(Array.isArray(M.material)?M.material:[M.material]).forEach(b=>{b.metalness!==void 0&&(b.metalness=Math.min(b.metalness,.1),b.roughness=Math.max(b.roughness??.8,.75))}))});let c=GS[e],h=M=>{let y=M.match(/^(\w+?)_([a-z]+)$/);return!y||!Wt[y[2]]||Sf.has(M)?0:y[2]===c?1:2},d=Object.keys(ki).sort((M,y)=>h(M)-h(y));for(let M of d){let y=M.match(/^(\w+?)_([a-z]+)$/),E=y&&Wt[y[2]]?y[2]===e||y[2]===c?y[1]:null:M;if(!E)continue;let _=null;for(let S of ki[M])if(_=s.animations.find(L=>L.name.toLowerCase().startsWith(S)),_)break;_&&(l.clips[E]=Object.values(l.clips).includes(_)?_.clone():_)}let u=Mo(r),f=new lo(u),g=cs(u,/Hips$/i),x=cs(u,/RightHand$/i),p=cs(u,/LeftHand$/i),m=cs(u,/RightFoot$/i),v=cs(u,/LeftFoot$/i);for(let M in l.clips){let y=l.clips[M],b=Math.max(.2,y.duration),E=Math.max(2,Math.round(b*30)),_={id:M,fps:30,frames:E,loop:Sf.has(M),m3:!0,dur:b,wpn:/^wpn/i.test(y.name)};if(g&&(YS.has(M)||Lg.has(M)||M==="knock"||M==="down")){let S=f.clipAction(y);S.reset().play();let L=48,P=[],D=[];for(let q=0;q<L;q++){S.time=b*q/(L-1),f.update(0),u.updateMatrixWorld(!0);let C=g.getWorldPosition(H());D.push(C.y);let O=Lg.has(M)?[m,v]:[x,p],G=0;O.forEach(k=>{if(k){let $=k.getWorldPosition(H());G=Math.max(G,Math.hypot($.x-C.x,$.z-C.z)+(M==="uk"?($.y-C.y)*.8:0))}}),P.push(G)}S.stop();let B=q=>Math.round(q/(L-1)*(E-1));if(M==="knock")_.peak=B(Math.floor(L*.45));else if(M==="down"){let q=0;D.forEach((C,O)=>{O<L*.7&&C<D[q]&&(q=O)}),_.down=B(q)}else{let q=[];for(let k=2;k<L-2;k++)P[k]>=P[k-1]&&P[k]>=P[k+1]&&P[k]>Math.max(...P)*.78&&q.push(k);let C=[];q.sort((k,$)=>P[$]-P[k]).forEach(k=>{C.every($=>Math.abs($-k)>5)&&C.push(k)}),C.sort((k,$)=>k-$);let O=M==="p3"||M==="hidden"?3:1,G=(C.length?C:[Math.floor(L*.4)]).slice(0,O);_.impacts=(O===1?[G.reduce((k,$)=>P[$]>P[k]?$:k,G[0])]:G).map(B),_.impact=_.impacts[0],M==="super"&&(_.hold=_.impact)}}Ig[M]&&(_.impact=Math.round(E*Ig[M]),_.impacts=[_.impact]),l.meta[M]=_}f.stopAllAction(),Fi[e]=l}catch(t){console.warn("3D model",e,t)}}}function c0(i,e){let t=Fi[e];if(!t)return!1;let n=Object.keys(t.meta),s=o=>n.includes(o);for(let o of n)i.clips[o]=t.meta[o];let r=(...o)=>o.find(s)||null;return i.use={idle:r("idle"),walk:r("walk","idle"),fly:r("fly","idle"),dash:r("dash","fly"),dodge:r("dodge","fly"),p1:r("p1"),p2:r("p2","p1"),p3:r("p3","p1"),dp:r("dp","p1"),zsup:r("zsup","dp","p1"),k1:r("k1","p1"),k2:r("k2","k1"),fk:r("fk","k2"),uk:r("uk","k2"),dk:r("dk","k2"),blast:r("blast","p1"),super:r("super","blast"),charge:r("charge","idle"),guard:r("guard","idle"),hidden:r("hidden","p3","p1"),ground:r("ground","dk","k2"),pull:r("pull","blast"),throw:r("throw","uk","p1"),hit:r("hit","idle"),hit2:r("hit2","hit","idle"),knock:r("knock","hit"),down:r("down","knock"),win:r("win","idle")},i.is3D=!0,!0}var $e=[],Fg=["idle","move","fly","guard"],fl=class{constructor(e,t,n=t?0:1){this.id=e,this.def=Wt[e],this.isP1=t,this.team=n,this.active=!0,this._tgt=null,this.tgtT=0,this.pos=H(),this.vel=H(),this.face=1,this.hp=wo,this.ki=100,this.state="idle",this.clipName="idle",this.clipT=0,this.frame=0,this.act=null,this.stun=0,this.invul=0,this.recover=0,this.cd={blast:0,vanish:0,super:0,dash:0,dodge:0},this.intent={mx:0,mz:0,up:0,down:0,charge:0,press:[]},this.lean=0,this.spin=0,this.ghostT=0,this.auraLvl=0,this.visible=!0,this.knockT=0,this.hpShow=wo,this.combo={n:0,dmg:0,t:0,tier:0},this.faceMood="normal",this.moodT=0,this.root=new Qe,Oe.add(this.root),this.bill=new Qe,this.root.add(this.bill),this.pivot=new Qe,this.pivot.position.y=.9,this.bill.add(this.pivot),this.flip=new Qe,this.pivot.add(this.flip),this.plane=new Q(En,Jg(null)),this.plane.renderOrder=2,this.flip.add(this.plane),this.auraBack=new Q(En,Sg(this.def.aura,!1)),this.auraBack.position.set(0,.15,-.06),this.auraBack.renderOrder=1,this.pivot.add(this.auraBack),this.auraFront=new Q(En,Sg(this.def.aura,!0)),this.auraFront.position.set(0,.15,.06),this.auraFront.renderOrder=3,this.pivot.add(this.auraFront),this.shadow=new Q(En,new rt({map:Po.shadow,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4})),this.shadow.rotation.x=-Math.PI/2,Oe.add(this.shadow),this.shield=new Q(wS,TS()),this.shield.visible=!1,Oe.add(this.shield);let s=new At;s.setAttribute("position",new It(new Float32Array(108),3)),this.bolts=new nr(s,new Zi({color:new le(2.5,3,4),transparent:!0,blending:Ct,depthWrite:!1})),this.bolts.frustumCulled=!1,Oe.add(this.bolts),this.tex={}}attach3D(){this.m3&&((this.m3.weapons||[]).forEach(l=>l.userData.trail&&Oe.remove(l.userData.trail.mesh)),this.root.remove(this.m3.holder),this.m3=null);let e=Fi[this.id];if(this.plane.visible=!e,!e)return;let t=Mo(e.scene),n=[];t.traverse(l=>{if(l.isMesh){l.frustumCulled=!1,cl&&KS(l.geometry);let h=(Array.isArray(l.material)?l.material:[l.material]).map(d=>{let u=cl?ZS(d):d.clone();return u.emissive&&n.push(u),u});l.material=Array.isArray(l.material)?h:h[0]}}),t.scale.setScalar(e.scale),t.position.y=-e.minY*e.scale,cl&&$S>=0&&QS(t);let s=new Qe,r=new Qe;r.position.y=.95,t.position.y-=.95,r.add(t),s.add(r),this.root.add(s);let o=new lo(t),a={};for(let l in e.clips){let c=o.clipAction(e.clips[l]);c.setLoop(Sf.has(l)?fh:dh,1/0),c.clampWhenFinished=!0,c.timeScale=0,a[l]=c}this.m3={holder:s,pitch:r,obj:t,mixer:o,actions:a,cur:null,mats:n,yaw:this.isP1?Math.PI/2:-Math.PI/2,rh:cs(t,/RightHand$/i),lh:cs(t,/LeftHand$/i),spine:cs(t,/Spine2$/i)||cs(t,/Spine1$/i)},IS(this)}apply3D(e,t){let n=this.m3,s=this.clipName,r=n.actions[s];if(r&&n.cur!==s){let p=n.cur&&n.actions[n.cur];r.reset(),r.timeScale=0,r.enabled=!0,r.setEffectiveWeight(1),r.play();let m=this.state==="attack"||this.state==="hit"||this.state==="super";p&&r.crossFadeFrom(p,Dg?m?.03:.08:m?.08:n.lastAtk&&z.t-n.lastAtk<.5?.26:.14,!1),m&&(n.lastAtk=z.t),n.cur=s}if(r){let p=this.clip(s),m=t;if((this.state==="attack"||this.state==="super")&&this.act&&this.act.impacts&&this.act.impacts.length){let M=this.act.impacts.find(b=>b>=m-1)??this.act.impacts[this.act.impacts.length-1],y=this.act.impacts.filter(b=>b<M).pop()||0;if(m<M&&M>y){let b=(m-y)/(M-y);{let E=vt(b,0,1);m=y+(M-y)*(E<.35?E*.6:.21+(E-.35)/.65*.79)}}}let v=m/p.fps;if(Dg){let M=this.state==="attack"||this.state==="super"||this.state==="hit"?20:15;v=Math.floor(v*M+1e-4)/M}r.time=vt(v,0,r.getClip().duration-.001)}n.mixer.update(e);let o=this.opp,a=n.yaw;o&&this.state!=="knock"&&this.state!=="ko"&&(a=Math.atan2(o.pos.x-this.pos.x,o.pos.z-this.pos.z));let l=a-n.yaw;for(;l>Math.PI;)l-=Math.PI*2;for(;l<-Math.PI;)l+=Math.PI*2;n.yaw+=l*Us(.22,e),n.holder.rotation.y=n.yaw;let c=H(Math.sin(n.yaw),0,Math.cos(n.yaw)),h=this.vel.dot(c),d=0;this.state==="dash"&&(d=vt(h*.012,0,.18)),this.state==="thrown"?n.pitch.rotation.x=this.throwPitch||0:n.pitch.rotation.x=Xt(n.pitch.rotation.x,d,Us(.15,e));let u=0,f=0;if(this.jolt&&this.jolt.k){let p=this.jolt;p.t+=e;let m=p.t;p.k==="spin"&&(u=Math.sin(Math.min(1,m/.3)*Math.PI)*.35),m>.45&&(this.jolt=null)}n.holder.rotation.y=n.yaw+u,n.pitch.rotation.z=f;let g=this.mat.uniforms.uFlash.value,x=this.auraLvl>.5?(this.auraLvl-.5)*.6:0;n.mats.forEach(p=>{p.emissive.setRGB(g*.22+x*this.def.aura[0],g*.17+x*this.def.aura[1],g*.12+x*this.def.aura[2])})}get opp(){let e=this._tgt;return e&&e.active&&e.team!==this.team&&e.state!=="ko"?e:this.pickTarget()||e||$e.find(t=>t.team!==this.team)||$e[0]}pickTarget(){let e=null,t=1e9;for(let n of $e){if(n.team===this.team||n.state==="ko"||!n.active)continue;let s=n.pos.distanceToSquared(this.pos)*(n===this._tgt?.6:1);s<t&&(t=s,e=n)}return e&&(this._tgt=e),e}get mat(){return this.plane.material}chest(){return H(this.pos.x,this.pos.y+1.05,this.pos.z)}grounded(){return this.pos.y<=.001}invulnerable(){return this.invul>0||this.state==="vanish"||this.state==="ko"||this.state==="thrown"||this.state==="throw"}clip(e){return this.def.clips[e]}setClip(e,t){(this.clipName!==e||!t)&&(this.clipName=e,this.clipT=0)}distTo(){return this.pos.distanceTo(this.opp.pos)}dirTo(e=this.opp){return e.chest().sub(this.chest()).normalize()}canAct(){return Fg.includes(this.state)||this.state==="attack"&&!this.act}setMood(e,t=.7){this.faceMood=e,this.moodT=t}screenDirTo(){let e=this.pos.clone().project(Be);return this.opp.pos.clone().project(Be).x>=e.x?1:-1}startMove(e){let t=r0[e],n=this.def;if(!t)return!1;if(t.kind==="super"){if(this.ki<t.cost||this.cd.super>0)return this.isP1&&qn(this.chest(),"\u6C14\u4E0D\u8DB3","#9fd8ff"),!1;this.ki-=t.cost,this.cd.super=120;let h=n.use.super,d=this.clip(h);return this.act={key:e,mv:t,clip:h,speed:1,impacts:Pg(d),hit:0,fired:!1,buffer:null},this.state="super",this.setClip(h),this.vel.set(0,0,0),this.setMood("roar",2.5),lb(this),!0}if(t.zs){if(this.ki<t.cost||(this.cd.zsup||0)>0)return this.isP1&&qn(this.chest(),"\u6C14\u4E0D\u8DB3","#9fd8ff"),!1;this.ki-=t.cost,this.cd.zsup=90,this.invul=Math.max(this.invul,14),tt(this.chest(),this.def.aura,4,.3),Jt(this.chest(),this.def.aura,2.4,.15),J.play("powerup",.6,1.3),z.hitstop=Math.max(z.hitstop,3)}if(t.kind==="blast"){if(this.ki<t.cost||this.cd.blast>0)return this.isP1&&qn(this.chest(),"\u6C14\u4E0D\u8DB3","#9fd8ff"),!1;this.ki-=t.cost,this.cd.blast=22}if(t.kind==="hidden"||t.kind==="ground"||t.kind==="pull"){let h="sk_"+t.kind;if(this.ki<t.cost||(this.cd[h]||0)>0)return this.isP1&&qn(this.chest(),"\u6C14\u4E0D\u8DB3","#9fd8ff"),!1;this.ki-=t.cost,this.cd[h]=t.kind==="pull"?70:t.kind==="ground"?45:35}t.zs?Eg(this,Bh[this.id].zsup||"\u7EDD\u62DB"):Bh[this.id][t.kind]&&t.kind!=="blast"&&Eg(this,Bh[this.id][t.kind]);let s=n.use[t.use],r=this.clip(s),o=r.frames/r.fps;this.act={key:e,mv:t,clip:s,speed:r.wpn?Math.min(o/t.dur,r.dur>2.2?3.4:2.6):o/t.dur,impacts:Pg(r,t),hit:0,buffer:null,t0:z.t},this.state="attack",this.setClip(s),this.altFlip=!!t.alt;let a=this.distTo(),l=t.lunge||0,c=this.act.impacts[0]/r.fps/this.act.speed;if(l&&a<l+2.4){let h=Math.max(0,a-1.8);this.act.lunge=Math.min(c,.3)||.15,this.vel.copy(this.dirTo()).multiplyScalar(Math.min(h,l)/this.act.lunge)}else this.act.lunge=0,this.vel.multiplyScalar(.2);return t.dash?(J.play("dash"),z.speedLines=Math.max(z.speedLines,this.isP1?.15:0)):t.kind!=="blast"&&J.play("whoosh",.6),!0}burst(){this.ki-=100,this.state="idle",this.stun=0,this.act=null,this.invul=45,this.chainT=0,this.vel.set(0,0,0);let e=this.chest();tt(e,this.def.aura,8,.45),tt(H(this.pos.x,.3,this.pos.z),this.def.aura,9,.5,!0,.2),Jt(e,this.def.aura.map(t=>t*.6),3,.2);for(let t=0;t<40;t++){let n=H(T(-1,1),T(-.2,1),T(-1,1)).normalize().multiplyScalar(T(8,18));Je.spawn(e.x,e.y,e.z,n.x,n.y,n.z,{color:this.def.aura.map(s=>s*2),life:.45,size:.3,size1:.03,drag:.9})}for(let t of $e){if(t===this||t.team===this.team||t.state==="ko"||t.invulnerable()||t.pos.distanceTo(this.pos)>6.5)continue;let n=t.pos.clone().sub(this.pos);n.y=0,n.lengthSq()<.01&&n.set(1,0,0),n.normalize(),n.y=.35,t.state="knock",t.knockT=.75,t.act=null,t.setClip(t.def.use.knock),t.vel.copy(n.normalize()).multiplyScalar(15),t.combo.n=0}qn(e,"\u7206 \u6C14","#ffe9a0"),J.play("boom",.7,1.2),J.play("powerup",.8),Ye(.9),z.hitstop=6}vanish(e,t){let n=e?25:12;if(this.ki<n||this.cd.vanish>0)return!1;this.ki-=n,this.cd.vanish=40,gn(this,this.def.aura,.8,.4);for(let s=0;s<24;s++)Je.spawn(this.pos.x,this.pos.y+1,this.pos.z,T(-6,6),T(-6,6),T(-6,6),{color:[2,2,2.4],life:.25,size:.3,size1:.02});return this.spot=t||"behind",this.state="vanish",this.vanishT=12,this.visible=!1,this.stun=0,this.vel.set(0,0,0),this.act=null,J.play("vanish"),e&&this.isP1&&qn(this.chest(),"\u8131\u8EAB","#cfefff"),!0}reappear(){let e=this.opp,t=e.pos.clone().sub(this.pos);t.y=0,t.lengthSq()<.01&&t.set(1,0,0),t.normalize();let n=H(-t.z,0,t.x),s=this.spot||"behind";if(s==="left"||s==="right")this.pos.copy(e.pos).addScaledVector(n,s==="left"?2.6:-2.6);else if(s==="random"){let r=T(0,Math.PI*2),o=T(4,8);this.pos.set(e.pos.x+Math.cos(r)*o,0,e.pos.z+Math.sin(r)*o)}else this.pos.copy(e.pos).addScaledVector(t,2.2);this.pos.y=s==="random"?Math.max(0,e.pos.y):Math.max(0,e.pos.y+T(-.3,.6)),this.visible=!0,this.state="idle",this.invul=8,tt(this.chest(),this.def.aura,2.6,.25),Jt(this.chest(),[1,1,1],2,.1),J.play("vanish")}enterGuard(e){this.state!=="guard"&&(this.guardT0=z.t),this.state="guard",this.guardT=Math.max(this.guardT||0,e),this.vel.multiplyScalar(.5)}dodge(e){if(this.cd.dodge>0)return;this.cd.dodge=26,this.invul=14,this.state="dodge",this.dodgeT=.28,this.act=null;let t=this.chest().sub(this.opp.chest());if(t.y=0,t.normalize(),e==="side"){let n=H(-t.z,0,t.x).multiplyScalar(this.intent.up?1:-1);this.vel.copy(n).multiplyScalar(17)}else this.vel.copy(t).multiplyScalar(15);gn(this,this.def.aura,.6,.3),J.play("dash",.7)}takeHit(e,t){if(this.state==="ko")return;let n=this.state==="guard"&&!t.knock,s=t.dmg,r=Uh(e.id),o=Uh(this.id);r==="rage"&&e.hp<wo*.35&&(s*=1.3),r==="might"&&t.knock&&(s*=1.15),r==="brawler"&&!t.beam&&(s*=1.12),r==="berserk"&&e.hp<wo*.5&&(s*=1.15),o==="iron"&&(s*=.85),o==="tough"&&(s*=.9),o==="wall"&&n&&(s*=.5),r==="chill"&&!t.beam&&e!==this&&(this.frostT=Math.max(this.frostT||0,.6));let a=e.combo.n;if(t.beam||(s*=Math.max(.35,1-Math.max(0,a-3)*.06)),n&&!t.beam&&e!==this&&z.t-(this.guardT0||-9)<(Uh(this.id)==="parry"?.38:.25)&&e.state==="attack"){this.parried=!0,this.ki=Math.min(ls,this.ki+25),this.guardT=0,this.state="idle",this.recover=0,e.state="hit",e.act=null,e.stun=46,e.setClip(e.def.use.hit),e.vel.copy(e.dirTo(this)).multiplyScalar(-4),e.combo.n=0,this.shieldFlash=1,z.hitstop=Math.max(z.hitstop,9),tt(this.chest(),[1,.95,.6],3.4,.25),Jt(this.chest(),[1,1,.8],3,.15),qn(this.chest(),"\u7834 \u62DB","#ffe27a"),J.play("block",1,.7),J.play("punch_h",.6,1.4),Ye(.4);return}n&&(s*=t.beam?.35:.12),this.hp=Math.max(0,this.hp-s);let l=t.beam||e.state==="super"||e.act&&e.act.mv&&(e.act.mv.zs||e.act.mv.kind==="super");if(t.noKi||(l||(e.ki=Math.min(ls,e.ki+(n?2:7))),this.ki=Math.min(ls,this.ki+4)),s>=1&&!t.quiet&&rl(this.chest(),Math.round(s),n),n){this.shieldFlash=1,tt(this.chest(),[.4,.8,1],2.4,.2),t.dir&&this.vel.copy(t.dir).multiplyScalar(3),J.play("block"),this.guardFlash=.25;return}let c=["hit","knock","down","pulled","thrown"].includes(this.state);if(this.jolt={k:t.jolt||(t.knock?null:["head","body","head","spin"][(Math.max(1,e.combo.n+1)-1)%4]),t:0},t.quiet?(e.combo.dmg+=s,e.combo.t=Math.max(e.combo.t,1.4)):e.registerCombo(c||e.combo.n>0&&Si.length>0,s),this.mat.uniforms.uFlash.value=1,this.mat.uniforms.uFlashCol.value.setRGB(1,1,1),this.act=null,this.setMood("hurt",.8),this.hp<=0){this.die(e,t);return}if(t.knock)this.state="knock",this.knockT=t.knock==="up"?.8:.7,this.setClip(this.def.use.knock),this.vel.copy(t.dir).multiplyScalar(t.power||20),this.spin=0,z.speedLines=Math.max(z.speedLines,.3);else if((this.chainT||0)>2.4||e.combo.n>=13){this.state="knock",this.knockT=.7,this.setClip(this.def.use.knock);let h=(t.dir||e.dirTo(this)).clone();h.y=0,h.normalize(),this.vel.copy(h).multiplyScalar(9),this.vel.y=5,qn(this.chest(),"\u53D7\u8EAB","#cfefff")}else this.state="hit",this.stun=Math.round((t.stun||22)*Math.max(.45,1-Math.max(0,e.combo.n-2)*.07)),this.setClip(this.jolt&&this.jolt.k==="head"&&this.def.use.hit2?this.def.use.hit2:this.def.use.hit),t.dir&&this.vel.copy(t.dir).multiplyScalar(t.push||2.2)}registerCombo(e,t){let n=this.combo;n.n=e&&n.n>0?n.n+1:1,n.dmg=e?n.dmg+t:t,n.t=1.4,ib(this)}die(e,t){if(this.state="ko",this.setClip(this.def.use.knock),this.vel.copy(t.dir||e.dirTo(this)).multiplyScalar(18),this.vel.y=Math.max(this.vel.y,6),this.spin=0,eu(this),$e.some(s=>s.team===this.team&&s.state!=="ko")){Os(this.def.name+" \u5012\u4E0B",1100),J.play("gong",.5,1.3),Ye(1),Xh(this.chest(),e.def.aura,3,.9);return}Rb(e,this)}update(e){let t=this.intent;z.t-this.tgtT>.5&&!(this.isP1&&this.state==="attack")&&(this.tgtT=z.t,this.pickTarget()),["hit","knock","pulled","thrown"].includes(this.state)?this.chainT=(this.chainT||0)+e:this.state!=="down"&&(this.chainT=Math.max(0,(this.chainT||0)-e*3));for(let l in this.cd)this.cd[l]>0&&this.cd[l]--;if(this.invul>0&&this.invul--,this.recover>0&&this.recover--,this.clipT+=e,this.ki=Math.min(ls,this.ki+.03),this.moodT>0&&(this.moodT-=e,this.moodT<=0&&(this.faceMood="normal")),this.combo.t>0){this.combo.t-=e;let l=this.opp;(this.combo.t<=0||this.combo.n>0&&Fg.includes(l.state)&&this.combo.t<1.1)&&sb(this)}let n=this.grounded()?0:.12,s=yi.right,r=yi.fwd,o=t.press;switch(t.press=[],this.state){case"ko":{this.vel.y-=22*e,this.pos.addScaledVector(this.vel,e),this.spin*=.97,this.pos.y<=0&&(this.vel.y<-6&&(ei(this.pos.x,this.pos.z,5),Ye(.8),J.play("land")),this.pos.y=0,this.vel.multiplyScalar(.4),this.vel.y=0,this.spin=0,this.def.use.down?this.clipName!==this.def.use.down&&this.setClip(this.def.use.down):this.lean=Xt(this.lean,Math.PI/2*this.face,.2));break}case"win":break;case"pulled":{let l=this.pullBy;if(this.pullT=(this.pullT||0)+e,!l||l.state==="ko"||this.pullT>1.2){this.state="hit",this.stun=20;break}let c=l.chest().sub(this.chest()),h=c.length();h>1.7?(c.normalize(),this.vel.copy(c).multiplyScalar(Math.min(32,(h-1.6)/e)),this.pos.addScaledVector(this.vel,e),this.pos.y=Math.max(0,this.pos.y),this.ghostT++%2===0&&gn(this,l.def.aura,.35,.2)):(this.state="hit",this.stun=42,this.vel.set(0,0,0),this.setClip(this.def.use.hit),Jt(this.chest(),l.def.aura,1.8,.14),Ye(.4));break}case"thrown":{this.vel.set(0,0,0);break}case"throw":{this.updateThrow(e);break}case"vanish":{--this.vanishT<=0&&this.reappear();break}case"dodge":{this.dodgeT-=e,this.pos.addScaledVector(this.vel,e),this.vel.multiplyScalar(.9),this.ghostT++%3===0&&gn(this,this.def.aura,.35,.2),this.dodgeT<=0&&(this.state="idle",this.vel.multiplyScalar(.2));break}case"hit":{this.pos.addScaledVector(this.vel,e),this.vel.multiplyScalar(.88),--this.stun<=0&&(this.state="idle"),o.includes("D")&&(this.ki>=100?this.burst():this.ki>=50&&this.vanish(!0));break}case"knock":{if(o.includes("D")&&this.ki>=100&&this.knockT<.8){this.burst();break}if(this.knockT-=e,this.pos.addScaledVector(this.vel,e),this.pos.y<0&&this.knockT>.6&&(this.pos.y=0,this.vel.y=Math.max(this.vel.y,0)),this.vel.multiplyScalar(.962),this.vel.y>0?this.vel.y-=14*e:this.knockT<.5&&(this.vel.y-=10*e),Math.random()<.6&&rn.spawn(this.pos.x,this.pos.y+1,this.pos.z,0,0,0,{color:[.9,.9,.95],life:.4,size:.6,size1:1.6,alpha:.3}),this.ghostT++%3===0&&gn(this,[1,1,1],.3,.2),this.pos.y<=0&&this.vel.y<-6){if(ei(this.pos.x,this.pos.z,vt(-this.vel.y*.25,3,7)),Ye(1),J.play("land"),this.hp=Math.max(1,this.hp-20),rl(this.chest(),20),this.pos.y=0,this.vel.set(this.vel.x*.2,0,this.vel.z*.2),this.state="down",this.downT=.12,this.invul=40,this.chainT=0,this.def.use.down){let l=this.clip(this.def.use.down);this.setClip(this.def.use.down),this.clipT=(l.down??Math.floor(l.frames*.35))/l.fps*.7}break}for(let l of Ro)!l.alive||this.pos.y>l.h||Math.hypot(this.pos.x-l.x,this.pos.z-l.z)<l.r+.6&&this.vel.length()>8&&(ES(l,this.pos),this.hp=Math.max(1,this.hp-25),rl(this.chest(),25),Jt(this.chest(),[1,.9,.7],4,.2),this.vel.multiplyScalar(.25),this.knockT=Math.min(this.knockT,.3));if(this.knockT<=.45&&this.vel.y>-2&&(this.vel.y-=16*e),this.pos.y<=0&&this.knockT<=.6&&(this.pos.y=0,this.vel.set(this.vel.x*.25,0,this.vel.z*.25),rn.spawn(this.pos.x,.3,this.pos.z,0,1,0,{color:[.8,.75,.65],life:.6,size:1.2,size1:3,alpha:.4}),this.state="down",this.downT=.1,this.invul=36,J.play("land",.6),this.def.use.down)){let l=this.clip(this.def.use.down);this.setClip(this.def.use.down),this.clipT=(l.down??Math.floor(l.frames*.35))/l.fps*.7}break}case"down":{this.downT-=e;let l=this.def.use.down?this.clip(this.def.use.down):null;if(l){let c=(l.down??Math.floor(l.frames*.35))/l.fps;this.downT>0?this.clipT=Math.min(this.clipT,c):this.clipT+=e*1.6,this.downT>0||this.clipT*l.fps>=l.frames-1&&(this.state="idle",this.invul=25)}else this.downT<=-.3&&(this.state="idle",this.invul=25);o.includes("D")&&this.downT<.35&&(this.state="idle",this.invul=20,this.dodge("back"));break}case"attack":{let l=this.act;if(!l){this.state="idle";break}let c=this.clip(l.clip);this.clipT+=e*(l.speed-1);let h=this.clipT*c.fps;for(l.lunge>0&&(l.lunge-=e,this.pos.addScaledVector(this.vel,e),l.mv.dash&&this.ghostT++%2===0&&gn(this,this.def.aura,.4,.2),l.lunge<=0&&this.vel.set(0,0,0));l.hit<l.impacts.length&&h>=l.impacts[l.hit];)this.fireHit(l,l.hit),l.hit++;if(o.includes("T")&&l.hit===0&&(l.mv.kind==="punch"||l.mv.kind==="kick")&&z.t-(l.t0||0)<.2){this.state="idle",this.act=null,this.startMove("throw");break}for(let u of o)(u==="P"||u==="K")&&(l.buffer=u),(u==="HP"||u==="HK")&&(l.heavyBuf=u==="HP"?"hp":"hk");if(l.heavyBuf&&l.hit>=l.impacts.length&&!l.mv.charged){let u=l.heavyBuf;this.state="idle",this.act=null,this.startMove(u);break}let d=l.buffer&&l.mv.next&&l.mv.next[l.buffer];if(d&&l.hit>=l.impacts.length&&h>=Math.min(c.frames-1,l.impacts[l.impacts.length-1]+3)){this.startMove(d);break}h>=c.frames&&(this.state="idle",this.act=null,this.recover=l.mv.heavy?12:6),o.includes("D")&&l.hit>0&&this.vanish(!1);break}case"super":{let l=this.act,c=this.clip(l.clip),h=this.clipT*c.fps,d=l.impacts[0];if(n=.1,l.fired)l.beam&&!l.beam.done?(this.clipT=(c.hold??d+1)/c.fps,Ye(.2)):h>=c.frames&&(this.state="idle",this.act=null);else{let u=this.handPos();for(let f=0;f<3;f++){let g=H(T(-1,1),T(-1,1),T(-1,1)).normalize().multiplyScalar(T(2,4));Je.spawn(u.x+g.x,u.y+g.y,u.z+g.z,-g.x*4,-g.y*4,-g.z*4,{color:(this.id==="duanyu"?Mi[Math.floor(T(0,6))]:this.id==="qiaofeng"?[1,.65,.15]:this.def.aura).map(x=>x*2.5),life:.25,size:.25,size1:.05,drag:1})}if(h>=d&&z.freeze<=0){l.fired=!0;let f=qh[this.id]||"dragon";f==="six"||f==="dragon"?(l.beam=new xf(this,this.opp,this.handPos(),f),Si.push(l.beam),Ye(.8),cb(this,l.beam.dur)):BS(this,f)}else h>=d&&(this.clipT=d/c.fps)}break}case"charge":{if(n=.6,this.ki=Math.min(ls,this.ki+1.1),this.vel.multiplyScalar(.8),this.setMood("roar",.3),Ye(.1),this.pos.y<9&&Math.random()<.18){let l=T(0,6.28),c=T(1.5,6);tb(H(this.pos.x+Math.cos(l)*c,.2,this.pos.z+Math.sin(l)*c))}if(this.pos.y<4&&Math.random()<.5){let l=T(0,6.28);rn.spawn(this.pos.x+Math.cos(l),.3,this.pos.z+Math.sin(l),Math.cos(l)*9,T(0,1),Math.sin(l)*9,{color:[.55,.48,.38],life:.9,size:1,size1:3,alpha:.5,drag:.92})}if(Math.random()<.6){let l=H(T(-1,1),T(-.3,1),T(-1,1));Je.spawn(this.pos.x+l.x,this.pos.y+.3,this.pos.z+l.z,l.x,T(4,9),l.z,{color:this.def.aura.map(c=>c*2),life:.5,size:.22,size1:.02,drag:.97})}(!t.charge||o.length)&&(this.state="idle",J.stopLoop("charge"+this.id));break}case"dash":{n=.22,this.dashT-=e,this.vel.copy(this.dirTo()).multiplyScalar(22),this.pos.addScaledVector(this.vel,e),this.ghostT++%2===0&&gn(this,this.def.aura,.4,.22),z.speedLines=Math.max(z.speedLines,this.isP1?.1:0);for(let l of o)(l==="P"||l==="K"||l==="T")&&(this.dashBuffer=l);this.distTo()<2.6?(this.state="idle",this.vel.set(0,0,0),this.startMove(this.dashBuffer==="T"?"throw":this.dashBuffer==="K"?"k1":"p1"),this.dashBuffer=null):this.dashT<=0&&(this.state="idle",this.vel.multiplyScalar(.3));break}default:{if(this.recover>0){this.vel.multiplyScalar(.85),this.pos.addScaledVector(this.vel,e);break}let l=t.cmd||{};if(o.length&&this.doCommand(o,l))break;if(this.guardT>0){this.guardT-=e,this.state="guard",this.vel.multiplyScalar(.7),this.pos.addScaledVector(this.vel,e);break}if(t.mx*this.screenDirTo()<-.4&&this.threatened()){this.state!=="guard"&&(this.guardT0=z.t),this.state="guard",this.vel.multiplyScalar(.7),this.pos.addScaledVector(this.vel,e);break}if(t.charge){this.state="charge",J.play("powerup",.7),J.loop("charge"+this.id,"charge",.45);break}let h=!this.grounded(),d=h?7:5,u;if(this.isP1)u=s.clone().multiplyScalar(t.mx*d).addScaledVector(r,t.mz*d);else{let g=this.opp.pos.clone().sub(this.pos);g.y=0,g.lengthSq()<.01&&g.set(1,0,0),g.normalize();let x=H(-g.z,0,g.x);u=g.multiplyScalar(t.mx*this.screenDirTo()*d).addScaledVector(x,t.mz*d)}u.y=(t.up-t.down)*6,!h&&u.y<0&&(u.y=0),this.vel.lerp(u,.12),this.pos.addScaledVector(this.vel,e);let f=Math.hypot(this.vel.x,this.vel.z)>1.2||Math.abs(this.vel.y)>1.5;this.state=h?"fly":f?"move":"idle",h&&t.up&&this.pos.y<3&&Math.random()<.4&&rn.spawn(this.pos.x+T(-1,1),.3,this.pos.z+T(-1,1),T(-5,5),T(0,1),T(-5,5),{color:[.55,.48,.38],life:.8,size:1,size1:3,alpha:.45}),h&&(Math.abs(this.vel.y)>3||Math.hypot(this.vel.x,this.vel.z)>5)&&(n=.08)}}this.state!=="charge"&&J.stopLoop("charge"+this.id),this.pos.y=vt(this.pos.y,0,aS);let a=Math.hypot(this.pos.x,this.pos.z);if(a>Mr&&(this.pos.x*=Mr/a,this.pos.z*=Mr/a),this.state!=="knock")for(let l of Ro){if(!l.alive||this.pos.y>l.h)continue;let c=this.pos.x-l.x,h=this.pos.z-l.z,d=Math.hypot(c,h),u=l.r+.5;d<u&&d>1e-4&&(this.pos.x=l.x+c/d*u,this.pos.z=l.z+h/d*u)}this.auraLvl=Xt(this.auraLvl,n,.1),this.mat.uniforms.uFlash.value>0&&(this.mat.uniforms.uFlash.value=Math.max(0,this.mat.uniforms.uFlash.value-e*6)),this.shieldFlash=Math.max(0,(this.shieldFlash||0)-e*4),this.guardFlash>0&&(this.guardFlash-=e)}doCommand(e,t){let n=this.intent,s=n.mx*this.screenDirTo()>.4,r=n.mx*this.screenDirTo()<-.4;if(e.includes("T"))return this.startMove("throw");for(let o of e){if(o==="HP")return this.startMove("hp");if(o==="HK")return this.startMove("hk");if(o==="P")return t.circle?this.startMove("super"):t.z?this.startMove("zsup")||this.startMove("p1"):t.backFwd?this.startMove("dp"):t.qcf?this.startMove("hidden")||this.startMove("p1"):n.down&&!s&&this.grounded()?this.startMove("ground")||this.startMove("p1"):s?this.startMove("blast"):r?this.startMove("pull")||this.startMove("p1"):this.startMove("p1");if(o==="K")return n.up&&!n.down?this.startMove("uk"):n.down&&!this.grounded()?this.startMove("dk"):s?this.startMove("fk"):this.startMove("k1");if(o==="D"){if(this.ki>=il&&this.cd.vanish<=0){let a=s?"behind":["behind","left","right","random"][Math.floor(T(0,4))];if(this.ki+=12-il,this.vanish(!1,a))return this.cd.vanish=24,!0;this.ki-=12-il}return this.enterGuard(.55),this.isP1&&this.ki<il&&qn(this.chest(),"\u6C14\u4E0D\u8DB3\xB7\u9632\u5FA1","#9fd8ff"),!0}if(typeof o=="string"&&o.startsWith("S:")){let a=o.slice(2);if(a==="super"||a==="zsup"){if(!this.startMove(a))continue;return!0}return this.startMove(a)||!1}if(o==="F2"){if(this.cd.dash>0)continue;return this.cd.dash=20,this.state="dash",this.dashT=.8,this.dashBuffer=null,tt(this.chest(),this.def.aura,3,.25),J.play("dash"),!0}}return!1}threatened(){let e=this.opp;return this.distTo()<7&&(e.state==="attack"||e.state==="dash")||Kn.some(t=>t.target===this&&t.pos.distanceTo(this.pos)<14)?!0:Si.some(t=>t.target===this)||e.state==="super"}fireHit(e,t){let n=this.opp,s=e.mv;if(s.kind==="hidden"){this.fireHidden(t);return}if(s.kind==="ground"){this.fireGround();return}if(s.kind==="pull"){this.firePull();return}if(s.kind==="throw"){this.tryGrab();return}if(s.kind==="blast"){let u=this.handPos();this.id==="duanyu"?(this.swordIdx=((this.swordIdx??-1)+1)%6,Kn.push(new Ds(this,n,u,"sword",Mi[this.swordIdx]))):Kn.push(new Ds(this,n,u,"palm",[1,.65,.15])),Jt(u,this.id==="duanyu"?Mi[this.swordIdx]:[1,.65,.15],1.6,.12),J.play("blast");return}if(s.charged&&this.heavyFx(s),this.chest().distanceTo(n.chest())>s.reach||n.invulnerable())return;let o=this.dirTo(),a=n.chest().lerp(this.chest(),.35),l=t===e.impacts.length-1,c=n.state==="guard",h=n.state==="attack"&&n.act&&n.act.hit===0&&!c;h&&rb(n);let d=h?Uh(this.id)==="counter"?1.8:1.4:1;if(s.knock&&l){let u=o.clone();u.y=0,u.normalize(),s.knock==="down"?u.set(u.x*.35,-1,u.z*.35):s.knock==="up"?u.set(u.x*.25,1,u.z*.25):u.y=.3,u.normalize(),n.takeHit(this,{dmg:s.dmg*d,knock:s.knock,dir:u,power:s.knock==="up"?16:22,col:this.def.aura})}else n.takeHit(this,{dmg:s.dmg*d,stun:Math.round((s.stun||24)*d),dir:o,col:this.def.aura,push:s.kind==="kick"?2.8:2});if(n.parried){n.parried=!1;return}c||(e.landed=!0),!c&&h0(this,n,a,s,l)}heavyFx(e){let t=this.def.aura,n=this.dirTo().setY(0).normalize();if(e.charged==="P"){let s=this.handPos();tt(s.clone().addScaledVector(n,.6),t,5,.3,!1,.16,1.6),setTimeout(()=>tt(s.clone().addScaledVector(n,1.6),t,3.4,.25,!1,.14,1.2),50);for(let r=0;r<22;r++){let o=n.clone().multiplyScalar(T(10,22)).add(H(T(-3,3),T(-2,3),T(-3,3)));Je.spawn(s.x,s.y,s.z,o.x,o.y,o.z,{color:t.map(a=>a*1.5),life:.3,size:.25,size1:.02,drag:.9})}Ye(1.1),z.hitstop=Math.max(z.hitstop,7),z.zoomPunch=Math.max(z.zoomPunch,1.15),J.play("blast",.6,.7)}else{let s=this.pos.clone().addScaledVector(n,1.6);if(s.y=0,this.pos.y<1.5){ei(s.x,s.z,2.4),tt(H(s.x,.2,s.z),t,8,.45,!0,.2,1.4),setTimeout(()=>tt(H(s.x,.2,s.z),[.8,.7,.5],5,.5,!0,.3,.8),90);for(let r=0;r<18;r++){let o=r/18*Math.PI*2;rn.spawn(s.x,.3,s.z,Math.cos(o)*T(5,9),T(.5,2),Math.sin(o)*T(5,9),{color:[.72,.64,.52],life:.7,size:.8,size1:2.4,alpha:.45})}for(let r=0;r<8;r++)us(H(s.x+T(-.8,.8),.2,s.z+T(-.8,.8)),H(T(-3,3),T(4,8),T(-3,3)),new le().setRGB(.45,.38,.3),T(.06,.14))}else tt(this.chest().addScaledVector(n,1),t,5,.3,!1,.2,1.4);Ye(1.7),z.hitstop=Math.max(z.hitstop,10),z.zoomPunch=Math.max(z.zoomPunch,1.2),J.play("boom",.7,1.3),J.play("land",.9,.7)}}fireHidden(e){let t=this.opp,n=this.handPos(),s=t0[this.id];if(s!=="bowl"&&s!=="needle"){if(n0.has(s)&&e>0)return;let r={bead:[5,.09],petal:[5,.13],swallow:[1,.26],sleeve:[2,.05],dagger:[1,.12],ice:[2,.08],bolt:[1,.04],stone:[2,.1]}[s]||[1,.07];for(let o=0;o<r[0];o++){let a=new Ds(this,t,n,s,this.def.aura),l=(e-1)*r[1]*(r[0]>1?2.5:1)+(o-(r[0]-1)/2)*r[1];a.vel.applyAxisAngle(zt,l),r[0]>1&&(a.vel.y+=T(-1,1.5)),Kn.push(a)}J.play("whoosh",.9,s==="hammer"||s==="jar"||s==="bawang"?.7:1.2);return}if(this.id==="qiaofeng"){let r=new Ds(this,t,n,"bowl",[1,.82,.55]);r.vel.applyAxisAngle(zt,(e-1)*.14),r.vel.y+=(e-1)*.8,Kn.push(r),J.play("whoosh",.9,1.15)}else{let r=Mi[(e*2+1)%6],o=new Ds(this,t,n,"needle",r);o.vel.applyAxisAngle(zt,(e-1)*.08),Kn.push(o),Jt(n,r,1.1,.08),J.play("blast",.55,1.5)}}fireGround(){let e=e0[this.id]||"blade";Kn.push(new yf(this,this.opp,e));let t=H(this.pos.x,.3,this.pos.z);e==="rock"?(ei(this.pos.x+this.dirTo().x*1.2,this.pos.z+this.dirTo().z*1.2,4),Ye(.9),J.play("land"),J.play("punch_h",.8,.7)):(tt(t,this.def.aura,3.5,.3,!0,.15),J.play("blast",.8,1.2),Ye(.4))}firePull(){let e=this.opp,t=this.handPos(),s=this.distTo()<22&&!e.invulnerable()&&!["knock","down","ko","pulled","thrown","vanish","super"].includes(e.state),r=this.id==="qiaofeng"?[1,.72,.2]:this.id==="duanyu"?[.45,.8,1]:this.def.aura,o=this,a=s?.75:.35,l=new rt({color:new le(...r.map(d=>d*1.6)),transparent:!0,opacity:.8,blending:Ct,depthWrite:!1}),c=new Q(To,l),h=s?null:t.clone().addScaledVector(this.dirTo(),9);if(bt({mesh:c,t:0,dur:a,update(d){let u=o.handPos(),f=h||e.chest(),g=f.clone().sub(u),x=g.length(),p=d.t/d.dur;c.position.copy(u),c.quaternion.setFromUnitVectors(zt,g.clone().normalize());let m=(o.id==="qiaofeng"?.14:.06)*(1+.3*Math.sin(d.t*60));if(c.scale.set(m,Math.max(.01,x*Math.min(1,d.t/.08)),m),l.opacity=.85*(1-p*p),o.id==="duanyu"){for(let v=0;v<6;v++){let M=Math.random(),y=u.clone().lerp(f,M),b=M*18+d.t*20+v,E=H(Math.cos(b),Math.sin(b),Math.sin(b*.7)).multiplyScalar(.6*(1-M*.5));y.add(E);let _=u.clone().sub(y).multiplyScalar(3);Je.spawn(y.x,y.y,y.z,_.x,_.y,_.z,{color:[.6,1.4,2.4],life:.3,size:.22,size1:.03})}Math.random()<.25&&tt(u,[.4,.75,1],1.6,.2)}else{for(let v=0;v<3;v++){let M=u.clone().lerp(f,Math.random());Je.spawn(M.x,M.y,M.z,T(-2,2),T(-2,2),T(-2,2),{color:[2.4,1.5,.4],life:.3,size:.3,size1:.04})}!h&&d.t<.1&&Jt(f,[1,.7,.2],2.2,.1)}}}),J.play("vanish",.8,.7),J.play("charge",.5,1.4),!!s)if(e.state="pulled",e.pullBy=this,e.pullT=0,e.act=null,e.stun=0,e.setClip(e.def.use.knock),e.setMood("hurt",.8),this.id==="duanyu"){let d=Math.min(30,Math.floor(e.ki));e.ki-=d,this.ki=Math.min(ls,this.ki+d),d>0&&qn(e.chest(),"\u5185\u529B -"+d,"#8fd3ff")}else e.hp=Math.max(1,e.hp-12),rl(e.chest(),12)}tryGrab(){let e=this.opp;if(!(this.distTo()<3&&Math.abs(e.pos.y-this.pos.y)<1.7&&!e.invulnerable()&&!["knock","down","ko","pulled","vanish","super","dodge"].includes(e.state))){Je.spawn(this.handPos().x,this.handPos().y,this.handPos().z,0,1,0,{color:[1.5,1.5,1.5],life:.2,size:.4,size1:.05}),J.play("whoosh",.5,.8);return}let s=e.pos.clone().sub(this.pos);s.y=0,s.lengthSq()<.01&&s.set(this.face,0,0),s.normalize(),this.state="throw",this.thr={t:0,o:e,F:s,y0:this.pos.y},this.vel.set(0,0,0),e.state="thrown",e.act=null,e.vel.set(0,0,0),e.setClip(e.def.use.knock),e.throwPitch=0,e.jolt=null,e.setMood("hurt",1.2),e.pos.copy(this.pos).addScaledVector(s,1.05),Jt(e.chest().lerp(this.chest(),.5),[1,1,1],1.6,.1),J.play("punch_h",.9,.85),z.hitstop=5,DS(this,e)}updateThrow(e){let t=this.thr;if(!t){this.state="idle";return}let n=t.o,s=t.F;t.t+=e;let r=this.clip(this.clipName),o=r.frames/r.fps,a=(r.impact??r.frames*.3)/r.fps;if((RS[this.id]||"suplex")==="suplex"){this.clipT=Xt(a,o*.92,vt(t.t/.75,0,1));let l=vt((t.t-.08)/.55,0,1),c=l*l*(3-2*l);t.slam||(n.pos.copy(this.pos).addScaledVector(s,Xt(1.05,-1.25,c)),n.pos.y=this.pos.y+Math.sin(Math.PI*c)*2.6,n.throwPitch=-c*Math.PI*.95,l>.2&&l<.9&&Math.random()<.6&&Je.spawn(n.chest().x,n.chest().y,n.chest().z,T(-2,2),T(-2,2),T(-2,2),{color:[2,1.4,.5],life:.3,size:.25,size1:.03}),l>=1&&(t.slam=!0,n.pos.y=.25,n.state="idle",n.throwPitch=0,n.takeHit(this,{dmg:115,knock:"down",dir:H(-s.x*.15,-1,-s.z*.15).normalize(),power:7,col:this.def.aura}),ei(n.pos.x,n.pos.z,4.5),Ye(1.5),z.hitstop=13,z.zoomPunch=1.3,Jt(n.chest(),[.6,.4,.15],2,.18),tt(H(n.pos.x,.3,n.pos.z),[1,.75,.4],9,.5,!0,.2,1.4),J.play("boom",.9),J.play("kick_h"))),t.t>.98&&(this.state="idle",this.thr=null,this.recover=8)}else{if(t.t<.3){if(this.clipT=a*.45,n.pos.copy(this.pos).addScaledVector(s,1.05),n.pos.y=this.pos.y,Math.random()<.8){let l=n.chest(),c=this.handPos(),h=c.clone().sub(l).multiplyScalar(4);Je.spawn(l.x+T(-.3,.3),l.y+T(-.4,.4),l.z+T(-.3,.3),h.x,h.y,h.z,{color:[.6,1.4,2.4],life:.25,size:.2,size1:.03})}if(!t.drained&&t.t>.15){t.drained=!0;let l=Math.min(15,Math.floor(n.ki));n.ki-=l,this.ki=Math.min(ls,this.ki+l)}}else if(t.port){if(this.clipT=Xt(a*.45,a,vt((t.t-.3)/.2,0,1))+Math.max(0,t.t-.5),!t.blast&&t.t>=.5){t.blast=!0,n.state="idle",n.takeHit(this,{dmg:88,knock:"away",dir:H(-s.x,.35,-s.z).normalize(),power:27,col:this.def.aura});let l=n.chest();Jt(l,[.5,.8,1],2,.16),tt(l,[.5,.85,1],5,.35);for(let c=0;c<3;c++)mn(l,H(T(-1,1),T(-1,1),T(-1,1)),Mi[c*2],2.6,c%2);Ye(1.1),z.hitstop=11,z.zoomPunch=1,J.play("blast_hit"),J.play("punch_h")}}else{t.port=!0,gn(this,this.def.aura,.8,.45);for(let l=0;l<20;l++)Je.spawn(this.pos.x,this.pos.y+1,this.pos.z,T(-6,6),T(-3,6),T(-6,6),{color:[1.6,2,2.4],life:.3,size:.25,size1:.02});this.pos.copy(n.pos).addScaledVector(s,1.15),this.pos.y=n.pos.y,J.play("vanish")}t.t>1&&(this.state="idle",this.thr=null,this.recover=8)}}handPos(){if(this.m3){let r=this.m3.rh||this.m3.lh;if(r)return this.m3.obj.updateMatrixWorld(!0),r.getWorldPosition(H())}let e=this.clip(this.clipName),t=hf/e.charH,n,s;if(e.finger){let r=vt(Math.floor(this.clipT*e.fps),0,e.frames-1),o=e.finger[r];n=(o[0]-e.anchor[0])*t,s=(e.anchor[1]-o[1])*t}else e.hand?(n=(e.hand[0]-e.anchor[0])*t,s=(e.anchor[1]-e.hand[1])*t):(n=.75,s=1.2);return H(n*this.face,s,.1).applyQuaternion(this.bill.quaternion).add(this.pos)}sync(e,t){let n=this.def,s=n.use,r=this.state;["idle","move","fly","guard","charge","dash"].includes(r)&&(this.face=this.screenDirTo());let o,a=null;r==="attack"||r==="super"?o=this.act?this.act.clip:s.idle:r==="hit"?o=s.hit:r==="knock"||r==="ko"?o=r==="ko"&&this.grounded()&&s.down?s.down:s.knock:r==="down"?o=s.down||s.hit:r==="win"?o=s.win||s.idle:r==="guard"?o=s.guard||s.idle:r==="charge"?o=s.charge||s.idle:r==="move"?o=s.walk:r==="dash"?o=s.dash||s.fly||"jump":r==="dodge"?o=s.dodge||s.fly||"jump":r==="fly"?o=Math.hypot(this.vel.x,this.vel.z)>4.5?s.dash||s.fly||"jump":s.fly||s.idle:o=s.idle,o==="jump"&&(a=n.flyFrame),o!==this.clipName&&this.setClip(o);let l=this.clip(this.clipName),c=Math.floor(this.clipT*l.fps);l.loop?c%=l.frames:c=Math.min(c,l.frames-1),a!=null&&(c=a),(r==="knock"||r==="ko"&&!this.grounded())&&(c=Math.min(c,l.peak??(this.def.clips.knockback?Math.floor(l.frames*.35):6))),r==="ko"&&this.grounded()&&s.down&&(c=Math.min(c,l.down??Math.floor(l.frames*.35))),r==="guard"&&!s.guard&&(c=0),r==="win"&&!s.win&&(c%=l.frames),this.frame=c;let h=this.mat;if(this.m3){let v=this.clipT*l.fps;if(l.loop?v%=l.frames:v=Math.min(v,l.frames-1),c!==Math.min(Math.floor(this.clipT*l.fps),l.frames-1)&&!l.loop&&(v=c),this.apply3D(e,v),this.m3.backs){let M=this.act&&this.act.mv,y=M&&M.kind,b=(this.state==="attack"||this.state==="super")&&!!M&&y!=="kick"&&y!=="throw"&&y!=="pull"&&!(this.id==="xuliang"&&y==="hidden");if(b!==this.m3.drawn){this.m3.drawn=b;for(let E of this.m3.weapons)E.userData.stow&&(E.visible=b,E.userData.trail&&(E.userData.trail.pts.length=0,E.userData.trail.on=0));for(let E of this.m3.backs)E.userData.keep||(E.visible=!b);if(b&&Je){let E=this.id==="huarong"?this.handPos(!0):this.handPos();for(let _=0;_<8;_++)Je.spawn(E.x,E.y,E.z,T(-2,2),T(-1,2),T(-2,2),{color:this.def.aura.map(S=>S*.9),life:.2,size:.1,size1:.02})}}}if(this.m3.weapons){let M=(this.state==="attack"||this.state==="super")&&this.active!==!1;for(let y of this.m3.weapons)y.userData.trail&&y.userData.trail.update(M&&y.visible,this.visible&&this.root.visible&&this.active!==!1&&y.visible)}return this.root.position.copy(this.pos),this.bill.quaternion.copy(Be.quaternion),this.root.visible=this.visible,this.pivot.rotation.z=0,this.syncFx(e,t)}if(!this.tex[this.clipName])return;let d=this.tex[this.clipName],u=d.image.width,f=d.image.height;h.uniforms.map.value=d;let g=c%l.cols,x=Math.floor(c/l.cols);h.uniforms.uRep.value.set(l.fw/u,l.fh/f),h.uniforms.uOff.value.set(g*l.fw/u,1-(x+1)*l.fh/f),h.uniforms.uTexel.value.set(5/u,5/f);let p=hf/l.charH;this.plane.scale.set(l.fw*p,l.fh*p,1),this.plane.position.set((l.fw/2-l.anchor[0])*p,(l.anchor[1]-l.fh/2)*p-.9,0),this.flip.scale.x=this.face,this.root.position.copy(this.pos),r==="fly"&&Math.hypot(this.vel.x,this.vel.z)<2&&!s.fly&&(this.root.position.y+=Math.sin(t*2.4+(this.isP1?0:1))*.08),this.bill.quaternion.copy(Be.quaternion);let m=0;if((r==="fly"||r==="dash")&&!s.dash){let v=this.vel.clone().applyQuaternion(uf.copy(Be.quaternion).invert());m=vt(-v.x*.03,-.45,.45)+vt(v.y*-.01,-.12,.12)*this.face}else if(r==="fly"||r==="dash"){let v=this.vel.clone().applyQuaternion(uf.copy(Be.quaternion).invert());m=vt(v.y*-.03,-.35,.35)*this.face}r==="knock"||r==="ko"&&this.pos.y>0?this.lean+=this.spin*e:r==="ko"&&!s.down||(this.lean=Xt(this.lean,m,Us(.15,e))),this.pivot.rotation.z=this.lean,r==="ko"&&this.pos.y<=.01&&!s.down&&(this.root.position.y-=.62*Math.abs(Math.sin(this.lean))),this.root.visible=this.visible,h.uniforms.uRim.value=this.auraLvl>.5?(this.auraLvl-.5)*1.4:0,h.uniforms.uRimCol.value.setRGB(...n.aura),this.syncFx(e,t)}syncFx(e,t){let n=this.def,s=this.state,r=n.use,o=this.visible?this.auraLvl:0;[this.auraBack,this.auraFront].forEach(h=>{h.visible=o>.03,h.material.uniforms.uTime.value=t,h.material.uniforms.uInt.value=o,h.scale.set((2.4+o*.9)*(1+Math.sin(t*23+(h===this.auraFront?1:0))*.03),3.2+o*1.2,1),h.position.y=h.scale.y*.5-1.15}),this.shadow.position.set(this.pos.x,Math.max(.09,Gh(this.pos.x,this.pos.z)+.1),this.pos.z);let a=1.3+this.pos.y*.05;this.shadow.scale.set(a,a*.8,1),this.shadow.material.opacity=this.visible?vt(1-this.pos.y/30,.15,1):0;let l=s==="guard"&&!r.guard||this.shieldFlash>0;this.shield.visible=l&&this.visible,l&&(this.shield.position.copy(this.chest()),this.shield.scale.setScalar(1.1+(this.shieldFlash||0)*.2),this.shield.material.uniforms.uCol.value.set(.25,.6,1),this.shield.material.uniforms.uA.value=.16+(this.shieldFlash||0)*.4,this.shield.material.uniforms.uT.value=t);let c=this.visible&&(this.ki>=ls||s==="charge"&&this.ki>200);if(this.bolts.visible=c&&Math.random()<.7,this.bolts.visible&&Math.random()<.5){let h=this.bolts.geometry.attributes.position.array,d=0;for(let u=0;u<3;u++){let f=this.chest().add(H(T(-.6,.6),T(-.8,.8),T(-.4,.4)));for(let g=0;g<6;g++){let x=f.clone().add(H(T(-.35,.35),T(-.35,.35),T(-.2,.2)));h[d++]=f.x,h[d++]=f.y,h[d++]=f.z,h[d++]=x.x,h[d++]=x.y,h[d++]=x.z,f=x}}this.bolts.geometry.attributes.position.needsUpdate=!0}}};function tb(i){let e=new Q(Qg,al.get("float")||(()=>{let r=new Ci({color:new le().setRGB(.38,.3,.2),flatShading:!0});return r.shared=!0,al.set("float",r),r})());e.position.copy(i);let t=T(.08,.3);e.scale.setScalar(t);let n=T(2,5),s=T(-3,3);bt({mesh:e,t:0,dur:1.8,update(r,o){if(e.position.y+=(r.t<1.3?n:-n*3)*o,e.rotation.x+=s*o,e.rotation.y+=s*o,e.position.y<0)return!1}})}var af=null;function nb(){return gl(256,(i,e)=>{let t=i.createLinearGradient(0,0,e,0);t.addColorStop(0,"rgba(255,255,255,0)"),t.addColorStop(.55,"rgba(255,255,255,.55)"),t.addColorStop(1,"rgba(255,255,255,1)"),i.strokeStyle=t,i.lineCap="round";for(let n=0;n<6;n++)i.lineWidth=26-n*4,i.globalAlpha=.25+n*.14,i.beginPath(),i.arc(e/2,e*.95,e*.72-n*3,Math.PI*1.15,Math.PI*1.85),i.stroke()},!1)}function mn(i,e,t,n,s){af||(af=nb());let r=new rt({map:af,color:new le(t[0]*.75+.05,t[1]*.75+.05,t[2]*.75+.05),transparent:!0,depthWrite:!1,blending:Ct,side:Nt}),o=new Q(En,r);o.position.copy(i);let a=i.clone().project(Be),l=i.clone().add(e).project(Be),c=Math.atan2(l.y-a.y,(l.x-a.x)*Be.aspect);bt({mesh:o,t:0,dur:.22,update(h){let d=h.t/h.dur;o.quaternion.copy(Be.quaternion),o.rotateZ(c-Math.PI/2+(s?Math.PI:0));let u=n*(.7+d*.6);o.scale.set(u*1.4,u,1),r.opacity=1-d*d}})}function h0(i,e,t,n,s){let r=(p,m,v,M,y,b,E)=>{E.color=E.color.map(_=>_*.55),Je.spawn(p,m,v,M,y,b,E)},o=(p,m,v,M,y=!1,b=.25)=>tt(p,m,v,M,y,b,1.1),a=(p,m,v,M)=>Jt(p,m.map(y=>y*.5),v*.8,M),l=i.def.aura,c=n.kind==="kick",h=n.heavy&&s,d=i.combo.n,u=h||d>=4?4:d,f=d>=10?2:d>=5?1:0,g=f===2?[1,.8,.3]:f===1?[1,.6,.4]:[1,.95,.8],x=i.dirTo(e);if(u<=1){a(t,g.map(p=>p*.6),c?1.5:1.3,.1),o(t,[1,1,.95],1.6,.16);for(let p=0;p<8;p++)r(t.x,t.y,t.z,T(-7,7),T(-7,7),T(-7,7),{color:[2,2,1.8],life:.2,size:.12,size1:.02,drag:.9});c&&mn(t,x,l,1.6,Math.random()<.5),z.hitstop=4,Ye(.25),J.play(n.sfx,.9,T(1.02,1.1))}else if(u===2){a(t,l.map(p=>p*.8),1.4,.13),o(t,l,3.2,.24),mn(t,x.clone().add(H(0,.6,0)),l,c?2.6:2.3,d%2===0);for(let p=0;p<14;p++)r(t.x,t.y,t.z,T(-9,9),T(-6,10),T(-9,9),{color:l.map(m=>m*2.2),life:.3,size:.16,size1:.02,drag:.9});z.hitstop=6,Ye(.45),J.play(c?"kick_l":"punch_h",.75,T(.98,1.05))}else if(u===3){a(t,[.8,.75,.65],1.6,.14),mn(t,H(1,1,0),l,3.2,!1),mn(t,H(-1,1,0),l,3.2,!0),o(t,[1,.92,.75],3.6,.3),e.pos.y<2.5&&o(H(e.pos.x,.25,e.pos.z),l,5,.4,!0,.12);for(let p=0;p<22;p++)r(t.x,t.y,t.z,T(-11,11),T(-8,12),T(-11,11),{color:g.map(m=>m*2),life:.35,size:.18,size1:.02,drag:.9});z.hitstop=9,Ye(.8),z.zoomPunch=Math.max(z.zoomPunch,.7),e.jolt={k:"spin",t:0},J.play(c?"kick_h":"punch_h",1,T(.95,1.02))}else{if(i.id==="qiaofeng"){Wh("fx_burst.jpg",t,[1,.55,.15],2.4,.26,{start:.4,grow:1,gain:.55}),a(t,[.9,.5,.15],1.8,.16),o(t,[1,.7,.3],5,.35),mn(t,H(1,.3,0),[1,.6,.2],3,!1);for(let p=0;p<34;p++){let m=H(T(-1,1),T(-.3,1),T(-1,1)).normalize().multiplyScalar(T(6,16));r(t.x,t.y,t.z,m.x,m.y,m.z,{color:[2.6,1.5,.4],life:T(.3,.6),size:T(.15,.3),size1:.02,drag:.92})}}else{a(t,[.4,.7,.9],1.7,.15),o(t,[.6,.9,1],4.4,.32);for(let p=0;p<3;p++)mn(t,H(Math.cos(p*2.1),Math.sin(p*2.1),0),Mi[(p*2+d)%6],2.8,p%2===1);for(let p=0;p<30;p++){let m=Mi[p%6];r(t.x,t.y,t.z,T(-12,12),T(-10,12),T(-12,12),{color:m.map(v=>v*2.4),life:.4,size:.17,size1:.02,drag:.9})}}z.hitstop=h?12:10,Ye(1.15),z.zoomPunch=Math.max(z.zoomPunch,1),J.play(c?"kick_h":"punch_h"),h&&J.play("boom",.35,1.3)}}var hl=[{n:3,word:"\u8FDE\u51FB",ink:1,sfx:null},{n:5,word:"\u597D\uFF01",ink:2,sfx:"drum",slow:.12},{n:10,word:"\u5999\uFF01",ink:3,sfx:"gong",slow:.2,flash:.25},{n:15,word:"\u795E\u4E4E\u5176\u6280",ink:4,sfx:"gong",slow:.35,flash:.35,freeze:18,ki:50},{n:20,word:"\u5929\u4E0B\u65E0\u53CC",ink:4,sfx:"gong",slow:.4,flash:.45,freeze:22,ki:80}];function ib(i){let e=i.combo,t=0;for(let n=0;n<hl.length;n++)e.n>=hl[n].n&&(t=n+1);if(Ef(i,t,!1),t>e.tier){e.tier=t;let n=hl[t-1];n.sfx&&J.play(n.sfx,t>=3?1:.8),n.slow&&!Si.length&&(z.slowT=Math.max(z.slowT||0,n.slow)),n.flash&&(z.flash=Math.max(z.flash,n.flash)),n.freeze&&!Si.length&&(z.hitstop=Math.max(z.hitstop,n.freeze)),n.ki&&(i.ki=Math.min(ls,i.ki+n.ki)),t>=3&&(z.zoomPunch=1.2,wb(i,t)),Ef(i,t,!0)}}function sb(i){let e=i.combo;e.n>=3?Ef(i,e.tier,!1,!0):eu(i),e.n=0,e.dmg=0,e.tier=0,e.t=0}var Co=[];function rl(i,e,t){let n=document.createElement("div");n.className="dmg",n.textContent=t?"\u9632 "+e:e,t&&(n.style.textShadow="0 0 6px #3ab6ff,0 2px 0 #000"),document.body.appendChild(n),Co.push({el:n,pos:i.clone().add(H(T(-.3,.3),.3,0)),t:0})}function rb(i){qn(i.chest(),"\u53CD \u51FB","#ff8a5c"),Jt(i.chest(),[1,.5,.2],3,.14),z.hitstop=Math.max(z.hitstop,6),J.play("punch_h",.7,.8)}function qn(i,e,t){let n=document.createElement("div");n.className="dmg ftxt",n.textContent=e,n.style.color=t||"#fff",document.body.appendChild(n),Co.push({el:n,pos:i.clone().add(H(0,.8,0)),t:0})}function ob(i){for(let e=Co.length-1;e>=0;e--){let t=Co[e];t.t+=i,t.pos.y+=i*1.2;let n=t.pos.clone().project(Be);t.el.style.left=(n.x*.5+.5)*jh()+"px",t.el.style.top=(-n.y*.5+.5)*Yg()+"px",t.el.style.opacity=1-t.t/.9,t.el.style.transform=`translate(-50%,-50%) scale(${1+Math.max(0,.25-t.t)*2})`,(t.t>.9||n.z>1)&&(t.el.remove(),Co.splice(e,1))}}var Us=(i,e)=>1-Math.pow(1-i,e*60),yi={right:H(1,0,0),fwd:H(0,0,-1)},Bn={pos:H(0,4,18),look:H(0,1,0),side:H(0,0,1),fovKick:0};function ab(i){let e=$e[0],t=e.opp,n,s;if(z.camOverride){let o=z.camOverride;o.t+=i;let a=o.fn(vt(o.t/o.dur,0,1));n=a.pos,s=a.look,o.t>=o.dur&&(z.camOverride=null),Bn.pos.lerp(n,Us(o.snap?.35:.12,i)),Bn.look.lerp(s,Us(o.snap?.35:.15,i))}else{let o=e.pos,a=t.pos,l=o.clone().add(a).multiplyScalar(.5),c=H(a.x-o.x,0,a.z-o.z),h=c.length();if(h>.6){c.normalize();let g=H(-c.z,0,c.x);g.dot(Bn.side)<0&&g.negate(),Bn.side.lerp(g,Us(.08,i)).normalize()}let d=Math.abs(o.y-a.y),u=Be.aspect<1.2?1.2/Be.aspect:1,f=vt(Math.max(h*.52*u+2.7,d*1+3.5),4.4,48);n=l.clone().addScaledVector(Bn.side,f),n.y=l.y+.85+f*.08,n.addScaledVector(H(-Bn.side.z,0,Bn.side.x),($e[0].screenDirTo()>0?-1:1)*f*.12),n.y=Math.max(n.y,1.2),s=l.clone(),s.y+=.95,Bn.pos.lerp(n,Us(.09,i)),Bn.look.lerp(s,Us(.14,i))}Be.position.copy(Bn.pos),z.shake>.01&&(Be.position.add(H(T(-1,1),T(-1,1),T(-1,1)).multiplyScalar(z.shake*.35)),z.shake*=Math.pow(.86,i*60)),Be.lookAt(Bn.look);let r=Be.aspect<1?68:50;z.zoomPunch=Math.max(0,(z.zoomPunch||0)-i*4),Be.fov=r-z.zoomPunch*8+z.speedLines*10,Be.updateProjectionMatrix(),yi.right.set(1,0,0).applyQuaternion(Be.quaternion),yi.right.y=0,yi.right.normalize(),yi.fwd.set(0,0,-1).applyQuaternion(Be.quaternion),yi.fwd.y=0,yi.fwd.normalize()}function lb(i){z.freeze=55;let e=i.face;z.camOverride={t:0,dur:.95,snap:!0,fn:t=>{let n=yi.right.clone(),s=yi.fwd.clone(),r=i.chest(),o=r.clone().addScaledVector(s,-Xt(3.4,2.4,t)).addScaledVector(n,e*Xt(1.2,.5,t));return o.y+=Xt(.2,.5,t),{pos:o,look:r.clone().add(H(0,.1,0))}}},Tf(i),J.play("powerup"),J.play("charge",.7)}function cb(i,e){let t=i.opp,n=Bn.side.clone();z.camOverride={t:0,dur:e*.8,fn:s=>{let r=t.chest().sub(i.chest()),o=r.length();r.normalize();let a=H(-r.z,0,r.x);a.lengthSq()<.01&&a.copy(n),a.normalize(),a.dot(n)<0&&a.negate();let l=i.chest().lerp(t.chest(),Xt(.25,.55,s));return{pos:i.chest().addScaledVector(r,-Xt(2.5,4,s)).addScaledVector(a,vt(o*.45,5,16)).add(H(0,1.6,0)),look:l}}}}var ds=new URLSearchParams(location.search),hb=ds.has("noai"),ub=()=>({plan:"approach",planT:0,strafe:Math.random()<.5?1:-1,wantY:0,react:0,string:0,stepT:T(0,.6),guardT:0});function as(i,e,t){i.intent.press.push(e),i.intent.cmd=t||{}}function db(i){let e=i.ai||(i.ai=ub()),t=i.opp,n=i.intent;if(n.mx=n.mz=n.up=n.down=0,n.charge=0,z.phase!=="fight"||i.state==="ko"||hb)return;let s=i.distTo(),r=i.screenDirTo(),o=t.pos.y-i.pos.y;if(e.planT-=zn,e.react-=zn,e.stepT-=zn,(t.state==="attack"&&s<4.5||Kn.some(c=>c.target===i&&c.pos.distanceTo(i.pos)<9))&&e.react<=0&&e.guardT<=0&&i.canAct()){e.react=T(.12,.25);let c=Math.random();if(t.state==="attack"&&t.act&&t.act.hit===0&&s<3&&c<.18){as(i,"P"),e.stepT=.3;return}if(c<.62){i.enterGuard(T(.35,.7)),e.guardT=i.guardT,n.mx=-r;return}if(c<.8&&i.ki>=il){as(i,"D");return}}if(e.guardT>0){e.guardT-=zn,n.mx=-r;return}if((i.state==="hit"||i.state==="knock")&&i.ki>=25){let c=$e.find(h=>h.team!==i.team&&h.combo.n>=2);if(c&&Math.random()<.05*Math.min(6,c.combo.n-1)){as(i,"D");return}}if(i.state==="down"&&i.downT<.35&&Math.random()<.25){as(i,"D");return}if(e.planT<=0){let c=Math.random();e.plan=s>15?c<.3?"blast":c<.5&&i.ki<150?"charge":c<.7?"dash":"approach":s>4?c<.5?"approach":c<.65?"dash":c<.8?"blast":"strafe":c<.62?"melee":c<.8?"strafe":"retreat";let h=$e.filter(d=>d!==i&&d.team===i.team&&d.ai&&d.opp===t&&d.ai.plan==="melee").length;if(e.plan==="melee"&&h>=2&&(e.plan=Math.random()<.5?"strafe":"blast"),Math.random()<.22&&i.canAct()){let d=s<3?["throw","throw","ground"]:s<10?["hidden","ground","pull"]:["hidden","pull"];e.plan="special",e.spec=d[Math.floor(T(0,d.length))]}i.ki>=100&&s<6&&Math.random()<.14&&i.canAct()&&(e.plan="special",e.spec="zsup"),i.ki>=100&&Math.random()<.2&&s>4&&z.t-(e.lastSuper||-99)>14&&Gg-z.timer>10&&(e.plan="super",e.lastSuper=z.t),e.planT=T(.7,1.6),e.strafe=Math.random()<.5?-1:1,e.wantY=t.pos.y+T(-1,2),e.string=0}let l=e.plan==="retreat"?e.wantY+3:Math.max(0,e.wantY);switch(i.pos.y<l-.8?n.up=1:i.pos.y>l+.8&&(n.down=1),e.plan){case"approach":n.mx=r,n.mz=e.strafe*.25;break;case"dash":i.canAct()&&e.stepT<=0&&(as(i,"F2"),e.stepT=1,e.plan="melee");break;case"strafe":n.mz=e.strafe,n.mx=s>6?r*.4:0;break;case"retreat":n.mx=-r*.7;break;case"charge":s>12?n.charge=1:e.planT=0;break;case"blast":i.canAct()&&e.stepT<=0&&(n.mx=r,as(i,"P"),e.stepT=T(.8,1.4));break;case"super":i.canAct()&&(as(i,"P",{circle:!0}),e.planT=0);break;case"special":if(e.spec==="throw"&&s>2.4){n.mx=r;break}if(i.canAct()&&e.stepT<=0){let c=i.startMove(e.spec);e.stepT=T(.7,1.2),e.plan=c&&e.spec==="pull"?"melee":"strafe",e.planT=T(.6,1.2),e.string=0}break;case"melee":if(s>2.6)n.mx=r,Math.abs(o)>1&&(o>0?n.up=1:n.down=1);else if(e.stepT<=0&&(i.canAct()||i.state==="attack")){e.string===0&&(e.seq=[["P","P","K"],["P","P","P"],["K","K"],["P","K","K"],["UK"],["P","HP"],["K","HK"],["HK"]][Math.floor(T(0,8))]);let c=e.seq[e.string++];c==="UK"?(n.up=1,as(i,"K")):as(i,c),e.stepT=T(.28,.4),e.string>=e.seq.length&&(e.string=0,e.stepT=T(.9,1.6),e.plan=Math.random()<.5?"retreat":"strafe",e.planT=T(.6,1.1))}break}}var Lf=new Set,Eo={x:0,y:0},bf={KeyJ:"P",KeyK:"K",KeyL:"D"},Yn=[],Tn={last:null,sum:0,t0:0,tl:0},u0=-9,d0=-9,f0=-9,Ls={k:null,t:-9};addEventListener("keydown",i=>{i.repeat||(J.unlock(),["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(i.code)&&i.preventDefault(),Nf(i.code))});addEventListener("keyup",i=>Df(i.code));function Nf(i){if(Lf.add(i),(z.phase==="menu"||z.phase==="result")&&i==="Enter"){Fs();return}if(i==="KeyM"){J.toggleMute();return}let e=$e[0];if(!(!e||z.phase!=="fight")){if(Og[i]){e.intent.press.push(Og[i]);return}if(bf[i]){g0();let t=bf[i],n=e.intent,s=n.mx*e.screenDirTo()>.4,r={circle:pb(),z:m0(),backFwd:mb(),qcf:s&&(n.down||z.t-d0<.32)};r.z&&(vi.length=0),(t==="P"||t==="K")&&(hs[t]=z.t,hs[t+"cue"]=0),r.circle&&(Tn.sum=0);let o=t;(t==="P"||t==="K")&&Ls.k&&Ls.k!==t&&(Ls.k==="P"||Ls.k==="K")&&z.t-Ls.t<.1?(o="T",Ls.k=null):(Ls.k=t,Ls.t=z.t),e.intent.press.push(o),e.intent.cmd=r}(i==="ShiftLeft"||i==="ShiftRight")&&e.intent.press.push("F2")}}var hs={};function Df(i){Lf.delete(i);let e=bf[i],t=$e[0];(e==="P"||e==="K")&&hs[e]!=null&&t&&z.phase==="fight"&&z.t-hs[e]>=p0&&t.intent.press.push(e==="P"?"HP":"HK"),e&&(hs[e]=null)}var p0=.4;function fb(i){for(let e of["P","K"]){if(hs[e]==null)continue;let t=z.t-hs[e];if(t<.12)continue;let n=e==="P"?i.handPos():i.pos.clone().add(H(0,.5,0)),s=i.def.aura,r=t>=p0;if(Math.random()<(r?.6:.35)){let o=H(T(-1,1),T(-1,1),T(-1,1)).multiplyScalar(r?2.5:1.5);Je.spawn(n.x+o.x*.3,n.y+o.y*.3,n.z+o.z*.3,-o.x,-o.y,-o.z,{color:s.map(a=>a*(r?.9:.55)),life:.22,size:r?.14:.09,size1:.02})}r&&!hs[e+"cue"]&&(hs[e+"cue"]=1,tt(n,s,1.8,.2,!1,.2,1.4),J.play("charge",.5,1.6))}}function pb(){return Math.abs(Tn.sum)>=Math.PI*1.65&&z.t-Tn.tl<.45||z.t-u0<.5}var vi=[];function m0(){if(z.t-f0<.5)return!0;let i=vi.length;if(i<3)return!1;let e=0;for(let t=0;t<i;t++){let n=vi[t];z.t-n.t>.65||(e===0&&n.h==="f"?e=1:e===1&&n.h==="d"?e=2:e===2&&n.h==="df"&&(e=3))}return e===3&&z.t-vi[i-1].t<.3}function mb(){let i=Yn.length;if(!i||Yn[i-1].h!=="f")return!1;for(let e=i-2;e>=0&&!(z.t-Yn[e].t>.45);e--)if(Yn[e].h==="b")return!0;return!1}function g0(){let i=$e[0];if(!i)return;let e=i.intent,t=l=>Lf.has(l);e.mx=vt((t("KeyD")||t("ArrowRight")?1:0)-(t("KeyA")||t("ArrowLeft")?1:0)+Eo.x,-1,1);let n=vt((t("KeyW")||t("ArrowUp")||t("Space")?1:0)-(t("KeyS")||t("ArrowDown")?1:0)+Eo.y,-1,1);if(e.up=n>.45?1:0,e.down=n<-.45?1:0,e.mz=0,e.down&&(d0=z.t),e.charge=t("KeyI")||wf?1:0,z.phase!=="fight"){e.press=[];return}let s=e.mx*i.screenDirTo(),r=s>.5?"f":s<-.5?"b":"n",o=Yn[Yn.length-1];(!o||o.h!==r)&&(r==="f"&&!e.down&&!vi.some(l=>l.h==="d"&&z.t-l.t<.4)&&o&&o.h==="n"&&Yn.length>=2&&Yn[Yn.length-2].h==="f"&&z.t-Yn[Yn.length-2].t<.3&&e.press.push("F2"),Yn.push({t:z.t,h:r}),Yn.length>8&&Yn.shift());{let l=e.down?s>.5?"df":s<-.5?"db":"d":e.up?"u":r,c=vi[vi.length-1];(!c||c.h!==l)&&(vi.push({t:z.t,h:l}),vi.length>10&&vi.shift())}if(Math.hypot(e.mx,n)>.6){let l=Math.atan2(n,e.mx);if(Tn.last!=null&&z.t-Tn.tl<.35){let c=l-Tn.last;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;Math.abs(c)>.01&&(Math.sign(c)!==Math.sign(Tn.sum)&&Math.abs(Tn.sum)>.5&&(Tn.sum=0),Tn.sum+=c)}else Tn.sum=0,Tn.t0=z.t;z.t-Tn.t0>1.2&&(Tn.sum=0,Tn.t0=z.t),Tn.last=l,Tn.tl=z.t}}function gb(i){let e=[],t=i[0];for(let s=1;s<i.length;s++){let r=i[s],o=r[0]-t[0],a=r[1]-t[1];if(Math.hypot(o,a)<22)continue;let l=Math.atan2(a,o)*180/Math.PI,c=Math.abs(l)<35?"R":Math.abs(l)>145?"L":l>35&&l<145?l>100?"DL":l<80?"DR":"D":"U";e[e.length-1]!==c&&e.push(c),t=r}let n=e.join(",");return/R,(D,)?DL,(D,)?R/.test(n)||/L,(D,)?DR,(D,)?L/.test(n)}var wf=!1,ai=[],_r=[["arcade","\u8857 \u673A \u53F0"],["handheld","\u638C \u673A"],["ink","\u6C34 \u58A8"]];function kg(i){let e=Math.max(0,_r.findIndex(n=>n[0]===i));_r.forEach(n=>document.body.classList.remove("gp-"+n[0])),document.body.classList.add("gp-"+_r[e][0]);let t=document.getElementById("gpName");t&&(t.textContent=_r[e][1]);try{localStorage.setItem("gpSkin",_r[e][0])}catch{}return e}var Og={Digit1:"S:super",Digit2:"S:zsup",Digit3:"S:hidden",Digit4:"S:ground",Digit5:"S:pull",Digit6:"S:dp"};function xb(){document.querySelectorAll("#skills [data-s]").forEach(i=>{i.addEventListener("pointerdown",t=>{t.preventDefault(),t.stopPropagation(),J.unlock(),i.classList.add("on");let n=$e[0];n&&z.phase==="fight"&&n.intent.press.push("S:"+i.dataset.s)});let e=()=>i.classList.remove("on");i.addEventListener("pointerup",e),i.addEventListener("pointercancel",e),i.addEventListener("pointerleave",e)})}var _b={super:100,zsup:100,hidden:10,ground:15,pull:20,throw:0,dp:0};function yb(){let i=$e[0];i&&document.querySelectorAll("#skills [data-s]").forEach(e=>{let t=e.dataset.s,n=t==="super"?i.cd.super:t==="zsup"?i.cd.zsup:i.cd["sk_"+t],s=i.ki>=(_b[t]||0)&&!(n>0);e.classList.toggle("ready",s),e.classList.toggle("big",(t==="super"||t==="zsup")&&s)})}function vb(){if(!br)return;let i="arcade";try{i=Qh().get("pad")||localStorage.getItem("gpSkin")||"arcade"}catch{}let e=kg(i),t=document.getElementById("gpSkin");t&&t.addEventListener("pointerdown",x=>{x.stopPropagation(),x.preventDefault(),e=kg(_r[(e+1)%_r.length][0])}),ol(),document.body.classList.add("touchui"),document.getElementById("help").style.display="none";let n=document.getElementById("landBtn");n&&n.addEventListener("pointerdown",x=>{x.preventDefault(),x.stopPropagation(),J.unlock();let p=!ml()&&innerHeight>innerWidth;Af=p;try{localStorage.setItem("tq_land",p?"1":"0")}catch{}if(!p)try{screen.orientation.unlock()}catch{}ol(),setTimeout(ol,250)});let s=document.getElementById("stick"),r=s.firstElementChild,o=null,a=0,l=0;s.addEventListener("pointerdown",x=>{o=x.pointerId;let p=s.getBoundingClientRect();[a,l]=Lh(p.left+p.width/2,p.top+p.height/2),s.setPointerCapture(o),c(x),J.unlock()});let c=x=>{if(x.pointerId!==o)return;let[p,m]=Lh(x.clientX,x.clientY),v=vt((p-a)/55,-1,1),M=vt((m-l)/55,-1,1);Eo.x=Math.abs(v)>.25?v:0,Eo.y=Math.abs(M)>.25?-M:0,r.style.transform=`translate(${v*40}px,${M*40}px)`};s.addEventListener("pointermove",c);let h=x=>{x.pointerId===o&&(o=null,Eo.x=Eo.y=0,r.style.transform="")};s.addEventListener("pointerup",h),s.addEventListener("pointercancel",h),document.querySelectorAll("#btns [data-k]").forEach(x=>{let p=x.dataset.k;x.addEventListener("pointerdown",v=>{v.preventDefault(),v.stopPropagation(),x.setPointerCapture(v.pointerId),x.classList.add("on"),J.unlock(),p==="CHARGE"?wf=!0:Nf(p)});let m=()=>{x.classList.remove("on"),p==="CHARGE"?wf=!1:Df(p)};x.addEventListener("pointerup",m),x.addEventListener("pointercancel",m)});let d=document.getElementById("drawpad"),u=null,f=[];d.addEventListener("pointerdown",x=>{if(u!=null)return;u=x.pointerId;let[p,m]=Lh(x.clientX,x.clientY);f=[[p,m]],d.setPointerCapture(u),ai.length=0,ai.push({x:p,y:m,t:performance.now()}),J.unlock()}),d.addEventListener("pointermove",x=>{if(x.pointerId!==u)return;let[p,m]=Lh(x.clientX,x.clientY);f.push([p,m]),ai.push({x:p,y:m,t:performance.now()})});let g=x=>{if(x.pointerId===u&&(u=null,f.length>8)){let p=0,m=0;f.forEach(y=>{p+=y[0],m+=y[1]}),p/=f.length,m/=f.length;let v=0,M=0;for(let y=1;y<f.length;y++){let b=Math.atan2(f[y][1]-m,f[y][0]-p)-Math.atan2(f[y-1][1]-m,f[y-1][0]-p);for(;b>Math.PI;)b-=Math.PI*2;for(;b<-Math.PI;)b+=Math.PI*2;v+=b,M+=Math.hypot(f[y][0]-p,f[y][1]-m)}if(M/=f.length,gb(f)){f0=z.t;let y=$e[0];y&&z.phase==="fight"&&(y.intent.press.push("P"),y.intent.cmd={z:!0}),ai.forEach(b=>b.ok=!0);return}if(Math.abs(v)>Math.PI*1.6&&M>30){u0=z.t;let y=$e[0];y&&z.phase==="fight"&&(y.intent.press.push("P"),y.intent.cmd={circle:!0}),ai.forEach(b=>b.ok=!0)}}};d.addEventListener("pointerup",g),d.addEventListener("pointercancel",g)}var J={ctx:null,buf:{},loops:{},muted:!1,last:{},NAMES:["punch_l","punch_h","kick_l","kick_h","whoosh","block","blast","blast_hit","beam","boom","charge","powerup","vanish","dash","land","drum","gong","select"],async load(){try{let i=window.AudioContext||window.webkitAudioContext;this.ctx=new i,this.out=this.ctx.createGain(),this.out.gain.value=.8,this.out.connect(this.ctx.destination)}catch{return}await Promise.all(this.NAMES.map(async i=>{try{let t=await(await fetch(Ln(`3d/assets_audio/${i}.mp3`))).arrayBuffer();this.buf[i]=await new Promise((n,s)=>this.ctx.decodeAudioData(t,n,s))}catch{}})),this.bgm={menu:new Audio(Ln("3d/assets_audio/bgm_menu.mp3")),battle:new Audio(Ln("3d/assets_audio/bgm_battle.mp3"))};for(let i in this.bgm)this.bgm[i].loop=!0,this.bgm[i].volume=i==="menu"?.5:.42,this.bgm[i].preload="auto";try{this.muted=localStorage.getItem("tq_mute")==="1"}catch{}this.syncMute()},unlock(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume(),!this.unlocked&&this.bgm&&(this.unlocked=!0,this.music(z.phase==="menu"?"menu":"battle"))},music(i){if(this.bgm){this.cur=i;for(let e in this.bgm){let t=this.bgm[e];e===i&&!this.muted&&this.unlocked?t.paused&&(t.currentTime=0,t.play().catch(()=>{})):t.pause()}}},toggleMute(){this.muted=!this.muted;try{localStorage.setItem("tq_mute",this.muted?"1":"0")}catch{}this.syncMute(),this.muted||this.music(this.cur||"menu")},syncMute(){if(this.out&&(this.out.gain.value=this.muted?0:.8),this.muted&&this.bgm)for(let e in this.bgm)this.bgm[e].pause();let i=document.getElementById("mute");i&&(i.textContent=this.muted?"\u{1F507}":"\u{1F50A}")},play(i,e=1,t=1){let n=this.ctx,s=this.buf[i];if(!n||!s||this.muted)return null;let r=n.currentTime;if(this.last[i]&&r-this.last[i]<.03)return null;this.last[i]=r;let o=n.createBufferSource();o.buffer=s,o.playbackRate.value=t;let a=n.createGain();return a.gain.value=e,o.connect(a).connect(this.out),o.start(),{s:o,g:a}},loop(i,e,t=.5){if(this.loops[i]||!this.ctx||!this.buf[e])return;let n=this.ctx,s=n.createBufferSource();s.buffer=this.buf[e],s.loop=!0;let r=n.createGain();r.gain.setValueAtTime(.001,n.currentTime),r.gain.exponentialRampToValueAtTime(t,n.currentTime+.15),s.connect(r).connect(this.out),s.start(),this.loops[i]={s,g:r}},stopLoop(i){let e=this.loops[i];if(!e)return;let t=this.ctx.currentTime;e.g.gain.cancelScheduledValues(t),e.g.gain.setValueAtTime(e.g.gain.value,t),e.g.gain.exponentialRampToValueAtTime(.001,t+.2),e.s.stop(t+.25),delete this.loops[i]},boom(){this.play("boom")},beam(i){let e="beam"+Math.random();this.loop(e,"beam",.7),setTimeout(()=>this.stopLoop(e),i*1e3)},blast(){this.play("blast")}},Mt=i=>document.getElementById(i);function Os(i,e=900){let t=Mt("announce");t.textContent=i,t.classList.add("on"),clearTimeout(Os.t),Os.t=setTimeout(()=>t.classList.remove("on"),e)}function Tf(i){let e=Mt("cutin");Mt("cutimg").src=Ln(i.def.roar||i.def.bust),Mt("cuttxt").textContent=i.def.superName,e.style.setProperty("--glow",i.def.glow),e.classList.add("on"),clearTimeout(Tf.t),Tf.t=setTimeout(()=>e.classList.remove("on"),1e3)}var Zh=[{},{}],Jh=[null,null];function Ns(i,e,t,n,s){let r=Zh[i];r[e]!==s&&(r[e]=s,n==="className"?t.className=s:t.style[n]=s)}var Bg={3:"l3",2:"l2",1:"l1"};function lf(i){let e=Math.max(1,Math.ceil(i/Ao-1e-6));return{L:e,frac:i<=0?0:(i-(e-1)*Ao)/Ao}}function Mb(){for(let i of[0,1]){let e=Mt("team"+(i+1));e.innerHTML="";for(let t of $e){if(t.team!==i)continue;let n=document.createElement("div");n.className="tm",n.innerHTML='<i class="tf"></i><span class="tn"></span><div class="tw"><i></i></div>',n.querySelector(".tn").textContent=t.def.name,n.querySelector(".tf").style.backgroundImage=`url(${Ln(t.def.bust)})`,t.tmRow=n,e.appendChild(n)}}}function Sb(i){yb();for(let n of $e)["hit","knock","down"].includes(n.state)||(n.hpShow=Math.max(n.hp,n.hpShow-i*Ao*.5));let e=$e[0];if(!e)return;if([e,e.opp].forEach((n,s)=>{let r=s+1;Jh[s]!==n&&(Jh[s]=n,Zh[s]={},Mt("name"+r).textContent=n.def.name);let{L:o,frac:a}=lf(n.hp);Ns(s,"hp",Mt("hp"+r),"width",(a*100).toFixed(2)+"%"),Ns(s,"hpl",Mt("hp"+r),"className",Bg[o]),Ns(s,"well",Mt("hp"+r).parentElement,"className","hpwell under"+(o-1));let l=lf(n.hpShow);Ns(s,"hpb",Mt("hpb"+r),"width",(l.L>o?100:l.frac*100).toFixed(2)+"%"),Ns(s,"pips",Mt("pips"+r),"className","pips n"+(n.hp<=0?0:o)),Ns(s,"barc",Mt("bar"+r),"className","bar p"+r+(n.hp<Ao*.3?" low":""));let c=Mt("ki"+r).children;for(let u=0;u<3;u++){let f=vt((n.ki-u*100)/100,0,1);Ns(s,"ki"+u,c[u].firstElementChild,"width",(f*100).toFixed(1)+"%"),c[u].classList.toggle("full",f>=1)}let h=n.state==="ko"||n.faceMood==="hurt"||n.hp<Ao*.3?"injured":n.faceMood==="roar"||n.state==="charge"||n.state==="super"||n.state==="win"?"roar":"bust",d=n.def[h]||n.def.bust;Ns(s,"face",Mt("face"+r),"backgroundImage",`url(${Ln(d)})`),Mt("face"+r).classList.toggle("hurt",n.faceMood==="hurt"&&n.moodT>.5)}),$e.length>2)for(let n of $e){let s=n.tmRow;if(!s)continue;let{L:r,frac:o}=lf(n.hp),a=s.querySelector(".tw i");a.style.width=(o*100).toFixed(1)+"%",a.className=Bg[r],s.querySelector(".tw").className="tw under"+(r-1),s.classList.toggle("ko",n.state==="ko"),s.classList.toggle("tgt",n===e.opp),s.classList.toggle("me",n===e)}Mt("timer").textContent=Math.ceil(z.timer)}var bb=["#f3ecdc","#ff5a3a","#ffd34a","#ffcf5a"];function Ef(i,e,t,n){if(!i.isP1&&$e[0]&&i.team===$e[0].team)return;let s=i.isP1?1:2,r=Mt("combo"+s),o=i.combo;if(o.n<2&&!n){eu(i);return}let a=e?hl[e-1]:null;r.className="combo t"+e+(n?" end":""),r.querySelector(".num").textContent=o.n,r.querySelector(".unit").textContent="\u8FDE\u51FB",r.querySelector(".word").textContent=a&&e>=2?a.word:"",r.querySelector(".cdmg").textContent=n?`\u4F24\u5BB3 ${Math.round(o.dmg)}`:"";let l=r.querySelector(".ink"),c=Ln(`3d/assets_ui/ink_${vt(e||1,1,4)}.webp`);l.dataset.src!==c&&(l.src=c,l.dataset.src=c),r.style.opacity=1,r.classList.remove("pop"),r.offsetWidth,r.classList.add("pop"),t&&e>=2&&(r.classList.remove("burst"),r.offsetWidth,r.classList.add("burst")),clearTimeout(r._t),r._t=setTimeout(()=>{r.style.opacity=0},n?1300:2200)}function eu(i){let e=Mt("combo"+(i.isP1?1:2));e.style.opacity=0}function wb(i,e){let t=Mt("inkfx");t.querySelector("img").src=Ln(`3d/assets_ui/ink_${e>=4?4:3}.webp`),t.querySelector(".w").textContent=hl[e-1].word,t.style.setProperty("--c",bb[vt(e-1,0,3)]),t.classList.remove("on"),t.offsetWidth,t.classList.add("on")}var yr=Wt[ds.get("p1")]?ds.get("p1"):"duanyu",x0={"1v1":[1,1],"1v2":[1,2],"1v3":[1,3],"3v2":[3,2],"3v3":[3,3],"3v4":[3,4]},_0=x0[ds.get("mode")]?ds.get("mode"):"1v1",zh=[];function Tb(){return Object.keys(Wt).filter(i=>Fi[i]||Sr[i])}async function Eb(i){let e=[...new Set(i)].filter(t=>!Fi[t]&&!Kh[t]&&!Wt[t].sprite2d);if(!(!e.length||ds.has("sprite"))){Mt("loading").textContent="\u4EBA\u7269\u8F7D\u5165\u4E2D\u2026",Os("\u4EBA \u7269 \u8F7D \u5165 \u4E2D",4e3),await l0(e);for(let t of e)Fi[t]&&c0(Wt[t],t)}}function zg(i,e){let t=Object.keys(Wt).filter(r=>!Kh[r]||Fi[r]||Sr[r]),n=[],s=t.filter(r=>!e.includes(r)).sort(()=>Math.random()-.5);for(let r=0;r<i;r++)n.push(s.length?s.shift():t[Math.floor(Math.random()*t.length)]);return n}async function Fs(){if(!(!M0||Fs.busy)){Fs.busy=!0;try{await Ab()}finally{Fs.busy=!1}}}async function Ab(){J.unlock(),J.play("select"),J.music("battle"),Mt("menu").style.display="none",Mt("result").style.display="none",Mt("hud").style.display="block",document.body.classList.add("playing");let[i,e]=x0[_0],t=zg(i-1,[yr]),n=zg(e,[yr,...t]);i===1&&e===1&&(n[0]=yr==="duanyu"?"qiaofeng":yr==="qiaofeng"?"duanyu":n[0]);let s=[[yr,0],...t.map(o=>[o,0]),...n.map(o=>[o,1])];await Eb(s.map(o=>o[0]));for(let[o]of s)qh[o]&&Ag(qh[o]),o==="xuliang"&&Ag("quake");let r=Tb();s=s.map(([o,a])=>[r.includes(o)?o:r[Math.floor(Math.random()*r.length)],a]),zh.forEach(o=>{o.m3&&(o.m3.weapons||[]).forEach(a=>a.userData.trail&&(a.userData.trail.mesh.visible=!1)),o.active=!1,o.root.visible=!1,o.shadow.visible=!1,o.shield.visible=!1,o.bolts.visible=!1,eu(o)}),$e.length=0,s.forEach(([o,a],l)=>{let c=zh[l];c||(c=new fl(o,l===0,a),zh[l]=c,c.tex=Sr[o],c.attach3D()),c.active=!0,c.root.visible=!0,c.shadow.visible=!0,c.bolts.visible=!0,c.isP1=l===0,c.team=a,c._tgt=null,c.ai=null,(c.id!==o||!c.m3&&Fi[o])&&(c.id=o,c.def=Wt[o],c.tex=Sr[o],[c.auraBack,c.auraFront].forEach(u=>u.material.uniforms.uCol.value.set(...c.def.aura)),c.attach3D()),c.hp=c.hpShow=wo,c.ki=100,c.state="idle",c.act=null,c.vel.set(0,0,0),c.lean=0,c.spin=0,c.visible=!0,c.invul=0,c.recover=0,c.chainT=0,c.jolt=null,c.combo={n:0,dmg:0,t:0,tier:0},c.faceMood="normal";for(let u in c.cd)c.cd[u]=0;let h=s.filter(([,u],f)=>u===a&&f<l).length,d=a?e:i;c.pos.set(a?6:-6,0,(h-(d-1)/2)*3.2),c.setClip(c.def.use.idle),c.m3&&(c.m3.yaw=a?-Math.PI/2:Math.PI/2),c.intent={mx:0,mz:0,up:0,down:0,charge:0,press:[],cmd:{}},$e.push(c)}),document.body.classList.toggle("teams",$e.length>2),Mb(),Zh[0]={},Zh[1]={},Jh[0]=Jh[1]=null,Kn.splice(0).forEach(o=>o.kill()),Si.splice(0).forEach(o=>o.dispose()),Ro.forEach(o=>{o.alive=!0,o.mesh.scale.y=o.h,o.tex.repeat.y=1}),Bn.side.set(0,0,1),z.timer=Gg,z.timeScale=1,z.slowT=0,z.phase="intro",z.camOverride={t:0,dur:2.2,snap:!1,fn:o=>{let a=Xt(-1.2,0,o),l=Xt(22,13+$e.length,o);return{pos:H(Math.sin(a)*l,Xt(9,3.5,o),Math.cos(a)*l),look:H(0,1,0)}}},Bn.pos.set(Math.sin(-1.2)*22,9,Math.cos(-1.2)*22),setTimeout(()=>{Os($e.length>2?`${i} \u5BF9 ${e} \xB7 \u7FA4 \u6218`:"\u534E \u5C71 \u8BBA \u5251",900),J.play("drum")},300),setTimeout(()=>{Os("\u5F00 \u6253\uFF01",700),J.play("gong",.8),z.phase="fight"},1700)}function Rb(i,e){z.phase="ko",z.slowT=1.4,z.flash=.8,Ye(1.5),Xh(e.chest(),i.def.aura,5,1.2),J.play("gong"),Os("\u80DC \u8D1F \u5DF2 \u5206",1800),setTimeout(()=>{i.state="win",i.act=null,i.vel.set(0,0,0),i.setClip(i.def.use.win||i.def.use.idle),i.setMood("roar",9)},1600);let t=$e.length===2,n=i.team===$e[0].team;setTimeout(()=>y0(t?n?i.def.name+" \u80DC\uFF01":"\u60DC\u8D25\u2026 "+i.def.name+" \u80DC":n?"\u6211\u65B9\u80DC\uFF01":"\u6211\u65B9\u60DC\u8D25\u2026"),3600),$e.forEach(s=>{s.team===i.team&&s.state!=="ko"&&s!==i&&setTimeout(()=>{s.state="win",s.act=null,s.vel.set(0,0,0),s.setClip(s.def.use.win||s.def.use.idle)},1600)})}function y0(i){document.body.classList.remove("playing"),Mt("restxt").textContent=i,Mt("result").style.display="flex",z.phase="result",$e.forEach(e=>J.stopLoop("charge"+e.id))}function Cb(){z.phase="ko",Os("\u65F6 \u95F4 \u5230",1500),J.play("gong");let i=n=>{let s=$e.filter(r=>r.team===n);return s.reduce((r,o)=>r+o.hp,0)/(s.length*wo)},e=i(0),t=i(1);setTimeout(()=>y0(Math.abs(e-t)<.005?"\u5E73 \u5C40":e>t?"\u65F6\u95F4\u5230 \xB7 \u6211\u65B9\u80DC\uFF01":"\u65F6\u95F4\u5230 \xB7 \u60DC\u8D25\u2026"),2e3)}function Pb(){z.t+=zn,g0(),$e[0]&&z.phase==="fight"&&Je&&fb($e[0]);for(let i of $e)i.isP1||db(i);if(z.phase!=="fight"&&z.phase!=="ko"&&$e.forEach(i=>{i.intent.press=[]}),z.hitstop>0){z.hitstop--;return}if(z.freeze>0)z.freeze--,$e.forEach(i=>{i.state==="super"&&i.update(zn)});else{z.phase==="intro"&&$e.forEach(i=>{i.intent.mx=i.intent.up=i.intent.down=i.intent.charge=0,i.intent.press=[]}),$e.forEach(i=>i.update(i.frostT>0?(i.frostT-=zn,zn*.55):zn));for(let i=Kn.length-1;i>=0;i--)Kn[i].update(zn)||Kn.splice(i,1);for(let i=Si.length-1;i>=0;i--)Si[i].update(zn)||Si.splice(i,1);Hh.strength=Xt(Hh.strength,Si.length?.1:.16,.15),z.phase==="fight"&&(z.timer-=zn,z.timer<=0&&(z.timer=0,Cb()))}}function Ib(i){let e=ul.width,t=ul.height,n=e/jh();if(pn.clearRect(0,0,e,t),z.speedLines>.01){let r=vt(z.speedLines*2,0,.55);pn.strokeStyle=`rgba(255,255,255,${r})`,pn.lineWidth=2;let o=e/2,a=t/2,l=Math.hypot(e,t)/2;pn.beginPath();for(let c=0;c<70;c++){let h=Math.random()*Math.PI*2,d=l*T(.45,.8);pn.moveTo(o+Math.cos(h)*d,a+Math.sin(h)*d),pn.lineTo(o+Math.cos(h)*l,a+Math.sin(h)*l)}pn.stroke(),z.speedLines=Math.max(0,z.speedLines-i*1.6)}z.flash>.01&&(pn.fillStyle=`rgba(255,246,225,${Math.min(z.flash*.5,.2)})`,pn.fillRect(0,0,e,t),z.flash*=Math.pow(.85,i*60)),z.freeze>0&&(pn.fillStyle="rgba(0,0,30,.25)",pn.fillRect(0,0,e,t));let s=performance.now();for(;ai.length&&s-ai[0].t>600;)ai.shift();if(ai.length>1){pn.lineCap="round",pn.lineJoin="round";for(let r=1;r<ai.length;r++){let o=ai[r],a=ai[r-1],l=1-(s-o.t)/600;pn.strokeStyle=o.ok?`rgba(255,200,80,${l})`:`rgba(20,16,12,${l*.75})`,pn.lineWidth=(6+10*l)*n,pn.beginPath(),pn.moveTo(a.x*n,a.y*n),pn.lineTo(o.x*n,o.y*n),pn.stroke()}}}var cf=0,Hg=performance.now();function v0(i){requestAnimationFrame(v0);let e=Math.min(.1,(i-Hg)/1e3);if(Hg=i,$e.length){z.slowT>0?(z.slowT-=e,z.timeScale=.35*_g):z.timeScale=_g,cf+=e*z.timeScale;let t=0;for(;cf>=zn&&t<6;)cf-=zn,Pb(),t++;if(ab(e),vr){vr.position.copy(Be.position).add(H(0,6,0));{let s=$e[0],r=s.opp;vr.target.position.set((s.pos.x+r.pos.x)/2,1,(s.pos.z+r.pos.z)/2)}}Mg();let n=performance.now()/1e3;$e.forEach(s=>s.sync(e*z.timeScale,n)),z.freeze<=0&&z.hitstop<=0?(Je.update(e*z.timeScale),rn.update(e*z.timeScale),bg(e*z.timeScale)):bg(0),ob(e),z.phase!=="menu"&&Sb(e)}else Be.position.set(Math.sin(i/9e3)*30,8,Math.cos(i/9e3)*30),Be.lookAt(0,3,0),Mg();pl.render(),Ib(e)}var Sr={},M0=!1;async function Lb(){try{let i=await fetch(Ln("3d/clips3d.json"));if(!i.ok)return;let e=await i.json();for(let t in e)Wt[t]&&Object.assign(Wt[t].clips,e[t])}catch{}}async function Nb(){ol();{let i=document.querySelector(".cards");i.innerHTML="";let e={duanyu:"\u516D\u8272\u5251\u6C14 \xB7 \u7EDD\u62DB\u300C\u516D\u8109\u795E\u5251\u300D",qiaofeng:"\u91D1\u8272\u638C\u52B2 \xB7 \u7EDD\u62DB\u300C\u964D\u9F99\u5341\u516B\u638C\u300D"};for(let t of Object.keys(Wt)){let n=document.createElement("div");n.className="card"+(t===yr?" sel":""),n.dataset.c=t,n.innerHTML='<img alt=""><div></div><p></p>',n.querySelector("img").src=Ln(Wt[t].full),n.querySelector("div").textContent=Wt[t].name,n.querySelector("p").textContent=Wt[t].blurb||e[t]||"",i.appendChild(n)}}try{new FontFace("Brush",`url(${Ln("3d/assets_ui/brush.woff2")})`).load().then(e=>document.fonts.add(e)).catch(()=>{})}catch{}document.querySelectorAll(".hpf").forEach(i=>{i.src=Ln(i.dataset.src)}),document.querySelectorAll(".card").forEach(i=>i.addEventListener("click",()=>{document.querySelectorAll(".card").forEach(e=>e.classList.remove("sel")),i.classList.add("sel"),yr=i.dataset.c,Fs()})),document.querySelectorAll(".mode").forEach(i=>i.addEventListener("click",e=>{e.stopPropagation(),_0=i.dataset.m,J.unlock(),J.play("select"),document.querySelectorAll(".mode").forEach(t=>t.classList.toggle("sel",t===i))})),Mt("again").onclick=()=>Fs(),Mt("tomenu").onclick=()=>{document.body.classList.remove("playing"),Mt("result").style.display="none",Mt("hud").style.display="none",Mt("menu").style.display="flex",z.phase="menu",J.music("menu")},Mt("mute").addEventListener("pointerdown",i=>{i.stopPropagation(),J.unlock(),J.toggleMute()}),addEventListener("pointerdown",()=>J.unlock()),vb(),xb();try{await Lb(),ds.has("sprite")||await l0(["duanyu","qiaofeng"]);for(let t of["duanyu","qiaofeng"])c0(Wt[t],t)||VS(Wt[t],t);let i=[];i.push(J.load()),i.push(...await xS(()=>{}));for(let t of["duanyu","qiaofeng",...o0]){Sr[t]={};for(let n of Object.keys(Wt[t].clips))Wt[t].clips[n].m3||i.push(gr(rS(t,n)).then(s=>{Sr[t][n]=s}))}i.push(gr("video2d/game/data/fx/six-swords.webp").then(t=>{dl=t})),i.push(gr("video2d/game/data/fx/palm-dragon.webp").then(t=>{AS=t})),i.push(gr("3d/assets_fx/dragon.jpg").then(t=>{mf=t}).catch(()=>{})),i.push(gr("3d/assets_fx/swords6.jpg").then(t=>{gf=t}).catch(()=>{}));let e=0;i.forEach(t=>t.then(()=>{Mt("loading").textContent=`\u7D20\u6750\u52A0\u8F7D\u4E2D\u2026 ${++e}/${i.length}`})),await Promise.all(i),_S(),Je=new Vh(br?2500:4e3,!0),rn=new Vh(1200,!1,ks.tex["dust.webp"]),requestAnimationFrame(v0)}catch(i){Mt("loading").textContent="\u7D20\u6750\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5",console.error(i);return}$e.push(new fl("duanyu",!0),new fl("qiaofeng",!1)),zh.push(...$e),$e.forEach(i=>{i.tex=Sr[i.id],i.pos.set(i.isP1?-5:5,0,0),i.attach3D(),i.setClip(i.def.use.idle)}),M0=!0,Mt("loading").textContent="\u6309\u56DE\u8F66\u5F00\u6253\uFF0C\u6216\u70B9\u51FB\u4EBA\u7269\u5361\u7247",ds.has("autostart")&&Fs()}window.__game={spawnGhost:gn,game:z,fighters:$e,pressKey:Nf,releaseKey:Df,beams:Si,projs:Kn,startMatch:Fs,camera:Be,SFX:J,CHARS:Wt,hitEffect:h0,MOVES:r0,zHist:vi,zDone:m0};Nb();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
