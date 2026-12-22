var td=0,rl=1,nd=2;var Ur=1,ol=2,Ws=3,Fn=0,Xt=1,tn=2,$i=0,Xs=1,sa=2,al=3,cl=4,id=5;var ji=100,sd=101,rd=102,od=103,ad=104,cd=200,ld=201,ud=202,hd=203,ll=204,ul=205,dd=206,fd=207,pd=208,md=209,gd=210,bd=211,_d=212,yd=213,xd=214,Lo=0,No=1,Do=2,vs=3,Fo=4,Oo=5,Uo=6,Bo=7,ra=0,Md=1,vd=2,On=0,hl=1,dl=2,fl=3,pl=4,ml=5,gl=6,bl=7,qc="attached",wd="detached",_l=300,Ji=301,Ys=302,oa=303,aa=304,xi=1e3,un=1001,ws=1002,bt=1003,ca=1004;var Qi=1005;var St=1006,qs=1007;var dn=1008;var $t=1009,yl=1010,xl=1011,Ks=1012,la=1013,wn=1014,nn=1015,Sn=1016,ua=1017,ha=1018,es=1020,Ml=35902,vl=35899,wl=1021,Sl=1022,fn=1023,Jn=1026,ci=1027,da=1028,fa=1029,Ei=1030,pa=1031;var ma=1033,Br=33776,zr=33777,Hr=33778,Gr=33779,ga=35840,ba=35841,_a=35842,ya=35843,xa=36196,Ma=37492,va=37496,wa=37488,Sa=37489,Vr=37490,Ea=37491,Ta=37808,Aa=37809,Ra=37810,Ca=37811,Pa=37812,ka=37813,Ia=37814,La=37815,Na=37816,Da=37817,Fa=37818,Oa=37819,Ua=37820,Ba=37821,za=36492,Ha=36494,Ga=36495,Va=36283,Wa=36284,Wr=36285,Xa=36286;var Ui=2300,Bi=2301,Io=2302,Kc=2303,Zc=2400,$c=2401,jc=2402,Sd=2500;var El=0,Xr=1,Zs=2,Ed=3200;var Yr=0,Td=1,li="",gt="srgb",Vt="srgb-linear",Mr="linear",it="srgb";var _r=7680;var Tl=519,Ad=512,Rd=513,Cd=514,Al=515,Pd=516,kd=517,Rl=518,Cl=519,Pl=35044;var kl="300 es",hn=2e3,Ss=2001;function rm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function om(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Es(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Id(){let i=Es("canvas");return i.style.display="block",i}var mh={},Ts=null;function vr(...i){let e="THREE."+i.shift();Ts?Ts("log",e,...i):console.log(e,...i)}function Ld(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Te(...i){i=Ld(i);let e="THREE."+i.shift();if(Ts)Ts("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Le(...i){i=Ld(i);let e="THREE."+i.shift();if(Ts)Ts("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Oi(...i){let e=i.join(" ");e in mh||(mh[e]=!0,Te(...i))}function Nd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Dd={[Lo]:Lo,[Do]:Uo,[Fo]:Fo,[vs]:Oo,[No]:No,[Uo]:Do,[Bo]:Bo,[Oo]:vs},Rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gh=1234567,yr=Math.PI/180,zi=180/Math.PI;function Un(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function Il(i,e){return(i%e+e)%e}function am(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function cm(i,e,t){return i!==e?(t-i)/(e-i):0}function xr(i,e,t){return(1-t)*i+t*e}function lm(i,e,t,n){return xr(i,e,1-Math.exp(-t*n))}function um(i,e=1){return e-Math.abs(Il(i,e*2)-e)}function hm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function dm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function fm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function pm(i,e){return i+Math.random()*(e-i)}function mm(i){return i*(.5-Math.random())}function gm(i){i!==void 0&&(gh=i);let e=gh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bm(i){return i*yr}function _m(i){return i*zi}function ym(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function xm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ll(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*d,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*d,a*l);break;case"ZXZ":i.set(c*d,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ya(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nl(i,e){if(e.constructor===Float32Array)return i;let t=Ya(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Dl(i,e){if(e.constructor===Float32Array)return i;let t=Ya(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Qe={DEG2RAD:yr,RAD2DEG:zi,generateUUID:Un,clamp:We,euclideanModulo:Il,mapLinear:am,inverseLerp:cm,lerp:xr,damp:lm,pingpong:um,smoothstep:hm,smootherstep:dm,randInt:fm,randFloat:pm,randFloatSpread:mm,seededRandom:gm,degToRad:bm,radToDeg:_m,isPowerOfTwo:ym,ceilPowerOfTwo:xm,floorPowerOfTwo:Ll,setQuaternionFromProperEuler:Mm,normalize:Dl,denormalize:Nl},Ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],g=r[o+2],y=r[o+3];if(d!==y||c!==h||l!==f||u!==g){let m=c*h+l*f+u*g+d*y;m<0&&(h=-h,f=-f,g=-g,y=-y,m=-m);let p=1-a;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);p=Math.sin(p*_)/S,a=Math.sin(a*_)/S,c=c*p+h*a,l=l*p+f*a,u=u*p+g*a,d=d*p+y*a}else{c=c*p+h*a,l=l*p+f*a,u=u*p+g*a,d=d*p+y*a;let _=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=_,l*=_,u*=_,d*=_}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-a*f,e[t+2]=l*g+u*f+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),h=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wc.copy(this).projectOnVector(e),this.sub(wc)}reflect(e){return this.sub(wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wc=new O,bh=new Qt,Ne=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],y=s[0],m=s[3],p=s[6],_=s[1],S=s[4],x=s[7],T=s[2],E=s[5],b=s[8];return r[0]=o*y+a*_+c*T,r[3]=o*m+a*S+c*E,r[6]=o*p+a*x+c*b,r[1]=l*y+u*_+d*T,r[4]=l*m+u*S+d*E,r[7]=l*p+u*x+d*b,r[2]=h*y+f*_+g*T,r[5]=h*m+f*S+g*E,r[8]=h*p+f*x+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*r,f=l*r-o*c,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*l-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=h*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new Ne,_h=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vm(){let i={enabled:!0,workingColorSpace:Vt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===it&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===it&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?Mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vt]:{primaries:e,whitePoint:n,transfer:Mr,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:it,toXYZ:_h,fromXYZ:yh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),i}var Ge=vm();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{as===void 0&&(as=Es("canvas")),as.width=e.width,as.height=e.height;let s=as.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=as}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Es("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wm=0,As=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ec(s[o].image)):r.push(Ec(s[o]))}else r=Ec(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}var Sm=0,Tc=new O,It=class i extends Rn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=un,s=un,r=St,o=dn,a=fn,c=$t,l=i.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Un(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Te(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Te(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xi:e.x=e.x-Math.floor(e.x);break;case un:e.x=e.x<0?0:1;break;case ws:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xi:e.y=e.y-Math.floor(e.y);break;case un:e.y=e.y<0?0:1;break;case ws:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=_l;It.DEFAULT_ANISOTROPY=1;var nt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,x=(f+1)/2,T=(p+1)/2,E=(u+h)/4,b=(d+y)/4,v=(g+m)/4;return S>x&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=b/n):x>T?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=v/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=b/r,s=v/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-y)/_,this.z=(h-u)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends Rn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new It({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new As(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wr=class extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends It{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ue=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,d,h,f,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,d,h,f,g,y,m)}set(e,t,n,s,r,o,a,c,l,u,d,h,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),o=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,y=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-y*l,t[9]=-a*c,t[2]=y-h*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,y=l*d;t[0]=h+y*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=y+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,y=l*d;t[0]=h-y*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=y-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,y=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+y,t[1]=c*d,t[5]=y*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=y-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-y*d}else if(e.order==="XZY"){let h=o*c,f=o*l,g=a*c,y=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+y,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Em,e,Tm)}lookAt(e,t,n){let s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),fi.crossVectors(n,jt),fi.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),fi.crossVectors(n,jt)),fi.normalize(),oo.crossVectors(jt,fi),s[0]=fi.x,s[4]=oo.x,s[8]=jt.x,s[1]=fi.y,s[5]=oo.y,s[9]=jt.y,s[2]=fi.z,s[6]=oo.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],y=n[6],m=n[10],p=n[14],_=n[3],S=n[7],x=n[11],T=n[15],E=s[0],b=s[4],v=s[8],I=s[12],C=s[1],D=s[5],U=s[9],X=s[13],k=s[2],Y=s[6],Z=s[10],q=s[14],ie=s[3],R=s[7],F=s[11],N=s[15];return r[0]=o*E+a*C+c*k+l*ie,r[4]=o*b+a*D+c*Y+l*R,r[8]=o*v+a*U+c*Z+l*F,r[12]=o*I+a*X+c*q+l*N,r[1]=u*E+d*C+h*k+f*ie,r[5]=u*b+d*D+h*Y+f*R,r[9]=u*v+d*U+h*Z+f*F,r[13]=u*I+d*X+h*q+f*N,r[2]=g*E+y*C+m*k+p*ie,r[6]=g*b+y*D+m*Y+p*R,r[10]=g*v+y*U+m*Z+p*F,r[14]=g*I+y*X+m*q+p*N,r[3]=_*E+S*C+x*k+T*ie,r[7]=_*b+S*D+x*Y+T*R,r[11]=_*v+S*U+x*Z+T*F,r[15]=_*I+S*X+x*q+T*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15],_=c*f-l*h,S=a*f-l*d,x=a*h-c*d,T=o*f-l*u,E=o*h-c*u,b=o*d-a*u;return t*(y*_-m*S+p*x)-n*(g*_-m*T+p*E)+s*(g*S-y*T+p*b)-r*(g*x-y*E+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],_=t*a-n*o,S=t*c-s*o,x=t*l-r*o,T=n*c-s*a,E=n*l-r*a,b=s*l-r*c,v=u*y-d*g,I=u*m-h*g,C=u*p-f*g,D=d*m-h*y,U=d*p-f*y,X=h*p-f*m,k=_*X-S*U+x*D+T*C-E*I+b*v;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/k;return e[0]=(a*X-c*U+l*D)*Y,e[1]=(s*U-n*X-r*D)*Y,e[2]=(y*b-m*E+p*T)*Y,e[3]=(h*E-d*b-f*T)*Y,e[4]=(c*C-o*X-l*I)*Y,e[5]=(t*X-s*C+r*I)*Y,e[6]=(m*x-g*b-p*S)*Y,e[7]=(u*b-h*x+f*S)*Y,e[8]=(o*U-a*C+l*v)*Y,e[9]=(n*C-t*U-r*v)*Y,e[10]=(g*E-y*x+p*_)*Y,e[11]=(d*x-u*E-f*_)*Y,e[12]=(a*I-o*D-c*v)*Y,e[13]=(t*D-n*I+s*v)*Y,e[14]=(y*S-g*T-m*_)*Y,e[15]=(u*T-d*S+h*_)*Y,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,h=r*l,f=r*u,g=r*d,y=o*u,m=o*d,p=a*d,_=c*l,S=c*u,x=c*d,T=n.x,E=n.y,b=n.z;return s[0]=(1-(y+p))*T,s[1]=(f+x)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(h+p))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(g+S)*b,s[9]=(m-_)*b,s[10]=(1-(h+y))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=cs.set(s[0],s[1],s[2]).length(),a=cs.set(s[4],s[5],s[6]).length(),c=cs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),_n.copy(this);let l=1/o,u=1/a,d=1/c;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,t.setFromRotationMatrix(_n),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=hn,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(c)g=r/(o-r),y=o*r/(o-r);else if(a===hn)g=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Ss)g=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=hn,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(c)g=1/(o-r),y=o/(o-r);else if(a===hn)g=-2/(o-r),y=-(o+r)/(o-r);else if(a===Ss)g=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cs=new O,_n=new Ue,Em=new O(0,0,0),Tm=new O(1,1,1),fi=new O,oo=new O,jt=new O,xh=new Ue,Mh=new Qt,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Am=0,vh=new O,ls=new Qt,Xn=new Ue,ao=new O,lr=new O,Rm=new O,Cm=new Qt,wh=new O(1,0,0),Sh=new O(0,1,0),Eh=new O(0,0,1),Th={type:"added"},Pm={type:"removed"},us={type:"childadded",child:null},Ac={type:"childremoved",child:null},lt=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Cn,n=new Qt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ne}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(wh,e)}rotateY(e){return this.rotateOnAxis(Sh,e)}rotateZ(e){return this.rotateOnAxis(Eh,e)}translateOnAxis(e,t){return vh.copy(e).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wh,e)}translateY(e){return this.translateOnAxis(Sh,e)}translateZ(e){return this.translateOnAxis(Eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ao.copy(e):ao.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(lr,ao,this.up):Xn.lookAt(ao,lr,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(Xn),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Le("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Th),us.child=e,this.dispatchEvent(us),us.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pm),Ac.child=e,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Th),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,Rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Cm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};lt.DEFAULT_UP=new O(0,1,0);lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ct=class extends lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(km)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},co={h:0,s:0,l:0};function Rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ge.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ge.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ge.workingColorSpace){if(e=Il(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rc(o,r,e+1/3),this.g=Rc(o,r,e),this.b=Rc(o,r,e-1/3)}return Ge.colorSpaceToWorking(this,s),this}setStyle(e,t=gt){function n(r){r!==void 0&&parseFloat(r)<1&&Te("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Te("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Te("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=Fd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Te("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return Ge.workingToColorSpace(Bt.copy(this),e),Math.round(We(Bt.r*255,0,255))*65536+Math.round(We(Bt.g*255,0,255))*256+Math.round(We(Bt.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.workingToColorSpace(Bt.copy(this),t);let n=Bt.r,s=Bt.g,r=Bt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ge.workingColorSpace){return Ge.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=gt){Ge.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,s=Bt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(co);let n=xr(pi.h,co.h,t),s=xr(pi.s,co.s,t),r=xr(pi.l,co.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new Ee;Ee.NAMES=Fd;var Mi=class extends lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yn=new O,Yn=new O,Cc=new O,qn=new O,hs=new O,ds=new O,Ah=new O,Pc=new O,kc=new O,Ic=new O,Lc=new nt,Nc=new nt,Dc=new nt,yi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Yn.subVectors(n,t),Cc.subVectors(e,t);let o=yn.dot(yn),a=yn.dot(Yn),c=yn.dot(Cc),l=Yn.dot(Yn),u=Yn.dot(Cc),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Lc.setScalar(0),Nc.setScalar(0),Dc.setScalar(0),Lc.fromBufferAttribute(e,t),Nc.fromBufferAttribute(e,n),Dc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lc,r.x),o.addScaledVector(Nc,r.y),o.addScaledVector(Dc,r.z),o}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Yn.subVectors(e,t),yn.cross(Yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),yn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;hs.subVectors(s,n),ds.subVectors(r,n),Pc.subVectors(e,n);let c=hs.dot(Pc),l=ds.dot(Pc);if(c<=0&&l<=0)return t.copy(n);kc.subVectors(e,s);let u=hs.dot(kc),d=ds.dot(kc);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(hs,o);Ic.subVectors(e,r);let f=hs.dot(Ic),g=ds.dot(Ic);if(g>=0&&f<=g)return t.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(ds,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Ah.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Ah,a);let p=1/(m+y+h);return o=y*p,a=h*p,t.copy(n).addScaledVector(hs,o).addScaledVector(ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Mt=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,xn):xn.fromBufferAttribute(r,o),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ur),uo.subVectors(this.max,ur),fs.subVectors(e.a,ur),ps.subVectors(e.b,ur),ms.subVectors(e.c,ur),mi.subVectors(ps,fs),gi.subVectors(ms,ps),Li.subVectors(fs,ms);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Li.z,Li.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Li.z,0,-Li.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Li.y,Li.x,0];return!Fc(t,fs,ps,ms,uo)||(t=[1,0,0,0,1,0,0,0,1],!Fc(t,fs,ps,ms,uo))?!1:(ho.crossVectors(mi,gi),t=[ho.x,ho.y,ho.z],Fc(t,fs,ps,ms,uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kn=[new O,new O,new O,new O,new O,new O,new O,new O],xn=new O,lo=new Mt,fs=new O,ps=new O,ms=new O,mi=new O,gi=new O,Li=new O,ur=new O,uo=new O,ho=new O,Ni=new O;function Fc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ni.fromArray(i,r);let a=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),c=e.dot(Ni),l=t.dot(Ni),u=n.dot(Ni);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var yt=new O,fo=new Ce,Im=0,kt=class extends Rn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pl,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e!==void 0?Ya(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fo.fromBufferAttribute(this,t),fo.applyMatrix3(e),this.setXY(t,fo.x,fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix3(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyMatrix4(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.applyNormalMatrix(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yt.fromBufferAttribute(this,t),yt.transformDirection(e),this.setXYZ(t,yt.x,yt.y,yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dl(e,this.array)}};var Er=class extends kt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends kt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends kt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lm=new Mt,hr=new O,Oc=new O,Kt=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);let t=hr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(Oc)),this.expandByPoint(hr.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nm=0,cn=new Ue,Uc=new lt,gs=new O,Jt=new Mt,dr=new Mt,Pt=new O,dt=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rm(e)?Tr:Er)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Uc.lookAt(e),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Pt.addVectors(Jt.min,dr.min),Jt.expandByPoint(Pt),Pt.addVectors(Jt.max,dr.max),Jt.expandByPoint(Pt)):(Jt.expandByPoint(dr.min),Jt.expandByPoint(dr.max))}Jt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Pt.fromBufferAttribute(a,l),c&&(gs.fromBufferAttribute(e,l),Pt.add(gs)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new kt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new O,c[I]=new O;let u=new O,d=new O,h=new O,f=new Ce,g=new Ce,y=new Ce,m=new O,p=new O;function _(I,C,D){l[I]=l[C]=l[D]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),y.fromBufferAttribute(r,D),d.sub(u),h.sub(u),g.sub(f),y.sub(f);let U=1/(g.x*y.y-y.x*g.y);isFinite(U)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(U),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(U),a[I].add(m),a[C].add(m),a[D].add(m),c[I].add(p),c[C].add(p),c[D].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,C=S.length;I<C;++I){let D=S[I],U=D.start,X=D.count;for(let k=U,Y=U+X;k<Y;k+=3)_(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let x=new O,T=new O,E=new O,b=new O;function v(I){E.fromBufferAttribute(s,I),b.copy(E);let C=a[I];x.copy(C),x.sub(E.multiplyScalar(E.dot(C))).normalize(),T.crossVectors(b,C);let U=T.dot(c[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,U)}for(let I=0,C=n.count;I<C;++I)l[I]&&v(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new kt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,d=new O;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*u;for(let p=0;p<u;p++)h[g++]=l[f++]}return new kt(h,u,d)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pl,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Rh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Rh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Un()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gt=new O,Ps=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ya(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nl(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dl(e,this.data.array)}},Bc=new O,Dm=new O,Fm=new Ne,ln=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bc.subVectors(n,t).cross(Dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fm.getNormalMatrix(e),s=this.coplanarPoint(Bc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Om=0,Dt=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=Xs,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=ul,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Te(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Te(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zn=new O,zc=new O,po=new O,mo=new O,Hi=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zc.copy(e).add(t).multiplyScalar(.5),po.copy(t).sub(e).normalize(),mo.copy(this.origin).sub(zc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(po),a=mo.dot(this.direction),c=-mo.dot(po),l=mo.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*c-a,h=o*a-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let y=1/u;d*=y,h*=y,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zc).addScaledVector(po,h),f}intersectSphere(e,t){if(e.radius<0)return null;Zn.subVectors(e.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,g=t.x-o.x,y=t.y-o.y,m=t.z-o.z,p=n.x-o.x,_=n.y-o.y,S=n.z-o.z,x=Math.abs(c),T=Math.abs(l),E=Math.abs(u),b,v,I,C,D,U,X,k,Y,Z,q,ie;if(x>=T&&x>=E?(I=c,U=d,Y=g,ie=p,c>=0?(b=l,v=u,C=h,D=f,X=y,k=m,Z=_,q=S):(b=u,v=l,C=f,D=h,X=m,k=y,Z=S,q=_)):T>=E?(I=l,U=h,Y=y,ie=_,l>=0?(b=u,v=c,C=f,D=d,X=m,k=g,Z=S,q=p):(b=c,v=u,C=d,D=f,X=g,k=m,Z=p,q=S)):(I=u,U=f,Y=m,ie=S,u>=0?(b=c,v=l,C=d,D=h,X=g,k=y,Z=p,q=_):(b=l,v=c,C=h,D=d,X=y,k=g,Z=_,q=p)),I===0)return null;let R=b/I,F=v/I,N=1/I,j=C-R*U,te=D-F*U,z=X-R*Y,ne=k-F*Y,ae=Z-R*ie,xe=q-F*ie,ce=ae*ne-xe*z,Pe=j*xe-te*ae,Je=z*te-ne*j;if(s){if(ce<0||Pe<0||Je<0)return null}else if((ce<0||Pe<0||Je<0)&&(ce>0||Pe>0||Je>0))return null;let ke=ce+Pe+Je;if(ke===0)return null;let Ze=N*(ce*U+Pe*Y+Je*ie);return(ke>0?Ze<0:Ze>0)?null:this.at(Ze/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class extends Dt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ch=new Ue,Di=new Hi,go=new Kt,Ph=new O,bo=new O,_o=new O,yo=new O,Hc=new O,xo=new O,kh=new O,Mo=new O,Fe=class extends lt{constructor(e=new dt,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Hc.fromBufferAttribute(d,e),o?xo.addScaledVector(Hc,u):xo.addScaledVector(Hc.sub(t),u))}t.add(xo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(go.containsPoint(Di.origin)===!1&&(Di.intersectSphere(go,Ph)===null||Di.origin.distanceToSquared(Ph)>(e.far-e.near)**2))&&(Ch.copy(r).invert(),Di.copy(e.ray).applyMatrix4(Ch),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,T=S;x<T;x+=3){let E=a.getX(x),b=a.getX(x+1),v=a.getX(x+2);s=vo(this,p,e,n,l,u,d,E,b,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=a.getX(m),S=a.getX(m+1),x=a.getX(m+2);s=vo(this,o,e,n,l,u,d,_,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,T=S;x<T;x+=3){let E=x,b=x+1,v=x+2;s=vo(this,p,e,n,l,u,d,E,b,v),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let _=m,S=m+1,x=m+2;s=vo(this,o,e,n,l,u,d,_,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Um(i,e,t,n,s,r,o,a){let c;if(e.side===Xt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Fn,a),c===null)return null;Mo.copy(a),Mo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Mo);return l<t.near||l>t.far?null:{distance:l,point:Mo.clone(),object:i}}function vo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,bo),i.getVertexPosition(c,_o),i.getVertexPosition(l,yo);let u=Um(i,e,t,n,bo,_o,yo,kh);if(u){let d=new O;yi.getBarycoord(kh,bo,_o,yo,d),s&&(u.uv=yi.getInterpolatedAttribute(s,a,c,l,d,new Ce)),r&&(u.uv1=yi.getInterpolatedAttribute(r,a,c,l,d,new Ce)),o&&(u.normal=yi.getInterpolatedAttribute(o,a,c,l,d,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new O,materialIndex:0};yi.getNormal(bo,_o,yo,h.normal),u.face=h,u.barycoord=d}return u}var fr=new nt,Ih=new nt,Lh=new nt,Bm=new nt,Nh=new Ue,wo=new O,Gc=new Kt,Dh=new Ue,Vc=new Hi,Ar=class extends Fe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qc,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wo),this.boundingBox.expandByPoint(wo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,wo),this.boundingSphere.expandByPoint(wo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gc.copy(this.boundingSphere),Gc.applyMatrix4(s),e.ray.intersectsSphere(Gc)!==!1&&(Dh.copy(s).invert(),Vc.copy(e.ray).applyMatrix4(Dh),!(this.boundingBox!==null&&Vc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Te("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Ih.fromBufferAttribute(s.attributes.skinIndex,e),Lh.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(fr.copy(t),t.set(0,0,0,0)):(fr.set(t.x,t.y,t.z,1),t.set(0,0,0)),fr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Lh.getComponent(r);if(o!==0){let a=Ih.getComponent(r);Nh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Bm.copy(fr).applyMatrix4(Nh),o)}}return t.isVector4&&(t.w=fr.w),t.applyMatrix4(this.bindMatrixInverse)}},ks=class extends lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Is=class extends It{constructor(e=null,t=1,n=1,s,r,o,a,c,l=bt,u=bt,d,h){super(null,o,a,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fh=new Ue,zm=new Ue,Rr=class i{constructor(e=[],t=[]){this.uuid=Un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Te("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:zm;Fh.multiplyMatrices(a,t[r]),Fh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Is(t,e,e,fn,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Te("Skeleton: No bone found with UUID:",r),o=new ks),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Qn=class extends kt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new Ue,Oh=new Ue,So=[],Uh=new Mt,Hm=new Ue,pr=new Fe,mr=new Kt,Ls=class extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Uh.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Uh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),mr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),e.ray.intersectsSphere(mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bs),Oh.multiplyMatrices(n,bs),pr.matrixWorld=Oh,pr.raycast(e,So);for(let o=0,a=So.length;o<a;o++){let c=So[o];c.instanceId=r,c.object=this,t.push(c)}So.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(s*this.count),s,this.count,da,nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fi=new Kt,Gm=new Ce(.5,.5),Eo=new O,vi=class{constructor(e=new ln,t=new ln,n=new ln,s=new ln,r=new ln,o=new ln){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],y=r[9],m=r[10],p=r[11],_=r[12],S=r[13],x=r[14],T=r[15];if(s[0].setComponents(l-o,f-u,p-g,T-_).normalize(),s[1].setComponents(l+o,f+u,p+g,T+_).normalize(),s[2].setComponents(l+a,f+d,p+y,T+S).normalize(),s[3].setComponents(l-a,f-d,p-y,T-S).normalize(),n)s[4].setComponents(c,h,m,x).normalize(),s[5].setComponents(l-c,f-h,p-m,T-x).normalize();else if(s[4].setComponents(l-c,f-h,p-m,T-x).normalize(),t===hn)s[5].setComponents(l+c,f+h,p+m,T+x).normalize();else if(t===Ss)s[5].setComponents(c,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);let t=Gm.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Eo.x=s.normal.x>0?e.max.x:e.min.x,Eo.y=s.normal.y>0?e.max.y:e.min.y,Eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bh=new Ue,Vo=class i{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vi),n[s].setFromProjectionMatrix(Bh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Gi=class extends Dt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wo=new O,Xo=new O,zh=new Ue,gr=new Hi,To=new Kt,Wc=new O,Hh=new O,Vi=class extends lt{constructor(e=new dt,t=new Gi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wo.fromBufferAttribute(t,s-1),Xo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wo.distanceTo(Xo);e.setAttribute("lineDistance",new Xe(n,1))}else Te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(s),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;zh.copy(s).invert(),gr.copy(e.ray).applyMatrix4(zh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=l){let p=u.getX(y),_=u.getX(y+1),S=Ao(this,e,gr,c,p,_,y);S&&t.push(S)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(f),p=Ao(this,e,gr,c,y,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let y=f,m=g-1;y<m;y+=l){let p=Ao(this,e,gr,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Ao(this,e,gr,c,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ao(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Wo.fromBufferAttribute(a,s),Xo.fromBufferAttribute(a,r),t.distanceSqToSegment(Wo,Xo,Wc,Hh)>n)return;Wc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Wc);if(!(l<e.near||l>e.far))return{distance:l,point:Hh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Gh=new O,Vh=new O,Ns=class extends Vi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gh.fromBufferAttribute(t,s),Vh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gh.distanceTo(Vh);e.setAttribute("lineDistance",new Xe(n,1))}else Te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Cr=class extends Vi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wi=class extends Dt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wh=new Ue,Jc=new Hi,Ro=new Kt,Co=new O,Ds=class extends lt{constructor(e=new dt,t=new Wi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,e.ray.intersectsSphere(Ro)===!1)return;Wh.copy(s).invert(),Jc.copy(e.ray).applyMatrix4(Wh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=h,y=f;g<y;g++){let m=l.getX(g);Co.fromBufferAttribute(d,m),Xh(Co,m,c,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,y=f;g<y;g++)Co.fromBufferAttribute(d,g),Xh(Co,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xh(i,e,t,n,s,r,o){let a=Jc.distanceSqToPoint(i);if(a<t){let c=new O;Jc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Pr=class extends It{constructor(e=[],t=Ji,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ei=class extends It{constructor(e,t,n=wn,s,r,o,a=bt,c=bt,l,u=Jn,d=1){if(u!==Jn&&u!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},kr=class extends ei{constructor(e,t=wn,n=Ji,s,r,o=bt,a=bt,c,l=Jn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ir=class extends It{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ti=class i extends dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(d,2));function g(y,m,p,_,S,x,T,E,b,v,I){let C=x/b,D=T/v,U=x/2,X=T/2,k=E/2,Y=b+1,Z=v+1,q=0,ie=0,R=new O;for(let F=0;F<Z;F++){let N=F*D-X;for(let j=0;j<Y;j++){let te=j*C-U;R[y]=te*_,R[m]=N*S,R[p]=k,l.push(R.x,R.y,R.z),R[y]=0,R[m]=0,R[p]=E>0?1:-1,u.push(R.x,R.y,R.z),d.push(j/b),d.push(1-F/v),q+=1}}for(let F=0;F<v;F++)for(let N=0;N<b;N++){let j=h+N+Y*F,te=h+N+Y*(F+1),z=h+(N+1)+Y*(F+1),ne=h+(N+1)+Y*F;c.push(j,te,ne),c.push(te,z,ne),ie+=6}a.addGroup(f,ie,I),f+=ie,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fs=class i extends dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new O,u=new Ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Pn=class i extends dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,y=[],m=n/2,p=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(f,2));function _(){let x=new O,T=new O,E=0,b=(t-e)/n;for(let v=0;v<=r;v++){let I=[],C=v/r,D=C*(t-e)+e;for(let U=0;U<=s;U++){let X=U/s,k=X*c+a,Y=Math.sin(k),Z=Math.cos(k);T.x=D*Y,T.y=-C*n+m,T.z=D*Z,d.push(T.x,T.y,T.z),x.set(Y,b,Z).normalize(),h.push(x.x,x.y,x.z),f.push(X,1-C),I.push(g++)}y.push(I)}for(let v=0;v<s;v++)for(let I=0;I<r;I++){let C=y[I][v],D=y[I+1][v],U=y[I+1][v+1],X=y[I][v+1];(e>0||I!==0)&&(u.push(C,D,X),E+=3),(t>0||I!==r-1)&&(u.push(D,U,X),E+=3)}l.addGroup(p,E,0),p+=E}function S(x){let T=g,E=new Ce,b=new O,v=0,I=x===!0?e:t,C=x===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),g++;let D=g;for(let U=0;U<=s;U++){let k=U/s*c+a,Y=Math.cos(k),Z=Math.sin(k);b.x=I*Z,b.y=m*C,b.z=I*Y,d.push(b.x,b.y,b.z),h.push(0,C,0),E.x=Y*.5+.5,E.y=Z*.5*C+.5,f.push(E.x,E.y),g++}for(let U=0;U<s;U++){let X=T+U,k=D+U;x===!0?u.push(k,k+1,X):u.push(k+1,k,X),v+=3}l.addGroup(p,v,x===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Os=class i extends Pn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yo=class i extends dt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new O,x=new O,T=new O;for(let E=0;E<t.length;E+=3)f(t[E+0],S),f(t[E+1],x),f(t[E+2],T),c(S,x,T,_)}function c(_,S,x,T){let E=T+1,b=[];for(let v=0;v<=E;v++){b[v]=[];let I=_.clone().lerp(x,v/E),C=S.clone().lerp(x,v/E),D=E-v;for(let U=0;U<=D;U++)U===0&&v===E?b[v][U]=I:b[v][U]=I.clone().lerp(C,U/D)}for(let v=0;v<E;v++)for(let I=0;I<2*(E-v)-1;I++){let C=Math.floor(I/2);I%2===0?(h(b[v][C+1]),h(b[v+1][C]),h(b[v][C])):(h(b[v][C+1]),h(b[v+1][C+1]),h(b[v+1][C]))}}function l(_){let S=new O;for(let x=0;x<r.length;x+=3)S.x=r[x+0],S.y=r[x+1],S.z=r[x+2],S.normalize().multiplyScalar(_),r[x+0]=S.x,r[x+1]=S.y,r[x+2]=S.z}function u(){let _=new O;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let x=m(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;o.push(x,1-T)}g(),d()}function d(){for(let _=0;_<o.length;_+=6){let S=o[_+0],x=o[_+2],T=o[_+4],E=Math.max(S,x,T),b=Math.min(S,x,T);E>.9&&b<.1&&(S<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,S){let x=_*3;S.x=e[x+0],S.y=e[x+1],S.z=e[x+2]}function g(){let _=new O,S=new O,x=new O,T=new O,E=new Ce,b=new Ce,v=new Ce;for(let I=0,C=0;I<r.length;I+=9,C+=6){_.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),x.set(r[I+6],r[I+7],r[I+8]),E.set(o[C+0],o[C+1]),b.set(o[C+2],o[C+3]),v.set(o[C+4],o[C+5]),T.copy(_).add(S).add(x).divideScalar(3);let D=m(T);y(E,C+0,_,D),y(b,C+2,S,D),y(v,C+4,x,D)}}function y(_,S,x,T){T<0&&_.x===1&&(o[S]=_.x-1),x.x===0&&x.z===0&&(o[S]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ni=class i extends Yo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xi=class i extends dt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=We(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,d=new O,h=new Ce,f=new O,g=new O,y=new O,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(g)}for(let _=0;_<=t;_++){let S=n+_*u*s,x=Math.sin(S),T=Math.cos(S);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*x,d.y=e[E].y,d.z=e[E].x*T,o.push(d.x,d.y,d.z),h.x=_/t,h.y=E/(e.length-1),a.push(h.x,h.y);let b=c[3*E+0]*x,v=c[3*E+1],I=c[3*E+0]*T;l.push(b,v,I)}}for(let _=0;_<t;_++)for(let S=0;S<e.length-1;S++){let x=S+_*e.length,T=x,E=x+e.length,b=x+e.length+1,v=x+1;r.push(T,E,v),r.push(b,v,E)}this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Us=class i extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=e/a,h=t/c,f=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let _=p*h-o;for(let S=0;S<l;S++){let x=S*d-r;g.push(x,-_,0),y.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let S=_+l*p,x=_+l*(p+1),T=_+1+l*(p+1),E=_+1+l*p;f.push(S,x,E),f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Yi=class i extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new O,h=new O,f=[],g=[],y=[],m=[];for(let p=0;p<=n;p++){let _=[],S=p/n,x=o+S*a,T=e*Math.cos(x),E=Math.sqrt(e*e-T*T),b=0;p===0&&o===0?b=.5/t:p===n&&c===Math.PI&&(b=-.5/t);for(let v=0;v<=t;v++){let I=v/t,C=s+I*r;d.x=-E*Math.cos(C),d.y=T,d.z=E*Math.sin(C),g.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(I+b,1-S),_.push(l++)}u.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let S=u[p][_+1],x=u[p][_],T=u[p+1][_],E=u[p+1][_+1];(p!==0||o>0)&&f.push(S,x,E),(p!==n-1||c<Math.PI)&&f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bs=class i extends dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],d=[],h=new O,f=new O,g=new O;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let p=0;p<=s;p++){let _=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let p=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,S=(s+1)*(y-1)+m,x=(s+1)*y+m;c.push(p,_,x),c.push(_,S,x)}this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ts(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Yh(s))s.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Yh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=ts(i[t]);for(let s in n)e[s]=n[s]}return e}function Yh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ge.workingColorSpace}var Od={clone:ts,merge:zt},Wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends Dt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wm,this.fragmentShader=Xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=Vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qo=class extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qi=class extends Dt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yr,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wt=class extends qi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var vn=class extends Dt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yr,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ra,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ko=class extends Dt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zo=class extends Dt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _i(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function br(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Ym(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function qh(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function qm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var In=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends In{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $c:r=e,a=2*t-n;break;case jc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $c:o=e,c=2*n-t;break;case jc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,m=y*g,p=-h*m+2*h*y-h*g,_=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,S=(-1-f)*m+(1.5+f)*y+.5*g,x=f*m-f*y;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+_*o[l+T]+S*o[c+T]+x*o[d+T];return r}},jo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*u;return r}},Jo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qo=class extends In{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(s-t),y=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*y+o[c+m]*g;return r}let h=a*2,f=e-1;for(let g=0;g!==a;++g){let y=o[l+g],m=o[c+g],p=f*h+g*2,_=d[p],S=d[p+1],x=e*h+g*2,T=u[x],E=u[x+1],b=Zm(n,t,_,T,s);r[g]=Ud(b,y,S,E,m)}return r}};function Ud(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Km(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Zm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ud(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Km(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Zt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_i(t,this.TimeBufferType),this.values=_i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_i(e.times,Array),values:_i(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),br(e.settings)&&(n.settings={inTangents:_i(e.settings.inTangents,Array),outTangents:_i(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ui:t=this.InterpolantFactoryMethodDiscrete;break;case Bi:t=this.InterpolantFactoryMethodLinear;break;case Io:t=this.InterpolantFactoryMethodSmooth;break;case Kc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Te("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ui;case this.InterpolantFactoryMethodLinear:return Bi;case this.InterpolantFactoryMethodSmooth:return Io;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;br(this.settings)&&(Kh(this.settings.inTangents,e),Kh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;br(this.settings)&&(Zh(this.settings.inTangents,e),Zh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Le("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Le("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Le("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Le("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&om(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){Le("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Io,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[h+g]||y!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,br(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Zt.prototype.ValueTypeName="";Zt.prototype.TimeBufferType=Float32Array;Zt.prototype.ValueBufferType=Float32Array;Zt.prototype.DefaultInterpolation=Bi;var ii=class extends Zt{constructor(e,t,n){super(e,t,n)}};ii.prototype.ValueTypeName="bool";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=Ui;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Lr=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};Lr.prototype.ValueTypeName="color";var si=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};si.prototype.ValueTypeName="number";var ea=class extends In{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Qt.slerpFlat(r,0,o,l-a,o,l,c);return r}},ri=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ea(this.times,this.values,this.getValueSize(),e)}};ri.prototype.ValueTypeName="quaternion";ri.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends Zt{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Ui;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};wi.prototype.ValueTypeName="vector";var Nr=class{constructor(e="",t=-1,n=[],s=Sd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Un(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(jm(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Zt.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Ym(c);c=qh(c,1,u),l=qh(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new si(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function $m(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return si;case"vector":case"vector2":case"vector3":case"vector4":return wi;case"color":return Lr;case"quaternion":return ri;case"bool":case"boolean":return ii;case"string":return oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function jm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$m(i.type);if(i.times===void 0){let n=[],s=[];qm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),br(i.settings)&&(t.settings={inTangents:_i(i.settings.inTangents,Float32Array),outTangents:_i(i.settings.outTangents,Float32Array)}),t}var An={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&($h(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!$h(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $h(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ta=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bd=new ta,Ln=class{constructor(e){this.manager=e!==void 0?e:Bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ln.DEFAULT_MATERIAL_NAME="__DEFAULT";var $n={},Qc=class extends Error{constructor(e,t){super(e),this.response=t}},zs=class extends Ln{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=An.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if($n[e]!==void 0){$n[e].push({onLoad:t,onProgress:n,onError:s});return}$n[e]=[],$n[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Te("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=$n[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,y=0,m=new ReadableStream({start(p){_();function _(){d.read().then(({done:S,value:x})=>{if(S)p.close();else{y+=x.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let E=0,b=u.length;E<b;E++){let v=u[E];v.onProgress&&v.onProgress(T)}p.enqueue(x),_()}},S=>{p.error(S)})}}});return new Response(m)}else throw new Qc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{An.add(`file:${e}`,l);let u=$n[e];delete $n[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=$n[e];if(u===void 0)throw this.manager.itemError(e),l;delete $n[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _s=new WeakMap,na=class extends Ln{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=An.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=_s.get(o);d===void 0&&(d=[],_s.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=Es("img");function c(){u(),t&&t(this);let d=_s.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}_s.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),An.remove(`image:${e}`);let h=_s.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}_s.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),An.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ki=class extends Ln{constructor(e){super(e)}load(e,t,n,s){let r=new It,o=new na(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Zi=class extends lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Si=class extends Zi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xc=new Ue,jh=new O,Jh=new O,Hs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=$t,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(jh),Jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ss||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Xc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Po=new O,ko=new Qt,Tn=new O,Dr=class extends lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Po,ko,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,ko,Tn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Po,ko,Tn),Tn.x===1&&Tn.y===1&&Tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,ko,Tn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bi=new O,Qh=new Ce,ed=new Ce,xt=class extends Dr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zi*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Qh,ed),t.subVectors(ed,Qh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},el=class extends Hs{constructor(){super(new xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=zi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Gs=class extends Zi{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new el}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tl=class extends Hs{constructor(){super(new xt(90,1,.5,500)),this.isPointLightShadow=!0}},Fr=class extends Zi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Nn=class extends Dr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nl=class extends Hs{constructor(){super(new Nn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dn=class extends Zi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(lt.DEFAULT_UP),this.updateMatrix(),this.target=new lt,this.shadow=new nl}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ai=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Yc=new WeakMap,Or=class extends Ln{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Te("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Te("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=An.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{Yc.has(o)===!0?(s&&s(Yc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return An.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Yc.set(c,l),An.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});An.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ys=-90,xs=1,Vs=class extends lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xt(ys,xs,e,t);s.layers=this.layers,this.add(s);let r=new xt(ys,xs,e,t);r.layers=this.layers,this.add(r);let o=new xt(ys,xs,e,t);o.layers=this.layers,this.add(o);let a=new xt(ys,xs,e,t);a.layers=this.layers,this.add(a);let c=new xt(ys,xs,e,t);c.layers=this.layers,this.add(c);let l=new xt(ys,xs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ia=class extends xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ol="\\[\\]\\.:\\/",Jm=new RegExp("["+Ol+"]","g"),Ul="[^"+Ol+"]",Qm="[^"+Ol.replace("\\.","")+"]",e0=/((?:WC+[\/:])*)/.source.replace("WC",Ul),t0=/(WCOD+)?/.source.replace("WCOD",Qm),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),s0=new RegExp("^"+e0+t0+n0+i0+"$"),r0=["material","materials","bones","map"],il=class{constructor(e,t,n){let s=n||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jm,"")}static parseTrackName(e){let t=s0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);r0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;Le("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=il;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $x=new Float32Array(1);var sl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Bl(i,e,t,n){let s=o0(n);switch(t){case wl:return i*e;case da:return i*e/s.components*s.byteLength;case fa:return i*e/s.components*s.byteLength;case Ei:return i*e*2/s.components*s.byteLength;case pa:return i*e*2/s.components*s.byteLength;case Sl:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case ma:return i*e*4/s.components*s.byteLength;case Br:case zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Hr:case Gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ba:case ya:return Math.max(i,16)*Math.max(e,8)/4;case ga:case _a:return Math.max(i,8)*Math.max(e,8)/2;case xa:case Ma:case wa:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case Vr:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ka:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ba:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case za:case Ha:case Ga:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Va:case Wa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wr:case Xa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function o0(i){switch(i){case $t:case yl:return{byteLength:1,components:1};case Ks:case xl:case Sn:return{byteLength:2,components:1};case ua:case ha:return{byteLength:2,components:4};case wn:case la:case nn:return{byteLength:4,components:1};case Ml:case vl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function f0(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,E0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O0=`#define PI 3.141592653589793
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
} // validated`,U0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eg=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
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
#endif`,hg=`uniform sampler2D dfgLUT;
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
}`,dg=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eb=`#ifdef USE_SKINNING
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
#endif`,tb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nb=`#ifdef USE_SKINNING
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
#endif`,ib=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ob=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ab=`#ifdef USE_TRANSMISSION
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
#endif`,cb=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,db=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pb=`uniform sampler2D t2D;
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
}`,mb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gb=`uniform float backgroundBlurriness;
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_b=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yb=`#include <common>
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
}`,xb=`#if DEPTH_PACKING == 3200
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
}`,Mb=`#define DISTANCE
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
}`,vb=`#define DISTANCE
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
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eb=`uniform float scale;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Rb=`uniform vec3 diffuse;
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
}`,Cb=`#define LAMBERT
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
}`,Pb=`#define LAMBERT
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
}`,kb=`#define MATCAP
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
}`,Ib=`#define MATCAP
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
}`,Lb=`#define NORMAL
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
}`,Nb=`#define NORMAL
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
}`,Db=`#define PHONG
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
}`,Fb=`#define PHONG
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
}`,Ob=`#define STANDARD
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
}`,Ub=`#define STANDARD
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
}`,Bb=`#define TOON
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
}`,zb=`#define TOON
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
}`,Hb=`uniform float size;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Vb=`#include <common>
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
}`,Wb=`uniform vec3 color;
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
}`,Xb=`uniform float rotation;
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
}`,Yb=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:b0,alphatest_fragment:_0,alphatest_pars_fragment:y0,aomap_fragment:x0,aomap_pars_fragment:M0,batching_pars_vertex:v0,batching_vertex:w0,begin_vertex:S0,beginnormal_vertex:E0,bsdfs:T0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:k0,clipping_planes_vertex:I0,color_fragment:L0,color_pars_fragment:N0,color_pars_vertex:D0,color_vertex:F0,common:O0,defaultnormal_vertex:U0,displacementmap_pars_vertex:B0,displacementmap_vertex:z0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:V0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:q0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:rg,envmap_vertex:Z0,fog_vertex:$0,fog_pars_vertex:j0,fog_fragment:J0,fog_pars_fragment:Q0,gradientmap_pars_fragment:eg,lightmap_pars_fragment:tg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:og,lights_toon_pars_fragment:ag,lights_phong_fragment:cg,lights_phong_pars_fragment:lg,lights_physical_fragment:ug,lights_physical_pars_fragment:hg,lights_fragment_begin:dg,lights_fragment_maps:fg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:_g,logdepthbuf_vertex:yg,map_fragment:xg,map_pars_fragment:Mg,map_particle_fragment:vg,map_particle_pars_fragment:wg,metalnessmap_fragment:Sg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:Tg,morphcolor_vertex:Ag,morphnormal_vertex:Rg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Pg,normal_fragment_begin:kg,normal_fragment_maps:Ig,normal_pars_fragment:Lg,normal_pars_vertex:Ng,normal_vertex:Dg,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Ug,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:zg,opaque_fragment:Hg,packing:Gg,premultiplied_alpha_fragment:Vg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:Yg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:Zg,shadowmap_pars_vertex:$g,shadowmap_vertex:jg,shadowmask_pars_fragment:Jg,skinbase_vertex:Qg,skinning_pars_vertex:eb,skinning_vertex:tb,skinnormal_vertex:nb,specularmap_fragment:ib,specularmap_pars_fragment:sb,tonemapping_fragment:rb,tonemapping_pars_fragment:ob,transmission_fragment:ab,transmission_pars_fragment:cb,uv_pars_fragment:lb,uv_pars_vertex:ub,uv_vertex:hb,worldpos_vertex:db,background_vert:fb,background_frag:pb,backgroundCube_vert:mb,backgroundCube_frag:gb,cube_vert:bb,cube_frag:_b,depth_vert:yb,depth_frag:xb,distance_vert:Mb,distance_frag:vb,equirect_vert:wb,equirect_frag:Sb,linedashed_vert:Eb,linedashed_frag:Tb,meshbasic_vert:Ab,meshbasic_frag:Rb,meshlambert_vert:Cb,meshlambert_frag:Pb,meshmatcap_vert:kb,meshmatcap_frag:Ib,meshnormal_vert:Lb,meshnormal_frag:Nb,meshphong_vert:Db,meshphong_frag:Fb,meshphysical_vert:Ob,meshphysical_frag:Ub,meshtoon_vert:Bb,meshtoon_frag:zb,points_vert:Hb,points_frag:Gb,shadow_vert:Vb,shadow_frag:Wb,sprite_vert:Xb,sprite_frag:Yb},_e={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},zn={basic:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:zt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:zt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:zt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ee(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:zt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:zt([_e.points,_e.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:zt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:zt([_e.common,_e.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:zt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:zt([_e.sprite,_e.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:zt([_e.common,_e.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:zt([_e.lights,_e.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};zn.physical={uniforms:zt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var qa={r:0,b:0,g:0},qb=new Ue,lf=new Ne;lf.set(-1,0,0,0,1,0,0,0,1);function Kb(i,e,t,n,s,r){let o=new Ee(0),a=s===!0?0:1,c,l,u=null,d=0,h=null;function f(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){let x=_.backgroundBlurriness>0;S=e.get(S,x)}return S}function g(_){let S=!1,x=f(_);x===null?m(o,a):x&&x.isColor&&(m(x,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(_,S){let x=f(S);x&&x.isCubeTexture?(l===void 0&&(l=new Fe(new ti(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:ts(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,E,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qb.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lf),l.material.toneMapped=Ge.getTransfer(x.colorSpace)!==it,(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Fe(new Us(2,2),new kn({name:"BackgroundMaterial",uniforms:ts(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(x.colorSpace)!==it,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,S){_.getRGB(qa,Fl(i)),t.buffers.color.setClear(qa.r,qa.g,qa.b,S,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,S=1){o.set(_),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,m(o,a)},render:g,addToRenderList:y,dispose:p}}function Zb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(D,U,X,k,Y){let Z=!1,q=d(D,k,X,U);r!==q&&(r=q,l(r.object)),Z=f(D,k,X,Y),Z&&g(D,k,X,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,x(D,U,X,k),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function d(D,U,X,k){let Y=k.wireframe===!0,Z=n[U.id];Z===void 0&&(Z={},n[U.id]=Z);let q=D.isInstancedMesh===!0?D.id:0,ie=Z[q];ie===void 0&&(ie={},Z[q]=ie);let R=ie[X.id];R===void 0&&(R={},ie[X.id]=R);let F=R[Y];return F===void 0&&(F=h(c()),R[Y]=F),F}function h(D){let U=[],X=[],k=[];for(let Y=0;Y<t;Y++)U[Y]=0,X[Y]=0,k[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:X,attributeDivisors:k,object:D,attributes:{},index:null}}function f(D,U,X,k){let Y=r.attributes,Z=U.attributes,q=0,ie=X.getAttributes();for(let R in ie)if(ie[R].location>=0){let N=Y[R],j=Z[R];if(j===void 0&&(R==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),R==="instanceColor"&&D.instanceColor&&(j=D.instanceColor)),N===void 0||N.attribute!==j||j&&N.data!==j.data)return!0;q++}return r.attributesNum!==q||r.index!==k}function g(D,U,X,k){let Y={},Z=U.attributes,q=0,ie=X.getAttributes();for(let R in ie)if(ie[R].location>=0){let N=Z[R];N===void 0&&(R==="instanceMatrix"&&D.instanceMatrix&&(N=D.instanceMatrix),R==="instanceColor"&&D.instanceColor&&(N=D.instanceColor));let j={};j.attribute=N,N&&N.data&&(j.data=N.data),Y[R]=j,q++}r.attributes=Y,r.attributesNum=q,r.index=k}function y(){let D=r.newAttributes;for(let U=0,X=D.length;U<X;U++)D[U]=0}function m(D){p(D,0)}function p(D,U){let X=r.newAttributes,k=r.enabledAttributes,Y=r.attributeDivisors;X[D]=1,k[D]===0&&(i.enableVertexAttribArray(D),k[D]=1),Y[D]!==U&&(i.vertexAttribDivisor(D,U),Y[D]=U)}function _(){let D=r.newAttributes,U=r.enabledAttributes;for(let X=0,k=U.length;X<k;X++)U[X]!==D[X]&&(i.disableVertexAttribArray(X),U[X]=0)}function S(D,U,X,k,Y,Z,q){q===!0?i.vertexAttribIPointer(D,U,X,Y,Z):i.vertexAttribPointer(D,U,X,k,Y,Z)}function x(D,U,X,k){y();let Y=k.attributes,Z=X.getAttributes(),q=U.defaultAttributeValues;for(let ie in Z){let R=Z[ie];if(R.location>=0){let F=Y[ie];if(F===void 0&&(ie==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),ie==="instanceColor"&&D.instanceColor&&(F=D.instanceColor)),F!==void 0){let N=F.normalized,j=F.itemSize,te=e.get(F);if(te===void 0)continue;let z=te.buffer,ne=te.type,ae=te.bytesPerElement,xe=ne===i.INT||ne===i.UNSIGNED_INT||F.gpuType===la;if(F.isInterleavedBufferAttribute){let ce=F.data,Pe=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Je=F.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let ke=0;ke<R.locationSize;ke++)p(R.location+ke,ce.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ke=0;ke<R.locationSize;ke++)m(R.location+ke);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ke=0;ke<R.locationSize;ke++)S(R.location+ke,j/R.locationSize,ne,N,Pe*ae,(Je+j/R.locationSize*ke)*ae,xe)}else{if(F.isInstancedBufferAttribute){for(let ce=0;ce<R.locationSize;ce++)p(R.location+ce,F.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let ce=0;ce<R.locationSize;ce++)m(R.location+ce);i.bindBuffer(i.ARRAY_BUFFER,z);for(let ce=0;ce<R.locationSize;ce++)S(R.location+ce,j/R.locationSize,ne,N,j*ae,j/R.locationSize*ce*ae,xe)}}else if(q!==void 0){let N=q[ie];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(R.location,N);break;case 3:i.vertexAttrib3fv(R.location,N);break;case 4:i.vertexAttrib4fv(R.location,N);break;default:i.vertexAttrib1fv(R.location,N)}}}}_()}function T(){I();for(let D in n){let U=n[D];for(let X in U){let k=U[X];for(let Y in k){let Z=k[Y];for(let q in Z)u(Z[q].object),delete Z[q];delete k[Y]}}delete n[D]}}function E(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let X in U){let k=U[X];for(let Y in k){let Z=k[Y];for(let q in Z)u(Z[q].object),delete Z[q];delete k[Y]}}delete n[D.id]}function b(D){for(let U in n){let X=n[U];for(let k in X){let Y=X[k];if(Y[D.id]===void 0)continue;let Z=Y[D.id];for(let q in Z)u(Z[q].object),delete Z[q];delete Y[D.id]}}}function v(D){for(let U in n){let X=n[U],k=D.isInstancedMesh===!0?D.id:0,Y=X[k];if(Y!==void 0){for(let Z in Y){let q=Y[Z];for(let ie in q)u(q[ie].object),delete q[ie];delete Y[Z]}delete X[k],Object.keys(X).length===0&&delete n[U]}}}function I(){C(),o=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:b,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function $b(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function jb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==fn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let v=b===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==$t&&b!==nn&&!v&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Te("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:x,maxSamples:T,samples:E}}function Jb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ln,a=new Ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let _=r?0:n,S=_*4,x=p.clippingState||null;c.value=x,x=u(g,h,S,f);for(let T=0;T!==S;++T)x[T]=t[T];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let p=f+y*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,x=f;S!==y;++S,x+=4)o.copy(d[S]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var Zr=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:$i});r.uniforms.tEquirect.value=t;let o=new Fe(s,r),a=t.minFilter;return t.minFilter===dn&&(t.minFilter=St),new Vs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},zd=256,Qb=3,e1=20,uf=256,hf=16,t1=3,n1=new O,i1=new Ee,Za=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new Fe(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=n1}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(i1));let m=new Vs(n,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zd,Ll(e))}_fromTexture(e,t){e.mapping===Ji||e.mapping===Ys?this._setSize(e.image.length===0?zd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Hd(e,!1,!1),n=Math.log2(e)-Qb;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ji||e.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=s1(),this._integrationMaterial=r1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/hf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-t1)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(uf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=o1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Hd(i,e,t){return new Zr(i,{minFilter:dn,generateMipmaps:e,type:Sn,colorSpace:Vt,depthBuffer:t})}function $r(i,e,t){return new kn({name:i,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:Xt,blending:$i,depthTest:!1,depthWrite:!1})}function s1(){return $r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uf}u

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
	`)}function r1(){return $r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hf}},`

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
	`)}function o1(){return $r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e1}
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
	`)}function Gd(){return $r("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vd(){return $r("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function a1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===oa||f===aa)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new Zr(g.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",l),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===oa||f===aa,y=f===Ji||f===Ys;if(g||y){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Za(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return g&&_&&_.height>0||y&&_&&c(_)?(n===null&&(n=new Za(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===oa?h.mapping=Ji:f===aa&&(h.mapping=Ys),h}function c(h){let f=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function c1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Oi("WebGLRenderer: "+n+" extension not supported."),s}}}function l1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function d(g){let y=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let _=y!==null?y.array.length:m.array.length/3-1,S=m.count>=65535?Tr:Er,x=new S(Math.ceil(_/3)*6,1),T=x.array;if(y!==null){let b=y.array;p=y.version;for(let v=0,I=0;v<_;v+=3){let C=b[v+0],D=b[v+1],U=b[v+2];T[I++]=C,T[I++]=D,T[I++]=D,T[I++]=U,T[I++]=U,T[I++]=C}}else{p=m.version;for(let b=0,v=0;b<_;b+=3){let I=b+0,C=b+1,D=b+2;T[v++]=I,T[v++]=C,T[v++]=C,T[v++]=D,T[v++]=D,T[v++]=I}}x.version=p;let E=r.get(g);E&&e.remove(E),r.set(g,x)}function h(g){let y=r.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function u1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let y=0;for(let m=0;m<f;m++)y+=h[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function h1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Le("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function d1(i,e,t){let n=new WeakMap,s=new nt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let I=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let x=a.attributes.position.count*S,T=1;x>e.maxTextureSize&&(T=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*T*4*d),b=new wr(E,x,T,d);b.type=nn,b.needsUpdate=!0;let v=S*4;for(let C=0;C<d;C++){let D=m[C],U=p[C],X=_[C],k=x*T*4*C;for(let Y=0;Y<D.count;Y++){let Z=Y*v;f===!0&&(s.fromBufferAttribute(D,Y),E[k+Z+0]=s.x,E[k+Z+1]=s.y,E[k+Z+2]=s.z,E[k+Z+3]=0),g===!0&&(s.fromBufferAttribute(U,Y),E[k+Z+4]=s.x,E[k+Z+5]=s.y,E[k+Z+6]=s.z,E[k+Z+7]=0),y===!0&&(s.fromBufferAttribute(X,Y),E[k+Z+8]=s.x,E[k+Z+9]=s.y,E[k+Z+10]=s.z,E[k+Z+11]=X.itemSize===4?s.w:1)}}h={count:d,texture:b,size:new Ce(x,T)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function f1(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var p1={[hl]:"LINEAR_TONE_MAPPING",[dl]:"REINHARD_TONE_MAPPING",[fl]:"CINEON_TONE_MAPPING",[pl]:"ACES_FILMIC_TONE_MAPPING",[gl]:"AGX_TONE_MAPPING",[bl]:"NEUTRAL_TONE_MAPPING",[ml]:"CUSTOM_TONE_MAPPING"};function m1(i,e,t,n,s,r){let o=new en(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new dt;u.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xe([0,2,0,0,2,0],2));let d=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Fe(u,d),f=new Nn(-1,1,1,-1,0,1),g=null,y=null,m=!1,p,_=null,S=[],x=!1;this.setSize=function(T,E){o.setSize(T,E),a!==null&&a.setSize(T,E),c!==null&&c.setSize(T,E);for(let b=0;b<S.length;b++){let v=S[b];v.setSize&&v.setSize(T,E)}},this.setEffects=function(T){S=T,x=S.length>0&&S[0].isRenderPass===!0;let E=o.width,b=o.height;S.length>0&&a===null&&(a=new en(E,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),c=new en(E,b,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let v=s===!0&&S.some(I=>I.needsDepthTexture===!0);v!==(o.depthTexture!==null)&&(v===!0&&l===null&&(l=new ei(E,b),r===!0&&(l.format=ci,l.type=es)),o.dispose(),o.depthTexture=v?l:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v);for(let I=0;I<S.length;I++){let C=S[I];C.setSize&&C.setSize(E,b),v&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(T,E){if(m||T.toneMapping===On&&S.length===0)return!1;if(_=E,E!==null){let b=E.width,v=E.height;(o.width!==b||o.height!==v)&&this.setSize(b,v)}return x===!1&&T.setRenderTarget(o),p=T.toneMapping,T.toneMapping=On,!0},this.hasRenderPass=function(){return x},this.end=function(T,E){T.toneMapping=p,m=!0;let b=o,v=a;for(let I=0;I<S.length;I++){let C=S[I];C.enabled!==!1&&(C.render(T,v,b,E),C.needsSwap!==!1&&(b=v,v=v===a?c:a))}if(g!==T.outputColorSpace||y!==T.toneMapping){g=T.outputColorSpace,y=T.toneMapping,d.defines={},Ge.getTransfer(g)===it&&(d.defines.SRGB_TRANSFER="");let I=p1[y];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,T.setRenderTarget(_),T.render(h,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var df=new It,ff=new ei(1,1),pf=new kr(1),mf=new wr,gf=new Go,bf=new Pr,Wd=[],Xd=[],Yd=new Float32Array(16),qd=new Float32Array(9),Kd=new Float32Array(4);function js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wd[s];if(r===void 0&&(r=new Float32Array(s),Wd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $a(i,e){let t=Xd[e];t===void 0&&(t=new Int32Array(e),Xd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function g1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),Tt(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),Tt(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),Tt(t,e)}}function x1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Kd.set(n),i.uniformMatrix2fv(this.addr,!1,Kd),Tt(t,n)}}function M1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;qd.set(n),i.uniformMatrix3fv(this.addr,!1,qd),Tt(t,n)}}function v1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(Et(t,n))return;Yd.set(n),i.uniformMatrix4fv(this.addr,!1,Yd),Tt(t,n)}}function w1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),Tt(t,e)}}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),Tt(t,e)}}function T1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),Tt(t,e)}}function A1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),Tt(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),Tt(t,e)}}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),Tt(t,e)}}function ja(i){return i.version===0&&(i.compareFunction=Cl,i.needsUpdate=!0),i}function k1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ja(ff):r=df,t.setTexture2D(e||r,s)}function I1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gf,s)}function L1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ja(pf):r=bf,t.setTextureCube(e||r,s)}function N1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mf,s)}function D1(i){switch(i){case 5126:return g1;case 35664:return b1;case 35665:return _1;case 35666:return y1;case 35674:return x1;case 35675:return M1;case 35676:return v1;case 5124:case 35670:return w1;case 35667:case 35671:return S1;case 35668:case 35672:return E1;case 35669:case 35673:return T1;case 5125:return A1;case 36294:return R1;case 36295:return C1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return N1}}function F1(i,e){i.uniform1fv(this.addr,e)}function O1(i,e){let t=js(e,this.size,2);i.uniform2fv(this.addr,t)}function U1(i,e){let t=js(e,this.size,3);i.uniform3fv(this.addr,t)}function B1(i,e){let t=js(e,this.size,4);i.uniform4fv(this.addr,t)}function z1(i,e){let t=js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function H1(i,e){let t=js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function G1(i,e){let t=js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function V1(i,e){i.uniform1iv(this.addr,e)}function W1(i,e){i.uniform2iv(this.addr,e)}function X1(i,e){i.uniform3iv(this.addr,e)}function Y1(i,e){i.uniform4iv(this.addr,e)}function q1(i,e){i.uniform1uiv(this.addr,e)}function K1(i,e){i.uniform2uiv(this.addr,e)}function Z1(i,e){i.uniform3uiv(this.addr,e)}function $1(i,e){i.uniform4uiv(this.addr,e)}function j1(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ja(ff):o=df;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function J1(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gf,r[o])}function Q1(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ja(pf):o=bf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function e_(i,e,t){let n=this.cache,s=e.length,r=$a(t,s);Et(n,r)||(i.uniform1iv(this.addr,r),Tt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mf,r[o])}function t_(i){switch(i){case 5126:return F1;case 35664:return O1;case 35665:return U1;case 35666:return B1;case 35674:return z1;case 35675:return H1;case 35676:return G1;case 5124:case 35670:return V1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return Y1;case 5125:return q1;case 36294:return K1;case 36295:return Z1;case 36296:return $1;case 35678:case 36198:case 36298:case 36306:case 35682:return j1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return Q1;case 36289:case 36303:case 36311:case 36292:return e_}}var Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=D1(t.type)}},Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t_(t.type)}},Wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},zl=/(\w+)(\])?(\[|\.)?/g;function Zd(i,e){i.seq.push(e),i.map[e.id]=e}function n_(i,e,t){let n=i.name,s=n.length;for(zl.lastIndex=0;;){let r=zl.exec(n),o=zl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zd(t,l===void 0?new Gl(a,i,e):new Vl(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Wl(a),Zd(t,d)),t=d}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);n_(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function $d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var i_=37297,s_=0;function r_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var jd=new Ne;function o_(i){Ge._getMatrix(jd,Ge.workingColorSpace,i);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(Ge.getTransfer(i)){case Mr:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+r_(i.getShaderSource(e),a)}else return r}function a_(i,e){let t=o_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var c_={[hl]:"Linear",[dl]:"Reinhard",[fl]:"Cineon",[pl]:"ACESFilmic",[gl]:"AgX",[bl]:"Neutral",[ml]:"Custom"};function l_(i,e){let t=c_[e];return t===void 0?(Te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ka=new O;function u_(){Ge.getLuminanceCoefficients(Ka);let i=Ka.x.toFixed(4),e=Ka.y.toFixed(4),t=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function d_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function f_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Kr(i){return i!==""}function Qd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ef(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(i){return i.replace(p_,m_)}function m_(i,e){let t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xl(t)}var g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tf(i){return i.replace(g_,b_)}function b_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var __={[Ur]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function y_(i){return __[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var x_={[Ys]:"ENVMAP_MODE_REFRACTION"};function M_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var v_={[ra]:"ENVMAP_BLENDING_MULTIPLY",[Md]:"ENVMAP_BLENDING_MIX",[vd]:"ENVMAP_BLENDING_ADD"};function w_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":v_[i.combine]||"ENVMAP_BLENDING_NONE"}function S_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=y_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=M_(t),d=w_(t),h=h_(t),f=d_(r),g=s.createProgram(),y,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Kr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Kr).join(`
`),m.length>0&&(m+=`
`)):(y=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),m=[nf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?He.tonemapping_pars_fragment:"",t.toneMapping!==On?l_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,a_("linearToOutputTexel",t.outputColorSpace),u_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Kr).join(`
`)),o=Xl(o),o=Qd(o,t),o=ef(o,t),a=Xl(a),a=Qd(a,t),a=ef(a,t),o=tf(o),a=tf(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=p+y+o,S=p+m+a,x=$d(s,s.VERTEX_SHADER,_),T=$d(s,s.FRAGMENT_SHADER,S);s.attachShader(g,x),s.attachShader(g,T),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(x)||"",X=s.getShaderInfoLog(T)||"",k=D.trim(),Y=U.trim(),Z=X.trim(),q=!0,ie=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,T);else{let R=Jd(s,x,"vertex"),F=Jd(s,T,"fragment");Le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+R+`
`+F)}else k!==""?Te("WebGLProgram: Program Info Log:",k):(Y===""||Z==="")&&(ie=!1);ie&&(C.diagnostics={runnable:q,programLog:k,vertexShader:{log:Y,prefix:y},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(x),s.deleteShader(T),b=new $s(s,g),v=f_(s,g)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,i_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=T,this}var E_=0,Yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ql(e),t.set(e,n)),n}},ql=class{constructor(e){this.id=E_++,this.code=e,this.usedTimes=0}};function T_(i){return i===Ei||i===Vr||i===Wr}function A_(i,e,t,n,s,r){let o=new Sr,a=new Yl,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,v,I,C,D,U){let X=C.fog,k=D.geometry,Y=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?C.environment:null,Z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,q=e.get(b.envMap||Y,Z),ie=h[b.type],R=n.precision;b.precision!==null&&(R=n.getMaxPrecision(b.precision),R!==b.precision&&Te("WebGLProgram.getParameters:",b.precision,"not supported, using",R,"instead."));let F=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,N=F!==void 0?F.length:0,j=0;k.morphAttributes.position!==void 0&&(j=1),k.morphAttributes.normal!==void 0&&(j=2),k.morphAttributes.color!==void 0&&(j=3);let te,z,ne,ae;if(ie){let be=zn[ie];te=be.vertexShader,z=be.fragmentShader}else{te=b.vertexShader,z=b.fragmentShader;let be=a.getVertexShaderStage(b),st=a.getFragmentShaderStage(b);a.update(b,be,st),ne=be.id,ae=st.id}let xe=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),Pe=D.isInstancedMesh===!0,Je=D.isBatchedMesh===!0,ke=!!b.map,Ze=!!b.matcap,$e=!!q,Ye=$e&&q.isPMREMTexture===!0,Lt=!!b.aoMap,vt=!!b.lightMap,qt=!!b.bumpMap&&b.wireframe===!1,ft=!!b.normalMap,En=!!b.displacementMap,At=!!b.emissiveMap,sn=!!b.metalnessMap,rn=!!b.roughnessMap,on=b.anisotropy>0,B=b.clearcoat>0,an=b.diffuseRoughness>0,ut=b.dispersion>0,ht=b.retroreflectivity>0,ge=b.iridescence>0,wt=b.sheen>0,Ie=b.transmission>0,De=on&&!!b.anisotropyMap,A=B&&!!b.clearcoatMap,M=B&&!!b.clearcoatNormalMap,G=B&&!!b.clearcoatRoughnessMap,se=an&&!!b.diffuseRoughnessMap,ee=ge&&!!b.iridescenceMap,le=ge&&!!b.iridescenceThicknessMap,pe=wt&&!!b.sheenColorMap,$=wt&&!!b.sheenRoughnessMap,J=!!b.specularMap,he=!!b.specularColorMap,P=!!b.specularIntensityMap,Q=Ie&&!!b.transmissionMap,K=Ie&&!!b.thicknessMap,de=!!b.gradientMap,oe=!!b.alphaMap,ue=b.alphaTest>0,Ae=!!b.alphaHash,ze=!!b.extensions,re=On;b.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(re=i.toneMapping);let Re=Ye?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Be={shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:z,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:ae,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:R,batching:Je,batchingColor:Je&&D._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&D.instanceColor!==null,instancingMorph:Pe&&D.morphTexture!==null,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Ge.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ke,matcap:Ze,envMap:$e,envMapMode:$e&&q.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?Re.length-1:null,envMapSize:Ye?Re[0].width:null,aoMap:Lt,lightMap:vt,bumpMap:qt,normalMap:ft,displacementMap:En,emissiveMap:At,normalMapObjectSpace:ft&&b.normalMapType===Td,normalMapTangentSpace:ft&&b.normalMapType===Yr,packedNormalMap:ft&&b.normalMapType===Yr&&T_(b.normalMap.format),metalnessMap:sn,roughnessMap:rn,anisotropy:on,anisotropyMap:De,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:an,diffuseRoughnessMap:se,dispersion:ut,retroreflection:ht,iridescence:ge,iridescenceMap:ee,iridescenceThicknessMap:le,sheen:wt,sheenColorMap:pe,sheenRoughnessMap:$,specularMap:J,specularColorMap:he,specularIntensityMap:P,transmission:Ie,transmissionMap:Q,thicknessMap:K,gradientMap:de,opaque:b.transparent===!1&&b.blending===Xs&&b.alphaToCoverage===!1,alphaMap:oe,alphaTest:ue,alphaHash:Ae,combine:b.combine,mapUv:ke&&f(b.map.channel),aoMapUv:Lt&&f(b.aoMap.channel),lightMapUv:vt&&f(b.lightMap.channel),bumpMapUv:qt&&f(b.bumpMap.channel),normalMapUv:ft&&f(b.normalMap.channel),displacementMapUv:En&&f(b.displacementMap.channel),emissiveMapUv:At&&f(b.emissiveMap.channel),metalnessMapUv:sn&&f(b.metalnessMap.channel),roughnessMapUv:rn&&f(b.roughnessMap.channel),anisotropyMapUv:De&&f(b.anisotropyMap.channel),clearcoatMapUv:A&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(b.sheenRoughnessMap.channel),specularMapUv:J&&f(b.specularMap.channel),specularColorMapUv:he&&f(b.specularColorMap.channel),specularIntensityMapUv:P&&f(b.specularIntensityMap.channel),transmissionMapUv:Q&&f(b.transmissionMap.channel),thicknessMapUv:K&&f(b.thicknessMap.channel),alphaMapUv:oe&&f(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ft||on),vertexNormals:!!k.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(ke||oe),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||k.attributes.normal===void 0&&ft===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:j,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:U.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:ke&&b.map.isVideoTexture===!0&&Ge.getTransfer(b.map.colorSpace)===it,decodeVideoTextureEmissive:At&&b.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(b.emissiveMap.colorSpace)===it,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===tn,flipSided:b.side===Xt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function y(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let I in b.defines)v.push(I),v.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(m(v,b),p(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function m(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapPMREM),b.push(v.envMapMaxLod),b.push(v.envMapSize),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.diffuseRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.numSunLights),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numSunLightShadows),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.numLightProbeGrids),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function p(b,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function _(b){let v=h[b.type],I;if(v){let C=zn[v];I=Od.clone(C.uniforms)}else I=b.uniforms;return I}function S(b,v){let I=u.get(v);return I!==void 0?++I.usedTimes:(I=new S_(i,v,b,s),l.push(I),u.set(v,I)),I}function x(b){if(--b.usedTimes===0){let v=l.indexOf(b);l[v]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function T(b){a.remove(b)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:x,releaseShaderCache:T,programs:l,dispose:E}}function R_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function C_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function sf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,y,m,p){let _=i[e];return _===void 0?(_={id:h.id,object:h,geometry:f,material:g,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:p},i[e]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=g,_.materialVariant=o(h),_.groupOrder=y,_.renderOrder=h.renderOrder,_.z=m,_.group=p),e++,_}function c(h,f,g,y,m,p,_){_.reversedDepth===!0&&(m=-m);let S=a(h,f,g,y,m,p);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(h,f,g,y,m,p){let _=a(h,f,g,y,m,p);g.transmission>0?n.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function u(h,f){t.length>1&&t.sort(h||C_),n.length>1&&n.sort(f||sf),s.length>1&&s.sort(f||sf)}function d(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function P_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new rf,i.set(n,[o])):s>=r.length?(o=new rf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function k_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Ee};break;case"SpotLight":t={position:new O,direction:new O,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function I_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var L_=0;function N_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function D_(i){let e=new k_,t=I_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new Ue,o=new Ue;function a(l){let u=0,d=0,h=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,_=0,S=0,x=0,T=0,E=0,b=0,v=0,I=0,C=0;l.sort(N_);for(let U=0,X=l.length;U<X;U++){let k=l[U],Y=k.color,Z=k.intensity,q=k.distance,ie=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ei?ie=k.shadow.map.texture:ie=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=Y.r*Z,d+=Y.g*Z,h+=Y.b*Z;else if(k.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(k.sh.coefficients[R],Z);C++}else if(k.isSunLight){let R=e.get(k);if(R.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let F=k.shadow,N=t.get(k);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[g]=N,n.sunShadowMap[g]=ie;let j=F.getViewportCount();for(let te=0;te<j;te++)n.sunShadowMatrix[y+te]=F.getMatrix(te),n.sunShadowCascade[y+te]=F._cascadeData[te];y+=j,g++}n.sun[f]=R,f++}else if(k.isDirectionalLight){let R=e.get(k);if(R.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let F=k.shadow,N=t.get(k);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.directionalShadow[m]=N,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=k.shadow.matrix,T++}n.directional[m]=R,m++}else if(k.isSpotLight){let R=e.get(k);R.position.setFromMatrixPosition(k.matrixWorld),R.color.copy(Y).multiplyScalar(Z),R.distance=q,R.coneCos=Math.cos(k.angle),R.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),R.decay=k.decay,n.spot[_]=R;let F=k.shadow;if(k.map&&(n.spotLightMap[v]=k.map,v++,F.updateMatrices(k),k.castShadow&&I++),n.spotLightMatrix[_]=F.matrix,k.castShadow){let N=t.get(k);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,n.spotShadow[_]=N,n.spotShadowMap[_]=ie,b++}_++}else if(k.isRectAreaLight){let R=e.get(k);R.color.copy(Y).multiplyScalar(Z),R.halfWidth.set(k.width*.5,0,0),R.halfHeight.set(0,k.height*.5,0),n.rectArea[S]=R,S++}else if(k.isPointLight){let R=e.get(k);if(R.color.copy(k.color).multiplyScalar(k.intensity),R.distance=k.distance,R.decay=k.decay,k.castShadow){let F=k.shadow,N=t.get(k);N.shadowIntensity=F.intensity,N.shadowBias=F.bias,N.shadowNormalBias=F.normalBias,N.shadowRadius=F.radius,N.shadowMapSize=F.mapSize,N.shadowCameraNear=F.camera.near,N.shadowCameraFar=F.camera.far,n.pointShadow[p]=N,n.pointShadowMap[p]=ie,n.pointShadowMatrix[p]=k.shadow.matrix,E++}n.point[p]=R,p++}else if(k.isHemisphereLight){let R=e.get(k);R.skyColor.copy(k.color).multiplyScalar(Z),R.groundColor.copy(k.groundColor).multiplyScalar(Z),n.hemi[x]=R,x++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==p||D.spotLength!==_||D.rectAreaLength!==S||D.hemiLength!==x||D.numSunShadows!==g||D.numDirectionalShadows!==T||D.numPointShadows!==E||D.numSpotShadows!==b||D.numSpotMaps!==v||D.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=S,n.point.length=p,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+v-I,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,D.sunLength=f,D.directionalLength=m,D.pointLength=p,D.spotLength=_,D.rectAreaLength=S,D.hemiLength=x,D.numSunShadows=g,D.numDirectionalShadows=T,D.numPointShadows=E,D.numSpotShadows=b,D.numSpotMaps=v,D.numLightProbes=C,n.version=L_++)}function c(l,u){let d=0,h=0,f=0,g=0,y=0,m=0,p=u.matrixWorldInverse;for(let _=0,S=l.length;_<S;_++){let x=l[_];if(x.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(p),d++}else if(x.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),h++}else if(x.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),o.identity(),r.copy(x.matrixWorld),r.premultiply(p),o.extractRotation(r),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(x.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:n}}function of(i){let e=new D_(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function F_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new of(i),e.set(s,[a])):r>=o.length?(a=new of(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var O_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U_=`uniform sampler2D shadow_pass;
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
}`,B_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],z_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],af=new Ue,qr=new O,Hl=new O;function H_(i,e,t){let n=new vi,s=new Ce,r=new Ce,o=new nt,a=new Ko,c=new Zo,l={},u=t.maxTextureSize,d={[Fn]:Xt,[Xt]:Fn,[tn]:tn},h=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:O_,fragmentShader:U_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new dt;g.setAttribute("position",new kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Fe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let p=this.type;this.render=function(E,b,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===ol&&(Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending($i),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let X=p!==this.type;X&&b.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(Y=>Y.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,Y=E.length;k<Y;k++){let Z=E[k],q=Z.shadow;if(q===void 0){Te("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ie=q.getFrameExtents();s.multiply(ie),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,q.mapSize.y=r.y));let R=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=R,q.map===null||X===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ws){if(Z.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new en(s.x,s.y,{format:Ei,type:Sn,minFilter:St,magFilter:St,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new ei(s.x,s.y,nn),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=Jn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=bt,q.map.depthTexture.magFilter=bt}else Z.isPointLight?(q.map=new Zr(s.x),q.map.depthTexture=new kr(s.x,wn)):(q.map=new en(s.x,s.y),q.map.depthTexture=new ei(s.x,s.y,wn)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=Jn,this.type===Ur?(q.map.depthTexture.compareFunction=R?Rl:Al,q.map.depthTexture.minFilter=St,q.map.depthTexture.magFilter=St):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=bt,q.map.depthTexture.magFilter=bt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let F=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,v);let N=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:v.layers;for(let j=0;j<F;j++){let te=q.getCamera(j);if(Z.isPointLight){let z=q.camera,ne=q.matrix,ae=Z.distance||z.far;ae!==z.far&&(z.far=ae,z.updateProjectionMatrix()),qr.setFromMatrixPosition(Z.matrixWorld),z.position.copy(qr),Hl.copy(z.position),Hl.add(B_[j]),z.up.copy(z_[j]),z.lookAt(Hl),z.updateMatrixWorld(),ne.makeTranslation(-qr.x,-qr.y,-qr.z),af.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),q._frustum.setFromProjectionMatrix(af,z.coordinateSystem,z.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,j),i.clear();else{j===0&&(i.setRenderTarget(q.map),i.clear());let z=q.getViewport(j);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),U.viewport(o)}n=q.getFrustum(j),x(b,v,te,Z,N,this.type)}q.isPointLightShadow!==!0&&this.type===Ws&&_(q,v),q.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(I,C,D)};function _(E,b){let v=e.update(y);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new en(s.x,s.y,{format:Ei,type:Sn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(b,null,v,h,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(b,null,v,f,y,null)}function S(E,b,v,I){let C=null,D=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)C=D;else if(C=v.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let U=C.uuid,X=b.uuid,k=l[U];k===void 0&&(k={},l[U]=k);let Y=k[X];Y===void 0&&(Y=C.clone(),k[X]=Y,b.addEventListener("dispose",T)),C=Y}if(C.visible=b.visible,C.wireframe=b.wireframe,I===Ws?C.side=b.shadowSide!==null?b.shadowSide:b.side:C.side=b.shadowSide!==null?b.shadowSide:d[b.side],C.alphaMap=b.alphaMap,C.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,C.map=b.map,C.clipShadows=b.clipShadows,C.clippingPlanes=b.clippingPlanes,C.clipIntersection=b.clipIntersection,C.displacementMap=b.displacementMap,C.displacementScale=b.displacementScale,C.displacementBias=b.displacementBias,C.wireframeLinewidth=b.wireframeLinewidth,C.linewidth=b.linewidth,v.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=i.properties.get(C);U.light=v}return C}function x(E,b,v,I,C,D){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Ws)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);let k=e.update(E),Y=E.material;if(Array.isArray(Y)){let Z=k.groups;for(let q=0,ie=Z.length;q<ie;q++){let R=Z[q],F=Y[R.materialIndex];if(F&&F.visible){let N=S(E,F,I,D);E.onBeforeShadow(i,E,b,v,k,N,R),i.renderBufferDirect(v,null,k,N,E,R),E.onAfterShadow(i,E,b,v,k,N,R)}}}else if(Y.visible){let Z=S(E,Y,I,D);E.onBeforeShadow(i,E,b,v,k,Z,null),i.renderBufferDirect(v,null,k,Z,E,null),E.onAfterShadow(i,E,b,v,k,Z,null)}}let X=E.children;for(let k=0,Y=X.length;k<Y;k++)x(X[k],b,v,I,C,D)}function T(E){E.target.removeEventListener("dispose",T);for(let v in l){let I=l[v],C=E.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function G_(i,e){function t(){let P=!1,Q=new nt,K=null,de=new nt(0,0,0,0);return{setMask:function(oe){K!==oe&&!P&&(i.colorMask(oe,oe,oe,oe),K=oe)},setLocked:function(oe){P=oe},setClear:function(oe,ue,Ae,ze,re){re===!0&&(oe*=ze,ue*=ze,Ae*=ze),Q.set(oe,ue,Ae,ze),de.equals(Q)===!1&&(i.clearColor(oe,ue,Ae,ze),de.copy(Q))},reset:function(){P=!1,K=null,de.set(-1,0,0,0)}}}function n(){let P=!1,Q=!1,K=null,de=null,oe=null;return{setReversed:function(ue){if(Q!==ue){let Ae=e.get("EXT_clip_control");ue?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),Q=ue;let ze=oe;oe=null,this.setClear(ze)}},getReversed:function(){return Q},setTest:function(ue){ue?ce(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(ue){K!==ue&&!P&&(i.depthMask(ue),K=ue)},setFunc:function(ue){if(Q&&(ue=Dd[ue]),de!==ue){switch(ue){case Lo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case Fo:i.depthFunc(i.EQUAL);break;case Oo:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=ue}},setLocked:function(ue){P=ue},setClear:function(ue){oe!==ue&&(oe=ue,Q&&(ue=1-ue),i.clearDepth(ue))},reset:function(){P=!1,K=null,de=null,oe=null,Q=!1}}}function s(){let P=!1,Q=null,K=null,de=null,oe=null,ue=null,Ae=null,ze=null,re=null;return{setTest:function(Re){P||(Re?ce(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Re){Q!==Re&&!P&&(i.stencilMask(Re),Q=Re)},setFunc:function(Re,Be,be){(K!==Re||de!==Be||oe!==be)&&(i.stencilFunc(Re,Be,be),K=Re,de=Be,oe=be)},setOp:function(Re,Be,be){(ue!==Re||Ae!==Be||ze!==be)&&(i.stencilOp(Re,Be,be),ue=Re,Ae=Be,ze=be)},setLocked:function(Re){P=Re},setClear:function(Re){re!==Re&&(i.clearStencil(Re),re=Re)},reset:function(){P=!1,Q=null,K=null,de=null,oe=null,ue=null,Ae=null,ze=null,re=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,S=null,x=null,T=null,E=null,b=null,v=new Ee(0,0,0),I=0,C=!1,D=null,U=null,X=null,k=null,Y=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ie=0,R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(R)[1]),q=ie>=1):R.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),q=ie>=2);let F=null,N={},j=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),z=new nt().fromArray(j),ne=new nt().fromArray(te);function ae(P,Q,K,de){let oe=new Uint8Array(4),ue=i.createTexture();i.bindTexture(P,ue),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ae=0;Ae<K;Ae++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,oe):i.texImage2D(Q+Ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,oe);return ue}let xe={};xe[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(i.DEPTH_TEST),o.setFunc(vs),qt(!1),ft(rl),ce(i.CULL_FACE),Lt($i);function ce(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Pe(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function Je(P,Q){return h[P]!==Q?(i.bindFramebuffer(P,Q),h[P]=Q,P===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Q),P===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function ke(P,Q){let K=g,de=!1;if(P){K=f.get(Q),K===void 0&&(K=[],f.set(Q,K));let oe=P.textures;if(K.length!==oe.length||K[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Ae=oe.length;ue<Ae;ue++)K[ue]=i.COLOR_ATTACHMENT0+ue;K.length=oe.length,de=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,de=!0);de&&i.drawBuffers(K)}function Ze(P){return y!==P?(i.useProgram(P),y=P,!0):!1}let $e={[ji]:i.FUNC_ADD,[sd]:i.FUNC_SUBTRACT,[rd]:i.FUNC_REVERSE_SUBTRACT};$e[od]=i.MIN,$e[ad]=i.MAX;let Ye={[cd]:i.ZERO,[ld]:i.ONE,[ud]:i.SRC_COLOR,[ll]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[dd]:i.DST_ALPHA,[hd]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[bd]:i.CONSTANT_COLOR,[_d]:i.ONE_MINUS_CONSTANT_COLOR,[yd]:i.CONSTANT_ALPHA,[xd]:i.ONE_MINUS_CONSTANT_ALPHA};function Lt(P,Q,K,de,oe,ue,Ae,ze,re,Re){if(P===$i){m===!0&&(Pe(i.BLEND),m=!1);return}if(m===!1&&(ce(i.BLEND),m=!0),P!==id){if(P!==p||Re!==C){if((_!==ji||T!==ji)&&(i.blendEquation(i.FUNC_ADD),_=ji,T=ji),Re)switch(P){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sa:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Le("WebGLState: Invalid blending: ",P);break}else switch(P){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case al:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cl:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",P);break}S=null,x=null,E=null,b=null,v.set(0,0,0),I=0,p=P,C=Re}return}oe=oe||Q,ue=ue||K,Ae=Ae||de,(Q!==_||oe!==T)&&(i.blendEquationSeparate($e[Q],$e[oe]),_=Q,T=oe),(K!==S||de!==x||ue!==E||Ae!==b)&&(i.blendFuncSeparate(Ye[K],Ye[de],Ye[ue],Ye[Ae]),S=K,x=de,E=ue,b=Ae),(ze.equals(v)===!1||re!==I)&&(i.blendColor(ze.r,ze.g,ze.b,re),v.copy(ze),I=re),p=P,C=!1}function vt(P,Q){P.side===tn?Pe(i.CULL_FACE):ce(i.CULL_FACE);let K=P.side===Xt;Q&&(K=!K),qt(K),P.blending===Xs&&P.transparent===!1?Lt($i):Lt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let de=P.stencilWrite;a.setTest(de),de&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),At(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function ft(P){P!==td?(ce(i.CULL_FACE),P!==U&&(P===rl?i.cullFace(i.BACK):P===nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),U=P}function En(P){P!==X&&(q&&i.lineWidth(P),X=P)}function At(P,Q,K){P?(ce(i.POLYGON_OFFSET_FILL),(k!==Q||Y!==K)&&(k=Q,Y=K,o.getReversed()&&(Q=-Q,K=-K),i.polygonOffset(Q,K))):Pe(i.POLYGON_OFFSET_FILL)}function sn(P){P?ce(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function rn(P){P===void 0&&(P=i.TEXTURE0+Z-1),F!==P&&(i.activeTexture(P),F=P)}function on(P,Q,K){K===void 0&&(F===null?K=i.TEXTURE0+Z-1:K=F);let de=N[K];de===void 0&&(de={type:void 0,texture:void 0},N[K]=de),(de.type!==P||de.texture!==Q)&&(F!==K&&(i.activeTexture(K),F=K),i.bindTexture(P,Q||xe[P]),de.type=P,de.texture=Q)}function B(){let P=N[F];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function an(){try{i.compressedTexImage2D(...arguments)}catch(P){Le("WebGLState:",P)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(P){Le("WebGLState:",P)}}function ht(){try{i.texSubImage2D(...arguments)}catch(P){Le("WebGLState:",P)}}function ge(){try{i.texSubImage3D(...arguments)}catch(P){Le("WebGLState:",P)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Le("WebGLState:",P)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Le("WebGLState:",P)}}function De(){try{i.texStorage2D(...arguments)}catch(P){Le("WebGLState:",P)}}function A(){try{i.texStorage3D(...arguments)}catch(P){Le("WebGLState:",P)}}function M(){try{i.texImage2D(...arguments)}catch(P){Le("WebGLState:",P)}}function G(){try{i.texImage3D(...arguments)}catch(P){Le("WebGLState:",P)}}function se(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function ee(P,Q){d[P]!==Q&&(i.pixelStorei(P,Q),d[P]=Q)}function le(P){z.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),z.copy(P))}function pe(P){ne.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ne.copy(P))}function $(P,Q){let K=l.get(Q);K===void 0&&(K=new WeakMap,l.set(Q,K));let de=K.get(P);de===void 0&&(de=i.getUniformBlockIndex(Q,P.name),i.uniformBlockBinding(Q,de,de),K.set(P,de))}function J(P,Q,K){let oe=l.get(Q).get(P);c[oe]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,oe,K),c[oe]=K)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,N={},h={},c={},f=new WeakMap,g=[],y=null,m=!1,p=null,_=null,S=null,x=null,T=null,E=null,b=null,v=new Ee(0,0,0),I=0,C=!1,D=null,U=null,X=null,k=null,Y=null,z.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Pe,bindFramebuffer:Je,drawBuffers:ke,useProgram:Ze,setBlending:Lt,setMaterial:vt,setFlipSided:qt,setCullFace:ft,setLineWidth:En,setPolygonOffset:At,setScissorTest:sn,activeTexture:rn,bindTexture:on,unbindTexture:B,compressedTexImage2D:an,compressedTexImage3D:ut,texImage2D:M,texImage3D:G,pixelStorei:ee,getParameter:se,updateUBOMapping:$,uniformBlockBinding:J,texStorage2D:De,texStorage3D:A,texSubImage2D:ht,texSubImage3D:ge,compressedTexSubImage2D:wt,compressedTexSubImage3D:Ie,scissor:le,viewport:pe,reset:he}}function V_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,y=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,M){return m?new OffscreenCanvas(A,M):Es("canvas")}function _(A,M,G){let se=1,ee=De(A);if((ee.width>G||ee.height>G)&&(se=G/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let le=Math.floor(se*ee.width),pe=Math.floor(se*ee.height);h===void 0&&(h=p(le,pe));let $=M?p(le,pe):h;return $.width=le,$.height=pe,$.getContext("2d").drawImage(A,0,0,le,pe),Te("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+le+"x"+pe+")."),$}else return"data"in A&&Te("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function S(A){return A.generateMipmaps}function x(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(A,M,G,se,ee,le=!1){if(A!==null){if(i[A]!==void 0)return i[A];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pe;se&&(pe=e.get("EXT_texture_norm16"),pe||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8),G===i.UNSIGNED_SHORT&&pe&&($=pe.R16_EXT),G===i.SHORT&&pe&&($=pe.R16_SNORM_EXT)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),M===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8),G===i.UNSIGNED_SHORT&&pe&&($=pe.RG16_EXT),G===i.SHORT&&pe&&($=pe.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),M===i.RGB&&(G===i.UNSIGNED_SHORT&&pe&&($=pe.RGB16_EXT),G===i.SHORT&&pe&&($=pe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),M===i.RGBA){let J=le?Mr:Ge.getTransfer(ee);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=J===it?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&pe&&($=pe.RGBA16_EXT),G===i.SHORT&&pe&&($=pe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function b(A,M){let G;return A?M===null||M===wn||M===es?G=i.DEPTH24_STENCIL8:M===nn?G=i.DEPTH32F_STENCIL8:M===Ks&&(G=i.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===wn||M===es?G=i.DEPTH_COMPONENT24:M===nn?G=i.DEPTH_COMPONENT32F:M===Ks&&(G=i.DEPTH_COMPONENT16),G}function v(A,M){return S(A)===!0||A.isFramebufferTexture&&A.minFilter!==bt&&A.minFilter!==St?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function I(A){let M=new WeakRef(A);n.get(A).__ref=M,g.add(M),y.register(A,M,M)}function C(A){let M=n.get(A).__ref;M!==void 0&&(g.delete(M),y.unregister(M))}function D(A){X(A.target)}function U(A){k(A.target)}function X(A){A.removeEventListener("dispose",D),C(A),Z(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function k(A){A.removeEventListener("dispose",U),C(A),ie(A)}function Y(){for(let A of g){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?k(M):X(M))}g.clear(),d.clear()}function Z(A){let M=n.get(A);if(M.__webglInit===void 0)return;let G=A.source,se=f.get(G);if(se){let ee=se[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&q(A),Object.keys(se).length===0&&f.delete(G)}n.remove(A)}function q(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let G=A.source,se=f.get(G);delete se[M.__cacheKey],o.memory.textures--}function ie(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&X(G),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let le=0;le<M.__webglFramebuffer[ee].length;le++)i.deleteFramebuffer(M.__webglFramebuffer[ee][le]);else i.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[ee]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let se=A.textures;for(let ee=0,le=se.length;ee<le;ee++){let pe=n.get(se[ee]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(se[ee])}n.remove(A)}let R=0;function F(){R=0}function N(){return R}function j(A){R=A}function te(){let A=R;return A>=s.maxTextures&&Te("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,A}function z(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function ne(A,M){let G=n.get(A);if(A.isVideoTexture&&wt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let se=A.image;if(se===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(G,A,M);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function ae(A,M){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){vt(G,A,M);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function xe(A,M){let G=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){vt(G,A,M);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function ce(A,M){let G=n.get(A);if(A.version>0&&G.__version!==A.version){qt(G,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}let Pe={[xi]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[ws]:i.MIRRORED_REPEAT},Je={[bt]:i.NEAREST,[ca]:i.NEAREST_MIPMAP_NEAREST,[Qi]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[qs]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},ke={[Ad]:i.NEVER,[Cl]:i.ALWAYS,[Rd]:i.LESS,[Al]:i.LEQUAL,[Cd]:i.EQUAL,[Rl]:i.GEQUAL,[Pd]:i.GREATER,[kd]:i.NOTEQUAL};function Ze(A,M){if(M.type===nn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===St||M.magFilter===qs||M.magFilter===Qi||M.magFilter===dn||M.minFilter===St||M.minFilter===qs||M.minFilter===Qi||M.minFilter===dn)&&Te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Pe[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Pe[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Pe[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Je[M.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Je[M.minFilter]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ke[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===bt||M.minFilter!==Qi&&M.minFilter!==dn||M.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function $e(A,M){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",D),I(M));let se=M.source,ee=f.get(se);ee===void 0&&(ee={},f.set(se,ee));let le=z(M);if(le!==A.__cacheKey){ee[le]===void 0&&(ee[le]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[le].usedTimes++;let pe=ee[A.__cacheKey];pe!==void 0&&(ee[A.__cacheKey].usedTimes--,pe.usedTimes===0&&q(M)),A.__cacheKey=le,A.__webglTexture=ee[le].texture}return G}function Ye(A,M,G){return Math.floor(Math.floor(A/G)/M)}function Lt(A,M,G,se){let le=A.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,G,se,M.data);else{le.sort((P,Q)=>P.start-Q.start);let pe=0;for(let P=1;P<le.length;P++){let Q=le[pe],K=le[P],de=Q.start+Q.count,oe=Ye(K.start,M.width,4),ue=Ye(Q.start,M.width,4);K.start<=de+1&&oe===ue&&Ye(K.start+K.count-1,M.width,4)===oe?Q.count=Math.max(Q.count,K.start+K.count-Q.start):(++pe,le[pe]=K)}le.length=pe+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let P=0,Q=le.length;P<Q;P++){let K=le[P],de=Math.floor(K.start/4),oe=Math.ceil(K.count/4),ue=de%M.width,Ae=Math.floor(de/M.width),ze=oe,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,ue,Ae,ze,re,G,se,M.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function vt(A,M,G){let se=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=i.TEXTURE_3D);let ee=$e(A,M),le=M.source;t.bindTexture(se,A.__webglTexture,i.TEXTURE0+G);let pe=n.get(le);if(le.version!==pe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let re=Ge.getPrimaries(Ge.workingColorSpace),Re=M.colorSpace===li?null:Ge.getPrimaries(M.colorSpace),Be=M.colorSpace===li||re===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let J=_(M.image,!1,s.maxTextureSize);J=Ie(M,J);let he=r.convert(M.format,M.colorSpace),P=r.convert(M.type),Q=E(M.internalFormat,he,P,M.normalized,M.colorSpace,M.isVideoTexture);Ze(se,M);let K,de=M.mipmaps,oe=M.isVideoTexture!==!0,ue=pe.__version===void 0||ee===!0,Ae=le.dataReady,ze=v(M,J);if(M.isDepthTexture)Q=b(M.format===ci,M.type),ue&&(oe?t.texStorage2D(i.TEXTURE_2D,1,Q,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,he,P,null));else if(M.isDataTexture)if(de.length>0){oe&&ue&&t.texStorage2D(i.TEXTURE_2D,ze,Q,de[0].width,de[0].height);for(let re=0,Re=de.length;re<Re;re++)K=de[re],oe?Ae&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,he,P,K.data):t.texImage2D(i.TEXTURE_2D,re,Q,K.width,K.height,0,he,P,K.data);M.generateMipmaps=!1}else oe?(ue&&t.texStorage2D(i.TEXTURE_2D,ze,Q,J.width,J.height),Ae&&Lt(M,J,he,P)):t.texImage2D(i.TEXTURE_2D,0,Q,J.width,J.height,0,he,P,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){oe&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,Q,de[0].width,de[0].height,J.depth);for(let re=0,Re=de.length;re<Re;re++)if(K=de[re],M.format!==fn)if(he!==null)if(oe){if(Ae)if(M.layerUpdates.size>0){let Be=Bl(K.width,K.height,M.format,M.type);for(let be of M.layerUpdates){let st=K.data.subarray(be*Be/K.data.BYTES_PER_ELEMENT,(be+1)*Be/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,be,K.width,K.height,1,he,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,J.depth,he,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Q,K.width,K.height,J.depth,0,K.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,J.depth,he,P,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Q,K.width,K.height,J.depth,0,he,P,K.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{oe&&ue&&t.texStorage2D(i.TEXTURE_2D,ze,Q,de[0].width,de[0].height);for(let re=0,Re=de.length;re<Re;re++)K=de[re],M.format!==fn?he!==null?oe?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,he,K.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Q,K.width,K.height,0,K.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Ae&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,he,P,K.data):t.texImage2D(i.TEXTURE_2D,re,Q,K.width,K.height,0,he,P,K.data)}else if(M.isDataArrayTexture)if(oe){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,Q,J.width,J.height,J.depth),Ae)if(M.layerUpdates.size>0){let re=Bl(J.width,J.height,M.format,M.type);for(let Re of M.layerUpdates){let Be=J.data.subarray(Re*re/J.data.BYTES_PER_ELEMENT,(Re+1)*re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Re,J.width,J.height,1,he,P,Be)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,he,P,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,J.width,J.height,J.depth,0,he,P,J.data);else if(M.isData3DTexture)oe?(ue&&t.texStorage3D(i.TEXTURE_3D,ze,Q,J.width,J.height,J.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,he,P,J.data)):t.texImage3D(i.TEXTURE_3D,0,Q,J.width,J.height,J.depth,0,he,P,J.data);else if(M.isFramebufferTexture){if(ue)if(oe)t.texStorage2D(i.TEXTURE_2D,ze,Q,J.width,J.height);else{let re=J.width,Re=J.height;for(let Be=0;Be<ze;Be++)t.texImage2D(i.TEXTURE_2D,Be,Q,re,Re,0,he,P,null),re>>=1,Re>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let re=i.canvas;if(re.hasAttribute("layoutsubtree")||re.setAttribute("layoutsubtree","true"),J.parentNode!==re){re.appendChild(J),d.add(M),re.onpaint=Re=>{let Be=Re.changedElements;for(let be of d)Be.includes(be.image)&&(be.needsUpdate=!0)},re.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Be=i.RGBA,be=i.RGBA,st=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Be,be,st,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(oe&&ue){let re=De(de[0]);t.texStorage2D(i.TEXTURE_2D,ze,Q,re.width,re.height)}for(let re=0,Re=de.length;re<Re;re++)K=de[re],oe?Ae&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,he,P,K):t.texImage2D(i.TEXTURE_2D,re,Q,he,P,K);M.generateMipmaps=!1}else if(oe){if(ue){let re=De(J);t.texStorage2D(i.TEXTURE_2D,ze,Q,re.width,re.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,P,J)}else t.texImage2D(i.TEXTURE_2D,0,Q,he,P,J);S(M)&&M.mipmapsAutoUpdate===!0&&x(se),pe.__version=le.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function qt(A,M,G){if(M.image.length!==6)return;let se=$e(A,M),ee=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);let le=n.get(ee);if(ee.version!==le.__version||se===!0){t.activeTexture(i.TEXTURE0+G);let pe=Ge.getPrimaries(Ge.workingColorSpace),$=M.colorSpace===li?null:Ge.getPrimaries(M.colorSpace),J=M.colorSpace===li||pe===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let he=M.isCompressedTexture||M.image[0].isCompressedTexture,P=M.image[0]&&M.image[0].isDataTexture,Q=[];for(let be=0;be<6;be++)!he&&!P?Q[be]=_(M.image[be],!0,s.maxCubemapSize):Q[be]=P?M.image[be].image:M.image[be],Q[be]=Ie(M,Q[be]);let K=Q[0],de=r.convert(M.format,M.colorSpace),oe=r.convert(M.type),ue=E(M.internalFormat,de,oe,M.normalized,M.colorSpace),Ae=M.isVideoTexture!==!0,ze=le.__version===void 0||se===!0,re=ee.dataReady,Re=v(M,K);Ze(i.TEXTURE_CUBE_MAP,M);let Be;if(M.isDepthTexture){if(ue=b(M.format===ci,M.type),ze)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,K.width,K.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ue,K.width,K.height,0,de,oe,null)}else if(he){Ae&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,ue,K.width,K.height);for(let be=0;be<6;be++){Be=Q[be].mipmaps;for(let st=0;st<Be.length;st++){let Rt=Be[st];M.format!==fn?de!==null?Ae?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,0,0,Rt.width,Rt.height,de,Rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,ue,Rt.width,Rt.height,0,Rt.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,0,0,Rt.width,Rt.height,de,oe,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st,ue,Rt.width,Rt.height,0,de,oe,Rt.data)}}}else{if(Be=M.mipmaps,Ae&&ze){Be.length>0&&Re++;let be=De(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,ue,be.width,be.height)}for(let be=0;be<6;be++)if(P){Ae?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Q[be].width,Q[be].height,de,oe,Q[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ue,Q[be].width,Q[be].height,0,de,oe,Q[be].data);for(let st=0;st<Be.length;st++){let hi=Be[st].image[be].image;Ae?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,0,0,hi.width,hi.height,de,oe,hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,ue,hi.width,hi.height,0,de,oe,hi.data)}}else{Ae?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,de,oe,Q[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ue,de,oe,Q[be]);for(let st=0;st<Be.length;st++){let Rt=Be[st];Ae?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,0,0,de,oe,Rt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,st+1,ue,de,oe,Rt.image[be])}}}S(M)&&M.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),le.__version=ee.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ft(A,M,G,se,ee,le){let pe=r.convert(G.format,G.colorSpace),$=r.convert(G.type),J=E(G.internalFormat,pe,$,G.normalized,G.colorSpace),he=n.get(M),P=n.get(G);if(P.__renderTarget=M,!he.__hasExternalTextures){let Q=Math.max(1,M.width>>le),K=Math.max(1,M.height>>le);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,le,J,Q,K,M.depth,0,pe,$,null):t.texImage2D(ee,le,J,Q,K,0,pe,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ge(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ee,P.__webglTexture,0,ht(M)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ee,P.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function En(A,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let se=M.depthTexture,ee=se&&se.isDepthTexture?se.type:null,le=b(M.stencilBuffer,ee),pe=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ge(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(M),le,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(M),le,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,le,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,A)}else{let se=M.textures;for(let ee=0;ee<se.length;ee++){let le=se[ee],pe=r.convert(le.format,le.colorSpace),$=r.convert(le.type),J=E(le.internalFormat,pe,$,le.normalized,le.colorSpace);ge(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht(M),J,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht(M),J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(A,M,G){let se=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(M.depthTexture);ee.__renderTarget=M;let le=se?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||le.width!==M.width||le.height!==M.height)&&(le.width=M.width,le.height=M.height,M.depthTexture.needsUpdate=!0),se?ce(M.depthTexture,0):ne(M.depthTexture,0);let pe=ee.__webglTexture,$=ht(M),J=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,he=M.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Jn)ge(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,J,pe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,he,J,pe,0);else if(M.depthTexture.format===ci)ge(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,J,pe,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,he,J,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(A){let M=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),se){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=se}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let se=0;se<6;se++)At(M.__webglFramebuffer[se],A,se);else A.texture.mipmaps.length>0?At(M.__webglFramebuffer[0],A,0):At(M.__webglFramebuffer,A,0);else if(G){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=i.createRenderbuffer(),En(M.__webglDepthbuffer[se],A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,le)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),En(M.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(A,M,G){let se=n.get(A);M!==void 0&&ft(se.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&sn(A)}function on(A){let M=A.texture,G=n.get(A),se=n.get(M);A.addEventListener("dispose",U),I(A);let ee=A.textures,le=A.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(pe||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=M.version,o.memory.textures++),le){G.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){G.__webglFramebuffer[$]=[];for(let J=0;J<M.mipmaps.length;J++)G.__webglFramebuffer[$][J]=i.createFramebuffer()}else G.__webglFramebuffer[$]=i.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)G.__webglFramebuffer[$]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(pe)for(let $=0,J=ee.length;$<J;$++){let he=n.get(ee[$]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&ge(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let $=0;$<ee.length;$++){let J=ee[$];G.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[$]);let he=r.convert(J.format,J.colorSpace),P=r.convert(J.type),Q=E(J.internalFormat,he,P,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),K=ht(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,Q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,G.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),En(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ft(G.__webglFramebuffer[$][J],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else ft(G.__webglFramebuffer[$],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(M)?x(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let $=0,J=ee.length;$<J;$++){let he=ee[$],P=n.get(he),Q=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,P.__webglTexture),Ze(Q,he),ft(G.__webglFramebuffer,A,he,i.COLOR_ATTACHMENT0+$,Q,0),S(he)&&x(Q)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,se.__webglTexture),Ze($,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ft(G.__webglFramebuffer[J],A,M,i.COLOR_ATTACHMENT0,$,J);else ft(G.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,$,0);S(M)?x($):M.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&sn(A)}function B(A){let M=A.textures;for(let G=0,se=M.length;G<se;G++){let ee=M[G];if(S(ee)&&ee.mipmapsAutoUpdate===!0){let le=T(A),pe=n.get(ee).__webglTexture;t.bindTexture(le,pe),x(le),t.unbindTexture()}}}let an=[];function ut(A){if(A.samples>0){if(ge(A)===!1){let M=A.textures,G=A.width,se=A.height,ee=i.COLOR_BUFFER_BIT,le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(A),$=M.length>1;if($)for(let he=0;he<M.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let he=0;he<M.length;he++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let P=n.get(M[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,G,se,0,0,G,se,ee,i.NEAREST),c===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+he),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&an.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let he=0;he<M.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let P=n.get(M[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ht(A){return Math.min(s.maxSamples,A.samples)}function ge(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function wt(A){let M=o.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function Ie(A,M){let G=A.colorSpace,se=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==Vt&&G!==li&&(Ge.getTransfer(G)===it?(se!==fn||ee!==$t)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",G)),M}function De(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=te,this.resetTextureUnits=F,this.getTextureUnits=N,this.setTextureUnits=j,this.setTexture2D=ne,this.setTexture2DArray=ae,this.setTexture3D=xe,this.setTextureCube=ce,this.rebindTextures=rn,this.setupRenderTarget=on,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ge,this.dispose=Y}function W_(i,e){function t(n,s=li){let r,o=Ge.getTransfer(s);if(n===$t)return i.UNSIGNED_BYTE;if(n===ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yl)return i.BYTE;if(n===xl)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===la)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===wl)return i.ALPHA;if(n===Sl)return i.RGB;if(n===fn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===da)return i.RED;if(n===fa)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===pa)return i.RG_INTEGER;if(n===ma)return i.RGBA_INTEGER;if(n===Br||n===zr||n===Hr||n===Gr)if(o===it)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===ba||n===_a||n===ya)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===Ma||n===va||n===wa||n===Sa||n===Vr||n===Ea)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xa||n===Ma)return o===it?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wa)return r.COMPRESSED_R11_EAC;if(n===Sa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===Ea)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===ka||n===Ia||n===La||n===Na||n===Da||n===Fa||n===Oa||n===Ua||n===Ba)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ta)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Aa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ra)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ca)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ka)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ia)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===La)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Na)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oa)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ba)return o===it?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===za||n===Ha||n===Ga)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===za)return o===it?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Va||n===Wa||n===Wr||n===Xa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Va)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var X_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y_=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new kn({vertexShader:X_,fragmentShader:Y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new Us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends Rn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,y=typeof XRWebGLBinding<"u",m=new Kl,p={},_=t.getContextAttributes(),S=null,x=null,T=[],E=[],b=new Ce,v=null,I=null,C=new xt;C.viewport=new nt;let D=new xt;D.viewport=new nt;let U=[C,D],X=new ia,k=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let ne=T[z];return ne===void 0&&(ne=new Rs,T[z]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(z){let ne=T[z];return ne===void 0&&(ne=new Rs,T[z]=ne),ne.getGripSpace()},this.getHand=function(z){let ne=T[z];return ne===void 0&&(ne=new Rs,T[z]=ne),ne.getHandSpace()};function Z(z){let ne=E.indexOf(z.inputSource);if(ne===-1)return;let ae=T[ne];ae!==void 0&&(ae.update(z.inputSource,z.frame,l||o),ae.dispatchEvent({type:z.type,data:z.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ie);for(let z=0;z<T.length;z++){let ne=E[z];ne!==null&&(E[z]=null,T[z].disconnect(ne))}k=null,Y=null,m.reset();for(let z in p)delete p[z];if(e.setRenderTarget(S),f=null,h=null,d=null,s=null,x=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(b.width,b.height,!1),I!==null){let z=I.camera;z.fov=I.fov,z.zoom=I.zoom,z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){a=z,n.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(z){l=z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(b),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,xe=null,ce=null;_.depth&&(ce=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=_.stencil?ci:Jn,xe=_.stencil?es:wn);let Pe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Pe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new en(h.textureWidth,h.textureHeight,{format:fn,type:$t,depthTexture:new ei(h.textureWidth,h.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ae={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new en(f.framebufferWidth,f.framebufferHeight,{format:fn,type:$t,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(z){for(let ne=0;ne<z.removed.length;ne++){let ae=z.removed[ne],xe=E.indexOf(ae);xe>=0&&(E[xe]=null,T[xe].disconnect(ae))}for(let ne=0;ne<z.added.length;ne++){let ae=z.added[ne],xe=E.indexOf(ae);if(xe===-1){for(let Pe=0;Pe<T.length;Pe++)if(Pe>=E.length){E.push(ae),xe=Pe;break}else if(E[Pe]===null){E[Pe]=ae,xe=Pe;break}if(xe===-1)break}let ce=T[xe];ce&&ce.connect(ae)}}function R(z,ne){ne===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(ne.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let ne=z.near,ae=z.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),X.near=D.near=C.near=ne,X.far=D.far=C.far=ae,(k!==X.near||Y!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),k=X.near,Y=X.far),X.layers.mask=z.layers.mask|6,C.layers.mask=X.layers.mask&-5,D.layers.mask=X.layers.mask&-3;let xe=z.parent,ce=X.cameras;R(X,xe);for(let Pe=0;Pe<ce.length;Pe++)R(ce[Pe],xe);X.projectionMatrix.copy(C.projectionMatrix),X.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&z.isPerspectiveCamera&&(I={camera:z,fov:z.fov,zoom:z.zoom}),F(z,X,xe)};function F(z,ne,ae){ae===null?z.matrix.copy(ne.matrixWorld):(z.matrix.copy(ae.matrixWorld),z.matrix.invert(),z.matrix.multiply(ne.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(ne.projectionMatrix),z.projectionMatrixInverse.copy(ne.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=zi*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(z){c=z,h!==null&&(h.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(z){return p[z]};let N=null;function j(z,ne){if(u=ne.getViewerPose(l||o),g=ne,u!==null){let ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let xe=!1;ae.length!==X.cameras.length&&(X.cameras.length=0,xe=!0);for(let ke=0;ke<ae.length;ke++){let Ze=ae[ke],$e=null;if(f!==null)$e=f.getViewport(Ze);else{let Lt=d.getViewSubImage(h,Ze);$e=Lt.viewport,ke===0&&(e.setRenderTargetTextures(x,Lt.colorTexture,Lt.depthStencilTexture),e.setRenderTarget(x))}let Ye=U[ke];Ye===void 0&&(Ye=new xt,Ye.layers.enable(ke),Ye.viewport=new nt,U[ke]=Ye),Ye.matrix.fromArray(Ze.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Ze.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set($e.x,$e.y,$e.width,$e.height),ke===0&&(X.matrix.copy(Ye.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),xe===!0&&X.cameras.push(Ye)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let ke=d.getDepthInformation(ae[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,s.renderState)}if(ce&&ce.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let ke=0;ke<ae.length;ke++){let Ze=ae[ke].camera;if(Ze){let $e=p[Ze];$e||($e=new Ir,p[Ze]=$e);let Ye=d.getCameraImage(Ze);$e.sourceTexture=Ye}}}}for(let ae=0;ae<T.length;ae++){let xe=E[ae],ce=T[ae];xe!==null&&ce!==void 0&&ce.update(xe,ne,l||o)}N&&N(z,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let te=new cf;te.setAnimationLoop(j),this.setAnimationLoop=function(z){N=z},this.dispose=function(){}}},q_=new Ue,_f=new Ne;_f.set(-1,0,0,0,1,0,0,0,1);function K_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Fl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,S,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),S=_.envMap,x=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(q_.makeRotationFromEuler(x)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_f),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z_(i,e,t,n){let s={},r={};function o(_,S){let x=S.program;n.uniformBlockBinding(_,x,s[_.id])}function a(_,S){let x=s[_.id];x===void 0&&(g(_),x=c(_),s[_.id]=x,_.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(_,T);let E=e.render.frame;r[_.id]!==E&&(l(_),r[_.id]=E)}function c(_){let S=i.createBuffer(),x=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,x,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(_){let S=s[_.id],x=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,b=x.length;E<b;E++){let v=x[E];if(Array.isArray(v))for(let I=0,C=v.length;I<C;I++)u(v[I],E,I,T);else u(v,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,S,x,T){if(h(_,S,x,T)===!0){let E=_.__offset,b=_.value;if(Array.isArray(b)){let v=0;for(let I=0;I<b.length;I++){let C=b[I],D=y(C,!0);d(C,_.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function d(_,S,x){typeof _=="number"||typeof _=="boolean"?S[x]=_:_.isMatrix3?(S[x]=_.elements[0],S[x+1]=_.elements[1],S[x+2]=_.elements[2],S[x+3]=0,S[x+4]=_.elements[3],S[x+5]=_.elements[4],S[x+6]=_.elements[5],S[x+7]=0,S[x+8]=_.elements[6],S[x+9]=_.elements[7],S[x+10]=_.elements[8],S[x+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-x),x):_.toArray(S,x)}function h(_,S,x,T){let E=_.value,b=S+"_"+x;if(Array.isArray(E)){T[b]===void 0&&(T[b]=[]);let v=T[b],I=!1;for(let C=0;C<E.length;C++)f(E[C],v,C)===!0&&(I=!0);return I}return f(E,T,b)}function f(_,S,x){if(S[x]===void 0)return typeof _=="number"||typeof _=="boolean"?S[x]=_:ArrayBuffer.isView(_)?S[x]=_.slice():S[x]=_.clone(),!0;{let T=S[x];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return S[x]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function g(_){let S=_.uniforms,x=0,T=16;for(let b=0,v=S.length;b<v;b++){let I=Array.isArray(S[b])?S[b]:[S[b]];for(let C=0,D=I.length;C<D;C++){let U=I[C],X=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(S[b])||Array.isArray(U.value),Y=x;for(let q=0,ie=X.length;q<ie;q++){let R=X[q],F=y(R,k),N=x%T,j=N%F.boundary,te=N+j;x+=j,te!==0&&T-te<F.storage&&(x+=T-te),q===0&&(Y=x),x+=F.storage}let Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((x-Y)/Float32Array.BYTES_PER_ELEMENT),U.__offset=Y}}let E=x%T;return E>0&&(x+=T-E),_.__size=x,_.__cache={},this}function y(_,S){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=16,x.storage=48):_.isMatrix4?(x.boundary=16,x.storage=64):_.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(x.boundary=16,x.storage=_.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(_){let S=_.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:p}}var $_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function j_(){return Bn===null&&(Bn=new Is($_,16,16,Ei,Sn),Bn.name="DFG_LUT",Bn.minFilter=St,Bn.magFilter=St,Bn.wrapS=un,Bn.wrapT=un,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var ns=class{constructor(e={}){let{canvas:t=Id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=$t}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let y=f,m=new Set([ma,pa,fa]),p=new Set([$t,wn,Ks,es,ua,ha]),_=new Uint32Array(4),S=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},T=null,E=null,b=[],v=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,U=null,X=null,k=null,Y=null;this._outputColorSpace=gt;let Z=0,q=0,ie=null,R=-1,F=null,N=new nt,j=new nt,te=null,z=new Ee(0),ne=0,ae=t.width,xe=t.height,ce=1,Pe=null,Je=null,ke=new nt(0,0,ae,xe),Ze=new nt(0,0,ae,xe),$e=!1,Ye=new vi,Lt=new Vo,vt=!1,qt=!1,ft=new Ue,En=new O,At=new nt,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function on(){return ie===null?ce:1}let B=n;function an(w,L){return t.getContext(w,L)}let ut,ht,ge,wt,Ie,De,A,M,G,se,ee,le,pe,$,J,he,P,Q,K,de,oe,ue,Ae;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Re,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",be,!1),B===null){let L="webgl2";if(B=an(L,w),B===null)throw an(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(w){throw t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Le("WebGLRenderer: "+w.message),w}function ze(){ut=new c1(B),ut.init(),oe=new W_(B,ut),ht=new jb(B,ut,e,oe),ge=new G_(B,ut),ht.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),X=B.createFramebuffer(),k=B.createFramebuffer(),Y=B.createFramebuffer(),wt=new h1(B),Ie=new R_,De=new V_(B,ut,ge,Ie,ht,oe,wt),A=new a1(C),M=new f0(B),ue=new Zb(B,M),G=new l1(B,M,wt,ue),se=new f1(B,G,M,ue,wt),Q=new d1(B,ht,De),J=new Jb(Ie),ee=new A_(C,A,ut,ht,ue,J),le=new K_(C,Ie),pe=new P_,$=new F_(ut),P=new Kb(C,A,ge,se,g,c),he=new H_(C,se,ht),Ae=new Z_(B,wt,ht,ge),K=new $b(B,ut,wt),de=new u1(B,ut,wt),wt.programs=ee.programs,C.capabilities=ht,C.extensions=ut,C.properties=Ie,C.renderLists=pe,C.shadowMap=he,C.state=ge,C.info=wt}y!==$t&&(I=new m1(y,t.width,t.height,a,s,r));let re=new Zl(C,B);this.xr=re,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=ut.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ut.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(w){w!==void 0&&(ce=w,this.setSize(ae,xe,!1))},this.getSize=function(w){return w.set(ae,xe)},this.setSize=function(w,L,W=!0){if(re.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=w,xe=L,t.width=Math.floor(w*ce),t.height=Math.floor(L*ce),W===!0&&(t.style.width=w+"px",t.style.height=L+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,w,L)},this.getDrawingBufferSize=function(w){return w.set(ae*ce,xe*ce).floor()},this.setDrawingBufferSize=function(w,L,W){ae=w,xe=L,ce=W,t.width=Math.floor(w*W),t.height=Math.floor(L*W),this.setViewport(0,0,w,L)},this.setEffects=function(w){if(y===$t){Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let L=0;L<w.length;L++)if(w[L].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(N)},this.getViewport=function(w){return w.copy(ke)},this.setViewport=function(w,L,W,H){w.isVector4?ke.set(w.x,w.y,w.z,w.w):ke.set(w,L,W,H),ge.viewport(N.copy(ke).multiplyScalar(on()).round())},this.getScissor=function(w){return w.copy(Ze)},this.setScissor=function(w,L,W,H){w.isVector4?Ze.set(w.x,w.y,w.z,w.w):Ze.set(w,L,W,H),ge.scissor(j.copy(Ze).multiplyScalar(on()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(w){ge.setScissorTest($e=w)},this.setOpaqueSort=function(w){Pe=w},this.setTransparentSort=function(w){Je=w},this.getClearColor=function(w){return w.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(w=!0,L=!0,W=!0){let H=0;if(w){let V=!1;if(ie!==null){let me=ie.texture.format;V=m.has(me)}if(V){let me=ie.texture.type,Me=p.has(me),fe=P.getClearColor(),ye=P.getClearAlpha(),Se=fe.r,Oe=fe.g,qe=fe.b;Me?(_[0]=Se,_[1]=Oe,_[2]=qe,_[3]=ye,B.clearBufferuiv(B.COLOR,0,_)):(S[0]=Se,S[1]=Oe,S[2]=qe,S[3]=ye,B.clearBufferiv(B.COLOR,0,S))}else H|=B.COLOR_BUFFER_BIT}L&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Re,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",be,!1),P.dispose(),pe.dispose(),$.dispose(),De.dispose(),Ie.dispose(),A.dispose(),se.dispose(),G.dispose(),ue.dispose(),Ae.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",rh),re.removeEventListener("sessionend",oh),Pi.stop()};function Re(w){w.preventDefault(),vr("WebGLRenderer: Context Lost."),D=!0}function Be(){vr("WebGLRenderer: Context Restored."),D=!1;let w=wt.autoReset,L=he.enabled,W=he.autoUpdate,H=he.needsUpdate,V=he.type;ze(),wt.autoReset=w,he.enabled=L,he.autoUpdate=W,he.needsUpdate=H,he.type=V}function be(w){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function st(w){let L=w.target;L.removeEventListener("dispose",st),Rt(L)}function Rt(w){hi(w),Ie.remove(w)}function hi(w){let L=Ie.get(w).programs;L!==void 0&&(L.forEach(function(W){ee.releaseProgram(W)}),w.isShaderMaterial&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,L,W,H,V,me){L===null&&(L=sn);let Me=V.isMesh&&V.matrixWorld.determinantAffine()<0,fe=nm(w,L,W,H,V);ge.setMaterial(H,Me);let ye=W.index,Se=1;if(H.wireframe===!0){if(ye=G.getWireframeAttribute(W),ye===void 0)return;Se=2}let Oe=W.drawRange,qe=W.attributes.position,ve=Oe.start*Se,Ke=(Oe.start+Oe.count)*Se;me!==null&&(ve=Math.max(ve,me.start*Se),Ke=Math.min(Ke,(me.start+me.count)*Se)),ye!==null?(ve=Math.max(ve,0),Ke=Math.min(Ke,ye.count)):qe!=null&&(ve=Math.max(ve,0),Ke=Math.min(Ke,qe.count));let _t=Ke-ve;if(_t<0||_t===1/0)return;ue.setup(V,H,fe,W,ye);let at,rt=K;if(ye!==null&&(at=M.get(ye),rt=de,rt.setIndex(at)),V.isMesh)H.wireframe===!0?(ge.setLineWidth(H.wireframeLinewidth*on()),rt.setMode(B.LINES)):rt.setMode(B.TRIANGLES);else if(V.isLine){let Ft=H.linewidth;Ft===void 0&&(Ft=1),ge.setLineWidth(Ft*on()),V.isLineSegments?rt.setMode(B.LINES):V.isLineLoop?rt.setMode(B.LINE_LOOP):rt.setMode(B.LINE_STRIP)}else V.isPoints?rt.setMode(B.POINTS):V.isSprite&&rt.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))rt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ft=V._multiDrawStarts,we=V._multiDrawCounts,Ht=V._multiDrawCount,tt=ye?M.get(ye).bytesPerElement:1,ki=Ie.get(H).currentProgram.getUniforms();for(let Ot=0;Ot<Ht;Ot++)ki.setValue(B,"_gl_DrawID",Ot),rt.render(Ft[Ot]/tt,we[Ot])}else if(V.isInstancedMesh)rt.renderInstances(ve,_t,V.count);else if(W.isInstancedBufferGeometry){let Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,we=Math.min(W.instanceCount,Ft);rt.renderInstances(ve,_t,we)}else rt.render(ve,_t)};function sh(w,L,W,H){U!==null&&w.isNodeMaterial&&U.setObject(H,w),vt===!0&&J.setState(w,W,!1),w.transparent===!0&&w.side===tn&&w.forceSinglePass===!1?(w.side=Xt,w.needsUpdate=!0,cr(w,L,H),w.side=Fn,w.needsUpdate=!0,cr(w,L,H),w.side=tn):cr(w,L,H)}this.compile=function(w,L,W=null){W===null&&(W=w),U!==null&&U.renderStart(w,L,W),E=$.get(W),E.init(L),v.push(E),W.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),w!==W&&w.traverseVisible(function(V){V.isLight&&V.layers.test(L.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),qt=this.localClippingEnabled,vt=J.init(this.clippingPlanes,qt),vt===!0&&J.setGlobalState(this.clippingPlanes,L),U!==null&&he.render(E.state.shadowsArray,W,L);let H=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let me=V.material;if(me)if(Array.isArray(me))for(let Me=0;Me<me.length;Me++){let fe=me[Me];sh(fe,W,L,V),H.add(fe)}else sh(me,W,L,V),H.add(me)}),E=v.pop(),U!==null&&U.renderEnd(),H},this.compileAsync=function(w,L,W=null){let H=this.compile(w,L,W);return new Promise(V=>{function me(){if(H.forEach(function(Me){let ye=Ie.get(Me).currentProgram;(ye===void 0||ye.isReady())&&H.delete(Me)}),H.size===0){V(w);return}setTimeout(me,10)}ut.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Mc=null;function em(w){Mc&&Mc(w)}function rh(){Pi.stop()}function oh(){Pi.start()}let Pi=new cf;Pi.setAnimationLoop(em),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(w){Mc=w,re.setAnimationLoop(w),w===null?Pi.stop():Pi.start()},re.addEventListener("sessionstart",rh),re.addEventListener("sessionend",oh),this.render=function(w,L){if(L!==void 0&&L.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(w,L);let W=re.enabled===!0&&re.isPresenting===!0,H=I!==null&&(ie===null||W)&&I.begin(C,ie);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(L),L=re.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,L,ie),E=$.get(w,v.length),E.init(L),E.state.textureUnits=De.getTextureUnits(),v.push(E),ft.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Lt.setFromArrayCamera(L):Ye.setFromProjectionMatrix(ft,hn,L.reversedDepth),qt=this.localClippingEnabled,vt=J.init(this.clippingPlanes,qt),T=pe.get(w,b.length),T.init(),b.push(T),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Me=C.xr.getDepthSensingMesh();Me!==null&&vc(Me,L,-1/0,C.sortObjects)}vc(w,L,0,C.sortObjects),T.finish(),U!==null&&U.updateLights(E.state.lightsArray),C.sortObjects===!0&&T.sort(Pe,Je),rn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,rn&&P.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),vt===!0&&J.beginShadows();let V=E.state.shadowsArray;if(he.render(V,w,L),vt===!0&&J.endShadows(),(H&&I.hasRenderPass())===!1){let Me=T.opaque,fe=T.transmissive;if(E.setupLights(),L.isArrayCamera){let ye=L.cameras;if(fe.length>0)for(let Se=0,Oe=ye.length;Se<Oe;Se++){let qe=ye[Se];ch(Me,fe,w,qe)}rn&&P.render(w);for(let Se=0,Oe=ye.length;Se<Oe;Se++){let qe=ye[Se];ah(T,w,qe,qe.viewport)}}else fe.length>0&&ch(Me,fe,w,L),rn&&P.render(w),ah(T,w,L)}ie!==null&&q===0&&(De.updateMultisampleRenderTarget(ie),De.updateRenderTargetMipmap(ie)),H&&I.end(C),w.isScene===!0&&w.onAfterRender(C,w,L),ue.resetDefaultState(),R=-1,F=null,v.pop(),v.length>0?(E=v[v.length-1],De.setTextureUnits(E.state.textureUnits),vt===!0&&J.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,b.pop(),b.length>0?T=b[b.length-1]:T=null,U!==null&&U.renderEnd()};function vc(w,L,W,H){if(w.visible===!1)return;if(w.layers.test(L.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(L);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Me=L.isArrayCamera?Lt:Ye;if(!w.frustumCulled||w.intersectsFrustum(Me)){H&&At.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ft);let fe=se.update(w),ye=w.material;ye.visible&&T.push(w,fe,ye,W,At.z,null,L)}}else if(w.isMesh||w.isLine||w.isPoints){let Me=L.isArrayCamera?Lt:Ye;if(!w.frustumCulled||w.intersectsFrustum(Me)){let fe=se.update(w),ye=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),At.copy(w.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),At.copy(fe.boundingSphere.center)),At.applyMatrix4(w.matrixWorld).applyMatrix4(ft)),Array.isArray(ye)){let Se=fe.groups;for(let Oe=0,qe=Se.length;Oe<qe;Oe++){let ve=Se[Oe],Ke=ye[ve.materialIndex];Ke&&Ke.visible&&T.push(w,fe,Ke,W,At.z,ve,L)}}else ye.visible&&T.push(w,fe,ye,W,At.z,null,L)}}}let me=w.children;for(let Me=0,fe=me.length;Me<fe;Me++)vc(me[Me],L,W,H)}function ah(w,L,W,H){let{opaque:V,transmissive:me,transparent:Me}=w;E.setupLightsView(W),vt===!0&&J.setGlobalState(C.clippingPlanes,W),H&&ge.viewport(N.copy(H)),V.length>0&&so(V,L,W),me.length>0&&so(me,L,W),Me.length>0&&so(Me,L,W),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ch(w,L,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let ve=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new en(1,1,{generateMipmaps:!0,type:ve?Sn:$t,minFilter:dn,samples:Math.max(4,ht.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}let me=E.state.transmissionRenderTarget[H.id],Me=H.viewport||N;me.setSize(Me.z*C.transmissionResolutionScale,Me.w*C.transmissionResolutionScale);let fe=C.getRenderTarget(),ye=C.getActiveCubeFace(),Se=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(z),ne=C.getClearAlpha(),ne<1&&C.setClearColor(16777215,.5),C.clear(),rn&&P.render(W);let Oe=C.toneMapping;C.toneMapping=On;let qe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),vt===!0&&J.setGlobalState(C.clippingPlanes,H),so(w,W,H),De.updateMultisampleRenderTarget(me),De.updateRenderTargetMipmap(me),ut.has("WEBGL_multisampled_render_to_texture")===!1){let ve=!1;for(let Ke=0,_t=L.length;Ke<_t;Ke++){let at=L[Ke],{object:rt,geometry:Ft,material:we,group:Ht}=at;if(we.side===tn&&rt.layers.test(H.layers)){let tt=we.side;we.side=Xt,we.needsUpdate=!0,lh(rt,W,H,Ft,we,Ht),we.side=tt,we.needsUpdate=!0,ve=!0}}ve===!0&&(De.updateMultisampleRenderTarget(me),De.updateRenderTargetMipmap(me))}C.setRenderTarget(fe,ye,Se),C.setClearColor(z,ne),qe!==void 0&&(H.viewport=qe),C.toneMapping=Oe}function so(w,L,W){let H=L.isScene===!0?L.overrideMaterial:null;for(let V=0,me=w.length;V<me;V++){let Me=w[V],{object:fe,geometry:ye,group:Se}=Me,Oe=Me.material;Oe.allowOverride===!0&&H!==null&&(Oe=H),fe.layers.test(W.layers)&&lh(fe,L,W,ye,Oe,Se)}}function lh(w,L,W,H,V,me){U!==null&&V.isNodeMaterial&&U.setObject(w,V),w.onBeforeRender(C,L,W,H,V,me),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(C,L,W,H,w,me),V.transparent===!0&&V.side===tn&&V.forceSinglePass===!1?(V.side=Xt,V.needsUpdate=!0,C.renderBufferDirect(W,L,H,V,w,me),V.side=Fn,V.needsUpdate=!0,C.renderBufferDirect(W,L,H,V,w,me),V.side=tn):C.renderBufferDirect(W,L,H,V,w,me),w.onAfterRender(C,L,W,H,V,me)}function uh(w){let L=0;for(let W of w)W.texture!==null&&L++;return L}function cr(w,L,W){L.isScene!==!0&&(L=sn);let H=Ie.get(w),V=E.state.lights,me=E.state.shadowsArray,Me=V.state.version,fe=ee.getParameters(w,V.state,me,L,W,E.state.lightProbeGridArray),ye=ee.getProgramCacheKey(fe),Se=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;let Oe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=A.get(w.envMap||H.environment,Oe),H.envMapRotation=H.environment!==null&&w.envMap===null?L.environmentRotation:w.envMapRotation,Se===void 0&&(w.addEventListener("dispose",st),Se=new Map,H.programs=Se,H.programVariants=new Map);let qe=Se.get(ye);if(qe!==void 0){if(H.currentProgram===qe&&H.lightsStateVersion===Me)return dh(w,fe),qe}else fe.uniforms=ee.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,W,fe),w.onBeforeCompile(fe,C),qe=ee.acquireProgram(fe,ye),Se.set(ye,qe),H.uniforms=fe.uniforms;let ve=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ve.clippingPlanes=J.uniform),dh(w,fe),H.needsLights=sm(w),H.lightsStateVersion=Me,H.needsLights&&(ve.ambientLightColor.value=V.state.ambient,ve.lightProbe.value=V.state.probe,ve.sunLights.value=V.state.sun,ve.sunLightShadows.value=V.state.sunShadow,ve.directionalLights.value=V.state.directional,ve.directionalLightShadows.value=V.state.directionalShadow,ve.spotLights.value=V.state.spot,ve.spotLightShadows.value=V.state.spotShadow,ve.rectAreaLights.value=V.state.rectArea,ve.ltc_1.value=V.state.rectAreaLTC1,ve.ltc_2.value=V.state.rectAreaLTC2,ve.pointLights.value=V.state.point,ve.pointLightShadows.value=V.state.pointShadow,ve.hemisphereLights.value=V.state.hemi,ve.sunShadowMatrix.value=V.state.sunShadowMatrix,ve.sunShadowCascade.value=V.state.sunShadowCascade,ve.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ve.spotLightMatrix.value=V.state.spotLightMatrix,ve.spotLightMap.value=V.state.spotLightMap,ve.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=uh(E.state.lightProbeGridArray),H.currentProgram=qe,H.uniformsList=null,qe}function tm(w,L,W,H,V){let me=Ie.get(w),Me=me.currentProgram.id+","+H+","+V,fe=me.programVariants.get(Me);return fe===void 0?(fe=cr(w,L,W),me.programVariants.set(Me,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=H,me.toneMapping=V),fe}function hh(w){if(w.uniformsList===null){let L=w.currentProgram.getUniforms();w.uniformsList=$s.seqWithValue(L.seq,w.uniforms)}return w.uniformsList}function dh(w,L){let W=Ie.get(w);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function nm(w,L,W,H,V){L.isScene!==!0&&(L=sn),De.resetTextureUnits();let me=L.fog,Me=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,fe=ie===null?C.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ge.workingColorSpace,ye=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Se=A.get(H.envMap||Me,ye),Oe=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qe=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ve=!!W.morphAttributes.position,Ke=!!W.morphAttributes.normal,_t=!!W.morphAttributes.color,at=On;H.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(at=C.toneMapping);let rt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ft=rt!==void 0?rt.length:0,we=Ie.get(H),Ht=E.state.lights;if(vt===!0&&(qt===!0||w!==F)){let pt=w===F&&H.id===R;J.setState(H,w,pt)}let tt=!1,ki=!1;H.version===we.__version?we.needsLights&&we.lightsStateVersion!==Ht.state.version||V.isBatchedMesh&&we.batching===!1||!V.isBatchedMesh&&we.batching===!0||V.isBatchedMesh&&we.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&we.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&we.instancing===!1||!V.isInstancedMesh&&we.instancing===!0||V.isSkinnedMesh&&we.skinning===!1||!V.isSkinnedMesh&&we.skinning===!0||V.isInstancedMesh&&we.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&we.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&we.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&we.instancingMorph===!1&&V.morphTexture!==null||we.envMap!==Se||H.fog===!0&&we.fog!==me||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==J.numPlanes||we.numIntersection!==J.numIntersection)||we.vertexAlphas!==Oe||we.vertexTangents!==qe||we.morphTargets!==ve||we.morphNormals!==Ke||we.morphColors!==_t||we.morphTargetsCount!==Ft||we.numLightProbeGrids!==uh(E.state.lightProbeGridArray)?tt=!0:(we.outputColorSpace!==fe||we.toneMapping!==at)&&(ki=!0):(tt=!0,we.__version=H.version);let Ot=we.currentProgram;(tt===!0||ki===!0)&&(Ot=ki===!0?tm(H,L,V,fe,at):cr(H,L,V),U&&H.isNodeMaterial&&U.onUpdateProgram(H,Ot,we));let ro=!1,di=!1,Ii=!1,je=Ot.getUniforms(),Nt=we.uniforms;if(ge.useProgram(Ot.program)&&(ro=!0,di=!0,Ii=!0),H.id!==R&&(R=H.id,di=!0),ro||F!==w){ge.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),je.setValue(B,"projectionMatrix",w.projectionMatrix),je.setValue(B,"viewMatrix",w.matrixWorldInverse);let Ct=je.map.cameraPosition;Ct!==void 0&&Ct.setValue(B,En.setFromMatrixPosition(w.matrixWorld)),ht.logarithmicDepthBuffer&&je.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&je.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),F!==w&&(F=w,di=!0,Ii=!0)}if(we.needsLights&&(Ht.state.sunShadowMap.length>0&&je.setValue(B,"sunShadowMap",Ht.state.sunShadowMap,De),Ht.state.directionalShadowMap.length>0&&je.setValue(B,"directionalShadowMap",Ht.state.directionalShadowMap,De),Ht.state.spotShadowMap.length>0&&je.setValue(B,"spotShadowMap",Ht.state.spotShadowMap,De),Ht.state.pointShadowMap.length>0&&je.setValue(B,"pointShadowMap",Ht.state.pointShadowMap,De)),V.isSkinnedMesh){je.setOptional(B,V,"bindMatrix"),je.setOptional(B,V,"bindMatrixInverse");let pt=V.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),je.setValue(B,"boneTexture",pt.boneTexture,De))}V.isBatchedMesh&&(je.setOptional(B,V,"batchingTexture"),je.setValue(B,"batchingTexture",V._matricesTexture,De),je.setOptional(B,V,"batchingIdTexture"),je.setValue(B,"batchingIdTexture",V._indirectTexture,De),je.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&je.setValue(B,"batchingColorTexture",V._colorsTexture,De));let bn=W.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&Q.update(V,W,Ot),(di||we.receiveShadow!==V.receiveShadow)&&(we.receiveShadow=V.receiveShadow,je.setValue(B,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null&&(Nt.envMapIntensity.value=L.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=j_()),di){if(je.setValue(B,"toneMappingExposure",C.toneMappingExposure),we.needsLights&&im(Nt,Ii),me&&H.fog===!0&&le.refreshFogUniforms(Nt,me),le.refreshMaterialUniforms(Nt,H,ce,xe,E.state.transmissionRenderTarget[w.id]),we.needsLights&&we.numLightProbeGrids>0){let pt=x,Ct=0;for(let Wn of E.state.lightProbeGridArray)Wn.texture!==null&&(pt.textures[Ct]=Wn.texture,pt.min[Ct]=Wn.boundingBox.min,pt.max[Ct]=Wn.boundingBox.max,pt.resolution[Ct]=Wn.resolution,Ct++);for(let Wn in pt)pt[Wn].length=Ct;Nt.probesSH.value=pt.textures,Nt.probesMin.value=pt.min,Nt.probesMax.value=pt.max,Nt.probesResolution.value=pt.resolution}$s.upload(B,hh(we),Nt,De)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&($s.upload(B,hh(we),Nt,De),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&je.setValue(B,"center",V.center),je.setValue(B,"modelViewMatrix",V.modelViewMatrix),je.setValue(B,"normalMatrix",V.normalMatrix),je.setValue(B,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let pt=H.uniformsGroups;for(let Ct=0,Wn=pt.length;Ct<Wn;Ct++){let ph=pt[Ct];Ae.update(ph,Ot),Ae.bind(ph,Ot)}}return Ot}function im(w,L){w.ambientLightColor.needsUpdate=L,w.lightProbe.needsUpdate=L,w.sunLights.needsUpdate=L,w.sunLightShadows.needsUpdate=L,w.directionalLights.needsUpdate=L,w.directionalLightShadows.needsUpdate=L,w.pointLights.needsUpdate=L,w.pointLightShadows.needsUpdate=L,w.spotLights.needsUpdate=L,w.spotLightShadows.needsUpdate=L,w.rectAreaLights.needsUpdate=L,w.hemisphereLights.needsUpdate=L}function sm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(w,L,W){let H=Ie.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ie.get(w.texture).__webglTexture=L,Ie.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,L){let W=Ie.get(w);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(w,L=0,W=0){ie=w,Z=L,q=W;let H=null,V=!1,me=!1;if(w){let fe=Ie.get(w);if(fe.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(B.FRAMEBUFFER,fe.__webglFramebuffer),N.copy(w.viewport),j.copy(w.scissor),te=w.scissorTest,ge.viewport(N),ge.scissor(j),ge.setScissorTest(te),R=-1;return}else if(fe.__webglFramebuffer===void 0)De.setupRenderTarget(w);else if(fe.__hasExternalTextures)De.rebindTextures(w,Ie.get(w.texture).__webglTexture,Ie.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Oe=w.depthTexture;if(fe.__boundDepthTexture!==Oe){if(Oe!==null&&Ie.has(Oe)&&(w.width!==Oe.image.width||w.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(w)}}let ye=w.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(me=!0);let Se=Ie.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Se[L])?H=Se[L][W]:H=Se[L],V=!0):w.samples>0&&De.useMultisampledRTT(w)===!1?H=Ie.get(w).__webglMultisampledFramebuffer:Array.isArray(Se)?H=Se[W]:H=Se,N.copy(w.viewport),j.copy(w.scissor),te=w.scissorTest}else N.copy(ke).multiplyScalar(ce).floor(),j.copy(Ze).multiplyScalar(ce).floor(),te=$e;if(W!==0&&(H=X),ge.bindFramebuffer(B.FRAMEBUFFER,H)&&ge.drawBuffers(w,H),ge.viewport(N),ge.scissor(j),ge.setScissorTest(te),V){let fe=Ie.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+L,fe.__webglTexture,W)}else if(me){let fe=L;for(let ye=0;ye<w.textures.length;ye++){let Se=Ie.get(w.textures[ye]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ye,Se.__webglTexture,W,fe)}}else if(w!==null&&W!==0){let fe=Ie.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fe.__webglTexture,W)}R=-1};function fh(w){let L=Ie.get(w);return(L.__readFormat!==w.format||L.__readType!==w.type)&&(L.__readFormat=w.format,L.__readType=w.type,L.__formatReadable=ht.textureFormatReadable(w.format),L.__typeReadable=ht.textureTypeReadable(w.type)),L}this.readRenderTargetPixels=function(w,L,W,H,V,me,Me,fe=0){if(!(w&&w.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(ye=ye[Me],Array.isArray(ye)&&(ye=ye[0])),ye){ge.bindFramebuffer(B.FRAMEBUFFER,ye);try{let Se=w.textures[fe],Oe=Se.format,qe=Se.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+fe);let ve=fh(Se);if(ve.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=w.width-H&&W>=0&&W<=w.height-V&&B.readPixels(L,W,H,V,oe.convert(Oe),oe.convert(qe),me)}finally{let Se=ie!==null?Ie.get(ie).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(w,L,W,H,V,me,Me,fe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ie.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Me!==void 0&&(ye=ye[Me],Array.isArray(ye)&&(ye=ye[0])),ye)if(L>=0&&L<=w.width-H&&W>=0&&W<=w.height-V){ge.bindFramebuffer(B.FRAMEBUFFER,ye);let Se=w.textures[fe],Oe=Se.format,qe=Se.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+fe);let ve=fh(Se);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ke),B.bufferData(B.PIXEL_PACK_BUFFER,me.byteLength,B.STREAM_READ),B.readPixels(L,W,H,V,oe.convert(Oe),oe.convert(qe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let _t=ie!==null?Ie.get(ie).__webglFramebuffer:null;ge.bindFramebuffer(B.FRAMEBUFFER,_t);let at=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Nd(B,at,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ke),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ke),B.deleteSync(at),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,L=null,W=0){let H=Math.pow(2,-W),V=Math.floor(w.image.width*H),me=Math.floor(w.image.height*H),Me=L!==null?L.x:0,fe=L!==null?L.y:0;De.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,Me,fe,V,me),ge.unbindTexture()},this.copyTextureToTexture=function(w,L,W=null,H=null,V=0,me=0){let Me,fe,ye,Se,Oe,qe,ve,Ke,_t,at=w.isCompressedTexture?w.mipmaps[me]:w.image;if(W!==null)Me=W.max.x-W.min.x,fe=W.max.y-W.min.y,ye=W.isBox3?W.max.z-W.min.z:1,Se=W.min.x,Oe=W.min.y,qe=W.isBox3?W.min.z:0;else{let je=Math.pow(2,-V);Me=Math.floor(at.width*je),fe=Math.floor(at.height*je),w.isDataArrayTexture?ye=at.depth:w.isData3DTexture?ye=Math.floor(at.depth*je):ye=1,Se=0,Oe=0,qe=0}H!==null?(ve=H.x,Ke=H.y,_t=H.z):(ve=0,Ke=0,_t=0);let rt=oe.convert(L.format),Ft=oe.convert(L.type),we;L.isData3DTexture?(De.setTexture3D(L,0),we=B.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(De.setTexture2DArray(L,0),we=B.TEXTURE_2D_ARRAY):(De.setTexture2D(L,0),we=B.TEXTURE_2D),ge.activeTexture(B.TEXTURE0),ge.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,L.flipY),ge.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ge.pixelStorei(B.UNPACK_ALIGNMENT,L.unpackAlignment);let Ht=ge.getParameter(B.UNPACK_ROW_LENGTH),tt=ge.getParameter(B.UNPACK_IMAGE_HEIGHT),ki=ge.getParameter(B.UNPACK_SKIP_PIXELS),Ot=ge.getParameter(B.UNPACK_SKIP_ROWS),ro=ge.getParameter(B.UNPACK_SKIP_IMAGES);ge.pixelStorei(B.UNPACK_ROW_LENGTH,at.width),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,at.height),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,Se),ge.pixelStorei(B.UNPACK_SKIP_ROWS,Oe),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,qe);let di=w.isDataArrayTexture||w.isData3DTexture,Ii=L.isDataArrayTexture||L.isData3DTexture;if(w.isDepthTexture){let je=Ie.get(w),Nt=Ie.get(L),bn=Ie.get(je.__renderTarget),pt=Ie.get(Nt.__renderTarget);ge.bindFramebuffer(B.READ_FRAMEBUFFER,bn.__webglFramebuffer),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Ct=0;Ct<ye;Ct++)di&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ie.get(w).__webglTexture,V,qe+Ct),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ie.get(L).__webglTexture,me,_t+Ct)),B.blitFramebuffer(Se,Oe,Se+Me,Oe+fe,ve,Ke,ve+Me,Ke+fe,B.DEPTH_BUFFER_BIT,B.NEAREST);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Ie.has(w)){let je=Ie.get(w),Nt=Ie.get(L);ge.bindFramebuffer(B.READ_FRAMEBUFFER,k),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,Y);for(let bn=0;bn<ye;bn++)di?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,je.__webglTexture,V,qe+bn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,je.__webglTexture,V),Ii?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.__webglTexture,me,_t+bn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nt.__webglTexture,me),V!==0?B.blitFramebuffer(Se,Oe,Se+Me,Oe+fe,ve,Ke,ve+Me,Ke+fe,B.COLOR_BUFFER_BIT,B.NEAREST):Ii?B.copyTexSubImage3D(we,me,ve,Ke,_t+bn,Se,Oe,Me,fe):B.copyTexSubImage2D(we,me,ve,Ke,Se,Oe,Me,fe);ge.bindFramebuffer(B.READ_FRAMEBUFFER,null),ge.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ii?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(we,me,ve,Ke,_t,Me,fe,ye,rt,Ft,at.data):L.isCompressedArrayTexture?B.compressedTexSubImage3D(we,me,ve,Ke,_t,Me,fe,ye,rt,at.data):B.texSubImage3D(we,me,ve,Ke,_t,Me,fe,ye,rt,Ft,at):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,me,ve,Ke,Me,fe,rt,Ft,at.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,me,ve,Ke,at.width,at.height,rt,at.data):B.texSubImage2D(B.TEXTURE_2D,me,ve,Ke,Me,fe,rt,Ft,at);ge.pixelStorei(B.UNPACK_ROW_LENGTH,Ht),ge.pixelStorei(B.UNPACK_IMAGE_HEIGHT,tt),ge.pixelStorei(B.UNPACK_SKIP_PIXELS,ki),ge.pixelStorei(B.UNPACK_SKIP_ROWS,Ot),ge.pixelStorei(B.UNPACK_SKIP_IMAGES,ro),me===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&B.generateMipmap(we),ge.unbindTexture()},this.initRenderTarget=function(w){Ie.get(w).__webglFramebuffer===void 0&&De.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?De.setTextureCube(w,0):w.isData3DTexture?De.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?De.setTexture2DArray(w,0):De.setTexture2D(w,0),ge.unbindTexture()},this.resetState=function(){Z=0,q=0,ie=null,ge.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}};function $l(i,e){if(e===El)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Zs||e===Xr){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Zs)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function yf(i){let e=new Map,t=new Map,n=i.clone();return xf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function xf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)xf(i.children[n],e.children[n],t)}var ss=class extends Ln{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new iu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new Qa(t,Ve.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Qa(t,Ve.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new bu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ai.extractUrlBase(e);o=ai.resolveURL(l,this.path)}else o=ai.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new zs(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ef){try{o[Ve.KHR_BINARY_GLTF]=new _u(e)}catch(d){s&&s(d);return}r=JSON.parse(o[Ve.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Eu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case Ve.KHR_MATERIALS_UNLIT:o[d]=new tu;break;case Ve.KHR_DRACO_MESH_COMPRESSION:o[d]=new yu(r,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:o[d]=new xu;break;case Ve.KHR_MESH_QUANTIZATION:o[d]=new Mu;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function J_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function mt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},eu=class{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ee(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Vt);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Dn(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Fr(u),l.distance=d;break;case"spot":l=new Gs(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Hn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},tu=class{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return Mn}extendParams(e,t,n){let s=[];e.color=new Ee(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Vt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,gt))}return Promise.all(s)}},nu=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},iu=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(r,r)}return Promise.all(s)}},su=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},ru=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},ou=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},au=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ee(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Vt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,gt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},cu=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},lu=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ee().setRGB(r[0],r[1],r[2],Vt),Promise.all(s)}},uu=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},hu=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ee().setRGB(r[0],r[1],r[2],Vt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,gt)),Promise.all(s)}},du=class{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},fu=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return mt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=mt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},pu=class{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},mu=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},gu=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Qa=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},bu=class{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==pn.TRIANGLES&&l.mode!==pn.TRIANGLE_STRIP&&l.mode!==pn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let g of d){let y=new Ue,m=new O,p=new Qt,_=new O(1,1,1),S=new Ls(g.geometry,g.material,h);for(let T=0;T<h;T++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,T),c.SCALE&&_.fromBufferAttribute(c.SCALE,T),S.setMatrixAt(T,y.compose(m,p,_));let x=null;for(let T in c)if(T==="_COLOR_0"){let E=c[T];S.instanceColor=new Qn(E.array,E.itemSize,E.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(x===null){let b=S.geometry;x=new dt,x.name=b.name;for(let v in b.attributes)x.setAttribute(v,b.attributes[v]);for(let v in b.morphAttributes)x.morphAttributes[v]=b.morphAttributes[v];b.index!==null&&x.setIndex(b.index),x.morphTargetsRelative=b.morphTargetsRelative;for(let v of b.groups)x.addGroup(v.start,v.count,v.materialIndex);b.boundingBox!==null&&(x.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(x.boundingSphere=b.boundingSphere.clone()),x.drawRange.start=b.drawRange.start,x.drawRange.count=b.drawRange.count,x.userData=Object.assign({},b.userData),S.geometry=x}let E=c[T];x.setAttribute(T,new Qn(E.array,E.itemSize,E.normalized))}lt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Ef="glTF",jr=12,Mf={JSON:1313821514,BIN:5130562},_u=class{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,jr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ef)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-jr,r=new DataView(e,jr),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Mf.JSON){let l=new Uint8Array(e,jr+o,a);this.content=n.decode(l)}else if(c===Mf.BIN){let l=jr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},yu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let d=wu[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=wu[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],f=Js[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let y=f.attributes[g],m=c[g];m!==void 0&&(y.normalized=m)}d(f)},a,l,Vt,h)})})}},xu=class{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Mu=class{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}},ec=class extends In{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,d=(n-t)/u,h=d*d,f=h*d,g=e*l,y=g-l,m=-2*f+3*h,p=f-h,_=1-m,S=p-h+d;for(let x=0;x!==a;x++){let T=o[y+x+a],E=o[y+x+c]*u,b=o[g+x+a],v=o[g+x]*u;r[x]=_*T+S*E+m*b+p*v}return r}},Q_=new Qt,vu=class extends ec{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Q_.fromArray(r).normalize().toArray(r),r}},pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vf={9728:bt,9729:St,9984:ca,9985:qs,9986:Qi,9987:dn},wf={33071:un,33648:ws,10497:xi},jl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ti={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ey={CUBICSPLINE:void 0,LINEAR:Bi,STEP:Ui},Jl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ty(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new qi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fn})),i.DefaultMaterial}function is(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Hn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ny(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function iy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function sy(i){let e,t=i.extensions&&i.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ql(t.attributes):e=i.indices+":"+Ql(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ql(i.targets[n]);return e}function Ql(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Su(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ry(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var oy=new Ue,Eu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new J_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Ki(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Or(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zs(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return is(r,a,s),Hn(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ai.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=jl[s.type],a=Js[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new kt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=jl[s.type],l=Js[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,m;if(f&&f!==d){let p=Math.floor(h/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(_);S||(y=new l(a,p*f,s.count*f/u),S=new Cs(y,f/u),t.cache.add(_,S)),m=new Ps(S,c,h%f/u,g)}else a===null?y=new l(s.count*c):y=new l(a,h,s.count*c),m=new kt(y,c,g);if(s.sparse!==void 0){let p=jl.SCALAR,_=Js[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,T=new _(o[1],S,s.sparse.count*p),E=new l(o[2],x,s.sparse.count*c);a!==null&&(m=new kt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,v=T.length;b<v;b++){let I=T[b];if(m.setX(I,E[b*c]),c>=2&&m.setY(I,E[b*c+1]),c>=3&&m.setZ(I,E[b*c+2]),c>=4&&m.setW(I,E[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=vf[h.magFilter]||St,u.minFilter=vf[h.minFilter]||dn,u.wrapS=wf[h.wrapS]||xi,u.wrapT=wf[h.wrapT]||xi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==bt&&u.minFilter!==St,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(f,g){t.parse(h,f,g)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(f,g){let y=f;t.isImageBitmapLoader===!0&&(y=function(m){let p=new It(m);p.needsUpdate=!0,f(p)}),t.load(ai.resolveURL(h,r.path),y,void 0,g)})})}let d=u.then(function(h){return l===!0&&a.revokeObjectURL(c),Hn(h,o),h.userData.mimeType=o.mimeType||ry(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ve.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Wi,Dt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Gi,Dt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return qi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Ve.KHR_MATERIALS_UNLIT]){let d=s[Ve.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new Ee(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Vt),a.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,gt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=tn);let u=r.alphaMode||Jl.OPAQUE;if(u===Jl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Jl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Mn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ce(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==Mn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Mn){let d=r.emissiveFactor;a.emissive=new Ee().setRGB(d[0],d[1],d[2],Vt)}return r.emissiveTexture!==void 0&&o!==Mn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,gt)),Promise.all(l).then(function(){let d=new o(a);return r.name&&(d.name=r.name),Hn(d,r),t.associations.set(d,{materials:e}),r.extensions&&is(s,d,r),d})}createUniqueName(e){let t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Sf(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=sy(l),d=s[u];if(d)o.push(d.promise);else{let h;l.extensions&&l.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Sf(new dt,l,t),l.mode===pn.TRIANGLE_STRIP?h=h.then(f=>$l(f,Xr)):l.mode===pn.TRIANGLE_FAN&&(h=h.then(f=>$l(f,Zs))),s[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?ty(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let y=u[f],m=o[f],p,_=l[f];if(m.mode===pn.TRIANGLES||m.mode===pn.TRIANGLE_STRIP||m.mode===pn.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,x=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");S&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=S&&x?new Ar(y,_):new Fe(y,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===pn.LINES)p=new Ns(y,_);else if(m.mode===pn.LINE_STRIP)p=new Vi(y,_);else if(m.mode===pn.LINE_LOOP)p=new Cr(y,_);else if(m.mode===pn.POINTS)p=new Ds(y,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&iy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Hn(p,r),m.extensions&&is(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&is(s,d[0],r),d[0];let h=new ct;r.extensions&&is(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xt(Qe.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Nn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Hn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d){a.push(d);let h=new Ue;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Rr(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],g=s.samplers[f.sampler],y=f.target,m=y.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,_=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(g),u.push(y))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],y=d[3],m=d[4],p=[];for(let S=0,x=h.length;S<x;S++){let T=h[S],E=f[S],b=g[S],v=y[S],I=m[S];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let C=n._createAnimationTracks(T,E,b,v,I);if(C)for(let D=0;D<C.length;D++)p.push(C[D])}let _=new Nr(r,void 0,p);return Hn(_,s),_})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,oy)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,g=d[0];u.pivot=new O().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new ks:l.length>1?u=new ct:l.length===1?u=l[0]:u=new lt,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),Hn(u,r),r.extensions&&is(n,u,r),r.matrix!==void 0){let d=new Ue;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ct;n.name&&(r.name=s.createUniqueName(n.name)),Hn(r,n),n.extensions&&is(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++){let h=c[u];h.parent!==null?r.add(yf(h)):r.add(h)}let l=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof Dt||h instanceof It)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Ti[r.path]===Ti.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Ti[r.path]){case Ti.weights:u=si;break;case Ti.rotation:u=ri;break;case Ti.translation:case Ti.scale:u=wi;break;default:n.itemSize===1?u=si:u=wi;break}let d=s.interpolation!==void 0?ey[s.interpolation]:Bi,h=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let y=new u(c[f]+"."+Ti[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),o.push(y)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Su(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ri?vu:ec;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ay(i,e,t){let n=e.attributes,s=new Mt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){let u=Su(Js[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,c=new O;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let y=Su(Js[h.componentType]);c.multiplyScalar(y)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Kt;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Sf(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=wu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Ge.workingColorSpace!==Vt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ge.workingColorSpace}" not supported.`),Hn(i,e),ay(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ny(i,e.targets,t):i})}function Tf(i){let e=i*(1-i);return{spread:i,lift:.74*i+.4*e,pitch:-.64*i}}var Af={version:1,species:[{species_sci:"Acanthis flammea",species_common:"Common Redpoll",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#75685b",breast:"#d95b65",belly:"#eeece6",crown:"#8e8377",cheek:"#a69589",throat:"#23201f",eye:"#1c1b1e",beak:"#dcb332",crest:"#8e8377",wing:"#4a423b",wingtip:"#332e2a",tail:"#38332f",tailtip:"#302b28",leg:"#292524"},marks:{forehead:"#c61a21",wingbars:"#efede6"}},{species_sci:"Accipiter cooperii",species_common:"Cooper's Hawk",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.4,colors:{back:"#66707c",breast:"#cf9468",belly:"#ece4d8",crown:"#2f3238",cheek:"#a0978f",throat:"#eee9e0",eye:"#d4501e",beak:"#2a2a2e",crest:"#2f3238",wing:"#6b7480",wingtip:"#4e545d",tail:"#6e7580",tailtip:"#3b3e44",leg:"#e8b830"},marks:{}},{species_sci:"Accipiter striatus",species_common:"Sharp-shinned Hawk",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male",crest:!1,size:1.3,colors:{back:"#4c5460",breast:"#c26c49",belly:"#d69174",crown:"#3d434d",cheek:"#b36649",throat:"#f0ede6",eye:"#a82419",beak:"#2a2d32",crest:"#3d434d",wing:"#48505b",wingtip:"#33373e",tail:"#525a66",tailtip:"#2b2e33",leg:"#dfb324"},marks:{}},{species_sci:"Actitis macularius",species_common:"Spotted Sandpiper",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#8a7a5c",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#84755a",cheek:"#b8ab92",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#e07a3a",crest:"#84755a",wing:"#8a7a5c",wingtip:"#5e5240",tail:"#7e6f53",tailtip:"#4a4034",leg:"#e0c4a0"},marks:{eyestripe:"#4a3e2e",eyebrow:"#f3f1ea",backbars:"#4a3e2e",spots:"#1c1b1e"}},{species_sci:"Agelaius phoeniceus",species_common:"Red-winged Blackbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#1c1b1e",breast:"#1c1b1e",belly:"#1c1b1e",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#0e0d0f",beak:"#232226",crest:"#1c1b1e",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#26252a"},marks:{wingbars:"#e8d9a0",wingpatch:"#d8361f"}},{species_sci:"Aix sponsa",species_common:"Wood Duck",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.5,colors:{back:"#1e241f",breast:"#6e2c22",belly:"#f3f1ea",crown:"#1f4d30",cheek:"#211c26",throat:"#f3f1ea",eye:"#d9261c",beak:"#e0463a",crest:"#1a3b28",wing:"#1c2838",wingtip:"#3b4c63",tail:"#1c201e",tailtip:"#1c201e",leg:"#cf962b"},marks:{eyebrow:"#f3f1ea",eyering:"#e32b1e",flanks:"#c9bc97"}},{species_sci:"Ammodramus savannarum",species_common:"Grasshopper Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:.88,colors:{back:"#8a6a4e",breast:"#dcc49a",belly:"#ece4d2",crown:"#5a4232",cheek:"#c99a68",throat:"#ece2cc",eye:"#1c1b1e",beak:"#c8a49a",crest:"#5a4232",wing:"#8c6248",wingtip:"#7e746a",tail:"#8a7a68",tailtip:"#7e7062",leg:"#e0a898"},marks:{eyering:"#f3f1ea",crownstripe:"#c9b69a"}},{species_sci:"Anas acuta",species_common:"Northern Pintail",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#9c9c9a",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#4a3326",cheek:"#5a3e2c",throat:"#5a3e2c",eye:"#2a1f1a",beak:"#5f6b78",crest:"#4a3326",wing:"#8f8f8d",wingtip:"#4a4a4c",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#7a7d82"},marks:{rump:"#1c1b1e",flanks:"#a5a5a3"}},{species_sci:"Anas crecca",species_common:"Green-winged Teal",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.4,colors:{back:"#8a8a87",breast:"#c4a57e",belly:"#e2c97a",crown:"#8a3e22",cheek:"#9a4526",throat:"#6e3020",eye:"#2a1d18",beak:"#3a3d42",crest:"#8a3e22",wing:"#8c8c8a",wingtip:"#6f6c66",tail:"#4a4a4c",tailtip:"#2a2a2c",leg:"#7a7b78"},marks:{eyestripe:"#1f5e5a",eyebrow:"#e6d9a8",flanks:"#9a9a96",wingpatch:"#f3f1ea"}},{species_sci:"Anas platyrhynchos",species_common:"Mallard",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#8a8075",breast:"#663125",belly:"#d9d7d1",crown:"#075742",cheek:"#075742",throat:"#075742",eye:"#3a2418",beak:"#efba32",crest:"#075742",wing:"#9a8f84",wingtip:"#6e655d",tail:"#1c1b1e",tailtip:"#f3f1ea",leg:"#e8742a"},marks:{bib:"#f3f1ea",rump:"#1c1b1e",tailsides:"#f3f1ea"}},{species_sci:"Anas rubripes",species_common:"American Black Duck",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#382e28",breast:"#3d322b",belly:"#352b25",crown:"#362d26",cheek:"#a69680",throat:"#b0a18b",eye:"#1c1b1e",beak:"#bfc258",crest:"#362d26",wing:"#3d332c",wingtip:"#26211e",tail:"#332a24",tailtip:"#453a32",leg:"#cf5838"},marks:{eyestripe:"#362d26",eyebrow:"#b8a892"}},{species_sci:"Anser albifrons",species_common:"Greater White-fronted Goose",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#7a6e60",breast:"#968a7a",belly:"#8c8070",crown:"#6e6052",cheek:"#7a6c5c",throat:"#7d6f5f",eye:"#1c1b1e",beak:"#e59a7a",crest:"#6e6052",wing:"#75695c",wingtip:"#4a423b",tail:"#5a5048",tailtip:"#f3f1ea",leg:"#f08a30"},marks:{forehead:"#f3f1ea",rump:"#f3f1ea",spots:"#2a2522"}},{species_sci:"Anser caerulescens",species_common:"Snow Goose",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult white morph",crest:!1,size:1.5,colors:{back:"#f3f1ea",breast:"#f3f1ea",belly:"#eceae2",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#d46b64",crest:"#f3f1ea",wing:"#f3f1ea",wingtip:"#1c1b1e",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#9e5858"},marks:{}},{species_sci:"Anthus rubescens",species_common:"American Pipit",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1,colors:{back:"#7b7467",breast:"#dfc3a0",belly:"#e7d2b2",crown:"#787064",cheek:"#8a7e6e",throat:"#ede2ca",eye:"#1c1b1e",beak:"#3a3430",crest:"#787064",wing:"#6e6658",wingtip:"#4e473f",tail:"#3f3b37",tailtip:"#3f3b37",leg:"#3a302a"},marks:{eyebrow:"#e8d8ba",moustache:"#5a4e42",streaks:"#6a5a4a",wingbars:"#d9cdb1",tailsides:"#f3f1ea"}},{species_sci:"Antigone canadensis",species_common:"Sandhill Crane",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.5,colors:{back:"#a9a6a1",breast:"#bab7b2",belly:"#b1aea9",crown:"#c4253a",cheek:"#eae7df",throat:"#efede6",eye:"#e07a2c",beak:"#2a2a2d",crest:"#a9a6a1",wing:"#a7a29b",wingtip:"#8b857d",tail:"#8f8981",tailtip:"#726d66",leg:"#3a3a3d"},marks:{}},{species_sci:"Archilochus colubris",species_common:"Ruby-throated Hummingbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.8,colors:{back:"#5e7f3e",breast:"#f0eee6",belly:"#d3d0c2",crown:"#5a7a3c",cheek:"#2f302b",throat:"#c4202a",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#5a7a3c",wing:"#5f5650",wingtip:"#4a4340",tail:"#3a3036",tailtip:"#2a2428",leg:"#2a2826"},marks:{flanks:"#7f8a5e"}},{species_sci:"Ardea alba",species_common:"Great Egret",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#f3f1ea",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#e8c832",beak:"#e8a62a",crest:"#f3f1ea",wing:"#f3f1ea",wingtip:"#f3f1ea",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#1c1b1e"},marks:{eyering:"#8fcf4a"}},{species_sci:"Ardea herodias",species_common:"Great Blue Heron",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.5,colors:{back:"#7f8c9c",breast:"#a3a8ae",belly:"#6e7580",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#e8c63a",beak:"#e0a838",crest:"#1c1b1e",wing:"#8593a3",wingtip:"#3e4652",tail:"#6f7b8a",tailtip:"#5e6976",leg:"#4a4a48"},marks:{eyebrow:"#1c1b1e",streaks:"#3a3a40"}},{species_sci:"Aythya affinis",species_common:"Lesser Scaup",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#dcded9",breast:"#1c1b1e",belly:"#f3f1ea",crown:"#1e1c24",cheek:"#1e1c24",throat:"#1c1b1e",eye:"#f2bd16",beak:"#95acc2",crest:"#1e1c24",wing:"#989a9c",wingtip:"#2d2a29",tail:"#222021",tailtip:"#222021",leg:"#4d5359"},marks:{backbars:"#2e2d30",rump:"#1e1d1f"}},{species_sci:"Aythya americana",species_common:"Redhead",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#7d7e7d",breast:"#1c1b1e",belly:"#efede6",crown:"#9c3414",cheek:"#9c3414",throat:"#9c3414",eye:"#f5b800",beak:"#b2c6d1",crest:"#9c3414",wing:"#8c8d8b",wingtip:"#6b6259",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#667078"},marks:{rump:"#1c1b1e",flanks:"#b8b8b3"}},{species_sci:"Aythya collaris",species_common:"Ring-necked Duck",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#1c1b1e",breast:"#1c1b1e",belly:"#f3f1ea",crown:"#1f1c24",cheek:"#1f1c24",throat:"#1c1b1e",eye:"#f5a600",beak:"#7e8c99",crest:"#1f1c24",wing:"#222421",wingtip:"#363836",tail:"#232225",tailtip:"#1c1b1e",leg:"#686e73"},marks:{flanks:"#b8b7b0"}},{species_sci:"Aythya marila",species_common:"Greater Scaup",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#c0c2c4",breast:"#1c1b1e",belly:"#f3f1ea",crown:"#18281d",cheek:"#1d3123",throat:"#19231c",eye:"#f5c211",beak:"#9eb2c7",crest:"#18281d",wing:"#b0b3b6",wingtip:"#29292c",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#545a60"},marks:{rump:"#1c1b1e"}},{species_sci:"Aythya valisineria",species_common:"Canvasback",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#e5e5e2",breast:"#1e1d20",belly:"#ebeae4",crown:"#5c2614",cheek:"#873a19",throat:"#6e2d14",eye:"#e31b1b",beak:"#212123",crest:"#5c2614",wing:"#dedfda",wingtip:"#98999b",tail:"#1e1d20",tailtip:"#1e1d20",leg:"#5c6268"},marks:{forehead:"#241c19",rump:"#1e1d20"}},{species_sci:"Baeolophus bicolor",species_common:"Tufted Titmouse",source:"hand",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description+notes",plumage:"adult",crest:!0,size:.9,colors:{back:"#757d85",breast:"#e5dfd3",belly:"#ddd6c8",crown:"#757d85",cheek:"#dfd9cd",throat:"#ebe6dc",eye:"#1c1b1e",beak:"#26292e",crest:"#757d85",wing:"#6b737b",wingtip:"#585f67",tail:"#687078",tailtip:"#5e656d",leg:"#5d6975"},marks:{frontlet:"#232122",flanks:"#d4a77c"}},{species_sci:"Bombycilla cedrorum",species_common:"Cedar Waxwing",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.1,colors:{back:"#9a8068",breast:"#b39874",belly:"#d9cf82",crown:"#a5805e",cheek:"#a8875f",throat:"#9f7f5c",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#a5805e",wing:"#77777c",wingtip:"#4a4a50",tail:"#6e6e74",tailtip:"#e2c02e",leg:"#1c1b1e"},marks:{eyestripe:"#1c1b1e",wingspots:"#d42a1e"}},{species_sci:"Bonasa umbellus",species_common:"Ruffed Grouse",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, rufous morph",crest:!0,size:1.45,colors:{back:"#785a42",breast:"#bfa27e",belly:"#d9c8ae",crown:"#73563f",cheek:"#9c8269",throat:"#cbb79b",eye:"#362218",beak:"#3d3936",crest:"#59402c",wing:"#6e5139",wingtip:"#3b322b",tail:"#b8763d",tailtip:"#1e1d1f",leg:"#7d746b"},marks:{eyebrow:"#e3d6c1",nape:"#171c22",spots:"#59402b"}},{species_sci:"Botaurus lentiginosus",species_common:"American Bittern",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#6b4c30",breast:"#e5d4b3",belly:"#ebddc2",crown:"#75482b",cheek:"#ae936c",throat:"#f0eadc",eye:"#dfb838",beak:"#a59449",crest:"#75482b",wing:"#63462b",wingtip:"#2f2d2c",tail:"#6b4c30",tailtip:"#5c4027",leg:"#858d3b"},marks:{eyebrow:"#dec89f",moustache:"#222120",streaks:"#884a20"}},{species_sci:"Branta canadensis",species_common:"Canada Goose",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.5,colors:{back:"#8a7563",breast:"#ddd5c9",belly:"#d6ccbf",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#1c1b1e",wing:"#7f6b5a",wingtip:"#3b3633",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#2a292c"},marks:{eyestripe:"#1c1b1e",bib:"#1c1b1e",rump:"#f3f1ea"}},{species_sci:"Branta hutchinsii",species_common:"Cackling Goose",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#6b5c4f",breast:"#7c6d5f",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#181617",beak:"#232326",crest:"#1c1b1e",wing:"#6e5f52",wingtip:"#222021",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#2b2a2d"},marks:{eyestripe:"#1c1b1e",nape:"#1c1b1e",bib:"#1c1b1e",rump:"#f3f1ea",flanks:"#635549"}},{species_sci:"Bucephala albeola",species_common:"Bufflehead",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.35,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#1f3629",throat:"#2b1c30",eye:"#161416",beak:"#8e96a0",crest:"#f3f1ea",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#585a5e",tailtip:"#585a5e",leg:"#d68a92"},marks:{forehead:"#1e1b2e",nape:"#f3f1ea",wingpatch:"#f3f1ea"}},{species_sci:"Bucephala clangula",species_common:"Common Goldeneye",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1f3a2a",cheek:"#1f4a30",throat:"#1c2e24",eye:"#e8c81e",beak:"#1c1b1e",crest:"#1f3a2a",wing:"#f3f1ea",wingtip:"#1c1b1e",tail:"#2a2a2e",tailtip:"#2a2a2e",leg:"#e89a2c"},marks:{}},{species_sci:"Buteo jamaicensis",species_common:"Red-tailed Hawk",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, light morph",crest:!1,size:1.5,colors:{back:"#5e4330",breast:"#f0e6d3",belly:"#e8d9bf",crown:"#55392a",cheek:"#6b4c35",throat:"#e9dcc6",eye:"#5a3420",beak:"#3a3537",crest:"#55392a",wing:"#6a4c36",wingtip:"#3e2c22",tail:"#bb5a30",tailtip:"#a64a26",leg:"#e2c24c"},marks:{streaks:"#5a3d26"}},{species_sci:"Buteo lagopus",species_common:"Rough-legged Hawk",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, light morph",crest:!1,size:1.5,colors:{back:"#6e543d",breast:"#e8dcc4",belly:"#4a3528",crown:"#e2d6bf",cheek:"#e0d3ba",throat:"#ebe1cc",eye:"#3b2a1e",beak:"#2a2a2e",crest:"#e2d6bf",wing:"#6b5039",wingtip:"#3a2c24",tail:"#efebe0",tailtip:"#3a2c24",leg:"#d9c8a8"},marks:{streaks:"#5a4232"}},{species_sci:"Buteo lineatus",species_common:"Red-shouldered Hawk",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#6b4a32",breast:"#c9783e",belly:"#d9a273",crown:"#86674a",cheek:"#a8805a",throat:"#e3cfae",eye:"#3a2418",beak:"#3a3a3e",crest:"#86674a",wing:"#6b4a32",wingtip:"#2a2522",tail:"#2a2522",tailtip:"#f3f1ea",leg:"#e8c22e"},marks:{wingspots:"#f3f1ea",wingpatch:"#b8582a"}},{species_sci:"Buteo platypterus",species_common:"Broad-winged Hawk",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, light morph",crest:!1,size:1.4,colors:{back:"#5a4232",breast:"#9a5a3a",belly:"#e6d6c0",crown:"#5c4434",cheek:"#6e5442",throat:"#ebe4d6",eye:"#3a2418",beak:"#2e2b2b",crest:"#5c4434",wing:"#5a4332",wingtip:"#3a2e26",tail:"#2b2826",tailtip:"#ece8de",leg:"#e0b83a"},marks:{}},{species_sci:"Butorides virescens",species_common:"Green Heron",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.45,colors:{back:"#3b4843",breast:"#6c3833",belly:"#6a696d",crown:"#1f2a2c",cheek:"#6c3833",throat:"#ebe6d8",eye:"#e8b820",beak:"#2a2a2c",crest:"#1f2a2c",wing:"#2e3a35",wingtip:"#283030",tail:"#283030",tailtip:"#283030",leg:"#d9824a"},marks:{moustache:"#ebe6d8"}},{species_sci:"Calidris melanotos",species_common:"Pectoral Sandpiper",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.15,colors:{back:"#6e5236",breast:"#b8a488",belly:"#f3f1ea",crown:"#7a5536",cheek:"#b59d80",throat:"#e8e0d2",eye:"#1c1b1e",beak:"#3b332b",crest:"#7a5536",wing:"#7a5c3e",wingtip:"#3a2e26",tail:"#4a3a2e",tailtip:"#2e2622",leg:"#c9b13a"},marks:{eyebrow:"#e6dccb"}},{species_sci:"Calidris minutilla",species_common:"Least Sandpiper",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:.85,colors:{back:"#7a5a3a",breast:"#a88f70",belly:"#f3f1ea",crown:"#5e4330",cheek:"#a08a6c",throat:"#e8e0d0",eye:"#1c1b1e",beak:"#2a2622",crest:"#5e4330",wing:"#6e5034",wingtip:"#3a2e26",tail:"#4a3c30",tailtip:"#3a302a",leg:"#b8a040"},marks:{eyebrow:"#e2d6c0"}},{species_sci:"Calidris pusilla",species_common:"Semipalmated Sandpiper",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:.85,colors:{back:"#6b5947",breast:"#d1c8bc",belly:"#f3f1ea",crown:"#66503d",cheek:"#a89a8c",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#212124",crest:"#66503d",wing:"#80705f",wingtip:"#2b2623",tail:"#594f46",tailtip:"#332e2a",leg:"#232426"},marks:{eyestripe:"#544437",eyebrow:"#f3f1ea"}},{species_sci:"Cardellina canadensis",species_common:"Canada Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#5e6b78",breast:"#f2d218",belly:"#edd226",crown:"#56626e",cheek:"#56626e",throat:"#f5d616",eye:"#1c1b1e",beak:"#4a484c",crest:"#56626e",wing:"#55616d",wingtip:"#464f59",tail:"#525e6a",tailtip:"#464f59",leg:"#d98850"},marks:{moustache:"#1c1b1e",eyering:"#f3f1ea",forehead:"#23252b",bib:"#1c1b1e"}},{species_sci:"Cardellina pusilla",species_common:"Wilson's Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#6d7c1e",breast:"#e8c115",belly:"#dec018",crown:"#1c1c1e",cheek:"#efc314",throat:"#f5c814",eye:"#18171a",beak:"#695b53",crest:"#1c1c1e",wing:"#57651b",wingtip:"#414a1a",tail:"#58661c",tailtip:"#46501a",leg:"#85654d"},marks:{eyebrow:"#ffd114",frontlet:"#f7b812"}},{species_sci:"Cardinalis cardinalis",species_common:"Northern Cardinal",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.15,colors:{back:"#b8413a",breast:"#de3a2a",belly:"#d4473a",crown:"#e0402c",cheek:"#dc3c2c",throat:"#1c1b1e",eye:"#1c1b1e",beak:"#ff6132",crest:"#e0402c",wing:"#a8433b",wingtip:"#8e4a44",tail:"#9c403a",tailtip:"#8a3b36",leg:"#b5827c"},marks:{eyestripe:"#1c1b1e"}},{species_sci:"Cathartes aura",species_common:"Turkey Vulture",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult",crest:!1,size:1.5,colors:{back:"#242226",breast:"#242124",belly:"#262325",crown:"#a8293b",cheek:"#b82d3e",throat:"#a8293b",eye:"#382522",beak:"#ece6dc",crest:"#a8293b",wing:"#3c312b",wingtip:"#4a413b",tail:"#292525",tailtip:"#292525",leg:"#a68984"},marks:{}},{species_sci:"Catharus fuscescens",species_common:"Veery",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.05,colors:{back:"#b07a45",breast:"#e6d3b4",belly:"#efebe2",crown:"#b0743f",cheek:"#c29b70",throat:"#ece0c8",eye:"#1c1b1e",beak:"#6e6258",crest:"#b0743f",wing:"#b27b46",wingtip:"#a5713f",tail:"#b07a45",tailtip:"#a8733f",leg:"#cfa89c"},marks:{}},{species_sci:"Catharus guttatus",species_common:"Hermit Thrush",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.05,colors:{back:"#7a6146",breast:"#f2efe6",belly:"#f0ede4",crown:"#7a5f42",cheek:"#8a7055",throat:"#f3f0e6",eye:"#1c1b1e",beak:"#38302c",crest:"#7a5f42",wing:"#7d6040",wingtip:"#5c432c",tail:"#9c4f27",tailtip:"#914722",leg:"#ad8376"},marks:{eyering:"#f3eee1",flanks:"#a39586",spots:"#3d281a"}},{species_sci:"Catharus minimus",species_common:"Gray-cheeked Thrush",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.05,colors:{back:"#76695a",breast:"#e6e1d5",belly:"#efece4",crown:"#73675a",cheek:"#8e887f",throat:"#ece8df",eye:"#1c1b1e",beak:"#4a4038",crest:"#73675a",wing:"#7a6b59",wingtip:"#6e6150",tail:"#71645a",tailtip:"#6c5f54",leg:"#c9a99a"},marks:{spots:"#3a3330"}},{species_sci:"Catharus ustulatus",species_common:"Swainson's Thrush",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.05,colors:{back:"#6e6353",breast:"#e6d3b8",belly:"#eeece6",crown:"#6e6353",cheek:"#85755f",throat:"#ecd6b4",eye:"#1c1b1e",beak:"#38322d",crest:"#6e6353",wing:"#665b4c",wingtip:"#50463a",tail:"#685d4e",tailtip:"#685d4e",leg:"#a88574"},marks:{moustache:"#453b30",eyering:"#f2d8aa",flanks:"#8a8173",spots:"#4a4035"}},{species_sci:"Centronyx henslowii",species_common:"Henslow's Sparrow",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:.85,colors:{back:"#6b4a35",breast:"#d8cdb0",belly:"#eae7de",crown:"#2b2721",cheek:"#96954f",throat:"#edeae0",eye:"#1c1b1e",beak:"#bfa6a0",crest:"#2b2721",wing:"#914d31",wingtip:"#696144",tail:"#7d543c",tailtip:"#694835",leg:"#dbb8b2"},marks:{eyestripe:"#24211d",eyebrow:"#a8a548",moustache:"#24211d",eyering:"#efece2",crownstripe:"#dbd5b6",streaks:"#29241f"}},{species_sci:"Certhia americana",species_common:"Brown Creeper",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.85,colors:{back:"#6b5238",breast:"#f2efe7",belly:"#e8e0cc",crown:"#5c4530",cheek:"#6a5640",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#4a3e33",crest:"#5c4530",wing:"#5a4430",wingtip:"#3e3226",tail:"#7a6248",tailtip:"#6c5640",leg:"#a98466"},marks:{eyebrow:"#ece6d8",rump:"#a5784c",wingbars:"#d9bd85"}},{species_sci:"Chaetura pelagica",species_common:"Chimney Swift",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, sexes alike",crest:!1,size:.9,colors:{back:"#57514a",breast:"#6b645b",belly:"#5f5850",crown:"#4f4a44",cheek:"#5e5850",throat:"#a49c90",eye:"#141314",beak:"#1c1b1e",crest:"#4f4a44",wing:"#2f2c2a",wingtip:"#252322",tail:"#4a4540",tailtip:"#2e2b29",leg:"#3a3532"},marks:{}},{species_sci:"Charadrius semipalmatus",species_common:"Semipalmated Plover",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.1,colors:{back:"#7a6a58",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#7a6a58",cheek:"#1c1b1e",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#e07a2a",crest:"#7a6a58",wing:"#7a6a58",wingtip:"#4a3f35",tail:"#6e604f",tailtip:"#2a2522",leg:"#e08a3a"},marks:{eyering:"#e8832e",forehead:"#f3f1ea",nape:"#f3f1ea",bib:"#1c1b1e"}},{species_sci:"Charadrius vociferus",species_common:"Killdeer",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.3,colors:{back:"#7d6448",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#6f5a42",cheek:"#6f5a42",throat:"#f3f1ea",eye:"#2a1a14",beak:"#1c1b1e",crest:"#6f5a42",wing:"#7d6448",wingtip:"#3a3029",tail:"#b8743a",tailtip:"#1c1b1e",leg:"#c9bfa8"},marks:{eyebrow:"#f3f1ea",eyering:"#e0452a",forehead:"#f3f1ea",bib:"#1c1b1e",rump:"#d98a3a"}},{species_sci:"Chordeiles minor",species_common:"Common Nighthawk",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.3,colors:{back:"#6b5e4e",breast:"#75665a",belly:"#a8987f",crown:"#5e5244",cheek:"#6a5c4b",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#2a2520",crest:"#5e5244",wing:"#62574a",wingtip:"#3a332c",tail:"#5a4e42",tailtip:"#3e362e",leg:"#6b5a4c"},marks:{}},{species_sci:"Chroicocephalus philadelphia",species_common:"Bonaparte's Gull",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.35,colors:{back:"#b7bcc4",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#202125",cheek:"#202125",throat:"#202125",eye:"#161618",beak:"#1c1b1e",crest:"#202125",wing:"#b7bcc4",wingtip:"#202125",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#cc4e2a"},marks:{eyering:"#f3f1ea",rump:"#f3f1ea"}},{species_sci:"Circus hudsonius",species_common:"Northern Harrier",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#6e7075",breast:"#f1efe8",belly:"#f3f1ea",crown:"#73757a",cheek:"#8a8c91",throat:"#a0a2a7",eye:"#f5c700",beak:"#2b2c30",crest:"#73757a",wing:"#76787d",wingtip:"#222124",tail:"#7e8085",tailtip:"#505155",leg:"#eba81b"},marks:{bib:"#a4a6ab",rump:"#f3f1ea",spots:"#b56b43"}},{species_sci:"Cistothorus palustris",species_common:"Marsh Wren",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#8a5a34",breast:"#ece6d8",belly:"#d6b488",crown:"#4a3424",cheek:"#c9b49a",throat:"#f1ede3",eye:"#1c1b1e",beak:"#5e4a3a",crest:"#4a3424",wing:"#9a6236",wingtip:"#7a5030",tail:"#8c5c36",tailtip:"#5e3e26",leg:"#b8805e"},marks:{eyebrow:"#f3f1ea",backstripe:"#2a2420"}},{species_sci:"Cistothorus stellaris",species_common:"Sedge Wren",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding (sexes alike)",crest:!1,size:.8,colors:{back:"#86684a",breast:"#e6d4b2",belly:"#dcb98a",crown:"#5e4632",cheek:"#c9a674",throat:"#eee6d6",eye:"#1c1b1e",beak:"#9c8568",crest:"#5e4632",wing:"#8e6c46",wingtip:"#755739",tail:"#8a6a45",tailtip:"#6f5236",leg:"#d2b694"},marks:{eyebrow:"#e2d1ae",flanks:"#d3a066"}},{species_sci:"Clangula hyemalis",species_common:"Long-tailed Duck",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, spring",crest:!1,size:1.5,colors:{back:"#eae8e1",breast:"#1e1c1e",belly:"#f2f0e8",crown:"#f0ede4",cheek:"#3d322c",throat:"#f2f0e8",eye:"#7a3322",beak:"#e26d69",crest:"#f0ede4",wing:"#eceae2",wingtip:"#36241c",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#5a636b"},marks:{eyering:"#f3f1ea",bib:"#f2f0e8",backstripe:"#1e1c1e",tailsides:"#f3f1ea"}},{species_sci:"Coccyzus americanus",species_common:"Yellow-billed Cuckoo",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.3,colors:{back:"#8b7f70",breast:"#f3f1ea",belly:"#efece2",crown:"#857b70",cheek:"#7a7068",throat:"#f3f1ea",eye:"#2a2422",beak:"#e8b830",crest:"#857b70",wing:"#9c7a58",wingtip:"#b5683a",tail:"#4a4440",tailtip:"#f3f1ea",leg:"#8a8f99"},marks:{}},{species_sci:"Coccyzus erythropthalmus",species_common:"Black-billed Cuckoo",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.25,colors:{back:"#6b5341",breast:"#f2f0e8",belly:"#eae8e0",crown:"#6e594b",cheek:"#756050",throat:"#ede7d8",eye:"#1c1b1e",beak:"#26292e",crest:"#6e594b",wing:"#694e3a",wingtip:"#594130",tail:"#665141",tailtip:"#786556",leg:"#6b7682"},marks:{eyering:"#db1f1f"}},{species_sci:"Colaptes auratus",species_common:"Northern Flicker",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, yellow-shafted",crest:!1,size:1.3,colors:{back:"#a08a70",breast:"#eee2c8",belly:"#f0e6c6",crown:"#8e8e93",cheek:"#d8b8a0",throat:"#dcbca6",eye:"#100e13",beak:"#2c3036",crest:"#8e8e93",wing:"#9a8266",wingtip:"#6a5838",tail:"#2a2622",tailtip:"#1c1b1e",leg:"#7e7572"},marks:{moustache:"#1c1b1e",nape:"#d42a1f",bib:"#1c1b1e",backbars:"#1c1b1e",rump:"#f3f1ea",spots:"#1c1b1e"}},{species_sci:"Colinus virginianus",species_common:"Northern Bobwhite",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#8a4835",breast:"#b5745e",belly:"#e8e1d5",crown:"#593124",cheek:"#1e1c1e",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#2d2e30",crest:"#593124",wing:"#824532",wingtip:"#635248",tail:"#73787d",tailtip:"#666b70",leg:"#8a7e73"},marks:{eyebrow:"#f3f1ea",bib:"#1e1c1e",flanks:"#9c4228",streaks:"#292322"}},{species_sci:"Columba livia",species_common:"Rock Pigeon",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.25,colors:{back:"#b8bfcc",breast:"#a3abbc",belly:"#aab1c0",crown:"#8f98ab",cheek:"#8f98ab",throat:"#8a93a6",eye:"#e0782a",beak:"#3a3638",crest:"#8f98ab",wing:"#c6ccd8",wingtip:"#6f7480",tail:"#8a909c",tailtip:"#2b2a2f",leg:"#d9506a"},marks:{bib:"#4f9b84",wingbars:"#2a292e"}},{species_sci:"Contopus virens",species_common:"Eastern Wood-Pewee",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, sexes alike",crest:!1,size:.95,colors:{back:"#6e6a60",breast:"#a9a69c",belly:"#e8e6dc",crown:"#5f5b54",cheek:"#7a766e",throat:"#e4e2da",eye:"#1c1b1e",beak:"#3a3734",crest:"#5f5b54",wing:"#56524c",wingtip:"#4a4743",tail:"#5a5752",tailtip:"#4e4b47",leg:"#2a2826"},marks:{wingbars:"#cfcbbf"}},{species_sci:"Coragyps atratus",species_common:"Black Vulture",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult",crest:!1,size:1.5,colors:{back:"#211f21",breast:"#211f21",belly:"#1e1c1e",crown:"#595554",cheek:"#615c5a",throat:"#595554",eye:"#3a231a",beak:"#827d76",crest:"#595554",wing:"#242224",wingtip:"#1b1a1c",tail:"#1b1a1c",tailtip:"#1b1a1c",leg:"#9c9b94"},marks:{}},{species_sci:"Corthylio calendula",species_common:"Ruby-crowned Kinglet",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.8,colors:{back:"#7a7d4e",breast:"#c9c7a0",belly:"#d6d2a8",crown:"#6f7248",cheek:"#7f8358",throat:"#cfcca8",eye:"#1c1b1e",beak:"#2a2a2c",crest:"#6f7248",wing:"#5f6440",wingtip:"#3e4230",tail:"#5f6440",tailtip:"#4a4e34",leg:"#3a3430"},marks:{eyering:"#f3f1ea",crownstripe:"#e8402a",wingbars:"#f3f1ea"}},{species_sci:"Corvus brachyrhynchos",species_common:"American Crow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, sexes alike",crest:!1,size:1.45,colors:{back:"#1c1b1e",breast:"#1c1b1e",belly:"#1c1b1e",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#2a2224",beak:"#1a191c",crest:"#1c1b1e",wing:"#1e1d24",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#1a191c"},marks:{}},{species_sci:"Corvus corax",species_common:"Common Raven",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, sexes alike",crest:!1,size:1.5,colors:{back:"#1c1b22",breast:"#1c1b20",belly:"#1c1b1e",crown:"#1c1b22",cheek:"#1c1b20",throat:"#1e1d22",eye:"#141316",beak:"#1a191c",crest:"#1c1b22",wing:"#1e1d26",wingtip:"#1a1a20",tail:"#1c1b22",tailtip:"#1c1b22",leg:"#1a191c"},marks:{}},{species_sci:"Cyanocitta cristata",species_common:"Blue Jay",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, sexes alike (no seasonal change)",crest:!0,size:1.25,colors:{back:"#5b7fc9",breast:"#e2e3e6",belly:"#f3f1ea",crown:"#6a90d8",cheek:"#e8e9ec",throat:"#efefec",eye:"#1c1b1e",beak:"#27262a",crest:"#6a90d8",wing:"#3f8fd8",wingtip:"#3a6fc0",tail:"#4a9ee0",tailtip:"#3f86d0",leg:"#3a3a40"},marks:{eyestripe:"#1c1b1e",bib:"#1c1b1e",wingbars:"#f3f1ea"}},{species_sci:"Cygnus buccinator",species_common:"Trumpeter Swan",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.5,colors:{back:"#f3f1ea",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#f3f1ea",wing:"#f3f1ea",wingtip:"#f3f1ea",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#1c1b1e"},marks:{}},{species_sci:"Cygnus columbianus",species_common:"Tundra Swan",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, all-white swan",crest:!1,size:1.5,colors:{back:"#f3f1ea",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#f3f1ea",wing:"#f3f1ea",wingtip:"#f3f1ea",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#1c1b1e"},marks:{}},{species_sci:"Cygnus olor",species_common:"Mute Swan",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#f3f1ea",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#e0784a",crest:"#f3f1ea",wing:"#f3f1ea",wingtip:"#f3f1ea",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#2a292c"},marks:{}},{species_sci:"Dolichonyx oryzivorus",species_common:"Bobolink",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#1c1b1e",breast:"#1c1b1e",belly:"#1c1b1e",crown:"#efe2b0",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#1a1414",beak:"#4a494e",crest:"#efe2b0",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#5a4c44"},marks:{forehead:"#1c1b1e",nape:"#efe2b0",rump:"#f3f1ea",wingpatch:"#f3f1ea"}},{species_sci:"Dryobates pubescens",species_common:"Downy Woodpecker",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male",crest:!1,size:.8,colors:{back:"#1c1b1e",breast:"#ece8df",belly:"#e8e4da",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#4b4f59",crest:"#1c1b1e",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#667079"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",moustache:"#1c1b1e",nape:"#d42a2a",backstripe:"#f3f1ea",wingspots:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Dryobates villosus",species_common:"Hairy Woodpecker",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male",crest:!1,size:1.2,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#4b4f59",crest:"#1c1b1e",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#667079"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",moustache:"#1c1b1e",nape:"#d62a1e",backstripe:"#f3f1ea",wingspots:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Dryocopus pileatus",species_common:"Pileated Woodpecker",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male",crest:!0,size:1.5,colors:{back:"#19191e",breast:"#1c1b1e",belly:"#1f1e22",crown:"#e21f21",cheek:"#f5f2e8",throat:"#f5f2e8",eye:"#15110f",beak:"#3c4049",crest:"#e21f21",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#5a5c60"},marks:{eyestripe:"#19191e",eyebrow:"#f5f2e8",moustache:"#e21f21"}},{species_sci:"Dumetella carolinensis",species_common:"Gray Catbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#6a6c74",breast:"#7b7d85",belly:"#8a3f2a",crown:"#1c1b1e",cheek:"#6e7078",throat:"#7d7f87",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#1c1b1e",wing:"#5f6169",wingtip:"#4a4b52",tail:"#2a2a2e",tailtip:"#232326",leg:"#2e2d30"},marks:{}},{species_sci:"Empidonax alnorum",species_common:"Alder Flycatcher",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:.9,colors:{back:"#75705c",breast:"#c7c4b4",belly:"#eae8d8",crown:"#6b6654",cheek:"#7d7866",throat:"#f0eee6",eye:"#1c1b1e",beak:"#7a5b3e",crest:"#6b6654",wing:"#363029",wingtip:"#453e35",tail:"#574f44",tailtip:"#574f44",leg:"#262528"},marks:{eyering:"#ebe7dc",wingbars:"#e6e2d5"}},{species_sci:"Empidonax minimus",species_common:"Least Flycatcher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.85,colors:{back:"#837a60",breast:"#d9d9cc",belly:"#ecebdc",crown:"#7a705c",cheek:"#8e8876",throat:"#ecebe3",eye:"#1c1b1e",beak:"#7a5e48",crest:"#7a705c",wing:"#5c4b3e",wingtip:"#54463b",tail:"#5e5044",tailtip:"#54473c",leg:"#2a2628"},marks:{eyering:"#f3f1ea",wingbars:"#f0eee4"}},{species_sci:"Empidonax traillii",species_common:"Willow Flycatcher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.9,colors:{back:"#76765c",breast:"#d9d9cc",belly:"#ecebd6",crown:"#7f796a",cheek:"#8b8678",throat:"#f1f0e8",eye:"#1c1b1e",beak:"#8a7663",crest:"#7f796a",wing:"#4f473b",wingtip:"#3f3931",tail:"#5a5246",tailtip:"#524a3f",leg:"#2a292c"},marks:{wingbars:"#e4e0cc"}},{species_sci:"Empidonax virescens",species_common:"Acadian Flycatcher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, sexes alike",crest:!1,size:.9,colors:{back:"#7a7f5e",breast:"#d9dcc0",belly:"#eef0d2",crown:"#767b5c",cheek:"#80856a",throat:"#e6e6d6",eye:"#1c1b1e",beak:"#5a4a40",crest:"#767b5c",wing:"#4e4a48",wingtip:"#545050",tail:"#625f58",tailtip:"#5a5752",leg:"#3a3a40"},marks:{eyering:"#ece9d8",wingbars:"#e8e5d0"}},{species_sci:"Eremophila alpestris",species_common:"Horned Lark",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.1,colors:{back:"#9a7a5e",breast:"#f0ece4",belly:"#f3f1ea",crown:"#7e604a",cheek:"#ebe4c4",throat:"#ece2a8",eye:"#1c1b1e",beak:"#3a3a3e",crest:"#1c1b1e",wing:"#8e6a4e",wingtip:"#5e4a3c",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#3a3330"},marks:{eyestripe:"#1c1b1e",eyebrow:"#ece6c8",moustache:"#1c1b1e",forehead:"#1c1b1e",bib:"#1c1b1e",flanks:"#c49a7a"}},{species_sci:"Euphagus carolinus",species_common:"Rusty Blackbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#1e1f22",breast:"#1d1d20",belly:"#1c1b1e",crown:"#1e1f22",cheek:"#1d1d20",throat:"#1d1d20",eye:"#efe6a2",beak:"#1a1a1c",crest:"#1e1f22",wing:"#1f2423",wingtip:"#1c1f1f",tail:"#1c1d1f",tailtip:"#1c1d1f",leg:"#1a1a1c"},marks:{}},{species_sci:"Falco columbarius",species_common:"Merlin",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.35,colors:{back:"#5e6f86",breast:"#d9a46a",belly:"#e0b47e",crown:"#5a6a80",cheek:"#d8c3a0",throat:"#f0ebdf",eye:"#1c1b1e",beak:"#4a4f5a",crest:"#5a6a80",wing:"#5e6f86",wingtip:"#2e3138",tail:"#64758c",tailtip:"#1c1b1e",leg:"#e8c23a"},marks:{eyebrow:"#e6d6b8",streaks:"#6a4128"}},{species_sci:"Falco sparverius",species_common:"American Kestrel",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.25,colors:{back:"#c4643a",breast:"#e8c49a",belly:"#efe3cf",crown:"#7d8aa8",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#6f7a8a",crest:"#7d8aa8",wing:"#7f8ca6",wingtip:"#2a2829",tail:"#c4643a",tailtip:"#1c1b1e",leg:"#e8a33a"},marks:{moustache:"#1c1b1e",crownstripe:"#c4643a",backbars:"#1c1b1e",spots:"#1c1b1e",wingspots:"#1c1b1e"}},{species_sci:"Fulica americana",species_common:"American Coot",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.45,colors:{back:"#3f3e41",breast:"#3b393b",belly:"#373638",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#ba1e26",beak:"#f2ebe2",crest:"#1c1b1e",wing:"#3f3e41",wingtip:"#2c2b2e",tail:"#2a292c",tailtip:"#2a292c",leg:"#9a9b36"},marks:{frontlet:"#f2ebe2"}},{species_sci:"Gallinago delicata",species_common:"Wilson's Snipe",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.2,colors:{back:"#3b291d",breast:"#ab8865",belly:"#f0eee6",crown:"#36251a",cheek:"#cfb593",throat:"#ede7db",eye:"#1c1b1e",beak:"#4f443e",crest:"#36251a",wing:"#6e5038",wingtip:"#3d2e24",tail:"#8c5432",tailtip:"#d9c4a3",leg:"#8c9182"},marks:{eyestripe:"#36251a",eyebrow:"#ead9ba",crownstripe:"#ead9ba",backstripe:"#e6d4b3",flanks:"#6b5340"}},{species_sci:"Gavia immer",species_common:"Common Loon",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.5,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1d2824",cheek:"#1d2824",throat:"#1d2824",eye:"#b3121a",beak:"#2a2a2e",crest:"#1d2824",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#2a2a2e"},marks:{backbars:"#f3f1ea",wingspots:"#f3f1ea"}},{species_sci:"Geothlypis formosa",species_common:"Kentucky Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.88,colors:{back:"#5d6b34",breast:"#f2d310",belly:"#dfc51c",crown:"#1e2022",cheek:"#5d6b34",throat:"#fae008",eye:"#18171a",beak:"#484346",crest:"#1e2022",wing:"#566331",wingtip:"#434a2d",tail:"#535f30",tailtip:"#464f2a",leg:"#dfb9b8"},marks:{eyestripe:"#1c1b1e",eyebrow:"#fae008",moustache:"#1c1b1e",eyering:"#fae008",flanks:"#869336"}},{species_sci:"Geothlypis trichas",species_common:"Common Yellowthroat",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.83,colors:{back:"#7f7a45",breast:"#e6cf43",belly:"#e9e3c4",crown:"#86784a",cheek:"#1c1b1e",throat:"#f2d02a",eye:"#1c1b1e",beak:"#2a2828",crest:"#86784a",wing:"#857650",wingtip:"#766a4a",tail:"#8a8a3c",tailtip:"#7e7c3a",leg:"#c99a7a"},marks:{eyebrow:"#d9d8cf",forehead:"#1c1b1e"}},{species_sci:"Haemorhous mexicanus",species_common:"House Finch",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, red",crest:!1,size:1,colors:{back:"#907761",breast:"#d64a4d",belly:"#e8dfcf",crown:"#bd4340",cheek:"#946651",throat:"#dc3b40",eye:"#1c1b1e",beak:"#9c938a",crest:"#bd4340",wing:"#8a705a",wingtip:"#614b40",tail:"#6e5745",tailtip:"#6e5745",leg:"#8c6c63"},marks:{forehead:"#dc3b40",rump:"#dc3b40",streaks:"#725846"}},{species_sci:"Haemorhous purpureus",species_common:"Purple Finch",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.95,colors:{back:"#8c3636",breast:"#de546d",belly:"#f0ece6",crown:"#be1931",cheek:"#8f2030",throat:"#cc2943",eye:"#1c1b1e",beak:"#b38e74",crest:"#be1931",wing:"#693c34",wingtip:"#3d2c26",tail:"#47352e",tailtip:"#47352e",leg:"#4d3b3a"},marks:{rump:"#db3b56",flanks:"#e38695",wingbars:"#bd555a"}},{species_sci:"Haliaeetus leucocephalus",species_common:"Bald Eagle",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.5,colors:{back:"#3b2b1f",breast:"#36271c",belly:"#33251b",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f1efe8",eye:"#e9d79a",beak:"#f0b52a",crest:"#f3f1ea",wing:"#3f2d20",wingtip:"#2a1f18",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#f2b733"},marks:{}},{species_sci:"Hirundo rustica",species_common:"Barn Swallow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.95,colors:{back:"#25396c",breast:"#ead3b2",belly:"#ecd8bb",crown:"#25396c",cheek:"#22325f",throat:"#9a4a2e",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#25396c",wing:"#1f2744",wingtip:"#1c1b1e",tail:"#1f2744",tailtip:"#1c1b1e",leg:"#2a2426"},marks:{forehead:"#9a4a2e",bib:"#22325f"}},{species_sci:"Hydroprogne caspia",species_common:"Caspian Tern",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.5,colors:{back:"#c9cacf",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#e0452c",crest:"#1c1b1e",wing:"#c9cacf",wingtip:"#8f9197",tail:"#e6e6e8",tailtip:"#e6e6e8",leg:"#1c1b1e"},marks:{eyestripe:"#1c1b1e"}},{species_sci:"Hylocichla mustelina",species_common:"Wood Thrush",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding (sexes alike)",crest:!1,size:1.1,colors:{back:"#9a6a3e",breast:"#f3f1ea",belly:"#f1efe8",crown:"#a95e30",cheek:"#8f7a64",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#5e504a",crest:"#a95e30",wing:"#95663b",wingtip:"#8a5f38",tail:"#8c6440",tailtip:"#8c6440",leg:"#d9aaa0"},marks:{moustache:"#3a2e26",eyering:"#f3f1ea",spots:"#2a2420"}},{species_sci:"Icteria virens",species_common:"Yellow-breasted Chat",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#6b6d3e",breast:"#f2cf13",belly:"#f2f0e8",crown:"#636642",cheek:"#535652",throat:"#f5d311",eye:"#1c1b1e",beak:"#222225",crest:"#636642",wing:"#616239",wingtip:"#4c4c33",tail:"#656442",tailtip:"#5c5b3d",leg:"#4a4c4e"},marks:{eyestripe:"#232326",eyebrow:"#f3f1ea",moustache:"#f3f1ea",eyering:"#f3f1ea"}},{species_sci:"Icterus galbula",species_common:"Baltimore Oriole",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.1,colors:{back:"#1c1b1e",breast:"#f7941d",belly:"#f9a22e",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#141316",beak:"#8e97a3",crest:"#1c1b1e",wing:"#1c1b1e",wingtip:"#2a292d",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#7d8796"},marks:{rump:"#f7941d",wingbars:"#f3f1ea",wingpatch:"#f7941d",tailsides:"#f5a623"}},{species_sci:"Icterus spurius",species_common:"Orchard Oriole",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1,colors:{back:"#1e1d21",breast:"#9e3e1e",belly:"#ad4b22",crown:"#1c1b1f",cheek:"#1c1b1f",throat:"#1c1b1f",eye:"#110f12",beak:"#768391",crest:"#1c1b1f",wing:"#242226",wingtip:"#2c292d",tail:"#211f24",tailtip:"#211f24",leg:"#525e69"},marks:{bib:"#1c1b1f",rump:"#a3421f",wingpatch:"#a84622"}},{species_sci:"Junco hyemalis",species_common:"Dark-eyed Junco",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, slate-colored",crest:!1,size:.95,colors:{back:"#5a5d64",breast:"#5d6067",belly:"#f3f1ea",crown:"#55585f",cheek:"#585b62",throat:"#5a5d64",eye:"#090910",beak:"#f7c4b1",crest:"#55585f",wing:"#53565d",wingtip:"#3e4046",tail:"#3a3c42",tailtip:"#33353a",leg:"#9a7972"},marks:{eyestripe:"#24232c",tailsides:"#f3f1ea"}},{species_sci:"Lanius borealis",species_common:"Northern Shrike",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#979da4",breast:"#e9e9e4",belly:"#efeee9",crown:"#9ea4ab",cheek:"#efeee8",throat:"#f2f1eb",eye:"#161518",beak:"#222125",crest:"#9ea4ab",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#333438"},marks:{eyestripe:"#1c1b1e",tailsides:"#f2f1eb"}},{species_sci:"Larus argentatus",species_common:"Herring Gull",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#b9bec5",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#e6dc9c",beak:"#e8c246",crest:"#f3f1ea",wing:"#b9bec5",wingtip:"#1c1b1e",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#e0a9a6"},marks:{}},{species_sci:"Larus delawarensis",species_common:"Ring-billed Gull",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.5,colors:{back:"#b3b5ba",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#e6dc9c",beak:"#e3b030",crest:"#f3f1ea",wing:"#b3b5ba",wingtip:"#1c1b1e",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#dfa53a"},marks:{eyering:"#c63a2e"}},{species_sci:"Leiothlypis celata",species_common:"Orange-crowned Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#7d8244",breast:"#b5b74a",belly:"#bcb942",crown:"#8d8f72",cheek:"#a9a890",throat:"#b7b68e",eye:"#1c1a19",beak:"#6b675e",crest:"#8d8f72",wing:"#656839",wingtip:"#464731",tail:"#626539",tailtip:"#4e5030",leg:"#7d6443"},marks:{eyestripe:"#686a52",eyering:"#e6e4d5"}},{species_sci:"Leiothlypis peregrina",species_common:"Tennessee Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#8f9940",breast:"#eeece4",belly:"#f3f1ea",crown:"#899199",cheek:"#9fa5ab",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#3b3b3e",crest:"#899199",wing:"#838c3d",wingtip:"#54533f",tail:"#646646",tailtip:"#525140",leg:"#4d4443"},marks:{eyestripe:"#43464a",eyebrow:"#f3f1ea"}},{species_sci:"Leiothlypis ruficapilla",species_common:"Nashville Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#6d782b",breast:"#d8bc10",belly:"#e3cf36",crown:"#6b7073",cheek:"#707577",throat:"#dec212",eye:"#1c1b1e",beak:"#363837",crest:"#6b7073",wing:"#5a6328",wingtip:"#434632",tail:"#4b5036",tailtip:"#434731",leg:"#4e4b44"},marks:{eyering:"#f3f1ea"}},{species_sci:"Lophodytes cucullatus",species_common:"Hooded Merganser",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.45,colors:{back:"#1e1d20",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#f5b816",beak:"#2b2c30",crest:"#f3f1ea",wing:"#212023",wingtip:"#2e2b29",tail:"#463f3a",tailtip:"#3b3531",leg:"#8c7343"},marks:{nape:"#f3f1ea",flanks:"#a8683e",wingbars:"#f3f1ea"}},{species_sci:"Mareca americana",species_common:"American Wigeon",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#8a7969",breast:"#a17467",belly:"#f3f1ea",crown:"#f3efe2",cheek:"#9a8c7a",throat:"#7d7062",eye:"#241a16",beak:"#bccad4",crest:"#f3efe2",wing:"#9c8f80",wingtip:"#211f21",tail:"#2b2827",tailtip:"#1f1d1e",leg:"#6d7378"},marks:{eyestripe:"#197a38",nape:"#197a38",flanks:"#a4786a",wingpatch:"#f3f1ea"}},{species_sci:"Mareca strepera",species_common:"Gadwall",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#857d73",breast:"#8c8884",belly:"#9b9690",crown:"#7a7166",cheek:"#9a9187",throat:"#a59d93",eye:"#3a2a20",beak:"#2a2826",crest:"#7a7166",wing:"#a29d97",wingtip:"#6e6a66",tail:"#2a292c",tailtip:"#77726d",leg:"#e0a030"},marks:{rump:"#1c1b1e",wingpatch:"#8a4a2e"}},{species_sci:"Megaceryle alcyon",species_common:"Belted Kingfisher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.3,colors:{back:"#4e6782",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#465d78",cheek:"#465d78",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#2a2b30",crest:"#465d78",wing:"#4e6782",wingtip:"#2f3d50",tail:"#4a6078",tailtip:"#2f3d50",leg:"#6b6f78"},marks:{nape:"#f3f1ea",bib:"#4e6782"}},{species_sci:"Melanerpes carolinus",species_common:"Red-bellied Woodpecker",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male",crest:!1,size:1.2,colors:{back:"#1a1f2a",breast:"#eee3cf",belly:"#efd7b3",crown:"#e41f1e",cheek:"#f2e6cd",throat:"#f6efdf",eye:"#19141a",beak:"#242935",crest:"#e41f1e",wing:"#1a1f2a",wingtip:"#19191e",tail:"#25252b",tailtip:"#19191e",leg:"#626d79"},marks:{forehead:"#e41f1e",nape:"#f94a1e",backbars:"#f3f1ea"}},{species_sci:"Melanerpes erythrocephalus",species_common:"Red-headed Woodpecker",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#c8102e",cheek:"#c8102e",throat:"#c8102e",eye:"#1c1b1e",beak:"#8a8f96",crest:"#c8102e",wing:"#f3f1ea",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#6e7178"},marks:{rump:"#f3f1ea",wingpatch:"#1c1b1e"}},{species_sci:"Meleagris gallopavo",species_common:"Wild Turkey",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description+notes+photos",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#332821",breast:"#2b2420",belly:"#241f1c",crown:"#e8d5dc",cheek:"#68a0c4",throat:"#d93649",eye:"#2b1911",beak:"#cca893",crest:"#e8d5dc",wing:"#4a382b",wingtip:"#26211e",tail:"#5e3922",tailtip:"#cfa16b",leg:"#9e5256"},marks:{eyebrow:"#d45064",eyering:"#395d8f",forehead:"#cf3e52",bib:"#874b2b",rump:"#854c2b",wingspots:"#e6e1d6"}},{species_sci:"Melospiza georgiana",species_common:"Swamp Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#7a5a3e",breast:"#a9a9a6",belly:"#d8cdb8",crown:"#8e3e22",cheek:"#9d9c99",throat:"#ebe8df",eye:"#1c1b1e",beak:"#4a4a4c",crest:"#8e3e22",wing:"#9a5530",wingtip:"#5e4535",tail:"#7d5a42",tailtip:"#7d5a42",leg:"#b88a6e"},marks:{eyestripe:"#4a3a30",moustache:"#4a3e36",flanks:"#c8a77f"}},{species_sci:"Melospiza lincolnii",species_common:"Lincoln's Sparrow",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:.95,colors:{back:"#75583c",breast:"#d9b37e",belly:"#ece7dd",crown:"#664026",cheek:"#7d6d5c",throat:"#f0ede4",eye:"#1c1917",beak:"#59534d",crest:"#664026",wing:"#7c5333",wingtip:"#4d392a",tail:"#5c4532",tailtip:"#543e2d",leg:"#7a5848"},marks:{eyebrow:"#99958c",moustache:"#e0ba84",eyering:"#f0e6d2",crownstripe:"#8f8b82",flanks:"#d4b07f",streaks:"#261e18"}},{species_sci:"Melospiza melodia",species_common:"Song Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1,colors:{back:"#8a6a4f",breast:"#ece7dc",belly:"#e6e0d2",crown:"#8a5a3e",cheek:"#b8aea0",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#8d8780",crest:"#8a5a3e",wing:"#9a6a45",wingtip:"#7a5a42",tail:"#8f6545",tailtip:"#7f5a3f",leg:"#c9907a"},marks:{eyestripe:"#7a4f38",eyebrow:"#c4bdb3",moustache:"#5e3f2e",bib:"#5a3a2a",streaks:"#6a4532"}},{species_sci:"Mergus merganser",species_common:"Common Merganser",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#1e1e21",breast:"#f6f0e4",belly:"#f6f0e4",crown:"#1e3023",cheek:"#1f2e23",throat:"#1d2920",eye:"#1c1917",beak:"#cc2424",crest:"#1e3023",wing:"#f3f1ea",wingtip:"#1e1e21",tail:"#6e737a",tailtip:"#6e737a",leg:"#d93824"},marks:{rump:"#7c8187"}},{species_sci:"Mergus serrator",species_common:"Red-breasted Merganser",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.5,colors:{back:"#1c1b1e",breast:"#a8805f",belly:"#a9a9a7",crown:"#1d2824",cheek:"#1d2824",throat:"#1d2824",eye:"#b8282a",beak:"#c8502e",crest:"#1d2824",wing:"#f3f1ea",wingtip:"#2a2a2c",tail:"#6e6e70",tailtip:"#6e6e70",leg:"#d8603a"},marks:{bib:"#f3f1ea",wingbars:"#1c1b1e"}},{species_sci:"Mimus polyglottos",species_common:"Northern Mockingbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#8e8b88",breast:"#e6e2d9",belly:"#ece8de",crown:"#8f8c89",cheek:"#a9a6a2",throat:"#efece4",eye:"#c9b85a",beak:"#1c1b1e",crest:"#8f8c89",wing:"#4a4746",wingtip:"#3a3837",tail:"#3c3a3a",tailtip:"#343232",leg:"#3a3634"},marks:{eyestripe:"#5e5b59",wingbars:"#f3f1ea",wingpatch:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Mniotilta varia",species_common:"Black-and-white Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#1f2024",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#222225",throat:"#1c1b1e",eye:"#141315",beak:"#3a3b3e",crest:"#1c1b1e",wing:"#232224",wingtip:"#363230",tail:"#232224",tailtip:"#232224",leg:"#58534c"},marks:{eyebrow:"#f3f1ea",moustache:"#f3f1ea",eyering:"#f3f1ea",crownstripe:"#f3f1ea",backstripe:"#f3f1ea",streaks:"#1c1b1e",wingbars:"#f3f1ea"}},{species_sci:"Molothrus ater",species_common:"Brown-headed Cowbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#1f2229",breast:"#22252c",belly:"#1f2128",crown:"#6b4429",cheek:"#6b4429",throat:"#6b4429",eye:"#1c1b1e",beak:"#2a2a2e",crest:"#6b4429",wing:"#232731",wingtip:"#1f2128",tail:"#1f2128",tailtip:"#1f2128",leg:"#1c1b1e"},marks:{}},{species_sci:"Myiarchus crinitus",species_common:"Great Crested Flycatcher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#6b6548",breast:"#a8a998",belly:"#e2d462",crown:"#6f6a58",cheek:"#9c9c98",throat:"#b8b8b4",eye:"#221d1b",beak:"#2c2928",crest:"#6f6a58",wing:"#4f4636",wingtip:"#8a5a32",tail:"#a3663a",tailtip:"#a86c3e",leg:"#2e2b2c"},marks:{wingbars:"#d9d3bd"}},{species_sci:"Nannopterum auritum",species_common:"Double-crested Cormorant",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#212322",breast:"#1e2020",belly:"#1c1e1e",crown:"#1f2220",cheek:"#212422",throat:"#f28c18",eye:"#1fa68e",beak:"#635d56",crest:"#1f2220",wing:"#38332e",wingtip:"#262423",tail:"#1d1e1f",tailtip:"#1d1e1f",leg:"#252627"},marks:{frontlet:"#f28c18"}},{species_sci:"Nycticorax nycticorax",species_common:"Black-crowned Night-Heron",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#1f2a33",breast:"#ebebe8",belly:"#f0efea",crown:"#1c1e24",cheek:"#eeede8",throat:"#f3f1ea",eye:"#c8141e",beak:"#1c1b1e",crest:"#f3f1ea",wing:"#a4a6ab",wingtip:"#9a9ca2",tail:"#9fa1a6",tailtip:"#9a9ca1",leg:"#e0c56a"},marks:{}},{species_sci:"Oxyura jamaicensis",species_common:"Ruddy Duck",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.45,colors:{back:"#8c3119",breast:"#822c17",belly:"#dfdcd2",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#7a2817",eye:"#1c1b1e",beak:"#6bb6f0",crest:"#1c1b1e",wing:"#852f19",wingtip:"#332d2b",tail:"#242122",tailtip:"#242122",leg:"#4d5359"},marks:{eyestripe:"#1c1b1e",nape:"#1c1b1e",flanks:"#8c3119"}},{species_sci:"Pandion haliaetus",species_common:"Osprey",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#3a2a20",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f0ece2",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#e8c42a",beak:"#1f1e22",crest:"#f0ece2",wing:"#3a2a20",wingtip:"#241d1a",tail:"#4a382b",tailtip:"#2a211c",leg:"#c8cbc6"},marks:{eyestripe:"#2e221b"}},{species_sci:"Parkesia motacilla",species_common:"Louisiana Waterthrush",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:.95,colors:{back:"#544a3c",breast:"#f3f1ea",belly:"#e8d2b0",crown:"#4a4033",cheek:"#bfb5a6",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#2e2925",crest:"#4a4033",wing:"#4c4235",wingtip:"#3b3328",tail:"#4c4235",tailtip:"#4c4235",leg:"#c49786"},marks:{eyestripe:"#362d23",eyebrow:"#f3f1ea",moustache:"#3d3328",streaks:"#3d3328"}},{species_sci:"Parkesia noveboracensis",species_common:"Northern Waterthrush",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:.92,colors:{back:"#5c4b33",breast:"#efe19d",belly:"#ede09e",crown:"#4d3e29",cheek:"#786547",throat:"#f1e6b2",eye:"#1c1b1e",beak:"#3d3430",crest:"#4d3e29",wing:"#55442d",wingtip:"#483925",tail:"#55442d",tailtip:"#4e3e29",leg:"#8c6356"},marks:{eyestripe:"#36291a",eyebrow:"#f0cf7b",moustache:"#36291a",streaks:"#2b2015"}},{species_sci:"Passer domesticus",species_common:"House Sparrow",source:"hand",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description+notes+photos",plumage:"adult male, nonbreeding",crest:!1,size:1,colors:{back:"#866042",breast:"#d0c5b5",belly:"#e6decf",crown:"#958877",cheek:"#e4d8c2",throat:"#24201f",eye:"#191619",beak:"#655c53",crest:"#958877",wing:"#925731",wingtip:"#473529",tail:"#544134",tailtip:"#45352a",leg:"#af7962"},marks:{eyestripe:"#302625",eyebrow:"#a56a3f",nape:"#90482b"}},{species_sci:"Passerculus sandwichensis",species_common:"Savannah Sparrow",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:.9,colors:{back:"#6e5540",breast:"#f2eee4",belly:"#f3f1ea",crown:"#453021",cheek:"#b89f82",throat:"#f3f0e8",eye:"#1c1b1e",beak:"#a88b80",crest:"#453021",wing:"#8c603e",wingtip:"#594230",tail:"#5c4635",tailtip:"#5c4635",leg:"#d49c8e"},marks:{eyestripe:"#4f3928",eyebrow:"#e6cc44",moustache:"#3d291d",crownstripe:"#e8dfc8",streaks:"#4a3323"}},{species_sci:"Passerella iliaca",species_common:"Fox Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, red (taiga) form",crest:!1,size:1.15,colors:{back:"#8a5e4a",breast:"#f3f1ea",belly:"#f1eee6",crown:"#7d7a78",cheek:"#a0532e",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#b39a78",crest:"#7d7a78",wing:"#a5542c",wingtip:"#9a5030",tail:"#b25a2c",tailtip:"#a85228",leg:"#c9907e"},marks:{eyebrow:"#8a8886",moustache:"#9a4a2a",spots:"#a84f2c"}},{species_sci:"Passerina caerulea",species_common:"Blue Grosbeak",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.1,colors:{back:"#3a5cc4",breast:"#3d5fc8",belly:"#3a58bc",crown:"#4062cc",cheek:"#3a5cc4",throat:"#3a5ac2",eye:"#2a1a14",beak:"#b9bec4",crest:"#4062cc",wing:"#2e3a6a",wingtip:"#1f2430",tail:"#24304e",tailtip:"#1c1b1e",leg:"#7a7d82"},marks:{wingbars:"#a8582a"}},{species_sci:"Passerina cyanea",species_common:"Indigo Bunting",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.87,colors:{back:"#2b7cc6",breast:"#2f86cc",belly:"#3a8fcc",crown:"#2f4cc4",cheek:"#3158c8",throat:"#3466cc",eye:"#1c1b1e",beak:"#a7abb2",crest:"#2f4cc4",wing:"#2c5f96",wingtip:"#3a3632",tail:"#2a5280",tailtip:"#283a52",leg:"#4a494d"},marks:{}},{species_sci:"Pelecanus erythrorhynchos",species_common:"American White Pelican",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#f3f1ea",breast:"#f5f2e6",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#242220",beak:"#eb8426",crest:"#f5f2e6",wing:"#f3f1ea",wingtip:"#1c1b1e",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#f08c1d"},marks:{eyering:"#f2b718"}},{species_sci:"Petrochelidon pyrrhonota",species_common:"Cliff Swallow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.95,colors:{back:"#2a3346",breast:"#e3d8c4",belly:"#f1ede3",crown:"#1f2533",cheek:"#a44b27",throat:"#8e3a20",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#1f2533",wing:"#3a3a42",wingtip:"#2c2b31",tail:"#363539",tailtip:"#363539",leg:"#3d3530"},marks:{forehead:"#efe4cc",nape:"#a29d95",bib:"#2a2226",rump:"#d8b88a"}},{species_sci:"Phasianus colchicus",species_common:"Ring-necked Pheasant",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#a8743a",breast:"#b5532a",belly:"#9a5a2e",crown:"#3d5a3f",cheek:"#c8282a",throat:"#3a3f6e",eye:"#d9a03a",beak:"#d8cfa8",crest:"#3d5a3f",wing:"#b9ab90",wingtip:"#8a7458",tail:"#a88a5a",tailtip:"#7a6040",leg:"#8a8a88"},marks:{bib:"#f3f1ea",spots:"#2a1d1a"}},{species_sci:"Pheucticus ludovicianus",species_common:"Rose-breasted Grosbeak",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#1c1b1e",beak:"#e6dcd0",crest:"#1c1b1e",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#6f6a72"},marks:{bib:"#d8213a",wingbars:"#f3f1ea"}},{species_sci:"Pipilo erythrophthalmus",species_common:"Eastern Towhee",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#a3201c",beak:"#1c1b1e",crest:"#1c1b1e",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#c9a08e"},marks:{bib:"#1c1b1e",flanks:"#a8572a",tailsides:"#f3f1ea"}},{species_sci:"Piranga olivacea",species_common:"Scarlet Tanager",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#e8321e",breast:"#ec3a22",belly:"#e8361f",crown:"#e8321e",cheek:"#e8321e",throat:"#ec3a22",eye:"#1c1b1e",beak:"#c9c08a",crest:"#e8321e",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#8a8f9a"},marks:{}},{species_sci:"Piranga rubra",species_common:"Summer Tanager",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.08,colors:{back:"#c92812",breast:"#dd3314",belly:"#d62f12",crown:"#d92e14",cheek:"#de3316",throat:"#e03616",eye:"#1c1b1e",beak:"#bda057",crest:"#d92e14",wing:"#ab2918",wingtip:"#872418",tail:"#b82916",tailtip:"#9e2617",leg:"#474442"},marks:{}},{species_sci:"Plectrophenax nivalis",species_common:"Snow Bunting",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#1d1c20",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#141316",beak:"#232327",crest:"#f3f1ea",wing:"#f3f1ea",wingtip:"#1d1c20",tail:"#1d1c20",tailtip:"#1d1c20",leg:"#212024"},marks:{tailsides:"#f3f1ea"}},{species_sci:"Podiceps auritus",species_common:"Horned Grebe",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!0,size:1.35,colors:{back:"#2b2c2f",breast:"#9e3d1b",belly:"#efede6",crown:"#222225",cheek:"#1d1d20",throat:"#1d1d20",eye:"#e61922",beak:"#242528",crest:"#f08b32",wing:"#333336",wingtip:"#28282b",tail:"#262629",tailtip:"#262629",leg:"#3c3e42"},marks:{eyebrow:"#f08b32",flanks:"#a3401c"}},{species_sci:"Podilymbus podiceps",species_common:"Pied-billed Grebe",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.35,colors:{back:"#3d332b",breast:"#8c765f",belly:"#edeae0",crown:"#473d35",cheek:"#877562",throat:"#1c1b1e",eye:"#1c1b1e",beak:"#dfded7",crest:"#473d35",wing:"#453a31",wingtip:"#332b25",tail:"#453a31",tailtip:"#453a31",leg:"#4a4d47"},marks:{eyering:"#f3f1ea",flanks:"#7d5c3f"}},{species_sci:"Poecile atricapillus",species_common:"Black-capped Chickadee",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult",crest:!1,size:.85,colors:{back:"#6b7076",breast:"#f7f5ef",belly:"#f0e6d2",crown:"#141418",cheek:"#fbfaf6",throat:"#141418",eye:"#141216",beak:"#1b1b20",crest:"#141418",wing:"#5a5e66",wingtip:"#3e4149",tail:"#444851",tailtip:"#444851",leg:"#59626f"},marks:{bib:"#141418",flanks:"#e2be88"}},{species_sci:"Poecile carolinensis",species_common:"Carolina Chickadee",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.83,colors:{back:"#8e8a8c",breast:"#e8e5df",belly:"#ddd5ca",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#1c1b1e",eye:"#141316",beak:"#2a2a2d",crest:"#1c1b1e",wing:"#706c70",wingtip:"#5f5b5f",tail:"#6a6669",tailtip:"#615d60",leg:"#4a4f5c"},marks:{}},{species_sci:"Polioptila caerulea",species_common:"Blue-gray Gnatcatcher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.8,colors:{back:"#8798ad",breast:"#f1f0ec",belly:"#f3f1ea",crown:"#8a9bb0",cheek:"#8d9db1",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#8a9bb0",wing:"#5f6873",wingtip:"#3a3d44",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#1c1b1e"},marks:{eyebrow:"#1c1b1e",eyering:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Porzana carolina",species_common:"Sora",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#6b4629",breast:"#7b8794",belly:"#ede7d8",crown:"#6e492c",cheek:"#7b8794",throat:"#1e1d20",eye:"#7a281d",beak:"#f0d418",crest:"#6e492c",wing:"#734b2b",wingtip:"#4a3321",tail:"#5c3c24",tailtip:"#4a3321",leg:"#7d8c38"},marks:{crownstripe:"#1e1d20",frontlet:"#1e1d20",flanks:"#5e5146"}},{species_sci:"Progne subis",species_common:"Purple Martin",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#262a52",breast:"#252950",belly:"#23264a",crown:"#262a54",cheek:"#24284e",throat:"#24284e",eye:"#1a1517",beak:"#232125",crest:"#262a54",wing:"#20202e",wingtip:"#1c1b22",tail:"#1f1e2a",tailtip:"#1c1b22",leg:"#3d3032"},marks:{}},{species_sci:"Protonotaria citrea",species_common:"Prothonotary Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.88,colors:{back:"#9fa230",breast:"#f5cd11",belly:"#ebd642",crown:"#ffc800",cheek:"#ffd008",throat:"#ffd008",eye:"#18171a",beak:"#232429",crest:"#ffc800",wing:"#737b86",wingtip:"#4e545e",tail:"#666d78",tailtip:"#535963",leg:"#46484f"},marks:{rump:"#737b86"}},{species_sci:"Quiscalus quiscula",species_common:"Common Grackle",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.35,colors:{back:"#3a2a3a",breast:"#3b2d45",belly:"#2c2230",crown:"#2e2f8a",cheek:"#3b2f86",throat:"#3d2f80",eye:"#e8dc6a",beak:"#1c1b1e",crest:"#2e2f8a",wing:"#33252e",wingtip:"#2a2026",tail:"#241c24",tailtip:"#1f191f",leg:"#1c1b1e"},marks:{}},{species_sci:"Regulus satrapa",species_common:"Golden-crowned Kinglet",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.8,colors:{back:"#7d8a68",breast:"#d9d9d3",belly:"#e3e1d7",crown:"#1c1b1e",cheek:"#8f9590",throat:"#e8e6df",eye:"#1c1b1e",beak:"#2a292c",crest:"#1c1b1e",wing:"#6f7d4e",wingtip:"#4b5034",tail:"#6f7a52",tailtip:"#3c3f31",leg:"#4a3f35"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",crownstripe:"#f5a623",wingbars:"#f3f1ea"}},{species_sci:"Riparia riparia",species_common:"Bank Swallow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.85,colors:{back:"#6b5644",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#614d3d",cheek:"#665140",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#614d3d",wing:"#5e4a3a",wingtip:"#3f3229",tail:"#57463a",tailtip:"#4a3c31",leg:"#4a3a30"},marks:{bib:"#7a6452"}},{species_sci:"Sayornis phoebe",species_common:"Eastern Phoebe",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1,colors:{back:"#6e6559",breast:"#e9e3cd",belly:"#efe7c3",crown:"#4d463f",cheek:"#5a5349",throat:"#f1eee2",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#4d463f",wing:"#5e564b",wingtip:"#3f3a34",tail:"#4a443d",tailtip:"#3a3530",leg:"#2a2826"},marks:{}},{species_sci:"Scolopax minor",species_common:"American Woodcock",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.25,colors:{back:"#2e231c",breast:"#c6844c",belly:"#be7940",crown:"#241d18",cheek:"#b3967b",throat:"#d9c7b2",eye:"#171516",beak:"#916b5d",crest:"#241d18",wing:"#786d64",wingtip:"#594332",tail:"#26201c",tailtip:"#bab3aa",leg:"#b88276"},marks:{eyestripe:"#291f18",eyering:"#ede9e0",forehead:"#bfb3a4",backbars:"#ba8958"}},{species_sci:"Seiurus aurocapilla",species_common:"Ovenbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.95,colors:{back:"#7d7a3e",breast:"#f3f1ea",belly:"#f1eee2",crown:"#2e2a22",cheek:"#9a9050",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#c9a99a",crest:"#2e2a22",wing:"#7d7a3e",wingtip:"#757240",tail:"#7a773e",tailtip:"#757240",leg:"#e0a8a8"},marks:{moustache:"#1c1b1e",eyering:"#f3f1ea",crownstripe:"#d6893a",streaks:"#1c1b1e"}},{species_sci:"Setophaga americana",species_common:"Northern Parula",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.82,colors:{back:"#586e87",breast:"#f7ce16",belly:"#f2f0e8",crown:"#566c85",cheek:"#50657d",throat:"#f7ce16",eye:"#1c1b1e",beak:"#c79a36",crest:"#566c85",wing:"#52667d",wingtip:"#333b45",tail:"#465463",tailtip:"#3b4654",leg:"#9c6b3e"},marks:{eyering:"#f3f1ea",bib:"#8a4117",backstripe:"#7b9148",wingbars:"#f3f1ea"}},{species_sci:"Setophaga caerulescens",species_common:"Black-throated Blue Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#3b598a",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#3b598a",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#141416",beak:"#1c1b1e",crest:"#3b598a",wing:"#344e7a",wingtip:"#2c3340",tail:"#314870",tailtip:"#26334a",leg:"#252429"},marks:{eyestripe:"#1c1b1e",nape:"#3b598a",flanks:"#1c1b1e"}},{species_sci:"Setophaga castanea",species_common:"Bay-breasted Warbler",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#7a7d7c",breast:"#efe8da",belly:"#f1ede3",crown:"#7e2a1e",cheek:"#1c1b1e",throat:"#8a3a22",eye:"#1c1b1e",beak:"#2a2a2c",crest:"#7e2a1e",wing:"#4a4c50",wingtip:"#2e2f33",tail:"#6b6e72",tailtip:"#6b6e72",leg:"#5a5050"},marks:{forehead:"#1c1b1e",bib:"#8a3a22",flanks:"#9a4a2a",wingbars:"#f3f1ea"}},{species_sci:"Setophaga cerulea",species_common:"Cerulean Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#3f86b3",breast:"#f1f2f0",belly:"#eef0ef",crown:"#3489bd",cheek:"#4d8cb3",throat:"#f2f3f1",eye:"#1c1b1e",beak:"#3b464f",crest:"#3489bd",wing:"#2a3e4d",wingtip:"#363d42",tail:"#2c4254",tailtip:"#263847",leg:"#3f454a"},marks:{bib:"#1e2d38",streaks:"#284152",wingbars:"#f2f3f1"}},{species_sci:"Setophaga citrina",species_common:"Hooded Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#63761e",breast:"#f2da18",belly:"#ebd41d",crown:"#1c1b1e",cheek:"#f7df16",throat:"#1c1b1e",eye:"#18171a",beak:"#262628",crest:"#1c1b1e",wing:"#53631d",wingtip:"#363b26",tail:"#58681e",tailtip:"#58681e",leg:"#dfbeba"},marks:{forehead:"#f7df16",nape:"#1c1b1e",bib:"#1c1b1e",tailsides:"#f3f1ea"}},{species_sci:"Setophaga coronata",species_common:"Yellow-rumped Warbler",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding (Myrtle)",crest:!1,size:.9,colors:{back:"#5f6c7f",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#5f6c7f",cheek:"#1c1b1e",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#5f6c7f",wing:"#4a4f5a",wingtip:"#2e3036",tail:"#2a2b30",tailtip:"#2a2b30",leg:"#1c1b1e"},marks:{eyebrow:"#f3f1ea",crownstripe:"#f2d22e",bib:"#1c1b1e",rump:"#f2d22e",flanks:"#f2d22e",wingbars:"#f3f1ea"}},{species_sci:"Setophaga discolor",species_common:"Prairie Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#787724",breast:"#f4d10d",belly:"#e6c817",crown:"#969219",cheek:"#f4d20e",throat:"#f5d40f",eye:"#1c1b1e",beak:"#353437",crest:"#969219",wing:"#4e4a2b",wingtip:"#3b3726",tail:"#423e2f",tailtip:"#363328",leg:"#3d3532"},marks:{eyestripe:"#1f1e1c",eyebrow:"#f5d612",moustache:"#1f1e1c",streaks:"#1f1e1c",wingbars:"#ead457",tailsides:"#f2f0e8"}},{species_sci:"Setophaga dominica",species_common:"Yellow-throated Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#525b63",breast:"#f2f0e8",belly:"#f2f0e8",crown:"#4c555d",cheek:"#1e1f22",throat:"#f7cf16",eye:"#161618",beak:"#1c1d20",crest:"#4c555d",wing:"#272a2e",wingtip:"#222528",tail:"#2b2f33",tailtip:"#2b2f33",leg:"#3b3530"},marks:{eyebrow:"#f3f1ea",eyering:"#f3f1ea",forehead:"#1e1f22",bib:"#f7cf16",wingbars:"#f3f1ea"}},{species_sci:"Setophaga fusca",species_common:"Blackburnian Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#1f1f26",breast:"#f5e49c",belly:"#f2efe4",crown:"#1c1c22",cheek:"#ff8c00",throat:"#ff6f00",eye:"#141416",beak:"#333136",crest:"#1c1c22",wing:"#222229",wingtip:"#282830",tail:"#222229",tailtip:"#222229",leg:"#4a4042"},marks:{eyestripe:"#1c1c22",eyebrow:"#ff8c00",crownstripe:"#ff9500",bib:"#ff7b00",wingpatch:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Setophaga magnolia",species_common:"Magnolia Warbler",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#2a2b2e",breast:"#f2d625",belly:"#efd62e",crown:"#8e959c",cheek:"#1c1b1e",throat:"#f2d625",eye:"#1c1b1e",beak:"#2a2a2c",crest:"#8e959c",wing:"#3a3c40",wingtip:"#4a4b4f",tail:"#3a3b3f",tailtip:"#1c1b1e",leg:"#6b5a4a"},marks:{eyebrow:"#f3f1ea",bib:"#1c1b1e",rump:"#f2d625",streaks:"#1c1b1e",wingpatch:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Setophaga palmarum",species_common:"Palm Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding (eastern)",crest:!1,size:.85,colors:{back:"#6a6845",breast:"#e3ce22",belly:"#cdd02c",crown:"#8f3819",cheek:"#6f6a52",throat:"#f4d616",eye:"#1c1b1e",beak:"#2d2926",crest:"#8f3819",wing:"#5e563b",wingtip:"#413c2f",tail:"#3b3c37",tailtip:"#343530",leg:"#3b332e"},marks:{eyestripe:"#433626",eyebrow:"#f2d61d",rump:"#9ba62b",streaks:"#7d3c1d"}},{species_sci:"Setophaga pensylvanica",species_common:"Chestnut-sided Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#6b703d",breast:"#f2f0ea",belly:"#f2f0ea",crown:"#dbd22c",cheek:"#f2f0ea",throat:"#f2f0ea",eye:"#1c1b1e",beak:"#343438",crest:"#dbd22c",wing:"#3b3a32",wingtip:"#2b2926",tail:"#353436",tailtip:"#353436",leg:"#46464c"},marks:{eyestripe:"#1f1e21",moustache:"#1f1e21",flanks:"#9e3d24",wingbars:"#e6e595"}},{species_sci:"Setophaga petechia",species_common:"Yellow Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#b4be10",breast:"#f9da08",belly:"#f5d40a",crown:"#964119",cheek:"#fce008",throat:"#fde208",eye:"#1c1b1e",beak:"#4b5054",crest:"#964119",wing:"#96a012",wingtip:"#5a6016",tail:"#98a114",tailtip:"#6b7217",leg:"#b5863b"},marks:{eyebrow:"#fce008",streaks:"#9c4518"}},{species_sci:"Setophaga pinus",species_common:"Pine Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.88,colors:{back:"#858536",breast:"#e2c312",belly:"#eceae2",crown:"#9fa01e",cheek:"#8d8c27",throat:"#e8ca10",eye:"#1c1b1e",beak:"#2b2c2f",crest:"#9fa01e",wing:"#4c4c4a",wingtip:"#383837",tail:"#4f504e",tailtip:"#3b3c3a",leg:"#3a3530"},marks:{eyering:"#f5df2d",wingbars:"#f0efe8",tailsides:"#f0efe8"}},{species_sci:"Setophaga ruticilla",species_common:"American Redstart",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#1e1e21",breast:"#1e1e21",belly:"#f3f1ea",crown:"#1e1e21",cheek:"#1e1e21",throat:"#1e1e21",eye:"#161414",beak:"#2a292d",crest:"#1e1e21",wing:"#1e1e21",wingtip:"#2c2623",tail:"#f58714",tailtip:"#1e1e21",leg:"#2b292c"},marks:{flanks:"#f58714",wingbars:"#f58714"}},{species_sci:"Setophaga striata",species_common:"Blackpoll Warbler",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.88,colors:{back:"#85877f",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#3a3a3c",crest:"#1c1b1e",wing:"#5a5a5e",wingtip:"#4a4a4f",tail:"#5e5f62",tailtip:"#55565a",leg:"#e09a3a"},marks:{moustache:"#1c1b1e",streaks:"#1c1b1e",wingbars:"#f3f1ea"}},{species_sci:"Setophaga tigrina",species_common:"Cape May Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#696624",breast:"#f2c116",belly:"#ebe4a4",crown:"#211f1d",cheek:"#b84d16",throat:"#f5c214",eye:"#1a191a",beak:"#262528",crest:"#211f1d",wing:"#383328",wingtip:"#2c2822",tail:"#332f29",tailtip:"#292622",leg:"#2b2725"},marks:{eyebrow:"#f2a616",nape:"#f7c914",rump:"#edc118",streaks:"#1e1d1b",wingpatch:"#f2f0ea"}},{species_sci:"Setophaga virens",species_common:"Black-throated Green Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#888c1f",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#888c1f",cheek:"#f7d10e",throat:"#1c1b1e",eye:"#18171a",beak:"#232225",crest:"#888c1f",wing:"#3e3d40",wingtip:"#2d2c30",tail:"#363538",tailtip:"#2d2c30",leg:"#2f2e31"},marks:{eyestripe:"#70731d",eyebrow:"#f7d10e",bib:"#1c1b1e",wingbars:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Sialia sialis",species_common:"Eastern Bluebird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#3a5fc4",breast:"#c8743a",belly:"#f3f1ea",crown:"#3d62c8",cheek:"#3a5cbf",throat:"#c27038",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#3d62c8",wing:"#3460cc",wingtip:"#2a4aa8",tail:"#3358c4",tailtip:"#26408f",leg:"#2a2629"},marks:{}},{species_sci:"Sitta canadensis",species_common:"Red-breasted Nuthatch",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#6a7f9c",breast:"#d99a5e",belly:"#cf8a4e",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#4a4c52",crest:"#1c1b1e",wing:"#6a7f9c",wingtip:"#4f5c70",tail:"#5f7290",tailtip:"#2a2a2e",leg:"#8a7a5a"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea"}},{species_sci:"Sitta carolinensis",species_common:"White-breasted Nuthatch",source:"hand",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description+notes",plumage:"adult male",crest:!1,size:.9,colors:{back:"#6d8299",breast:"#f3f1ea",belly:"#ebe6dd",crown:"#182033",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#303543",crest:"#f3f1ea",wing:"#5c6f84",wingtip:"#333d47",tail:"#5c6f84",tailtip:"#2b333c",leg:"#5c6066"},marks:{nape:"#1c2d42",tailsides:"#f3f1ea"}},{species_sci:"Spatula clypeata",species_common:"Northern Shoveler",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#2f2b27",breast:"#f3f1ea",belly:"#8a4626",crown:"#1d3328",cheek:"#2a5a45",throat:"#1f3a2c",eye:"#e8b820",beak:"#1c1b1e",crest:"#1d3328",wing:"#2b2a2c",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#e8752a"},marks:{wingpatch:"#8fb0cf",tailsides:"#f3f1ea"}},{species_sci:"Spatula discors",species_common:"Blue-winged Teal",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.4,colors:{back:"#5e4a36",breast:"#b48c62",belly:"#ad8760",crown:"#2c3140",cheek:"#58637a",throat:"#4c5468",eye:"#2a2420",beak:"#2a2c33",crest:"#2c3140",wing:"#5a4636",wingtip:"#3a3028",tail:"#3a3128",tailtip:"#2a2420",leg:"#e0a040"},marks:{spots:"#2e2620",wingpatch:"#8fb3d9"}},{species_sci:"Sphyrapicus varius",species_common:"Yellow-bellied Sapsucker",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#2a2926",breast:"#ece3b0",belly:"#efe8bf",crown:"#c8202a",cheek:"#f3f1ea",throat:"#c8202a",eye:"#1c1b1e",beak:"#2b2a2c",crest:"#c8202a",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#6b6a66"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",moustache:"#1c1b1e",bib:"#1c1b1e",backbars:"#e6dcc0",wingspots:"#f3f1ea",wingpatch:"#f3f1ea"}},{species_sci:"Spinus pinus",species_common:"Pine Siskin",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#8a7a62",breast:"#ece6da",belly:"#f0ece2",crown:"#8a7a62",cheek:"#9a8a72",throat:"#e2dacb",eye:"#1c1b1e",beak:"#6e6a66",crest:"#8a7a62",wing:"#3a342c",wingtip:"#2e2a26",tail:"#2e2a26",tailtip:"#2e2a26",leg:"#5a4e46"},marks:{streaks:"#6e5e4c",wingbars:"#e8d24a",tailsides:"#e0cc3a"}},{species_sci:"Spinus tristis",species_common:"American Goldfinch",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#f3d825",breast:"#ffdf10",belly:"#ffe84a",crown:"#ffe122",cheek:"#ffe52f",throat:"#ffe21c",eye:"#1c1b1e",beak:"#f69539",crest:"#ffe122",wing:"#191921",wingtip:"#1c1b1e",tail:"#212028",tailtip:"#ede8d9",leg:"#b57e6a"},marks:{forehead:"#1c1b1e"}},{species_sci:"Spiza americana",species_common:"Dickcissel",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1,colors:{back:"#8a6e4e",breast:"#e6c84a",belly:"#ece6d4",crown:"#8c8c84",cheek:"#9a9a92",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#8f969c",crest:"#8c8c84",wing:"#8a6a4a",wingtip:"#6e5a44",tail:"#857560",tailtip:"#857560",leg:"#c9b49a"},marks:{eyebrow:"#e3c63a",bib:"#1c1b1e",wingpatch:"#c0622c"}},{species_sci:"Spizella passerina",species_common:"Chipping Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#9a7650",breast:"#c9cbcc",belly:"#dcdcd8",crown:"#b5482a",cheek:"#b9bcbe",throat:"#e6e5e0",eye:"#1c1b1e",beak:"#2e2d31",crest:"#b5482a",wing:"#8f6a45",wingtip:"#6e5640",tail:"#6b5a4a",tailtip:"#5c4c3f",leg:"#d9a38f"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",wingbars:"#ece6d8"}},{species_sci:"Spizella pusilla",species_common:"Field Sparrow",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#7d5238",breast:"#cbbba6",belly:"#efece4",crown:"#8f492c",cheek:"#9e968d",throat:"#dfd7cc",eye:"#1c1b1e",beak:"#df8475",crest:"#8f492c",wing:"#734a32",wingtip:"#524236",tail:"#6e5e50",tailtip:"#645548",leg:"#c98a76"},marks:{eyering:"#f3f1ea",wingbars:"#efeae0"}},{species_sci:"Spizelloides arborea",species_common:"American Tree Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.95,colors:{back:"#9a6a40",breast:"#c9c4ba",belly:"#ece6da",crown:"#b5552c",cheek:"#b9b9b6",throat:"#cbc9c3",eye:"#1c1b1e",beak:"#d9a83a",crest:"#b5552c",wing:"#a3622f",wingtip:"#5e4a3a",tail:"#5d4f45",tailtip:"#5d4f45",leg:"#4f3f36"},marks:{eyestripe:"#a8522e",bib:"#5c4838",flanks:"#d4b089",wingbars:"#f3f1ea"}},{species_sci:"Stelgidopteryx serripennis",species_common:"Northern Rough-winged Swallow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#7a6a57",breast:"#a99b88",belly:"#efece4",crown:"#72614f",cheek:"#7f6f5c",throat:"#b8ab98",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#72614f",wing:"#6c5c4a",wingtip:"#4c4035",tail:"#5a4b3d",tailtip:"#4c4035",leg:"#3a3230"},marks:{}},{species_sci:"Sterna forsteri",species_common:"Forster's Tern",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.35,colors:{back:"#cfd4dc",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#141416",beak:"#ee4b18",crest:"#1c1b1e",wing:"#d4d8e0",wingtip:"#9ea4ae",tail:"#c6ccd5",tailtip:"#b8bec8",leg:"#f04816"},marks:{eyestripe:"#1c1b1e",nape:"#1c1b1e",rump:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Sterna hirundo",species_common:"Common Tern",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.35,colors:{back:"#c4c8ce",breast:"#eceef0",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#d8302a",crest:"#1c1b1e",wing:"#c4c8ce",wingtip:"#a4a9b1",tail:"#e6e8eb",tailtip:"#f3f1ea",leg:"#d8352a"},marks:{eyestripe:"#1c1b1e",nape:"#1c1b1e"}},{species_sci:"Strix varia",species_common:"Barred Owl",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult (sexes alike)",crest:!1,size:1.5,colors:{back:"#86705e",breast:"#ece6dc",belly:"#efeae1",crown:"#97816f",cheek:"#d9d3ca",throat:"#e6dfd4",eye:"#2a1e18",beak:"#e3c86a",crest:"#97816f",wing:"#7d6655",wingtip:"#6e5a4b",tail:"#86705e",tailtip:"#a8988a",leg:"#e3d9c8"},marks:{bib:"#a8927e",backbars:"#e5ddd0",streaks:"#7a5640",wingspots:"#e5dccd"}},{species_sci:"Sturnella magna",species_common:"Eastern Meadowlark",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.25,colors:{back:"#8a6a45",breast:"#f2c420",belly:"#e8dec4",crown:"#3e3226",cheek:"#dcd8cc",throat:"#f2c420",eye:"#1c1b1e",beak:"#a39e96",crest:"#3e3226",wing:"#8d7049",wingtip:"#7a6448",tail:"#7d6544",tailtip:"#7d6544",leg:"#d9b8a5"},marks:{eyestripe:"#3e3226",eyebrow:"#ece6d6",crownstripe:"#d9cdb5",bib:"#1c1b1e",tailsides:"#f3f1ea"}},{species_sci:"Sturnus vulgaris",species_common:"European Starling",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#1f2628",breast:"#1f2230",belly:"#1d1f28",crown:"#1e2829",cheek:"#1f2629",throat:"#25202e",eye:"#2a1e18",beak:"#e8c32e",crest:"#1e2829",wing:"#23272b",wingtip:"#2c2a2a",tail:"#222324",tailtip:"#222324",leg:"#d98a84"},marks:{}},{species_sci:"Tachycineta bicolor",species_common:"Tree Swallow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.95,colors:{back:"#1f6688",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1f6688",cheek:"#1d5a78",throat:"#f3f1ea",eye:"#2a1e18",beak:"#1c1b1e",crest:"#1f6688",wing:"#2b4560",wingtip:"#26262c",tail:"#2a2c33",tailtip:"#25262b",leg:"#9b7f6e"},marks:{}},{species_sci:"Thryothorus ludovicianus",species_common:"Carolina Wren",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#8f5a32",breast:"#c79552",belly:"#bf8a4e",crown:"#8a4a26",cheek:"#b8a68e",throat:"#ebe3d3",eye:"#1c1b1e",beak:"#6e6660",crest:"#8a4a26",wing:"#8a5530",wingtip:"#7a4a2a",tail:"#8a5530",tailtip:"#6a3e24",leg:"#c9958c"},marks:{eyestripe:"#4a2e1c",eyebrow:"#f3f1ea"}},{species_sci:"Toxostoma rufum",species_common:"Brown Thrasher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#b0612e",breast:"#ecdcbf",belly:"#efe5d0",crown:"#b0612e",cheek:"#a07658",throat:"#f1eadb",eye:"#e8c12a",beak:"#3a3634",crest:"#b0612e",wing:"#ad5e2c",wingtip:"#9c5226",tail:"#b0612e",tailtip:"#a85a2a",leg:"#a87a68"},marks:{streaks:"#3a2a20",wingbars:"#efe6d4"}},{species_sci:"Tringa flavipes",species_common:"Lesser Yellowlegs",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.3,colors:{back:"#665a50",breast:"#bdb7ae",belly:"#f3f1ea",crown:"#7a7068",cheek:"#b5afa6",throat:"#e9e6df",eye:"#1c1b1e",beak:"#2a292b",crest:"#7a7068",wing:"#6a5d52",wingtip:"#3a332e",tail:"#dedad1",tailtip:"#857d73",leg:"#efb81f"},marks:{eyering:"#f3f1ea",rump:"#f3f1ea",wingspots:"#ebe7de"}},{species_sci:"Tringa melanoleuca",species_common:"Greater Yellowlegs",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.35,colors:{back:"#4a4642",breast:"#e4e2dc",belly:"#f3f1ea",crown:"#858482",cheek:"#c4c3bf",throat:"#e8e6e0",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#858482",wing:"#4a4642",wingtip:"#2e2c2b",tail:"#bdbab3",tailtip:"#6b6660",leg:"#e0a52a"},marks:{eyering:"#f3f1ea",streaks:"#3a3836",wingspots:"#f3f1ea"}},{species_sci:"Tringa semipalmata",species_common:"Willet",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.35,colors:{back:"#786f64",breast:"#d2cdc4",belly:"#edeae3",crown:"#524a42",cheek:"#877f75",throat:"#e3dfd7",eye:"#1c1b1e",beak:"#5a5c63",crest:"#524a42",wing:"#786f64",wingtip:"#2e2b28",tail:"#9c958c",tailtip:"#7a736b",leg:"#6e767a"},marks:{eyering:"#f3f1ea",backbars:"#3b342d",rump:"#f3f1ea",streaks:"#4a423a"}},{species_sci:"Tringa solitaria",species_common:"Solitary Sandpiper",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.3,colors:{back:"#5a4b3b",breast:"#968470",belly:"#f3f1ea",crown:"#65543f",cheek:"#8a7864",throat:"#d9d1c3",eye:"#1c1b1e",beak:"#2c2a29",crest:"#65543f",wing:"#4f4234",wingtip:"#2f2a25",tail:"#3a3430",tailtip:"#2f2a26",leg:"#a9a14c"},marks:{eyering:"#f3f1ea",wingspots:"#ece6d6",tailsides:"#e8e4da"}},{species_sci:"Troglodytes aedon",species_common:"House Wren",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.8,colors:{back:"#7a5a3e",breast:"#d8d0c2",belly:"#c4b09a",crown:"#7d6048",cheek:"#9a8470",throat:"#e2dbcf",eye:"#1c1b1e",beak:"#5e544c",crest:"#7d6048",wing:"#7e5838",wingtip:"#6e4e34",tail:"#80583a",tailtip:"#6a4a30",leg:"#c49a8c"},marks:{eyering:"#e6ddd0"}},{species_sci:"Troglodytes hiemalis",species_common:"Winter Wren",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.8,colors:{back:"#7a5233",breast:"#94704e",belly:"#7a5839",crown:"#77502f",cheek:"#8c6847",throat:"#a3805e",eye:"#1c1b1e",beak:"#4a3f38",crest:"#77502f",wing:"#6e4a2e",wingtip:"#5e3f28",tail:"#6e4a2e",tailtip:"#5a3c26",leg:"#c08a6e"},marks:{eyebrow:"#c4a37c",wingspots:"#c9a57e"}},{species_sci:"Turdus migratorius",species_common:"American Robin",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#55565c",breast:"#c8622a",belly:"#c2612c",crown:"#1f1e22",cheek:"#232226",throat:"#2a292d",eye:"#2a1c14",beak:"#e6b022",crest:"#1f1e22",wing:"#4a4b51",wingtip:"#3a3a40",tail:"#2e2e33",tailtip:"#2a2a2e",leg:"#5a4a40"},marks:{eyering:"#f3f1ea"}},{species_sci:"Tyrannus tyrannus",species_common:"Eastern Kingbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.1,colors:{back:"#5a5d63",breast:"#ecebe6",belly:"#f3f1ea",crown:"#2a2b30",cheek:"#2f3035",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#2a2b30",wing:"#55575c",wingtip:"#3a3b3f",tail:"#26262a",tailtip:"#f3f1ea",leg:"#1c1b1e"},marks:{}},{species_sci:"Vermivora chrysoptera",species_common:"Golden-winged Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#73777c",breast:"#eff0ec",belly:"#dcdfe0",crown:"#73777c",cheek:"#f3f1ea",throat:"#1c1b1e",eye:"#181719",beak:"#262729",crest:"#73777c",wing:"#5d6061",wingtip:"#3b3c39",tail:"#5e6266",tailtip:"#4e5155",leg:"#3a3936"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",forehead:"#f6d014",bib:"#1c1b1e",wingpatch:"#e5c51a"}},{species_sci:"Vermivora cyanoptera",species_common:"Blue-winged Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#7e8e26",breast:"#f0cf07",belly:"#e6ca12",crown:"#f4c800",cheek:"#edd00a",throat:"#f4ce04",eye:"#1c1b1e",beak:"#26282b",crest:"#f4c800",wing:"#566a78",wingtip:"#43525d",tail:"#4f616d",tailtip:"#43525d",leg:"#58554c"},marks:{eyestripe:"#1c1b1e",wingbars:"#f2f0e8"}},{species_sci:"Vireo flavifrons",species_common:"Yellow-throated Vireo",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.95,colors:{back:"#7d8743",breast:"#e6cf22",belly:"#f2f1eb",crown:"#8c962e",cheek:"#9aa32e",throat:"#edd61f",eye:"#1c1b1e",beak:"#4d565e",crest:"#8c962e",wing:"#484a47",wingtip:"#2e2f2d",tail:"#454745",tailtip:"#363836",leg:"#57636c"},marks:{eyering:"#fae628",rump:"#767d80",wingbars:"#f3f1ea"}},{species_sci:"Vireo gilvus",species_common:"Warbling Vireo",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:.9,colors:{back:"#8c8872",breast:"#eeede3",belly:"#e7e5cc",crown:"#888474",cheek:"#b0aa98",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#968579",crest:"#888474",wing:"#7d7661",wingtip:"#67604e",tail:"#7a7460",tailtip:"#7a7460",leg:"#6b6e75"},marks:{eyebrow:"#f3f1ea",flanks:"#dddaa4"}},{species_sci:"Vireo griseus",species_common:"White-eyed Vireo",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:.88,colors:{back:"#6b7430",breast:"#f1efe6",belly:"#ecead9",crown:"#6e7438",cheek:"#8d8f86",throat:"#f2f0e8",eye:"#eff1f3",beak:"#2b2c2f",crest:"#6e7438",wing:"#3d3f2c",wingtip:"#363828",tail:"#53582d",tailtip:"#484c28",leg:"#4d5259"},marks:{eyering:"#e5c717",frontlet:"#e5c717",flanks:"#dbd43b",wingbars:"#f2f0e4"}},{species_sci:"Vireo olivaceus",species_common:"Red-eyed Vireo",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:.95,colors:{back:"#6d7442",breast:"#f2f0e8",belly:"#eeede3",crown:"#676d70",cheek:"#9e997b",throat:"#f3f1ea",eye:"#9a1f24",beak:"#48494b",crest:"#676d70",wing:"#636a3c",wingtip:"#464935",tail:"#565b3d",tailtip:"#4c5037",leg:"#646973"},marks:{eyestripe:"#373834",eyebrow:"#f3f1ea"}},{species_sci:"Vireo philadelphicus",species_common:"Philadelphia Vireo",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.85,colors:{back:"#7d7f5e",breast:"#e4d87e",belly:"#ece8cc",crown:"#6f706a",cheek:"#b8b69c",throat:"#e8de8e",eye:"#1c1b1e",beak:"#4a4a4d",crest:"#6f706a",wing:"#7a7352",wingtip:"#5f5a45",tail:"#6c6a51",tailtip:"#66644c",leg:"#7a8290"},marks:{eyestripe:"#4e4d48",eyebrow:"#eeeadc"}},{species_sci:"Vireo solitarius",species_common:"Blue-headed Vireo",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#7d8645",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#687382",cheek:"#687382",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#3e434a",crest:"#687382",wing:"#3f4236",wingtip:"#494c3c",tail:"#494c3c",tailtip:"#494c3c",leg:"#555e6b"},marks:{eyering:"#f3f1ea",flanks:"#cbd14e",wingbars:"#f2f2d9"}},{species_sci:"Zenaida macroura",species_common:"Mourning Dove",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.25,colors:{back:"#a08a6c",breast:"#d9a988",belly:"#d8bf9a",crown:"#aaa3a2",cheek:"#d6ab84",throat:"#dcb48e",eye:"#1c1b1e",beak:"#2a2a2e",crest:"#aaa3a2",wing:"#a38b6a",wingtip:"#6e6a68",tail:"#8a7c66",tailtip:"#e8e4da",leg:"#d77a7a"},marks:{eyering:"#8fb4d6",wingspots:"#1c1b1e"}},{species_sci:"Zonotrichia albicollis",species_common:"White-throated Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding (white-striped morph)",crest:!1,size:1.1,colors:{back:"#8a5a35",breast:"#b8b9ba",belly:"#dcdad5",crown:"#1c1b1e",cheek:"#a9abad",throat:"#f3f1ea",eye:"#3a2a20",beak:"#5a5a60",crest:"#1c1b1e",wing:"#95562c",wingtip:"#7a5236",tail:"#8a6440",tailtip:"#7a5638",leg:"#d9a38a"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",crownstripe:"#f3f1ea",wingbars:"#f3f1ea"}},{species_sci:"Zonotrichia leucophrys",species_common:"White-crowned Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#8a6f55",breast:"#b9b8b3",belly:"#cdc4b5",crown:"#1c1b1e",cheek:"#a9a9a6",throat:"#cfcfca",eye:"#2a1f1a",beak:"#e08a5a",crest:"#1c1b1e",wing:"#8f5a36",wingtip:"#7a6350",tail:"#8a7865",tailtip:"#7d6c5b",leg:"#d9916a"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",crownstripe:"#f3f1ea",wingbars:"#f3f1ea"}}]};var Rf={"Accipiter cooperii":{forms:{adult:{paint:"coopers-hawk-adult.png",weight:2},immature:{paint:"coopers-hawk-immature.png",weight:1,colors:{back:"#5a4636",breast:"#e6dccb",belly:"#f1ece0",crown:"#5c4532",cheek:"#8a6d52",throat:"#efe8da",eye:"#e2d473",wing:"#5e4a3a",wingtip:"#48392d",tail:"#8f8172",tailtip:"#40322a",leg:"#e3cc58"}}}},"Anas platyrhynchos":{forms:{Male:{paint:"mallard-male.png"},Female:{paint:"mallard-female.png",colors:{back:"#67462f",breast:"#986940",belly:"#b79165",crown:"#563e2a",cheek:"#c79f70",throat:"#b49672",eye:"#291b12",beak:"#b46f37",wing:"#715338",wingtip:"#44362f",tail:"#5d4230",tailtip:"#e1c499",leg:"#d76b29"},marks:{bib:null,rump:null,tailsides:null,eyestripe:"#493629",eyebrow:"#dfba88"}}}},"Cardinalis cardinalis":{companions:!0,forms:{male:{paint:"northern-cardinal-male.png"},female:{paint:"northern-cardinal-female.png",colors:{back:"#958676",breast:"#dba96d",belly:"#e7cea2",crown:"#b09676",cheek:"#d0a577",throat:"#493c39",crest:"#d65a34",wing:"#95554a",wingtip:"#b64632",tail:"#c74f39",tailtip:"#813935"}}}},"Colaptes auratus":{forms:{"yellow-shafted":{paint:"northern-flicker-yellow.png"},"red-shafted":{paint:"northern-flicker-red.png",colors:{crown:"#887568",cheek:"#a69890",throat:"#b6afa7"},marks:{moustache:"#e43422",nape:null}}}},"Cyanocitta cristata":"blue-jay.png","Dryobates pubescens":{forms:{male:{paint:"downy-woodpecker-male.png"},female:{paint:"downy-woodpecker-female.png",marks:{nape:null}}}},"Dryobates villosus":{forms:{male:{paint:"hairy-woodpecker-male.png"},female:{paint:"hairy-woodpecker-female.png",marks:{nape:null}}}},"Dryocopus pileatus":"pileated-woodpecker.png","Haemorhous mexicanus":{forms:{"Male Red":{paint:"house-finch-red.png",weight:5},"Male Yellow":{paint:"house-finch-yellow.png",weight:1,colors:{breast:"#e6b758",crown:"#d69e38",cheek:"#a4865f",throat:"#edb641",crest:"#d69e38"},marks:{forehead:"#edb641",rump:"#edb641"}},Female:{paint:"house-finch-female.png",weight:6,colors:{back:"#918170",breast:"#d3c4ae",crown:"#998775",cheek:"#b19d86",throat:"#cbbda9",crest:"#998775"},marks:{eyering:"#c6b69f",forehead:null,rump:null}}}},"Junco hyemalis":{forms:{"slate-colored":{paint:"dark-eyed-junco-slate.png",weight:5},"red-backed":{paint:"dark-eyed-junco-red.png",weight:1,colors:{back:"#a95f3b",breast:"#b3b2b5",belly:"#e2dfdd",crown:"#888897",cheek:"#a5a5b1",throat:"#d5d2ce",beak:"#625d67",wing:"#747585"}}}},"Melanerpes carolinus":"red-bellied-woodpecker.png","Passer domesticus":{forms:{Male:{paint:"house-sparrow-male.png",weight:1},"Male Breeding":{paint:"house-sparrow-breeding.png",weight:1,colors:{back:"#7e4929",breast:"#dad7d3",belly:"#eae6de",crown:"#929092",cheek:"#f3ece0",throat:"#19171c",beak:"#24232a",crest:"#929092",wing:"#984623"},marks:{eyestripe:"#19171c",eyebrow:"#8b3c21",nape:"#83311e",bib:"#19171c"}},Female:{paint:"house-sparrow-female.png",weight:2,colors:{back:"#93714e",breast:"#d6c9b3",belly:"#e5dac4",crown:"#917557",cheek:"#c7ae90",throat:"#e7d8bc",beak:"#947250",crest:"#917557",wing:"#97714a"},marks:{eyestripe:"#634931",eyebrow:"#edce99",nape:null}}}},"Poecile atricapillus":"black-capped-chickadee.png","Sitta carolinensis":"white-breasted-nuthatch.png","Spinus tristis":{forms:{"Breeding Male":{paint:"american-goldfinch-breeding.png",weight:1},Male:{paint:"american-goldfinch-male.png",weight:1,colors:{back:"#99826a",breast:"#ceb28a",belly:"#f1e7d7",crown:"#ac914d",cheek:"#e2c364",throat:"#ead570",beak:"#897168",crest:"#ac914d",wing:"#29272a",tail:"#302c2b"},marks:{forehead:null}},Female:{paint:"american-goldfinch-female.png",weight:2,colors:{back:"#9f994d",breast:"#edd857",belly:"#f4e8ac",crown:"#b8aa48",cheek:"#dbc64f",throat:"#f4da37",beak:"#e89046",crest:"#b8aa48",wing:"#343033",tail:"#393432"},marks:{forehead:null}}}}};var tc=["back","breast","belly","crown","cheek","throat","eye","beak","crest","wing","wingtip","tail","tailtip","leg"],If=["eyestripe","eyebrow","moustache","eyering","crownstripe","forehead","frontlet","nape","bib","backstripe","backbars","rump","flanks","streaks","spots","wingbars","wingspots","wingpatch","tailsides"],Qs="mark_",uy={colors:{}},Lf=Af.species,Ru="Dryobates pubescens",nc="Colaptes auratus",Cu="Dryobates villosus",rs="Junco hyemalis",er="Dryocopus pileatus",Qr="Melanerpes carolinus",Jr=/^#[0-9a-f]{6}$/i,Cf=/^[a-z0-9-]+\.png$/,Nf=Rf,Tu=new Map,Pu=new Map,hy=new Map,Au=new Set,dy=4;for(let[i,e]of Object.entries(Nf)){if(typeof e=="string"){Cf.test(e)&&(Tu.set(i,e),Au.add(e));continue}let t=Object.keys(e.forms).filter(n=>Cf.test(e.forms[n].paint)).slice(0,dy);if(t.length){Tu.set(i,e.forms[t[0]].paint),t.length>1&&(Pu.set(i,t),hy.set(i,t.map(n=>{let s=e.forms[n].weight;return typeof s=="number"&&Number.isFinite(s)&&s>0?s:1})));for(let n of t)Au.add(e.forms[n].paint)}}function ku(i){return Pu.get(i)}var fy=Tu,Df=[...Au];function py(i){let e={};for(let r of tc){let o=i.colors[r];typeof o=="string"&&Jr.test(o)&&(e[r]=o)}let t={};for(let r of If){let o=i.marks?.[r];typeof o=="string"&&Jr.test(o)&&(t[r]=o)}let n={colors:e,marks:t,crest:i.crest===!0,size:Number.isFinite(i.size)?i.size:1},s=fy.get(i.species_sci);return s&&(n.paint=s),n}var my=new Map(Lf.map(i=>[i.species_sci,py(i)]));function eo(i,e){let t=my.get(i)??uy,n=Nf[i];if(!e||typeof n!="object"||!Pu.get(i)?.includes(e))return t;let s=n.forms[e],r={...t.colors},o={...t.marks};for(let a of tc){let c=s.colors?.[a];c&&Jr.test(c)&&(r[a]=c)}for(let a of If){let c=s.marks?.[a];c===null?delete o[a]:c&&Jr.test(c)&&(o[a]=c)}return{...t,paint:s.paint,colors:r,marks:o}}var Pf="#f4f0e6",gy="#9aa0a8";function Ff(i){if(!Jr.test(i))return Pf;let e=[1,3,5].map(o=>parseInt(i.slice(o,o+2),16)),t=(.2126*e[0]+.7152*e[1]+.0722*e[2])/255,n=t>.8?gy:Pf,s=t>.8?.5:t<.12?.22:.62,r=[1,3,5].map(o=>parseInt(n.slice(o,o+2),16));return"#"+e.map((o,a)=>Math.round(o+(r[a]-o)*s).toString(16).padStart(2,"0")).join("")}var by=["Anas","Mareca","Spatula","Aix","Aythya","Bucephala","Lophodytes","Mergus","Clangula","Oxyura","Melanitta","Histrionicus","Somateria"],_y={Meleagris:"turkey",Phasianus:"pheasant",...Object.fromEntries(by.map(i=>[i,"duck"]))};function Iu(i){return _y[i.split(" ")[0]]??null}var i2=Lf.map(i=>i.species_sci),et=(i,e,t,n=[1,1],s)=>({shape:i,style:e,span:t,flock:n,...s?{neck:s}:{}}),Gn=(i,e)=>({...et("hawk","soar",i),manner:e}),yy=["Hirundo","Tachycineta","Petrochelidon","Stelgidopteryx","Riparia","Progne"],xy=["Charadrius","Tringa","Calidris","Actitis","Limosa","Numenius","Pluvialis","Bartramia","Gallinago","Scolopax"],kf={Buteo:Gn(2.4,"buteo"),Haliaeetus:Gn(3,"eagle"),Aquila:Gn(3,"eagle"),Pandion:Gn(2.6,"osprey"),Circus:Gn(2.3,"harrier"),Cathartes:Gn(3,"vulture"),Coragyps:Gn(2.8,"eagle"),Accipiter:Gn(1.7,"accipiter"),Astur:Gn(1.9,"accipiter"),Falco:et("falcon","dash",1.4),Strix:et("owl","glide",2.1),Bubo:et("owl","glide",2.4),Tyto:et("owl","glide",2),Asio:et("owl","glide",1.9),Megascops:et("owl","glide",1.2),Aegolius:et("owl","glide",1),Branta:et("goose","skein",2.6,[5,9],"crown"),Anser:et("goose","skein",2.6,[5,9],"crown"),Chen:et("goose","skein",2.4,[5,9],"crown"),Anser_caerulescens:et("goose","skein",2.4,[5,9],"throat"),Cygnus:et("goose","line",3,[2,4],"throat"),Antigone:et("crane","line",3,[2,4],"breast"),Grus:et("crane","line",3,[2,4],"breast"),Gavia:et("goose","flap",2.2,[1,1],"crown"),Phalacrocorax:et("goose","skein",2.2,[3,7],"back"),Nannopterum:et("goose","skein",2.2,[3,7],"back"),Ardea:et("heron","flap",2.7,[1,1],"breast"),Egretta:et("heron","flap",2,[1,1],"throat"),Nycticorax:et("heron","flap",2,[1,1],"breast"),Butorides:et("heron","flap",1.4,[1,1],"breast"),Botaurus:et("heron","flap",2,[1,1],"breast"),Larus:et("falcon","flap",2.4,[1,3]),Leucophaeus:et("falcon","flap",1.9,[1,3]),Hydroprogne:et("falcon","flap",2.1,[1,2]),Sterna:et("falcon","flap",1.7,[1,2]),...Object.fromEntries(yy.map(i=>[i,et("falcon","dart",.85,[2,4])])),Chaetura:et("falcon","dart",.8,[2,4]),Chordeiles:et("falcon","dart",1.2,[1,2]),...Object.fromEntries(xy.map(i=>[i,et("falcon","dash",1,[1,4])])),Megaceryle:et("falcon","dash",1.2),Accipiter_cooperii:{...Gn(1.7,"accipiter"),shape:"accipiter"}};function Lu(i){let[e,t]=i.split(" ");return kf[`${e}_${t}`]??kf[e]??null}var Of=["hawk","falcon","owl","goose","crane","heron","accipiter"];function Uf(i){let e=Iu(i);if(e)return{kind:"ground",ground:e};let t=Lu(i);return t?{kind:"flier",fly:t}:{kind:"perch"}}var My={body:-.12,head:.08,peck:0},vy={body:-.21,head:.155,peck:-.25},wy={body:-.3,head:.2,peck:-.3},Sy={body:-.21,head:.155,peck:0},Ey={body:-.21,head:.155,peck:-.3};function Vn(i){if(i===Qr)return vy;if(i===er)return wy;if(i===Ru)return Sy;if(i===Cu)return Ey;if(i===nc)return My}var Ty=new WeakMap,Ay=new WeakMap,Ry=new WeakMap,ir=new WeakMap,tr=.9,to=.305,ic=[[-.11,.08,-.153,-.02,-.161,-.025],[-.09875,.02818,-.145,-.046,-.151,-.05],[-.08,-.02789,-.122,-.082,-.128,-.08],[-.053125,-.05104,-.088,-.115,-.084,-.119],[-.02,-.06193,-.043,-.132,-.037,-.144],[.018125,-.06952,.015,-.149,.02,-.164],[.06,-.07164,.061,-.145,.079,-.171],[.105,-.06947,.116,-.122,.115,-.151],[.15,-.06183,.134,-.085,.149,-.113],[.1925,-.0472,.164,-.045,.183,-.062],[.23,-.02769,.197,-.01,.205,-.021],[.258438,-.00482,.227,.014,.236,.01],[.28,.02115,.257,.031,.264,.03],[.295625,.05363,.287,.055,.286,.047],[to,.08,to,.08,to,.08]];function Cy(i,e){let t=e?2:4,n=i.clone(),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r),l=1;for(;l<ic.length-1&&c>ic[l][0];)l++;let u=ic[l-1],d=ic[l],h=Qe.clamp((c-u[0])/(d[0]-u[0]),0,1),f=Qe.lerp(u[1],d[1],h),g=Qe.lerp(u[t],d[t],h),y=Qe.lerp(u[t+1],d[t+1],h),m=1-Qe.smoothstep(a,f,e?.103:.105);if(!e){let S=(1-Qe.smoothstep(c,-.12,.113))*(1-m),x=Qe.smoothstep(a,.166,.253);s.setXYZ(r,o*(1-.1*m-.06*x),a+(y-f)*m-.021*x-.094*S,c+(g-c)*m-.056*S);continue}let p=(1-Qe.smoothstep(c,-.117,-.004))*(1-m),_=Qe.smoothstep(a,.142,.244);s.setXYZ(r,o*(1-.075*m-.03*_),a+(y-f)*m-.014*_-.067*p,c+(g-c)*m-.033*p)}return n}function Py(i){let e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t),o=Qe.smoothstep(r,.285,.459),a=.0605*o*(1-.32*Qe.smoothstep(r,.411,.448))*(1-Qe.smoothstep(s,0,.214));e.setXYZ(t,n*(1-.14*o),s+a*.665,r-a*.767)}}var nr=[.14,.129,.185];function ky(i,e,t){let n=e?.56:.85,s=e?.004:t?-.003:0,r=i.clone(),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a);o.setXYZ(a,Math.sign(c)*(nr[0]+s+(Math.abs(c)-nr[0])*n),nr[1]+(o.getY(a)-nr[1])*n,nr[2]+(o.getZ(a)-nr[2])*n)}return r}function zf(i){return ir.get(i)}function Hf(i){let e={value:0,barred:!1,songbird:!0};ir.set(i,e);for(let t of["wing_L_1","wing_R_1"]){let n=i.getObjectByName(t);n&&ir.set(n,e)}}function no(i,e){let t=i.index?i.toNonIndexed():i.clone(),{position:n,uv:s}=t.attributes;for(let r=0;r<n.count;r++){let o=n.getZ(r),a=Math.max(0,-.25*o-.023,.21*o-.026),c=Math.atan2(n.getX(r),a-n.getY(r)),l=374-o*255;if(e){let u=Math.asin(Math.max(-1,Math.min(1,(o+.045)/.445))),d=Math.max(0,(o-.18)/.22);n.setXYZ(r,n.getX(r)*(1-d*.16),n.getY(r)+d*.03,o+d*.067),l=384-u*77}s.setXY(r,l/512,(128+c*116/Math.PI)/512)}for(let r=0;r<s.count;r+=3){let o=s.getY(r),a=s.getY(r+1),c=s.getY(r+2);if(!(Math.max(o,a,c)-Math.min(o,a,c)<116/512))for(let l=r;l<r+3;l++)s.getY(l)<128/512&&s.setY(l,Math.min(254/512,s.getY(l)+232/512))}return t}var Bf=[[0,-.5],[.65,-1],[.95,-.68],[1,0],[.95,.68],[.65,1],[0,.5]],Iy=[.58,0],Ly=[[.11,.32],[.23,.35],[.36,.35],[.48,.32],[.59,.27],[.68,.19],[.72,.09],[.69,-.01],[.58,-.073]];function Ny(i,e,t){if(i==="tail"||i==="tailtip"){let n=Math.abs(e-3);return n===0?5:n===3?7:6}return i==="wingtip"?e<3?2:e<5?3:4:t?1:0}function Dy(i,e,t){let n=i.geometry.clone(),s=n.attributes.uv,r=n.index;if(!r||r.count%42!==0)return n;let o=i.parent?.name.startsWith("wing_R"),a=e==="tail"||e==="tailtip",c=t?32:64;for(let l=0;l<r.count;l+=42){let u=i.parent?.name.endsWith("_1")===!0&&e==="wing"&&l<294,d=l/42,h=e==="wingtip"&&Ly[d],f=t?Ny(e,d,u):a?3:e==="wingtip"?2:u?1:0;for(let g=0;g<7;g++){let y=[Bf[(g+6)%7],Bf[g],Iy];for(let m of[0,1]){let p=m===1,_=(f+.5)*c+(p?256:0);for(let S=0;S<3;S++){let[x,T]=y[p!==o?2-S:S],E=r.getX(l+g*6+m*3+S);if(h){let b=.114-d*.025,[v,I]=h,C=t&&d>=5,D=x>.9?C?.016:.028:.061,U=T*D/Math.hypot(v,I-b),X=n.attributes.position,k=C?v+.045:v;X.setX(E,(o?-1:1)*(x*k-U*(I-b))),X.setZ(E,-b-x*(I-b)-U*v)}if(t&&a){let b=n.attributes.position;b.setX(E,1.19*b.getX(E)),b.setZ(E,b.getZ(E)+Math.abs(d-3)*.015*x)}s.setXY(E,(_+c*(7/16)*T)/512,(267+235*x)/512)}}}}return n}function Gf(i,e,t){let n=ir.get(i);n&&(n.value=1-t,!n.songbird&&(n.barred&&(i.scale.x*=1+.13*t,i.rotation.y+=Math.sign(i.position.x)*.06*t),i.scale.z*=1-(n.barred?.084:.23)*t,e.scale.x=1-.09*t,e.scale.z*=1-.26*t))}function Vf(i,e){let t=e===er,n=e===Ru,s=e===Cu,r=e===Qr||t||n||s,o=t?Ry:r?Ay:Ty,a={value:0,barred:r};ir.set(i,a);for(let h of["wing_L_1","wing_R_1"]){let f=i.getObjectByName(h);f&&(ir.set(f,a),r&&(f.position.z+=.02))}for(let h of["beak_upper","beak_lower"]){let f=i.getObjectByName(h);f&&(r?(t?f.scale.set(1.2,1.3,1.95).divideScalar(tr):n?f.scale.set(.85,.85,.92).divideScalar(tr):s?f.scale.set(1.14,1.2,1.9).divideScalar(tr):f.scale.set(1.05,1.04,1.83).divideScalar(tr),f.position.z=to-(to-f.position.z)/tr):f.scale.set(.99,.83,1.72))}let c=i.getObjectByName("head");c&&(r?c.scale.set(.87,.945,1.03).multiplyScalar(tr):c.scale.set(.86,.97,1.02),c.position.y+=r?.038:.055,c.position.z+=r?.08:.058);let l=i.getObjectByName("tail");if(l&&(!r||n)&&(l.scale.z=.9),r)for(let h of i.getObjectByName("body")?.children??[])h instanceof Fe&&(t?h.scale.set(.9,.92,1.06):h.scale.set(.94,.965,1));let d=["crown","cheek","throat",...t?["mark_eyestripe","mark_eyebrow","mark_moustache"]:r?["mark_forehead","mark_nape"]:["mark_moustache","mark_nape"]];i.traverse(h=>{if(!(h instanceof Fe))return;let f=h.material.name,g=d.includes(f),y=(t||!r)&&(f==="eye"||f==="glint");if(!g&&!y&&!h.geometry.hasAttribute("uv"))return;let m=["back","breast","belly"].includes(f),p=["wing","wingtip","wingedge"].includes(f);if(!g&&!y&&!m&&!p&&f!=="tail"&&f!=="tailtip")return;let _=o.get(h.geometry);_||(y?_=ky(h.geometry,t,f==="glint"):g?_=Cy(h.geometry,r):m?(_=no(h.geometry,!0),r&&Py(_)):_=Dy(h,f,r),_.computeBoundingBox(),_.computeBoundingSphere(),o.set(h.geometry,_)),h.geometry=_})}var qf="Poecile atricapillus",Wf=new WeakMap,Xf=[[0,-.5],[.65,-1],[.95,-.68],[1,0],[.95,.68],[.65,1],[0,.5]],Fy=[.58,0],Oy=31,Yf=448;function Uy(i,e,t){return i==="wingtip"?t<3?4:t<6?5:6:i==="wingedge"?1:e?t>=7?0:t<2?2:3:7}function By(i,e){let t=Math.abs(i-3);return e?t<3?3:4:t<2?0:t-1}function zy(i,e){let t=i.geometry.clone(),n=i.geometry.attributes.uv,s=t.attributes.uv,r=t.index;if(!r||r.count%42!==0)return t;let o=i.parent?.name.startsWith("wing_R")===!0,a=i.parent?.name.endsWith("_1")===!0,c=e==="tail"||e==="tailtip";for(let l=0;l<r.count;l+=42){let u=l/42,d=u<3?-1:1,h=c?0:Uy(e,a,u);for(let f=0;f<7;f++){let g=[Xf[(f+6)%7],Xf[f],Fy];for(let y of[0,1]){let m=y===1;for(let p=0;p<3;p++){let[_,S]=g[m!==o?2-p:p],x=r.getX(l+f*6+y*3+p);c?s.setXY(x,(262+244*_)/512,(Yf+6+12*By(u,m)+4.5*d*S)/512):m?s.setXY(x,n.getX(x)+.5,n.getY(x)-Oy/512):s.setXY(x,(h*32+16+14*S)/512,(Yf+3+58*_)/512)}}}}return t}function Kf(i){Hf(i),i.traverse(t=>{if(!(t instanceof Fe)||!t.geometry.hasAttribute("uv"))return;let n=t.material.name,s=["back","breast","belly"].includes(n);if(!s&&!["wing","wingtip","wingedge","tail","tailtip"].includes(n))return;let r=Wf.get(t.geometry);r||(r=s?no(t.geometry,!1):zy(t,n),r.computeBoundingBox(),r.computeBoundingSphere(),Wf.set(t.geometry,r)),t.geometry=r});for(let t of["beak_upper","beak_lower"])i.getObjectByName(t)?.scale.set(.74,.78,.6);for(let t of i.getObjectByName("body")?.children??[])t instanceof Fe&&t.scale.set(1,1.05,.95);let e=i.getObjectByName("tail");e&&(e.scale.x=.9);for(let t of["wing_L_1","wing_R_1"]){let n=i.getObjectByName(t);n&&(n.userData.slimFold=!0)}}var Zf=new WeakMap,Nu=.9,$f=.305;function jf(i,e){let t=Zf.get(i);if(t)return t;let n=i.clone(),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r);if(e){let l=Qe.smoothstep(a,.145,.24),u=1-Qe.smoothstep(c,-.052,.123),d=1-Qe.smoothstep(c,-.092,.012),h=(1-Qe.smoothstep(a,-.038,.062))*Qe.smoothstep(c,.055,.22);s.setXYZ(r,o,a-.01*l-.044*h-.03*u+.018*d,c+.019*l-.018*u+.034*h)}else{let l=Qe.smoothstep(c,.1,.352)*(1-Qe.smoothstep(a,0,.115)),u=Qe.smoothstep(c,.115,.295)*Qe.smoothstep(a,.115,.23);s.setXYZ(r,o,a-.028*l+.014*u,c+.059*l)}}return n.computeBoundingBox(),n.computeBoundingSphere(),Zf.set(i,n),n}function Jf(i){let e=i.getObjectByName("head");if(e){e.position.y-=.028,e.position.z-=.035,e.scale.set(1.06,1.16,1.01).multiplyScalar(Nu);for(let t of e.children)t.name==="beak_upper"||t.name==="beak_lower"?(t.scale.set(1.22,1.2,.77).divideScalar(Nu),t.position.z=$f-($f-t.position.z)/Nu):t instanceof Fe&&["crown","cheek","throat","mark_eyestripe"].includes(t.material.name)&&(t.geometry=jf(t.geometry,!0));for(let t of i.getObjectByName("body")?.children??[])t instanceof Fe&&["back","breast"].includes(t.material.name)&&(t.geometry=jf(t.geometry,!1))}}function Hy(){let i=[],e=[],t=[];for(let s=0;s<3;s++)for(let r=-2;r<=2;r++){let o=r*.041,a=.07-s*.06,c=.166-Math.abs(r)*.032-[.04,0,.05][s],l=i.length/3;for(let u of[0,.54,1]){let d=-.095+(c+.095)*u,h=a-(.151-s*.028)*u,f=.054*(1-u);i.push(o-f,d,h,o,d,h+f,o+f,d,h,o,d,h-f);for(let g=0;g<4;g++)e.push((155+u*85)/512,(242+r*2)/512)}for(let u=0;u<8;u++){let d=l+u,h=u%4===3?d-3:d+1;t.push(d,h,d+4),u<4&&t.push(h,h+4,d+4)}}let n=new dt;return n.setAttribute("position",new Xe(i,3)),n.setAttribute("uv",new Xe(e,2)),n.setIndex(t),n.computeVertexNormals(),n.name="cardinalCrest",n}var Du=[[.14,-.02,-.08,.08],[.05,.02,-.08,.098],[-.04,.05,-.1,.095],[-.12,.07,-.15,.075],[-.2,.085,-.035,.048],[-.28,.092,.035,.026]],Gy=[[.24,-.085],[-.365,.09]],Vy=[[0,-.15,.07,-.335,.135],[0,-.16,-.005,-.315,.03],[1,-.1,.02,-.29,.078]];function Wy(){let i=[],e=[],t=[],n=(c,l)=>e.push((20+216*(.24-c)/.605)/512,(238+l*3.5)/512),[s,r]=Gy;i.push(0,s[1],s[0]),n(s[0],1);for(let[c,l,u,d]of Du){let h=l-u;for(let[f,[g,y]]of[[0,0],[.7,.25],[1,.6],[0,1],[-1,.6],[-.7,.25]].entries())i.push(g*d,l-y*h,c),n(c,[0,2,1,3,1,2][f])}i.push(0,r[1],r[0]),n(r[0],2);let o=1+Du.length*6;for(let c=0;c<6;c++){let l=(c+1)%6;t.push(0,1+c,1+l,o,o-6+l,o-6+c);for(let u=0;u<Du.length-1;u++){let d=1+u*6;t.push(d+c,d+6+c,d+l,d+l,d+6+c,d+6+l)}}for(let[c,l,u,d,h]of Vy)for(let f of c?[-1,1]:[1]){let g=f*c*.03,y=Math.hypot(d-l,h-u),m=-(d-l)/y,p=(h-u)/y,_=i.length/3;for(let[S,x]of[[0,.7],[.45,1],[1,0]]){let T=u+(h-u)*S,E=l+(d-l)*S,b=.026*x,v=.018*x;i.push(g-b,T,E,g,T+m*v,E+p*v,g+b,T,E,g,T-m*v,E-p*v);for(let I=0;I<4;I++)n(E,(_+I)%4)}for(let S=0;S<8;S++){let x=_+S,T=S%4===3?x-3:x+1;t.push(x,T,x+4),S<4&&t.push(T,T+4,x+4)}}let a=new dt;return a.setAttribute("position",new Xe(i,3)),a.setAttribute("uv",new Xe(e,2)),a.setIndex(t),a.computeVertexNormals(),a.name="pileatedCrest",a}var Qf="Spinus tristis",Fu="Haemorhous mexicanus",ep="Passer domesticus",tp,np,Xy=new WeakMap,Yy=new WeakMap;function qy(i,e){let t=e?Yy:Xy,n=i.geometry;if(!n.hasAttribute("uv"))return;let s=t.get(n);if(!s){s=n.clone();let{position:r,uv:o}=s.attributes;for(let a=0;a<r.count;a++){let c=Math.max(0,r.getZ(a)/.153);o.setXY(a,(30+c*190)/512,(12-r.getY(a)*160)/512),e&&r.setY(a,r.getY(a)+.038*c*(.72-c))}s.name="paintedBill",s.computeBoundingBox(),s.computeBoundingSphere(),t.set(n,s)}i.geometry=s}var ip=new WeakMap,sp=new WeakMap;function Ky(i){let e=i.getObjectByName("tail");if(e){e.scale.z=.92;for(let t of e.children){if(!(t instanceof Fe)||!["tail","tailtip"].includes(t.material.name))continue;let n=t.geometry,s=sp.get(n);if(!s){s=n.clone();let r=s.attributes.position;for(let o=0;o<r.count;o++){let a=Math.max(0,-r.getZ(o)-.22);r.setZ(o,r.getZ(o)-a*(3*Math.abs(r.getX(o))-.08))}s.computeBoundingBox(),s.computeBoundingSphere(),sp.set(n,s)}t.geometry=s}}}var rp=new WeakMap;function Zy(i){let e=rp.get(i);if(e)return e;let t=i.clone(),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s),o=n.getZ(s),a=1-Qe.smoothstep(r,-.05,.08);n.setXYZ(s,n.getX(s)*(1+.16*a),r-.064*a,o-.028*a)}return t.computeBoundingBox(),t.computeBoundingSphere(),rp.set(i,t),t}function $y(i){for(let t of i.getObjectByName("body")?.children??[])(t.name==="wing_L_1"||t.name==="wing_R_1")&&(t.position.y+=.036),t instanceof Fe&&(t.scale.z=1.035,t.position.z+=.02);let e=i.getObjectByName("head");if(e){e.position.y+=.028,e.position.z-=.018,e.scale.setScalar(.9);for(let t of e.children)(t.name==="beak_upper"||t.name==="beak_lower")&&t.scale.set(1.24,1.28,.88),t instanceof Fe&&(["cheek","throat"].includes(t.material.name)&&(t.geometry=Zy(t.geometry)),t.material.name==="glint"&&t.scale.set(.98,.99,.99))}}function jy(i){for(let t of i.getObjectByName("body")?.children??[])(t.name==="wing_L_1"||t.name==="wing_R_1")&&(t.position.y+=.052),t instanceof Fe&&(t.scale.set(1,1.16,1.07),t.position.z+=.017);let e=i.getObjectByName("head");if(e){e.position.y-=.006,e.position.z-=.047,e.scale.set(1,.96,.98);for(let t of e.children)(t.name==="beak_upper"||t.name==="beak_lower")&&t.scale.set(1.36,1.4,.9),t instanceof Fe&&t.material.name==="glint"&&t.scale.set(.98,.99,.99)}}function Ou(i,e){if(i!==rs)return 0;let t=e%5.8;return t<.6?Math.sin(t*Math.PI/.6)**2:0}function Uu(i,e){let t=i.clone(!0),n=Vn(e);n&&Vf(t,e);let s=e===Fu||e===Qf;s&&Ky(t),e===qf&&Kf(t);let r=s||e===ep;if(e===rs||n||r)for(let o of["beak_upper","beak_lower"]){let a=t.getObjectByName(o);e===Fu&&a?.scale.set(1.46,1.6,.84),a instanceof Fe&&qy(a,e===nc)}if(e===rs||r){for(let a of t.getObjectByName("body")?.children??[])if((a.name==="wing_L_1"||a.name==="wing_R_1")&&(a.userData.slimFold=!0),a instanceof Fe&&(a.scale.y=1.1,r&&a.geometry.hasAttribute("uv")&&["back","breast","belly"].includes(a.material.name))){let c=a.geometry,l=ip.get(c)??no(c,!1);ip.set(c,l),a.geometry=l}let o=t.getObjectByName("head");o&&e===Fu&&(o.position.y-=.032,o.position.z-=.012,o.scale.set(1.08,1.12,1.02)),e===Qf&&$y(t),e===ep&&jy(t),e===rs&&Jf(t)}if(e==="Cardinalis cardinalis"){for(let c of["beak_upper","beak_lower"])t.getObjectByName(c)?.scale.set(1.5,1.75,.87);let o=t.getObjectByName("tail");o&&(o.scale.z=1.04);let a=t.getObjectByName("crest");a instanceof Fe&&(tp??=Hy(),a.geometry=tp,a.position.z+=.102)}if(e===er){let o=t.getObjectByName("crest");o instanceof Fe&&(np??=Wy(),o.geometry=np)}if(e==="Sitta carolinensis"){for(let c of["beak_upper","beak_lower"])t.getObjectByName(c)?.scale.set(.78,.61,1.35);let o=t.getObjectByName("tail");o&&(o.scale.z=.52);let a=t.getObjectByName("head");a&&(a.position.y-=.052,a.position.z-=.015,a.scale.y=.92)}return t}function sc(i,e){return i===er?.22*Math.max(0,Math.sin(e*.7))**8:i!=="Cardinalis cardinalis"?0:.025+.39*Math.max(0,Math.sin(e*1.1))**4}var op=i=>Math.min(1,Math.max(0,i)),Bu=i=>i*i*(3-2*i),rc=(i,e,t)=>i+(e-i)*t;var zu=i=>30+(i-.5)*8;function Hu(i,e,t,n){let{body:s,head:r,tail:o,wingL1:a,wingR1:c}=i,l=Bu(op(n*1.25));s.rotation.x+=.13*l,s.scale.x*=1+.27*l,s.scale.y*=1+.34*l,s.scale.z*=1+.09*l,e.rotation.x-=.58*l,r.rotation.x+=.29*l,r.scale.set(1/s.scale.x,1/s.scale.y,1/s.scale.z);let u=r.getObjectByName("snood");u&&(u.scale.y=.42+.72*l);let d=t,h=d.morphTargetInfluences,f=d.morphTargetDictionary;if(h&&f&&f.Folded!==void 0&&f.Half!==void 0){t.visible=!0;let y=Bu(op((n-.12)/.88));h[f.Folded]=Math.max(0,1-2*y),h[f.Half]=1-Math.abs(2*y-1),t.rotation.x=rc(o.rotation.x-Math.PI/2,-.23,n),t.scale.set(1-.12*l,1-.17*l,1)}else t.visible=n>.02,o.visible=n<.5,t.rotation.x=rc(-1.35,-.22,n),t.scale.set(rc(.2,1,n),rc(.55,1,n),1);let g=Bu(n);a.rotation.set(-.88*g,-.19*g,.26*g),c.rotation.set(-.88*g,.19*g,-.26*g)}var w2=30*86400,S2=48*3600,E2=120*86400;var T2=24*3600,A2=7*86400;var Jy=14*86400;var R2=2*86400;var D2=7*86400;var lc={turkey:{tall:1.31,reach:.95,leg:.44},pheasant:{tall:.8,reach:1.25,leg:.27},duck:{tall:.64,reach:.5,leg:.15}};var cp=.46;var oc=cp/2,Qy=[{name:"upright",dx:oc+.03,dy:-.17,facing:-1,roll:0},{name:"under",dx:-.12,dy:-oc-.04,facing:-1,roll:-Math.PI/2},{name:"under-turned",dx:.12,dy:-oc-.04,facing:1,roll:Math.PI/2},{name:"head-down",dx:oc+.03,dy:.17,facing:1,roll:Math.PI}];var ex=1/60;function Vu(i,e,t=ex){let n=Math.floor(e/t);return n>=0&&n<i.length?i[n]:0}var cc=.22,io=.36,Gu=.28,ap=.75,ac=.62;function Wu(i,e){let t=Math.max(1,Math.floor(e)),n=r=>{let o=Math.min(1,Math.max(0,r));return o*o*(3-2*o)};if(i<0)return{dip:0,beak:0,done:!1};let s=i;if(s<cc)return{dip:ac*n(s/cc),beak:0,done:!1};if(s-=cc,s<t*io){let r=s%io/io,o=r<.3?n(r/.3):1-n((r-.3)/.7);return{dip:ac+(1-ac)*o,beak:o>.8?.35:0,done:!1}}return s-=t*io,s<Gu?{dip:ac*(1-n(s/Gu)),beak:.12,done:!1}:(s-=Gu,s<ap?{dip:0,beak:.3*Math.abs(Math.sin(s/ap*Math.PI*3)),done:!1}:{dip:0,beak:0,done:!0})}var tx=.48;function Xu(i){let e=Math.sin(i)*tx,t=Math.cos(i);return{legL:e,legR:-e,liftL:Math.max(0,-t),liftR:Math.max(0,t),sink:1-Math.cos(e),nod:Math.sin(i*2)}}var F2=300*1e3;var ui=.62;var nx={soar:{duration:[22,28],depth:[9,15],height:[.36,.56],hz:2.2,amp:.55,dihedral:.16},dash:{duration:[4.5,6],depth:[4,9],height:[.3,.52],hz:5.5,amp:.7,dihedral:.05},glide:{duration:[9,11],depth:[3,7],height:[.28,.45],hz:1.7,amp:.75,dihedral:.08},skein:{duration:[14,18],depth:[8,14],height:[.38,.56],hz:2.6,amp:.5,dihedral:.04},line:{duration:[15,19],depth:[10,15],height:[.36,.55],hz:1.9,amp:.55,dihedral:.04},flap:{duration:[10,13],depth:[7,13],height:[.34,.55],hz:1.8,amp:.6,dihedral:.06},dart:{duration:[9,12],depth:[3,8],height:[.3,.55],hz:7,amp:.75,dihedral:.06}};var ix={buteo:{dihedral:.16,crook:.04,rock:.05,every:7,burst:1.3,hz:2.2,amp:.55,figures:[5,2,1.5,2],hover:!1},eagle:{dihedral:.04,crook:.03,rock:.02,every:9.5,burst:1.8,hz:1.5,amp:.6,figures:[6,1.5,2.5,0],hover:!1},vulture:{dihedral:.34,crook:0,rock:.16,every:15,burst:1.2,hz:1.6,amp:.45,figures:[6,2.5,1.5,0],hover:!1},harrier:{dihedral:.27,crook:.02,rock:.11,every:5,burst:1.4,hz:2.4,amp:.55,figures:[1.5,1,4.5,3],hover:!1},osprey:{dihedral:.2,crook:-.24,rock:.04,every:6,burst:1.5,hz:2.3,amp:.55,figures:[4.5,1.5,1.5,2.5],hover:!0},accipiter:{dihedral:.08,crook:.03,rock:.04,every:2.9,burst:1,hz:4.6,amp:.6,figures:[3.5,1,5.5,0],hover:!1}};function lp(i,e,t,n){let s=nx[i],r=0,{hz:o,amp:a,dihedral:c}=s,l=.04;if(i==="soar"){let f=ix[n??"buteo"];({hz:o,amp:a,dihedral:c,crook:l}=f);let g=e+t,y=Math.floor(g/f.every),m=g-y*f.every,p=n!=null&&Math.sin(y*2.399+t*1.7)<-.45;r=m<f.burst&&!p?1-Math.sin(m/f.burst*Math.PI):1}else if(i==="dart"||i==="dash"||i==="flap"){let f=(e+t*.5)%(i==="flap"?5:2.2),g=i==="flap"?[3.2,4.6]:[1.4,2];r=f>g[0]&&f<g[1]?Math.sin((f-g[0])/(g[1]-g[0])*Math.PI):0}else if(i==="glide"){let f=(e+t*.3)%4;r=f>2.6?Math.sin((f-2.6)/1.4*Math.PI):0}let u=Math.sin(e*o*Math.PI*2+t),d=Math.sin(e*o*Math.PI*2+t-.9),h=1-r;return{arm:c+u*a*h,hand:d*a*.7*h+l*r,gliding:r}}var sr=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)},Ku={phase:0,lift:0,accent:0,beak:null};function dp(i,e,t){let n=Math.max(0,Math.min(1,i.phase+(e===null?-t/.56:t/.44)));if(n===0&&e===null)return Ku;let s=e===null?i.accent:i.accent+(e-i.accent)*(1-Math.exp(-12*t));return{phase:n,lift:sr(n),accent:s,beak:e}}var Yu=.7,sx=3;function uc(i,e){return{out:!1,until:i+14+e*16}}function fp(i,e,t,n){if(i.until===null)return i;if(i.out){if(!t||e>=i.until)return uc(e+Yu,n())}else if(t&&e>=i.until)return{out:!0,until:e+Yu+sx};return i}function pp(i,e,t){return Math.min(1,Math.max(0,i+(e?t:-t)/Yu))}var B2=Math.PI*1.6,Zu={perch:.12,ground:.12,flier:.45},up=Math.PI/2-.03;var hc=2.5,rx=2.2;function ox(i){let e=(i+Math.PI)%(Math.PI*2);return(e<0?e+Math.PI*2:e)-Math.PI}function mp(i,e,t){if(e<hc)return i;let n=1-Math.exp(-rx*t),s=ox(i.yaw),r=o=>Math.abs(o*(1-n))<1e-4?0:o*(1-n);return{yaw:r(s),tilt:r(i.tilt)}}var os=.35,gp=1.9,qu=.45,ax=os*2+gp+qu;function bp(i,e){let t={headYaw:0,headPitch:0,wing:0,beak:0,shake:0,fluff:0,done:!1};if(i<0)return t;if(i>=ax)return{...t,done:!0};let n=os+gp,s=i<n?sr(i/os):1-sr((i-n)/os),o=i>os&&i<n?Math.abs(Math.sin((i-os)*Math.PI*4.5)):0,a=i-(n+os),c=a>=0,l=c?1-a/qu:0;return{headYaw:e*1.75*s,headPitch:(.45+o*.12)*s,wing:s*(.55+o*.25),beak:o*.45,shake:c?Math.sin(a*Math.PI*2*9)*.12*l:0,fluff:c?Math.sin(a/qu*Math.PI):0,done:!1}}function hp(i,e,t){let n=Math.tan(e*Math.PI/360),s=n*t;return Math.max(i.h/n,i.w/s)+i.d}function cx(i,e,t=0){let n=Math.abs(Math.cos(e)),s=Math.abs(Math.sin(e)),r=Math.max(i.w,i.d)+t;return{w:i.w+(r-i.w)*s,h:i.h*n+r*s,d:i.h*s+i.d*n}}var _p=.5;function yp(i,e,t,n,s,r=0,o=0){let a=hp(i,e,t),c=hp(cx(i,s,o),e,t),l=s>=n?(s-n)/(up-n):(n-s)/(up+n),u=a+Math.max(0,c-a)*Math.min(1,Math.max(0,l));if(r<=0)return u;let d=Math.abs(Math.cos(s)),h=Math.abs(Math.sin(s)),f=(i.h+r)*d+i.d*h;return Math.max(u,f/Math.tan(e*Math.PI/360)+i.h*h+i.d*d)}var lx=3e6;function xp(i,e,t,n=lx){let s=Math.min(t>0?t:1,2),r=i*e;return r>0?Math.min(s,Math.sqrt(n/r)):s}var $u={perch:1,ground:1.25,flier:1.15};function Mp(i,e){return i==="ground"?e<.5?"left":"right":e<1/3?"left":e<2/3?"right":"top"}function vp(i,e,t,n){let s=t.halfW+t.reach;if(e==="top"){let a=n<.5?-1:1,c=a*t.halfW*.5;return{kind:i,side:e,dir:a<0?1:-1,from:{x:c,y:t.top+t.reach*1.6},ctrl:{x:c*.9,y:t.top*.15}}}let r=e==="left"?1:-1;if(i==="ground")return{kind:i,side:e,dir:r,from:{x:-r*s,y:0},ctrl:{x:-r*s/2,y:0}};let o=t.top*(i==="perch"?.45:.25);return{kind:i,side:e,dir:r,from:{x:-r*s,y:o},ctrl:{x:-r*s*.3,y:o*.35}}}var ux={perch:2.4,ground:1.6,flier:2.2};function wp(i,e){let t=Math.min(1,Math.max(0,e/$u[i.kind])),n=u=>{let d=1-Math.pow(1-u,ux[i.kind]),h=(1-d)*(1-d),f=2*(1-d)*d;return{x:h*i.from.x+f*i.ctrl.x,y:h*i.from.y+f*i.ctrl.y}},s=n(t),r=n(Math.min(1,t+.02)),o=n(Math.max(0,t-.02)),a=r.x-o.x,c=r.y-o.y,l=i.kind==="perch"?.5:i.kind==="ground"?.7:.45;return{x:s.x,y:s.y,dir:Math.abs(a)<1e-6?i.dir:a>0?1:-1,climb:c/Math.max(1e-6,Math.hypot(a,c)),raw:t,flare:sr((t-l)/(1-l)),glide:i.kind==="perch"?sr((t-.22)/.12)*(1-sr((t-.52)/.14)):0,done:t>=1}}var dx=["winter","spring","summer","fall"],Ep={winter:15,spring:130,summer:196,fall:288},dc=365,Tp="feeder_snow",fx=/^#[0-9a-f]{6}$/i,ju=/^[a-z][a-z0-9_]*$/;function fc(i,e){return((e-i)%dc+dc)%dc}function px(i,e){return fc(i.from,e)<=fc(i.from,i.to)}function Ju(i){let e=i?.seasons;if(!Array.isArray(e)||e.length===0)return null;let t=[],n=null;for(let s of e){if(!s||typeof s.name!="string"||!ju.test(s.name))return null;for(let a of[s.from,s.to])if(typeof a!="number"||!Number.isInteger(a)||a<1||a>dc)return null;if(!s.colors||typeof s.colors!="object"||Array.isArray(s.colors))return null;let r=Object.entries(s.colors);if(r.length===0||!r.every(([a,c])=>ju.test(a)&&typeof c=="string"&&fx.test(c)))return null;let o=r.map(([a])=>a).sort().join(" ");if(n!==null&&o!==n||(n=o,!Array.isArray(s.show)||!s.show.every(a=>typeof a=="string"&&ju.test(a))))return null;t.push({name:s.name,from:s.from,to:s.to,colors:Object.fromEntries(r),show:[...s.show]})}if(new Set(t.map(s=>s.name)).size!==t.length)return null;t.sort((s,r)=>s.from-r.from);for(let s=0;s<t.length&&t.length>1;s++){let r=t[(s+1)%t.length];if(fc(t[s].from,t[s].to)>=fc(t[s].from,r.from))return null}for(let s of dx){let r=t.find(o=>o.name===s);if(!r||!px(r,Ep[s]))return null}return{seasons:t}}var rr={fir_a:"#2f5d4a",fir_b:"#3a6b55",snow:"#f4f7fb"},mx=Ju({seasons:[{name:"winter",from:335,to:64,colors:{ground:"#eef3f8",ridge_a:"#dfe8f1",ridge_b:"#d3dfeb",...rr},show:["fir_snow",Tp]},{name:"thaw",from:85,to:92,colors:{ground:"#b9b58d",ridge_a:"#b7bfa6",ridge_b:"#a9b39c",...rr},show:[]},{name:"spring",from:110,to:151,colors:{ground:"#a3c97f",ridge_a:"#b6d09e",ridge_b:"#a5c490",fir_a:"#2f6149",fir_b:"#3c7257",snow:rr.snow},show:[]},{name:"summer",from:171,to:248,colors:{ground:"#79aa5c",ridge_a:"#88b172",ridge_b:"#76a264",fir_a:"#2a5a41",fir_b:"#35694e",snow:rr.snow},show:[]},{name:"fall",from:274,to:309,colors:{ground:"#b7a763",ridge_a:"#cc8743",ridge_b:"#b56a35",...rr},show:[]},{name:"bare",from:316,to:324,colors:{ground:"#b5a37c",ridge_a:"#aa9d88",ridge_b:"#9c9181",...rr},show:[]}]}),Sp={sun:"#ffffff",haze:"#ffffff",top:"#ffffff",bounce:"#ffffff"},eS=Ju({seasons:[{name:"winter",from:335,to:64,colors:Sp,show:[]},{name:"thaw",from:85,to:92,colors:{...Sp,bounce:"#ece4cf"},show:[]},{name:"spring",from:110,to:151,colors:{sun:"#fffcf5",haze:"#f5fbf3",top:"#f3f8ff",bounce:"#dcecc9"},show:[]},{name:"summer",from:171,to:248,colors:{sun:"#fff7e8",haze:"#fbf6ea",top:"#e9f1ff",bounce:"#d0e2b9"},show:[]},{name:"fall",from:274,to:309,colors:{sun:"#ffedd0",haze:"#fff1de",top:"#f1f4fc",bounce:"#ead8ac"},show:[]},{name:"bare",from:316,to:324,colors:{sun:"#fff7ec",haze:"#fbf7f0",top:"#ffffff",bounce:"#e4d9bf"},show:[]}]});var nS=90*86400;var iS=12*3600;var sS=3*3600;var rS=10*3600;var oS=Math.PI/180;var Cp="/models/songbird.glb",Pp={turkey:"/models/turkey.glb",pheasant:"/models/pheasant.glb",duck:"/models/duck.glb"};var kp=Object.fromEntries(Of.map(i=>[i,`/models/flier-${i}.glb`]));var pc=.95,mc=.68,Ip=.3;var Qu=1.7,gx=-1.77,bx=.69,_x=.73;var gT=new Mt(new O(-8,-1,-8),new O(8,10,8));var Lp={turkey:{...lc.turkey,pace:1.25,body:-.05,neck:0,head:0,tail:-.5,waddle:0},pheasant:{...lc.pheasant,pace:1.45,body:-.1,neck:.05,head:0,tail:.1,waddle:0},duck:{...lc.duck,pace:1,body:-.17,neck:0,head:.28,tail:.08,waddle:.11}},Np=1.4,gc=1.12;var Dp={turkey:{body:.82,neck:1.5,head:-.42},pheasant:{body:.75,neck:1.2,head:-.2},duck:{body:.55,neck:.8,head:-.3}};var or=(i,e,t)=>i+(e-i)*t;var bT=new Ee("#ffffff");var _T=new Ee("#d9ff5c");async function yx(i){try{let e=await new Ki().loadAsync(`/models/${i}`);return e.name=i,e.colorSpace=gt,e.flipY=!1,e}catch{return}}async function Fp(i=Df){let e=await Promise.all(i.map(async n=>[n,await yx(n)])),t=new Map;for(let[n,s]of e)s&&t.set(n,s);return t}function Op(i,e){return i.paint?e.get(i.paint):void 0}var xx=new Set(["back","breast","belly","crown","cheek","throat","wing","wingtip","wingedge","tail","tailtip"]);function Up(i,e,t,n={},s){let r=i.userData.paint==="whole";if(s){let l=!1;i.traverse(u=>{let d=u;d.isMesh&&d.geometry.hasAttribute("uv")&&(l=!0)}),l||(s=void 0)}let o=i.userData.paint==="duck",a=o&&s?.name==="mallard-male.png";if(o){let l=i.getObjectByName("curl");l&&(l.visible=a)}let c=new Map;return i.traverse(l=>{let u=l;if(!u.isMesh)return;let d=u.material,h=d.name,f=h.startsWith(Qs)?n[h.slice(Qs.length)]:void 0;if(h.startsWith(Qs)&&(s||!f)){u.visible=!1;return}let g=c.get(h);if(!g){let y=tc.includes(h)?e[h]:f;h==="wingedge"&&e.wing&&(y=Ff(e.wing));let m=["cardinalCrest","pileatedCrest","paintedBill"].includes(u.geometry.name),p=d.map??(xx.has(h)||m||r||o&&h==="beak"?s:null),_=a&&(h==="crown"||h==="cheek"||h==="throat"),S=new vn({map:p??null,color:p?16777215:y?new Ee(y):d.color.clone(),flatShading:!_});S.name=h,f&&(S.polygonOffset=!0,S.polygonOffsetFactor=-2,S.polygonOffsetUnits=-2);let x=!!d.map&&(h==="breast"||h==="back"||h==="wing"),T=p&&h.startsWith("wing")?zf(i):void 0;vx(S,t,_?"emerald":x?"bronze":void 0,T),g=S,c.set(h,g)}u.material=g,u.castShadow=!0,u.receiveShadow=!0}),[...c.values()]}var Mx=`
  float green = smoothstep(0.008, 0.05, diffuseColor.g - diffuseColor.r);
  float facing = saturate(dot(normal, normalize(normalize(vViewPosition) + vec3(-0.42, 0.46, 0.78))));
  float shine = smoothstep(0.65, 0.99, facing);
  vec3 shift = mix(vec3(0.33, 0.36, 0.72), vec3(0.80, 2.30, 1.62), shine);
  diffuseColor.rgb *= mix(vec3(1.0), shift, green);
  diffuseColor.rgb += vec3(0.008, 0.121, 0.098) * green * smoothstep(0.92, 1.0, facing);
`;function vx(i,e,t,n){let s=e.front??{value:new Ee(0,0,0)};i.onBeforeCompile=r=>{n&&(r.uniforms.wingOpen=n,r.fragmentShader=`uniform float wingOpen;
`+r.fragmentShader.replace("#include <map_fragment>",`vec2 dorsal = vec2(mod(vMapUv.x, 0.5), vMapUv.y);
         if (wingOpen < 0.08) {
           diffuseColor *= texture2D(map, dorsal);
         } else if (wingOpen > 0.78) {
           diffuseColor *= texture2D(map, vMapUv);
         } else {
           float tip = smoothstep(0.52, 0.98, vMapUv.y);
           float reveal = smoothstep(0.45, 0.78, wingOpen + 0.37 * tip);
           diffuseColor *= mix(texture2D(map, dorsal), texture2D(map, vMapUv), reveal);
         }`)),r.uniforms.rimColor=e.color,r.uniforms.rimStrength=e.strength,r.uniforms.frontLight=s,r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 rimColor;
uniform float rimStrength;
uniform vec3 frontLight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float rimEdge = 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) );
`+(t==="bronze"?`diffuseColor.rgb *= mix(vec3(1.24, 0.99, 0.83), vec3(0.6, 1.27, 1.52), smoothstep(0.05, 0.58, rimEdge));
`:t==="emerald"?Mx:"")+`totalEmissiveRadiance += rimColor * pow( rimEdge, 2.5 ) * rimStrength * ( 0.35 + 0.65 * diffuseColor.rgb );
float frontFace = saturate( ( dot( normal, vec3( ${wx.join(", ")} ) ) + 0.3 ) / 1.3 );
totalEmissiveRadiance += frontLight * frontFace * diffuseColor.rgb * RECIPROCAL_PI;`)},i.customProgramCacheKey=()=>n?"feeder-rim-flicker":t?`feeder-rim-${t}`:"feeder-rim"}function Ai(i,e,t,n,s,r,o){let a=1-n,c=Math.max(0,Math.cos(s))*(1-o)*r,l=Math.sin(s)*r,u=.28*Math.sin(s-.95)*r-.44*c;i.position.x=t*or(.155,.25,n),i.rotation.set(gx*n+a*c*.19,t*(Qu*n+a*c*.12),t*a*or(l+.12,.22,o),"YXZ");let d=i.userData.slimFold;i.scale.set(or(1,d?.79:bx,n),1,or(1,d?.62:_x,n)),e.scale.z=or(1,d?.51:.71,n),Gf(i,e,n),e.rotation.set(.24*c*a,t*((d?-.19:-.05)*n+.58*c*a),t*((d?.27:.17)*n+a*or(u,-.09,o)))}var wx=(()=>{let[i,e,t]=[-.3,.45,1],n=Math.hypot(i,e,t);return[i/n,e/n,t/n].map(s=>s.toFixed(4))})();var eh=24,Sx={perch:.95,ground:1.1,flier:1},bc=.95,Ex=.05,Tx=5,Ax="#5c432c",Rx="#6b5a3e",Cx="#56703f",th=i=>Math.min(1,Math.max(0,i)),_c=i=>i*i*(3-2*i),Ri=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Yt=(i,e,t)=>i+(e-i)*t,Bp=.6,Px=.3,kx=2.6;function zp(i){let e=i>>>0||1;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var yc=class{constructor(e,t,n){this.canvas=e;this.species_sci=t;this.thumbnailRenderer=n;this.scene=new Mi;this.camera=new xt(eh,1,.05,100);this.rim={color:{value:new Ee("#fff1d6")},strength:{value:.35}};this.spin=new ct;this.root=new ct;this.parts=null;this.bodyRestY=0;this.plumages=new Map;this.wings=uc(0,Math.random());this.playback=!1;this.extension=0;this.duckWings=[];this.materials=[];this.settingMaterials=[];this.target=new O;this.distance=4;this.radius=1;this.half={w:.5,h:.5,d:.5};this.aspect=1;this.raf=0;this.last=0;this.clock=0;this.disposed=!1;this.song=null;this.voice=Ku;this.turn={yaw:0,tilt:0};this.zoom=1;this.idle=99;this.held=!1;this.keepTurn=!1;this.homing=!1;this.yaw=bc;this.yawTo=bc;this.headYaw=0;this.headYawTo=0;this.headTilt=0;this.headTiltTo=0;this.lookIn=1;this.peckIn=4;this.peckT=-1;this.pecks=3;this.dip=0;this.hopIn=9;this.hop=1;this.preenIn=7;this.preenT=-1;this.preenSide=1;this.strutIn=10;this.strutT=-1;this.strut=0;this.stepT=-1;this.gait=0;this.entrance=null;this.waiting=!1;this.flap=0;this.fold=1;this.landed=0;this.show=Uf(t),this.look=eo(t),this.rnd=zp(t.length*7919+t.charCodeAt(0)),this.renderer=n??new ns({canvas:e,antialias:!0,alpha:!0,powerPreference:"low-power"}),this.renderer.setClearColor(0,0),this.scene.add(new Si("#ffffff","#9fb4cc",1.55));let s=new Dn("#fff4e0",1.8);s.position.set(3,6,5),this.scene.add(s),this.spin.add(this.root),this.scene.add(this.spin)}setPlumage(e){this.changePlumage?.(e),this.draw()}setWings(e){this.wings={out:e,until:null},e&&(this.peckT=this.preenT=this.stepT=-1,this.hop=1,this.idle=0),this.running||(this.extension=e?1:0,this.step(0))}async load(){let e=this.show.kind==="ground"?Pp[this.show.ground]:this.show.kind==="flier"?kp[this.show.fly.shape]:Cp,t=this.look.paint?[this.look.paint]:[],n=this.thumbnailRenderer?void 0:ku(this.species_sci);for(let d of n?.slice(1)??[]){let h=eo(this.species_sci,d).paint;h&&t.push(h)}let[s,r]=await Promise.all([new ss().loadAsync(e),Fp(t)]);if(this.disposed){for(let d of r.values())d.dispose();return}this.plumages=r;let o=s.scene.getObjectByName("bird")??s.scene,a=Uu(o,this.species_sci),c=d=>Up(a,d.colors,this.rim,d.marks,Op(d,r));if(n){let d=new Map;a.traverse(h=>{h instanceof Fe&&d.set(h,h.material)}),this.changePlumage=h=>{for(let f of this.materials)f.dispose();for(let[f,g]of d)f.material=g,g instanceof Dt&&g.name.startsWith(Qs)&&(f.visible=!0);this.materials=c(eo(this.species_sci,h))}}if(this.materials=c(this.look),this.show.kind==="flier"){let d=this.materials.find(f=>f.name==="neck"),h=this.show.fly.neck&&this.look.colors[this.show.fly.neck]||this.look.colors.back;d&&h&&d.color.set(h)}a.traverse(d=>{d.castShadow=!1,d.receiveShadow=!1});let l=d=>a.getObjectByName(d)??null,u=d=>{let h=l(d);if(!h)throw new Error(`the model has no part "${d}"`);return h};this.parts={body:u("body"),head:u("head"),beakUpper:u("beak_upper"),beakLower:u("beak_lower"),tail:u("tail"),wingL1:u("wing_L_1"),wingL2:u("wing_L_2"),wingR1:u("wing_R_1"),wingR2:u("wing_R_2"),crest:l("crest"),legL:l("leg_L"),legR:l("leg_R"),neck:l("neck"),fan:l("fan")},this.parts.crest&&(this.parts.crest.visible=!!this.look.crest),this.parts.fan&&(this.parts.fan.visible=!1),this.bodyRestY=this.parts.body.position.y;for(let d of[this.parts.wingL1,this.parts.wingR1])d.rotation.order="YXZ";if(a.userData.paint==="duck")for(let d of[this.parts.wingL1,this.parts.wingR1])d.traverse(h=>{h instanceof Fe&&h.morphTargetInfluences&&this.duckWings.push(h.morphTargetInfluences)});this.root.add(a),this.show.kind==="perch"?(this.root.scale.setScalar(this.look.size??1),this.pose(0)):this.show.kind==="flier"?(this.root.scale.setScalar(this.show.fly.span),this.yaw=this.yawTo=Bp,this.pose(0)):(this.yaw=this.yawTo=gc,this.pose(0)),this.frameBird(),this.thumbnailRenderer||this.setting(),this.draw()}get ready(){return this.parts!==null}frameBird(){this.root.updateWorldMatrix(!0,!0);let e=this.parts?.fan&&this.parts.neck,t=new Mt().setFromObject(this.root,!!e||this.duckWings.length>0);e&&(t.expandByPoint(new O(.96,1.65,0)),t.expandByPoint(new O(-.96,0,0)));let n=t.getSize(new O);t.getCenter(this.target),this.target.x=0;let s=Math.max(Math.abs(t.min.x),Math.abs(t.max.x));this.half={w:s,h:n.y/2,d:n.z/2},this.species_sci==="Cardinalis cardinalis"&&(this.half.d*=1.13),(Vn(this.species_sci)||this.species_sci===rs)&&(this.half.w*=1.15),this.duckWings.length&&(this.half.w*=1.18),this.radius=Math.hypot(Math.max(n.x,n.z),n.y)/2,this.place()}setting(){let e=this.radius*2;if(this.show.kind==="perch"){let t=e*Ex,n=new vn({color:Ax,flatShading:!0});this.settingMaterials.push(n);let s=new Fe(new Pn(t*.8,t*1.2,e*Tx,10,1),n);s.rotation.z=Math.PI/2+.07,s.position.y=-t*.95;let r=new Fe(new Pn(t*.25,t*.5,e*.9,5,1),n);r.position.set(e*.85,e*.3,-t),r.rotation.set(-.35,0,-.55);let o=new Fe(new Pn(t*.2,t*.4,e*.35,5,1),n);o.position.set(-e*.9,-e*.14,t*.3),o.rotation.set(.4,0,-2.3),this.scene.add(s,r,o)}else if(this.show.kind==="ground"){let t=new vn({color:Rx,flatShading:!0}),n=new vn({color:Cx,flatShading:!0});this.settingMaterials.push(t,n);let s=new Fe(new Fs(e*.62,11),t);s.rotation.x=-Math.PI/2,s.position.y=-.002,this.scene.add(s);let r=zp(7);for(let o=0;o<9;o++){let a=o/9*Math.PI*2+r()*.4,c=e*(.4+r()*.2),l=new Fe(new Os(e*.03,e*(.08+r()*.07),4),n);l.position.set(Math.cos(a)*c,e*.05,Math.sin(a)*c),this.scene.add(l)}}}resize(e,t){e<=0||t<=0||(this.aspect=e/t,this.renderer.setDrawingBufferSize(e,t,xp(e,t,window.devicePixelRatio||1)),this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix(),this.place(),this.draw())}fit(e){let t=Zu[this.show.kind],n=this.show.kind==="flier"&&!this.thumbnailRenderer?this.half.w*_p:0,s=Math.hypot(this.target.x,this.target.z);return yp(this.half,eh,e,t,t+this.turn.tilt,n,s)}place(){let e=Zu[this.show.kind]+this.turn.tilt;this.distance=this.fit(this.aspect)*Sx[this.show.kind]*this.zoom,this.camera.position.set(this.target.x,this.target.y+Math.sin(e)*this.distance,this.target.z+Math.cos(e)*this.distance),this.camera.lookAt(this.target)}sing(e){this.song=e}hideForEntrance(){this.parts&&(this.waiting=!0,this.root.visible=!1,this.draw())}arrive(e,t=Math.random){if(!this.parts)return 0;let n=this.show.kind,s=Math.tan(eh*Math.PI/360)*this.distance,r={halfW:s*this.aspect*1.1,top:this.target.y+s*1.15,reach:n==="ground"?this.half.w*.8:this.radius*1.3},o=vp(n,e??Mp(n,t()),r,t());this.entrance={plan:o,t:0},this.waiting=!1,this.root.visible=!0,this.turn={yaw:0,tilt:0},this.peckT=this.preenT=this.stepT=-1,this.hop=1,this.fold=n==="perch"?0:1;let a=n==="perch"?bc:n==="ground"?gc:Bp;return this.yaw=this.yawTo=o.dir*a,this.place(),this.step(0),n==="perch"?$u.perch:0}land(){this.parts&&(this.wings.until!==null&&(this.wings=uc(this.clock,Math.random())),this.extension=this.wings.out?1:0,this.entrance=null,this.waiting=!1,this.root.visible=!0,this.root.position.set(0,0,0),this.fold=1,this.landed=0,this.hop=1,this.step(0))}get entering(){return this.entrance!==null||this.waiting}hold(e){this.held=e,this.idle=0,e&&(this.homing=!1)}turnTo(e){this.turn=e,this.idle=0,this.homing=!1,this.place(),this.draw()}home(){this.raf?this.homing=!0:this.turnTo({yaw:0,tilt:0})}scaleFor(e,t){return t/this.fit(e/Math.max(1,t))}zoomTo(e){this.wings.out||(this.idle=0),this.zoom=e,this.place(),this.draw()}start(){if(this.raf||this.disposed)return;this.last=performance.now();let e=t=>{let n=Math.min(.05,(t-this.last)/1e3);this.last=t,this.step(n),this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf),this.raf=0}get running(){return this.raf!==0}step(e){if(!this.parts)return;this.waiting||(this.clock+=e),e&&!this.entering&&this.fold===1&&this.moveWings(e);let t=!this.held&&!this.wings.out;if(t&&(this.idle+=e),this.homing||t&&!this.keepTurn){let r=this.turn;this.turn=mp(this.turn,this.homing?hc:this.idle,e),this.turn!==r&&this.place(),!this.turn.yaw&&!this.turn.tilt&&(this.homing=!1)}let n=this.entrance,s=n?wp(n.plan,n.t+=e):null;this.pose(e,s),this.show.kind==="perch"&&(this.root.position.y=0),this.root.position.x=s?.x??0,this.root.position.y+=s?.y??0,s?.done&&(this.entrance=null,this.show.kind==="perch"&&(this.hop=0,this.landed=1)),this.draw()}moveWings(e){if(this.wings.until!==null&&this.held)return;let t=this.idle>=hc&&!this.playback&&!this.song&&!this.voice.lift&&this.peckT<0&&this.preenT<0&&this.hop===1&&this.stepT<0&&this.strutT<0&&!this.strut;this.wings=fp(this.wings,this.clock,t,Math.random),this.extension!==(this.wings.out?1:0)&&(this.extension=pp(this.extension,this.wings.out,e))}draw(){this.disposed||(this.spin.rotation.y=this.turn.yaw,this.renderer.render(this.scene,this.camera))}dispose(){for(let e of this.plumages.values())e.dispose();this.disposed=!0,this.stop();for(let e of this.materials)e.dispose();for(let e of this.settingMaterials)e.dispose();this.scene.traverse(e=>e.geometry?.dispose()),this.thumbnailRenderer||this.renderer.dispose()}lookAbout(e,t){this.lookIn-=e,!(this.lookIn>0)&&(this.headYawTo=(this.rnd()-.5)*t,this.headTiltTo=(this.rnd()-.5)*.5,this.lookIn=.5+this.rnd()*2.4)}peck(e,t){let n=this.show.kind==="ground",s=0,r=0;if(!t)this.peckT=-1;else if(this.peckT<0)this.peckIn-=e,this.peckIn<=0&&(this.peckT=0,this.pecks=2+Math.floor(this.rnd()*(n?4:3)),this.peckIn=n?3+this.rnd()*6:5+this.rnd()*8);else{this.peckT+=e;let o=Wu(this.peckT,this.pecks);o.done&&(this.peckT=-1),s=o.dip,r=o.beak,s>0&&(this.headYawTo=this.headTiltTo=0,this.lookIn=Math.max(this.lookIn,.25))}return this.dip=Ri(this.dip,s,n?22:30,e),r}pose(e,t=null){let n=null;if(this.song){let r=this.song.clock();r>=this.song.durationS?this.song=null:n=Vu(this.song.track,r)}let s=t&&this.show.kind==="perch";this.voice=dp(this.voice,n,s?0:e),this.show.kind==="ground"?this.poseGround(e,this.show.ground,t):this.show.kind==="flier"?this.poseFlier(this.show,t):t?this.poseArriving(e,t):this.posePerched(e)}poseArriving(e,t){let n=this.parts,s=t.flare,r=t.dir*Yt(Math.PI/2,bc,s),o=Yt(.95,1.2,s);this.flap+=e*Yt(7,11,s)*Math.PI*2;let a=1-t.glide;this.root.rotation.set(0,r,0,"ZYX"),n.body.rotation.x=Yt(-t.climb*.6-.1,-.85,s),n.body.position.y=this.bodyRestY-.019*a*Math.sin(this.flap),n.body.scale.setScalar(1),n.head.rotation.set(Yt(.1,.6,s),0,0,"YXZ"),n.tail.scale.x=1.68,n.tail.rotation.x=Yt(0,-.5,s)+.06*a*Math.sin(this.flap-.7),n.beakLower.rotation.x=(this.voice.beak??0)*ui,n.beakUpper.rotation.x=-n.beakLower.rotation.x*.3,n.crest&&(n.crest.rotation.x=sc(this.species_sci,this.clock)-.3);let c=Yt(1.25,-.35,s);n.legL&&(n.legL.rotation.x=c),n.legR&&(n.legR.rotation.x=c),Ai(n.wingL1,n.wingL2,1,0,this.flap,o,t.glide),Ai(n.wingR1,n.wingR2,-1,0,this.flap,o,t.glide),this.headYaw=this.headYawTo=0,this.headTilt=this.headTiltTo=0}posePerched(e){let t=this.parts,{lift:n,accent:s,beak:r}=this.voice,o=1-n,a=n&&!this.extension?0:e,c=-.5+Math.sin(this.clock*1.7)*.02,l=.42,u=Vn(this.species_sci),d=this.species_sci===Qr;u&&(c+=u.body,l+=u.head);let h=.22,f=0,g=0,y=0,m=0,p=0,_=Qe.smoothstep(this.extension,0,1),S=this.fold<1;S&&(this.fold=Math.min(1,this.fold+e/Px),this.flap+=e*11*Math.PI*2),this.landed=Ri(this.landed,0,9,e),this.landed<.002&&(this.landed=0),c-=.35*this.landed,l+=.18*this.landed,h-=.72*this.landed;let x=this.hop>=1&&_===0&&!S;this.lookAbout(a,1.9),this.preenT<0&&x&&this.peckT<0&&(this.preenIn-=a,this.preenIn<=0&&(this.preenT=0,this.preenSide=this.rnd()<.5?1:-1,this.preenIn=12+this.rnd()*12));let T=!1;if(this.preenT>=0){this.preenT+=a;let U=bp(this.preenT,this.preenSide);U.done?this.preenT=-1:(T=!0,this.headYawTo=U.headYaw,this.headTiltTo=U.headYaw*.15,this.lookIn=Math.max(this.lookIn,.3),l+=U.headPitch*o,c+=U.headPitch*.25*o,m=U.wing*o,f=U.beak,y=U.shake*o,p=U.fluff*o)}let E=this.peck(a,x&&!T);T||(f=E);let b=this.dip*o;c+=b*(pc+(u?.peck??0)),l+=b*mc,h+=b*Ip,g-=b*.05,_||(this.hopIn-=a),this.hopIn<=0&&!n&&x&&this.peckT<0&&!T&&(this.hop=0,this.yawTo=-this.yawTo,this.hopIn=9+this.rnd()*9),this.hop<1&&(this.hop=Math.min(1,this.hop+e/.45),g+=-Math.sin(this.hop*Math.PI*2)*(1-this.hop)*.09,g+=Math.sin(this.hop*Math.PI)*.05),this.yaw=Ri(this.yaw,this.yawTo,9,e);let v=n*s+o*f;f=r??f*o,l-=n*(.28+s*.12),c-=n*.08,h-=n*s*.3,this.headYaw=Ri(this.headYaw,this.headYawTo,T?9:16,a),this.headTilt=Ri(this.headTilt,this.headTiltTo,16,a);let I=this.yaw*(1-_);c-=(d?.13:.18)*_,l+=(d?.115:.15)*_,this.root.rotation.set(0,I,y,"ZYX"),t.body.rotation.x=c,t.body.position.y=this.bodyRestY+g,t.body.scale.set(1+v*.035+p*.06,1+v*.035+p*.04,1+v*.035+p*.06),t.head.rotation.set(l,this.headYaw*o+_*.4,this.headTilt*o,"YXZ");let C=Ou(this.species_sci,this.clock)*(1-_);t.tail.scale.x=1+1.45*_+.75*C+.68*this.landed,t.tail.rotation.x=h+.21*C+Math.max(0,Math.sin(this.clock*.9))**12*.25,t.beakLower.rotation.x=f*ui,t.beakUpper.rotation.x=-f*ui*.3,t.crest&&(t.crest.rotation.x=sc(this.species_sci,this.clock)-v*.25);let D=_?(.59+.035*Math.sin(this.clock*2.4))*_:0;t.legL&&(t.legL.rotation.x=0),t.legR&&(t.legR.rotation.x=0);for(let[U,X,k]of[[t.wingL1,t.wingL2,1],[t.wingR1,t.wingR2,-1]]){let Y=k===this.preenSide?m:0;S&&!_?Ai(U,X,k,_c(this.fold),this.flap,1.2,0):Ai(U,X,k,1-_,1.7,D,0),_>0&&(U.scale.x*=1+.15*_,U.scale.z*=1+.18*_,U.rotation.x-=.39*_,d&&(U.rotation.z+=k*.18*_,X.rotation.z-=k*.08*_)),U.rotation.y-=k*Qu*Y*.18,U.rotation.z+=k*Y*.35}}poseGround(e,t,n){let s=this.parts,r=Lp[t],{lift:o,accent:a,beak:c}=this.voice,l=1-o,u=o&&!this.extension?0:e,d=r.body+Math.sin(this.clock*1.3)*.012,h=r.neck,f=r.head,g=r.tail,y=_c(this.extension),m=this.stepT>=0,p=!y&&!m&&this.strutT<0&&this.strut===0&&!n;n?this.headYawTo=this.headTiltTo=0:this.lookAbout(u,1.5);let _=this.peck(u,p),S=this.dip*l,x=Dp[t];d+=S*x.body,h+=S*x.neck,f+=S*x.head,g-=S*x.body*.75,y||(this.hopIn-=u),this.hopIn<=0&&!o&&p&&this.peckT<0&&(this.stepT=0,this.yawTo=-this.yawTo,this.hopIn=11+this.rnd()*10);let T=0;this.stepT>=0&&(this.stepT+=e,T=Math.sin(th(this.stepT/1.6)*Math.PI),this.gait+=e*Math.PI*2*1.1,this.stepT>=1.6&&(this.stepT=-1)),n&&(T=1-n.flare,this.gait+=e*Math.PI*2*kx*(.35+.65*T),this.yaw=this.yawTo=n.dir*Yt(Np,gc,n.flare)),this.yaw=Ri(this.yaw,this.yawTo,2.4,e),s.fan&&!y&&(this.strutT<0&&(this.strutIn-=u,this.strutIn<=0&&!o&&p&&this.peckT<0&&this.stepT<0&&(this.strutT=0)),this.strutT>=0&&(this.strutT+=e,this.strutT>=7.5&&!o&&(this.strutT=-1,this.strutIn=zu(this.rnd()))),this.strut=th(this.strut+(this.strutT>=0?1:-1)*e/1.25));let E=_c(this.strut),b=o*a+l*_;_=c??_*l,h+=o*(.12+a*.1),f-=o*(.3+a*.15),d-=o*.05,this.headYaw=Ri(this.headYaw,this.headYawTo,14,u),this.headTilt=Ri(this.headTilt,this.headTiltTo,14,u);let v=Xu(this.gait);if(this.root.position.y=-r.leg*v.sink*T,s.legL&&s.legR&&(s.legL.rotation.x=v.legL*T,s.legR.rotation.x=v.legR*T,s.legL.scale.y=1-.16*v.liftL*T,s.legR.scale.y=1-.16*v.liftR*T),h+=v.nod*.14*T,f-=v.nod*.14*T,this.root.rotation.set(0,this.yaw*(1-y),0),s.body.rotation.set(d,0,Math.cos(this.gait)*r.waddle*T),s.body.scale.setScalar(1+b*.02),s.neck&&(s.neck.rotation.x=h),s.head.rotation.set(f,this.headYaw*l,this.headTilt*l,"YXZ"),s.beakLower.rotation.x=_*ui,s.beakUpper.rotation.x=-_*ui*.3,s.tail.rotation.x=g,s.fan&&s.neck&&Hu(s,s.neck,s.fan,E),this.duckWings.length){let I=Tf(y);for(let C of this.duckWings)C[0]=I.spread;s.wingL1.rotation.set(I.pitch,0,I.lift),s.wingR1.rotation.set(I.pitch,0,-I.lift);return}for(let[I,C]of[[s.wingL1,1],[s.wingR1,-1]]){let D=I.rotation;s.fan||D.set(0,0,0),D.set(Yt(D.x,.5,y),Yt(D.y,-C*1.42,y),Yt(D.z,-C*.4,y)),I.scale.set(1,1+.55*y,1+(t==="turkey"?.96:1.35)*y)}}poseFlier(e,t){let n=this.parts,{lift:s,accent:r,beak:o}=this.voice,a=this.clock,c=lp(e.fly.style,a,.7),l=_c(this.extension),u=t?t.flare:1-l,d=t?Math.sin(t.raw*Math.PI):0,h=Math.sin(a*.35)*.22*u-(t?.dir??0)*.3*d,f=Math.sin(a*.5)*.05*u+(t?t.climb*.35*(1-u):0),g=t?Yt(t.dir*Math.PI/2,this.yaw,u):this.yaw*u;c.arm=Yt(.12,c.arm,u),c.hand=Yt(.04,c.hand,u),c.gliding=Yt(1,c.gliding,u),this.root.rotation.set(-f,g+Math.sin(a*.21)*.2*u,h,"YXZ"),this.root.position.y=Math.sin(a*.9)*this.radius*.03*(1-l),n.head.rotation.set(-s*(.15+r*.1),-h*.4,0),n.beakLower.rotation.x=(o??0)*ui,n.beakUpper.rotation.x=-(o??0)*ui*.3,n.tail.scale.set(1+th(Math.abs(h)*1.6+.5*c.gliding)*.45,1,1),n.wingL1.rotation.z=c.arm,n.wingL2.rotation.z=c.hand,n.wingR1.rotation.z=-c.arm,n.wingR2.rotation.z=-c.hand}};var gn=(i,e)=>new vn({color:i,flatShading:!0,...e}),Ix=gn("#26221f"),Lx=gn("#efe9dc"),Nx=gn("#1d1b1a"),Dx=gn("#d9b072"),Fx=gn("#a87f48"),Ox=gn("#ecd08a"),Ux=gn("#d9b566"),qp=gn("#f0e2c4"),Hp=gn("#3f5a4c"),Kp=[gn("#8a5a2b"),gn("#26221f"),gn("#c98a3a")],mn=(i,e,t=0,n=0,s=0)=>{let r=new Fe(i,e);return r.position.set(t,n,s),r};function Gp(){let i=[[0,-.15],[.05,-.12],[.078,-.05],[.07,.02],[.035,.1],[0,.15]].map(([n,s])=>new Ce(n,s)),e=new ct;e.add(mn(new Xi(i,12),Ix));let t=i.map(n=>new Ce(n.x*1.05,n.y));for(let n=0;n<6;n++)e.add(mn(new Xi(t,2,n*Math.PI/3,.36),Lx));return e.scale.z=.62,e.rotation.set(-.5,0,1.15),e.position.y=.09,e}function Vp(){let i=new ct,e=new Yi(.018,6,5);for(let[t,n,s,r,o]of[[-.09,.02,.03,.3,.1],[.08,.02,.05,-.5,0],[0,.02,.09,.1,.05],[.02,.02,-.05,.8,0],[-.03,.055,.02,-.4,.35],[.05,.06,.02,.5,-.3],[0,.095,.03,.1,.2]]){let a=mn(e,Nx,t,n,s);a.scale.x=4,a.rotation.set(0,r,o),i.add(a)}return i.scale.setScalar(1.25),i}function Wp(){let i=[[0,-.17],[.05,-.155],[.078,-.11],[.08,-.06],[.056,0],[.068,.055],[.066,.105],[.04,.145],[0,.155]].map(([n,s])=>new Ce(n,s)),e=new ct;e.add(mn(new Xi(i,12),Dx));let t=new Yi(.011,5,4);for(let n of[-.11,-.06,.06,.105])for(let s=0;s<7;s++){let r=s/7*Math.PI*2+n*9,o=n<0?.077:.066;e.add(mn(t,Fx,Math.cos(r)*o,n,Math.sin(r)*o))}return e.rotation.z=1.25,e.position.y=.085,e}function Xp(){let i=new ct,e=new ni(.036,1);return[[-.08,.034,.02],[0,.034,.07],[.08,.034,.03],[.01,.034,-.04],[-.05,.034,.09],[.13,.034,.08],[-.03,.09,.03],[.045,.09,.03]].forEach((t,n)=>i.add(mn(e,n%3?Ox:Ux,...t))),i}function Bx(){let i=new ct,e=.4,t=.42,n=.13,s=mn(new ti(e-.05,t-.06,n-.03),qp,0,t/2,0);i.add(s);let r=new ni(.018,0);for(let c=0;c<22;c++){let l=(c*.618%1-.5)*(e-.1),u=(c*.381+.13)%1*(t-.12)+.06;i.add(mn(r,Kp[c%3],l,u,(c%4?1:-1)*(n/2-.014)))}let o=(c,l,u,d,h,f=.0075)=>{let g=mn(new Pn(f,f,c,5),Hp,l,u,d);h==="x"&&(g.rotation.z=Math.PI/2),h==="z"&&(g.rotation.x=Math.PI/2),i.add(g)};for(let c of[-n/2,n/2]){for(let l=0;l<=4;l++)o(t,(l/4-.5)*e,t/2,c,"",l%4?.0075:.012);for(let l=0;l<=4;l++)o(e,0,l/4*t,c,"x",l%4?.0075:.012)}for(let c of[-e/2,e/2])for(let l=0;l<=4;l++)o(n,c,l/4*t,0,"z");let a=mn(new Bs(.06,.009,5,14,Math.PI),Hp,0,t,0);return i.add(a),i}function zx(){let i=new ct;return i.add(mn(new ni(.05,0),qp)),i.add(mn(new ni(.02,0),Kp[0],.03,.02,.03)),i}var Yp=(i,e)=>()=>{let t=i().children[e];return t.position.set(0,0,0),t},Zp={sunflower:{whole:Gp,bite:Gp},nyjer:{whole:Vp,bite:Yp(Vp,6)},peanuts:{whole:Wp,bite:Wp},millet:{whole:Xp,bite:Yp(Xp,6)},suet:{whole:Bx,bite:zx,cage:!0}};var Hx=.12,Gx=1.08,$p=.95,Vx=2,jp=.95,Jp=.42,Wx=.36,Xx=.26,Yx=.5,qx=.5,nh=1.3,Ci={w:184,h:148},Qp=i=>Math.min(1,Math.max(0,i)),ar=i=>{let e=Qp(i);return e*e*(3-2*e)},xc=(i,e,t)=>i+(e-i)*t,ih=new Map,Kx=ss.prototype.loadAsync;ss.prototype.loadAsync=function(i,...e){return ih.has(i)||ih.set(i,Kx.call(this,i,...e)),ih.get(i)};var Zx={setClearColor(){},render(){}};function OT(i,e,t){let n=new ns({canvas:i,antialias:!0,alpha:!0});n.setClearColor(0,0);let s=new Mi,r=new Nn(0,1,0,-1,1,6e3);r.position.z=3e3,s.add(new Si("#ffffff","#9fb4cc",1.55));let o=new Dn("#fff4e0",1.8);o.position.set(3,6,5),s.add(o);let a=new Map,c=new Set,l=[],u=0,d=0,h=1;function f(){let R=i.getBoundingClientRect();if(!R.width||!R.height)return;let F=Math.min(devicePixelRatio||1,2);(R.width!==u||R.height!==d||F!==n.getPixelRatio())&&(u=R.width,d=R.height,n.setDrawingBufferSize(u,d,F),r.right=u,r.bottom=-d,r.updateProjectionMatrix()),l=e.map(N=>{let j=N.getBoundingClientRect();return{x:j.left-R.left+j.width/2,y:j.bottom-R.top,h:j.height}}),h=l[0].h/Gx;for(let N of c)g(N);y()}function g(R){let F=l[R.slot],{x:N,y:j}=R.shift;R.holder.position.set(F.x+N*h,-F.y+j*h,R.leaving?400:R.slot*10),R.holder.scale.setScalar(h)}let y=()=>n.render(s,r);function m(R){let F=document.createElement("canvas");F.width=Ci.w*2,F.height=Ci.h*2;let N=F.width/i.width,j=[...c].map($e=>$e.holder);j.forEach($e=>{$e.visible=!1}),R.holder.visible=!0,R.holder.scale.setScalar(1),R.holder.position.set(0,0,0),R.stage.land(),R.holder.updateWorldMatrix(!0,!0);let te=new Mt().setFromObject(R.holder),z=te.getCenter(new O),ne=te.getSize(new O),ae=Math.max(ne.y/2,ne.x/2*Ci.h/Ci.w)*1.04,xe=new Nn(-ae*Ci.w/Ci.h,ae*Ci.w/Ci.h,ae,-ae,.1,100);xe.position.set(z.x,z.y,50);let ce=Math.min(1,1/N,i.height/F.height),Pe=Math.floor(F.width*ce),Je=Math.floor(F.height*ce),ke=n.getViewport(new nt),Ze=n.getPixelRatio();return n.setViewport(0,0,Pe/Ze,Je/Ze),n.render(s,xe),F.getContext("2d").drawImage(i,0,i.height-Je,Pe,Je,0,0,F.width,F.height),n.setViewport(ke),R.holder.visible=!1,j.forEach($e=>{$e.visible=!0}),y(),F.toDataURL()}async function p(R){let F=new yc(document.createElement("canvas"),R,Zx);await F.load();let N=new ct;N.rotation.x=Hx,N.visible=!1,N.add(F.spin),s.add(N);let j=0,te=F.peck,z={sci:R,stage:F,holder:N,slot:0,flight:null,leaving:null,lean:1,shift:{x:0,y:0}};F.peck=function(...xe){F.dip=j;let ce=te.apply(F,xe);return j=F.dip,F.dip=j*z.lean,ce};let ne=F.parts.beakLower,ae=new Mt;return ne.traverse(xe=>{xe.isMesh&&(xe.geometry.computeBoundingBox(),ae.union(xe.geometry.boundingBox))}),z.tip=new O(0,ae.max.y,ae.max.z),z}let _=new O;function S(R){return R.holder.updateWorldMatrix(!0,!0),R.holder.worldToLocal(R.stage.parts.beakLower.localToWorld(_.copy(R.tip)))}function x(R,F,N){let{stage:j}=R,te=j.parts,z=[j.root,te.body,te.head],ne=z.map(ce=>ce.rotation.clone()),ae=te.body.position.y;j.root.rotation.set(0,F*$p,0),te.body.rotation.x=-.5+(pc+(Vn(R.sci)?.peck??0))*N+(Vn(R.sci)?.body??0),te.head.rotation.set(.42+mc*N+(Vn(R.sci)?.head??0),0,0),te.body.position.y=j.bodyRestY-.05*N;let xe=S(R).clone();return z.forEach((ce,Pe)=>ce.rotation.copy(ne[Pe])),te.body.position.y=ae,xe}async function T(R){let F={state:"loading",birds:[],portrait:""};a.set(R,F);try{let N=await p(R);for(F.portrait=m(N),F.birds.push(N),F.state="ready";F.birds.length<Vx;)F.birds.push(await p(R))}catch(N){F.birds.length||(F.state="failed"),console.warn("No 3D bird for "+R,N)}}let E=R=>1-(1-Qp(R))**.62;function b(R,F,N){let j=a.get(R).birds.find(Pe=>!c.has(Pe));c.add(j),j.slot=F,j.leaving=null,g(j),j.holder.visible=!0;let{stage:te}=j;if(t)return te.land(),j.flight=null,j;let z=l[F],ne=F<e.length/2,ae=ne?1:-1,xe=-ae*((ne?z.x:u-z.x)/h+1),ce=z.y/h*(.35+Math.random()*.4);return te.arrive(ne?"left":"right"),te.wings={out:!1,until:null},te.hopIn=4+Math.random()*6,te.peckIn=3+Math.random()*5,te.preenIn=5+Math.random()*8,te.entrance={t:0,plan:{kind:"perch",side:ne?"left":"right",dir:ae,from:{x:xe,y:ce},ctrl:{x:xe*.4,y:ce*.3}}},j.flight={t:0,seconds:N},j}function v(R,F){let{stage:N}=R,j=Zp[F],te=R.slot===0?1:R.slot===e.length-1||N.yawTo<0?-1:1;N.yawTo=te*$p,N.preenT=N.peckT=-1,N.peckIn=N.hopIn=N.preenIn=99,R.lean=j.cage?qx:1;let z=x(R,te,R.lean),ne=new ct;ne.add(j.whole()),j.cage&&(ne.rotation.y=te*-.3,z.x+=te*.17);let ae=j.cage?0:te*Wx;if(ne.position.set(z.x+ae,0,z.z),R.holder.add(ne),R.meal={t:0,food:j,whole:ne,x:z.x,ahead:ae,dir:te,stage:"drop",bite:null},R.fretting=!1,!t){ne.position.y=jp;return}N.yaw=N.yawTo,N.step(0)}function I(R,F){let N=R.meal;return R.shift.x=N.ahead*ar(F),R.shift.y=N.ahead&&F>0&&F<1?Math.sin(F*Math.PI)*.09:0,N.whole.position.x=N.x+N.ahead-R.shift.x,N.whole.position.y-=R.shift.y,g(R),!N.ahead||F>=1}function C(R,F){let N=R.meal,{stage:j}=R;if(N.t+=F,t)return N.t>.9;if(N.stage==="drop"){let te=N.t/Jp,z=te<1?0:Math.max(0,1-((te-1.18)/.18)**2)*.05;N.whole.position.y=te<1?jp*(1-te*te):z,N.food.cage||(N.whole.rotation.z=te<1?(1-te)*1.6*-N.dir:0),N.whole.scale.setScalar(ar(te/.25));let ne=I(R,(N.t-Jp*.85)/Xx);return j.step(F),te>=1&&ne&&j.hop>=1&&j.fold===1&&(Object.assign(N,{stage:"peck",t:0,deep:0}),j.peckT=0,j.pecks=1),!1}if(N.whole.position.y>0&&(N.whole.position.y=Math.max(0,N.whole.position.y-F*.4)),j.step(F),N.stage==="peck"){let te=j.dip/R.lean;if(te>.75&&te<N.deep||N.t>1){Object.assign(N,{stage:"hold",t:0,bite:new ct});let z=N.food.bite();N.bite.add(z),z.position.set(0,0,0),R.holder.add(N.bite),N.whole.visible=!!N.food.cage,D(R)}return N.deep=Math.max(N.deep,te),!1}return D(R),N.t>Yx}function D(R){let F=R.meal;F?.bite&&(F.bite.position.copy(S(R)),F.bite.position.y=Math.max(F.bite.position.y,.06),F.food.cage||F.bite.scale.setScalar(Math.max(.001,1-ar((F.t-.22)/.25))))}function U(R){if(R.meal){for(let F of[R.meal.whole,R.meal.bite])F?.removeFromParent(),F?.traverse(N=>N.geometry?.dispose());R.meal=null,R.lean=1,R.shift={x:0,y:0}}}function X(R,F){F&&v(R,F),R.leaving=F?{t:0}:k(R)}function k(R){let{stage:F}=R;if(t)return{t:nh};let N=F.entrance!==null,j=F.root.position,te=N?F.entrance.plan.dir:F.yaw<0?-1:1;R.flight=null,F.entrance=null,F.preenT=F.peckT=-1;let z=l[R.slot];return{t:0,off:!0,dir:te,midair:N,from:{x:j.x,y:j.y},by:{x:((te>0?u-z.x:z.x)/h+2)*te,y:z.y/h*.8}}}function Y(R,F){let N=R.leaving,{stage:j}=R,te=j.parts,z=N.t/nh,ne=Ze=>({x:N.from.x+N.by.x*Ze**1.7,y:N.from.y+N.by.y*Ze**1.25}),ae=ne(z),xe=ne(z+.02),ce=xe.x-ae.x,Pe=xe.y-ae.y,Je=N.midair?1:ar(z/.14),ke={body:te.body.rotation.x,head:te.head.rotation.x,yaw:j.root.rotation.y,tail:te.tail.rotation.x};N.t===0&&(N.rest=ke),j.clock+=F,j.pose(F,{dir:N.dir,climb:Pe/Math.hypot(ce,Pe),raw:z,flare:N.midair?0:1-ar(z/.4),glide:0,done:!1}),Je<1&&(te.body.rotation.x=xc(N.rest.body,te.body.rotation.x,Je),te.head.rotation.x=xc(N.rest.head,te.head.rotation.x,Je),te.tail.rotation.x=xc(N.rest.tail,te.tail.rotation.x,Je),j.root.rotation.y=xc(N.rest.yaw,j.root.rotation.y,Je),Ai(te.wingL1,te.wingL2,1,1-Je,j.flap,1.2,0),Ai(te.wingR1,te.wingR2,-1,1-Je,j.flap,1.2,0)),j.root.position.set(ae.x,ae.y,0)}function Z(R){c.delete(R),R.holder.visible=!1,U(R),R.leaving=R.flight=null,R.stage.land()}function q(R,F){for(let N of c){let{stage:j,flight:te,leaving:z}=N;if(!(F&&!z))if(z){if(z.t>=nh){Z(N);continue}if(!z.off){C(N,R)&&(N.leaving=k(N));continue}if(z.t===0&&g(N),Y(N,R),z.t+=R,N.meal){D(N);let{whole:ne,food:ae}=N.meal;ae.cage&&ne.scale.setScalar(Math.max(.001,1-ar((z.t-.25)/.3)))}}else te?(te.t+=R,j.entrance.t=E(te.t/te.seconds)-R,j.step(R),j.entrance||(N.flight=null)):t||(N.fretting&&j.hopIn>.8&&(j.hopIn=.8),j.step(R))}y()}f();let ie=new ResizeObserver(f);return ie.observe(i),ie.observe(i.parentElement.querySelector(".scene")),{load:T,arrive:b,leave:X,step:q,state(R){let F=a.get(R);return F?F.state==="ready"&&F.birds.every(N=>c.has(N))?"busy":F.state:"loading"},portrait:R=>a.get(R)?.portrait||"",fret(R,F){R.fretting=F},clear(){for(let R of[...c])Z(R);y()},get leaving(){return[...c].some(R=>R.leaving)}}}export{OT as createFlock};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
