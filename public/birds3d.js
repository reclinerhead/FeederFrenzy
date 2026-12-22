var Wh=0,Kc=1,Xh=2;var kr=1,Zc=2,Os=3,In=0,Xt=1,tn=2,Wi=0,Us=1,$o=2,$c=3,jc=4,Yh=5;var Xi=100,qh=101,Kh=102,Zh=103,$h=104,jh=200,Jh=201,Qh=202,ed=203,Jc=204,Qc=205,td=206,nd=207,id=208,sd=209,rd=210,od=211,ad=212,cd=213,ld=214,To=0,Ao=1,Ro=2,gs=3,Co=4,Po=5,ko=6,Io=7,jo=0,ud=1,hd=2,Ln=0,el=1,tl=2,nl=3,il=4,sl=5,rl=6,ol=7,Fc="attached",dd="detached",al=300,Yi=301,Bs=302,Jo=303,Qo=304,pi=1e3,un=1001,bs=1002,pt=1003,ea=1004;var qi=1005;var vt=1006,zs=1007;var dn=1008;var $t=1009,cl=1010,ll=1011,Hs=1012,ta=1013,xn=1014,nn=1015,Mn=1016,na=1017,ia=1018,Ki=1020,ul=35902,hl=35899,dl=1021,fl=1022,fn=1023,qn=1026,ni=1027,sa=1028,ra=1029,xi=1030,oa=1031;var aa=1033,Ir=33776,Lr=33777,Nr=33778,Dr=33779,ca=35840,la=35841,ua=35842,ha=35843,da=36196,fa=37492,pa=37496,ma=37488,ga=37489,Fr=37490,ba=37491,_a=37808,ya=37809,xa=37810,Ma=37811,va=37812,wa=37813,Sa=37814,Ea=37815,Ta=37816,Aa=37817,Ra=37818,Ca=37819,Pa=37820,ka=37821,Ia=36492,La=36494,Na=36495,Da=36283,Fa=36284,Or=36285,Oa=36286;var Li=2300,Ni=2301,Eo=2302,Oc=2303,Uc=2400,Bc=2401,zc=2402,fd=2500;var pl=0,Ur=1,Gs=2,pd=3200;var Br=0,md=1,ii="",ft="srgb",Vt="srgb-linear",pr="linear",Qe="srgb";var hr=7680;var ml=519,gd=512,bd=513,_d=514,gl=515,yd=516,xd=517,bl=518,_l=519,yl=35044;var xl="300 es",hn=2e3,_s=2001;function zp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Hp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Md(){let i=ys("canvas");return i.style.display="block",i}var sh={},xs=null;function mr(...i){let e="THREE."+i.shift();xs?xs("log",e,...i):console.log(e,...i)}function vd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Se(...i){i=vd(i);let e="THREE."+i.shift();if(xs)xs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){i=vd(i);let e="THREE."+i.shift();if(xs)xs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ii(...i){let e=i.join(" ");e in sh||(sh[e]=!0,Se(...i))}function wd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Sd={[To]:To,[Ro]:ko,[Co]:Co,[gs]:Po,[Ao]:Ao,[ko]:Ro,[Io]:Io,[Po]:gs},En=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rh=1234567,dr=Math.PI/180,Di=180/Math.PI;function Nn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function We(i,e,t){return Math.max(e,Math.min(t,i))}function Ml(i,e){return(i%e+e)%e}function Gp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Vp(i,e,t){return i!==e?(t-i)/(e-i):0}function fr(i,e,t){return(1-t)*i+t*e}function Wp(i,e,t,n){return fr(i,e,1-Math.exp(-t*n))}function Xp(i,e=1){return e-Math.abs(Ml(i,e*2)-e)}function Yp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function qp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Kp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zp(i,e){return i+Math.random()*(e-i)}function $p(i){return i*(.5-Math.random())}function jp(i){i!==void 0&&(rh=i);let e=rh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jp(i){return i*dr}function Qp(i){return i*Di}function em(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function tm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*d,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*d,a*l);break;case"ZXZ":i.set(c*d,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:Se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ua(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wl(i,e){if(e.constructor===Float32Array)return i;let t=Ua(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Sl(i,e){if(e.constructor===Float32Array)return i;let t=Ua(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ze={DEG2RAD:dr,RAD2DEG:Di,generateUUID:Nn,clamp:We,euclideanModulo:Ml,mapLinear:Gp,inverseLerp:Vp,lerp:fr,damp:Wp,pingpong:Xp,smoothstep:Yp,smootherstep:qp,randInt:Kp,randFloat:Zp,randFloatSpread:$p,seededRandom:jp,degToRad:Jp,radToDeg:Qp,isPowerOfTwo:em,ceilPowerOfTwo:tm,floorPowerOfTwo:vl,setQuaternionFromProperEuler:nm,normalize:Sl,denormalize:wl},Oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(d!==_||c!==h||l!==f||u!==g){let m=c*h+l*f+u*g+d*_;m<0&&(h=-h,f=-f,g=-g,_=-_,m=-m);let p=1-a;if(m<.9995){let M=Math.acos(m),S=Math.sin(M);p=Math.sin(p*M)/S,a=Math.sin(a*M)/S,c=c*p+h*a,l=l*p+f*a,u=u*p+g*a,d=d*p+_*a}else{c=c*p+h*a,l=l*p+f*a,u=u*p+g*a,d=d*p+_*a;let M=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=M,l*=M,u*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-a*f,e[t+2]=l*g+u*f+a*h-c*d,e[t+3]=u*g-a*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),h=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(We(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new O,oh=new Qt,Ie=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],S=s[4],v=s[7],E=s[2],T=s[5],b=s[8];return r[0]=o*_+a*M+c*E,r[3]=o*m+a*S+c*T,r[6]=o*p+a*v+c*b,r[1]=l*_+u*M+d*E,r[4]=l*m+u*S+d*T,r[7]=l*p+u*v+d*b,r[2]=h*_+f*M+g*E,r[5]=h*m+f*S+g*T,r[8]=h*p+f*v+g*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,h=a*c-u*r,f=l*r-o*c,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=h*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(e,t)),this}rotate(e){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fc=new Ie,ah=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function im(){let i={enabled:!0,workingColorSpace:Vt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Qe&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Qe&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vt]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:n,transfer:Qe,toXYZ:ah,fromXYZ:ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),i}var Ge=im();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ts,Lo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ts===void 0&&(ts=ys("canvas")),ts.width=e.width,ts.height=e.height;let s=ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sm=0,Ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pc(s[o].image)):r.push(pc(s[o]))}else r=pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}var rm=0,mc=new O,kt=class i extends En{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=un,s=un,r=vt,o=dn,a=fn,c=$t,l=i.DEFAULT_ANISOTROPY,u=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Nn(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Se(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Se(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==al)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pi:e.x=e.x-Math.floor(e.x);break;case un:e.x=e.x<0?0:1;break;case bs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pi:e.y=e.y-Math.floor(e.y);break;case un:e.y=e.y<0?0:1;break;case bs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=al;kt.DEFAULT_ANISOTROPY=1;var Je=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,v=(f+1)/2,E=(p+1)/2,T=(u+h)/4,b=(d+_)/4,w=(g+m)/4;return S>v&&S>E?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=b/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=w/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=b/r,s=w/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(We(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},No=class extends En{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends No{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gr=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Do=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pt,this.minFilter=pt,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var De=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,d,h,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,d,h,f,g,_,m)}set(e,t,n,s,r,o,a,c,l,u,d,h,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ns.setFromMatrixColumn(e,0).length(),r=1/ns.setFromMatrixColumn(e,1).length(),o=1/ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,_=l*d;t[0]=h+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,_=l*d;t[0]=h-_*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,_=a*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+_,t[1]=c*d,t[5]=_*l+h,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){let h=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+_,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(om,e,am)}lookAt(e,t,n){let s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),ai.crossVectors(n,jt),ai.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),ai.crossVectors(n,jt)),ai.normalize(),Qr.crossVectors(jt,ai),s[0]=ai.x,s[4]=Qr.x,s[8]=jt.x,s[1]=ai.y,s[5]=Qr.y,s[9]=jt.y,s[2]=ai.z,s[6]=Qr.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],S=n[7],v=n[11],E=n[15],T=s[0],b=s[4],w=s[8],N=s[12],A=s[1],P=s[5],k=s[9],F=s[13],C=s[2],H=s[6],W=s[10],G=s[14],ee=s[3],X=s[7],j=s[11],Q=s[15];return r[0]=o*T+a*A+c*C+l*ee,r[4]=o*b+a*P+c*H+l*X,r[8]=o*w+a*k+c*W+l*j,r[12]=o*N+a*F+c*G+l*Q,r[1]=u*T+d*A+h*C+f*ee,r[5]=u*b+d*P+h*H+f*X,r[9]=u*w+d*k+h*W+f*j,r[13]=u*N+d*F+h*G+f*Q,r[2]=g*T+_*A+m*C+p*ee,r[6]=g*b+_*P+m*H+p*X,r[10]=g*w+_*k+m*W+p*j,r[14]=g*N+_*F+m*G+p*Q,r[3]=M*T+S*A+v*C+E*ee,r[7]=M*b+S*P+v*H+E*X,r[11]=M*w+S*k+v*W+E*j,r[15]=M*N+S*F+v*G+E*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],M=c*f-l*h,S=a*f-l*d,v=a*h-c*d,E=o*f-l*u,T=o*h-c*u,b=o*d-a*u;return t*(_*M-m*S+p*v)-n*(g*M-m*E+p*T)+s*(g*S-_*E+p*b)-r*(g*v-_*T+m*b)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=t*a-n*o,S=t*c-s*o,v=t*l-r*o,E=n*c-s*a,T=n*l-r*a,b=s*l-r*c,w=u*_-d*g,N=u*m-h*g,A=u*p-f*g,P=d*m-h*_,k=d*p-f*_,F=h*p-f*m,C=M*F-S*k+v*P+E*A-T*N+b*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/C;return e[0]=(a*F-c*k+l*P)*H,e[1]=(s*k-n*F-r*P)*H,e[2]=(_*b-m*T+p*E)*H,e[3]=(h*T-d*b-f*E)*H,e[4]=(c*A-o*F-l*N)*H,e[5]=(t*F-s*A+r*N)*H,e[6]=(m*v-g*b-p*S)*H,e[7]=(u*b-h*v+f*S)*H,e[8]=(o*k-a*A+l*w)*H,e[9]=(n*A-t*k-r*w)*H,e[10]=(g*T-_*v+p*M)*H,e[11]=(d*v-u*T-f*M)*H,e[12]=(a*N-o*P-c*w)*H,e[13]=(t*P-n*N+s*w)*H,e[14]=(_*S-g*E-m*M)*H,e[15]=(u*E-d*S+h*M)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,h=r*l,f=r*u,g=r*d,_=o*u,m=o*d,p=a*d,M=c*l,S=c*u,v=c*d,E=n.x,T=n.y,b=n.z;return s[0]=(1-(_+p))*E,s[1]=(f+v)*E,s[2]=(g-S)*E,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(h+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+S)*b,s[9]=(m-M)*b,s[10]=(1-(h+_))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ns.set(s[0],s[1],s[2]).length(),a=ns.set(s[4],s[5],s[6]).length(),c=ns.set(s[8],s[9],s[10]).length();r<0&&(o=-o),gn.copy(this);let l=1/o,u=1/a,d=1/c;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,t.setFromRotationMatrix(gn),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=hn,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===hn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===_s)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=hn,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===hn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===_s)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ns=new O,gn=new De,om=new O(0,0,0),am=new O(1,1,1),ai=new O,Qr=new O,jt=new O,lh=new De,uh=new Qt,Tn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-We(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-We(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cm=0,hh=new O,is=new Qt,zn=new De,eo=new O,nr=new O,lm=new O,um=new Qt,dh=new O(1,0,0),fh=new O(0,1,0),ph=new O(0,0,1),mh={type:"added"},hm={type:"removed"},ss={type:"childadded",child:null},gc={type:"childremoved",child:null},at=class i extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Tn,n=new Qt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new Ie}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.multiply(is),this}rotateOnWorldAxis(e,t){return is.setFromAxisAngle(e,t),this.quaternion.premultiply(is),this}rotateX(e){return this.rotateOnAxis(dh,e)}rotateY(e){return this.rotateOnAxis(fh,e)}rotateZ(e){return this.rotateOnAxis(ph,e)}translateOnAxis(e,t){return hh.copy(e).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dh,e)}translateY(e){return this.translateOnAxis(fh,e)}translateZ(e){return this.translateOnAxis(ph,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(nr,eo,this.up):zn.lookAt(eo,nr,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),is.setFromRotationMatrix(zn),this.quaternion.premultiply(is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mh),ss.child=e,this.dispatchEvent(ss),ss.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hm),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mh),ss.child=e,this.dispatchEvent(ss),ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,e,lm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};at.DEFAULT_UP=new O(0,1,0);at.DEFAULT_MATRIX_AUTO_UPDATE=!0;at.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nt=class extends at{constructor(){super(),this.isGroup=!0,this.type="Group"}},dm={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},to={h:0,s:0,l:0};function bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ge.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ge.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ge.workingColorSpace){if(e=Ml(e,1),t=We(t,0,1),n=We(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bc(o,r,e+1/3),this.g=bc(o,r,e),this.b=bc(o,r,e-1/3)}return Ge.colorSpaceToWorking(this,s),this}setStyle(e,t=ft){function n(r){r!==void 0&&parseFloat(r)<1&&Se("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Se("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Se("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=Ed[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Se("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return Ge.workingToColorSpace(Bt.copy(this),e),Math.round(We(Bt.r*255,0,255))*65536+Math.round(We(Bt.g*255,0,255))*256+Math.round(We(Bt.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.workingToColorSpace(Bt.copy(this),t);let n=Bt.r,s=Bt.g,r=Bt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Ge.workingColorSpace){return Ge.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=ft){Ge.workingToColorSpace(Bt.copy(this),e);let t=Bt.r,n=Bt.g,s=Bt.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(to);let n=fr(ci.h,to.h,t),s=fr(ci.s,to.s,t),r=fr(ci.l,to.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bt=new we;we.NAMES=Ed;var mi=class extends at{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new O,Hn=new O,_c=new O,Gn=new O,rs=new O,os=new O,gh=new O,yc=new O,xc=new O,Mc=new O,vc=new Je,wc=new Je,Sc=new Je,fi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),Hn.subVectors(n,t),_c.subVectors(e,t);let o=bn.dot(bn),a=bn.dot(Hn),c=bn.dot(_c),l=Hn.dot(Hn),u=Hn.dot(_c),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-a*u)*h,g=(o*u-a*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return vc.setScalar(0),wc.setScalar(0),Sc.setScalar(0),vc.fromBufferAttribute(e,t),wc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(vc,r.x),o.addScaledVector(wc,r.y),o.addScaledVector(Sc,r.z),o}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Hn.subVectors(e,t),bn.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),bn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;rs.subVectors(s,n),os.subVectors(r,n),yc.subVectors(e,n);let c=rs.dot(yc),l=os.dot(yc);if(c<=0&&l<=0)return t.copy(n);xc.subVectors(e,s);let u=rs.dot(xc),d=os.dot(xc);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(rs,o);Mc.subVectors(e,r);let f=rs.dot(Mc),g=os.dot(Mc);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(os,a);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return gh.subVectors(r,s),a=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(gh,a);let p=1/(m+_+h);return o=_*p,a=h*p,t.copy(n).addScaledVector(rs,o).addScaledVector(os,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wt=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_n):_n.fromBufferAttribute(r,o),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),io.subVectors(this.max,ir),as.subVectors(e.a,ir),cs.subVectors(e.b,ir),ls.subVectors(e.c,ir),li.subVectors(cs,as),ui.subVectors(ls,cs),Ri.subVectors(as,ls);let t=[0,-li.z,li.y,0,-ui.z,ui.y,0,-Ri.z,Ri.y,li.z,0,-li.x,ui.z,0,-ui.x,Ri.z,0,-Ri.x,-li.y,li.x,0,-ui.y,ui.x,0,-Ri.y,Ri.x,0];return!Ec(t,as,cs,ls,io)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,as,cs,ls,io))?!1:(so.crossVectors(li,ui),t=[so.x,so.y,so.z],Ec(t,as,cs,ls,io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vn=[new O,new O,new O,new O,new O,new O,new O,new O],_n=new O,no=new wt,as=new O,cs=new O,ls=new O,li=new O,ui=new O,Ri=new O,ir=new O,io=new O,so=new O,Ci=new O;function Ec(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ci.fromArray(i,r);let a=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=e.dot(Ci),l=t.dot(Ci),u=n.dot(Ci);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var bt=new O,ro=new Oe,fm=0,Pt=class extends En{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yl,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e!==void 0?Ua(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sl(e,this.array)}};var _r=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var yr=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},pm=new wt,sr=new O,Tc=new O,Kt=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);let t=sr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(Tc)),this.expandByPoint(sr.copy(e.center).sub(Tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mm=0,cn=new De,Ac=new at,us=new O,Jt=new wt,rr=new wt,Ct=new O,yt=class i extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zp(e)?yr:_r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ie().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cn.makeRotationFromQuaternion(e),this.applyMatrix4(cn),this}rotateX(e){return cn.makeRotationX(e),this.applyMatrix4(cn),this}rotateY(e){return cn.makeRotationY(e),this.applyMatrix4(cn),this}rotateZ(e){return cn.makeRotationZ(e),this.applyMatrix4(cn),this}translate(e,t,n){return cn.makeTranslation(e,t,n),this.applyMatrix4(cn),this}scale(e,t,n){return cn.makeScale(e,t,n),this.applyMatrix4(cn),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Jt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Jt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Jt.min),this.boundingBox.expandByPoint(Jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(Jt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ct.addVectors(Jt.min,rr.min),Jt.expandByPoint(Ct),Ct.addVectors(Jt.max,rr.max),Jt.expandByPoint(Ct)):(Jt.expandByPoint(rr.min),Jt.expandByPoint(rr.max))}Jt.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ct));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ct.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(e,l),Ct.add(us)),s=Math.max(s,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new O,c[N]=new O;let u=new O,d=new O,h=new O,f=new Oe,g=new Oe,_=new Oe,m=new O,p=new O;function M(N,A,P){l[N]=l[A]=l[P]=1,u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,A),h.fromBufferAttribute(n,P),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,A),_.fromBufferAttribute(r,P),d.sub(u),h.sub(u),g.sub(f),_.sub(f);let k=1/(g.x*_.y-_.x*g.y);isFinite(k)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(k),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(k),a[N].add(m),a[A].add(m),a[P].add(m),c[N].add(p),c[A].add(p),c[P].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,A=S.length;N<A;++N){let P=S[N],k=P.start,F=P.count;for(let C=k,H=k+F;C<H;C+=3)M(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let v=new O,E=new O,T=new O,b=new O;function w(N){T.fromBufferAttribute(s,N),b.copy(T);let A=a[N];v.copy(A),v.sub(T.multiplyScalar(T.dot(A))).normalize(),E.crossVectors(b,A);let k=E.dot(c[N])<0?-1:1;o.setXYZW(N,v.x,v.y,v.z,k)}for(let N=0,A=n.count;N<A;++N)l[N]&&w(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,u=new O,d=new O;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let p=0;p<u;p++)h[g++]=l[f++]}return new Pt(h,u,d)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ws=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=yl,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=bh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Nn()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Gt=new O,Ss=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Ua(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){mr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wl(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Sl(e,this.data.array)}},Rc=new O,gm=new O,bm=new Ie,ln=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Rc.subVectors(n,t).cross(gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Rc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bm.getNormalMatrix(e),s=this.coplanarPoint(Rc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_m=0,Dt=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=Us,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Qc,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ml,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Se(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Se(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new we().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wn=new O,Cc=new O,oo=new O,ao=new O,Fi=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cc.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),ao.copy(this.origin).sub(Cc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(oo),a=ao.dot(this.direction),c=-ao.dot(oo),l=ao.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*c-a,h=o*a-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*c)+l}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Cc).addScaledVector(oo,h),f}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,g=t.x-o.x,_=t.y-o.y,m=t.z-o.z,p=n.x-o.x,M=n.y-o.y,S=n.z-o.z,v=Math.abs(c),E=Math.abs(l),T=Math.abs(u),b,w,N,A,P,k,F,C,H,W,G,ee;if(v>=E&&v>=T?(N=c,k=d,H=g,ee=p,c>=0?(b=l,w=u,A=h,P=f,F=_,C=m,W=M,G=S):(b=u,w=l,A=f,P=h,F=m,C=_,W=S,G=M)):E>=T?(N=l,k=h,H=_,ee=M,l>=0?(b=u,w=c,A=f,P=d,F=m,C=g,W=S,G=p):(b=c,w=u,A=d,P=f,F=g,C=m,W=p,G=S)):(N=u,k=f,H=m,ee=S,u>=0?(b=c,w=l,A=d,P=h,F=g,C=_,W=p,G=M):(b=l,w=c,A=h,P=d,F=_,C=g,W=M,G=p)),N===0)return null;let X=b/N,j=w/N,Q=1/N,be=A-X*k,Ce=P-j*k,q=F-X*H,pe=C-j*H,ye=W-X*ee,Ae=G-j*ee,me=ye*pe-Ae*q,Fe=be*Ae-Ce*ye,mt=q*Ce-pe*be;if(s){if(me<0||Fe<0||mt<0)return null}else if((me<0||Fe<0||mt<0)&&(me>0||Fe>0||mt>0))return null;let Pe=me+Fe+mt;if(Pe===0)return null;let et=Q*(me*k+Fe*H+mt*ee);return(Pe>0?et<0:et>0)?null:this.at(et/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yn=class extends Dt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_h=new De,Pi=new Fi,co=new Kt,yh=new O,lo=new O,uo=new O,ho=new O,Pc=new O,fo=new O,xh=new O,po=new O,Ue=class extends at{constructor(e=new yt,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){fo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Pc.fromBufferAttribute(d,e),o?fo.addScaledVector(Pc,u):fo.addScaledVector(Pc.sub(t),u))}t.add(fo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(co.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(co,yh)===null||Pi.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(_h.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(_h),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,E=S;v<E;v+=3){let T=a.getX(v),b=a.getX(v+1),w=a.getX(v+2);s=mo(this,p,e,n,l,u,d,T,b,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=mo(this,o,e,n,l,u,d,M,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,E=S;v<E;v+=3){let T=v,b=v+1,w=v+2;s=mo(this,p,e,n,l,u,d,T,b,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,S=m+1,v=m+2;s=mo(this,o,e,n,l,u,d,M,S,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ym(i,e,t,n,s,r,o,a){let c;if(e.side===Xt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===In,a),c===null)return null;po.copy(a),po.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(po);return l<t.near||l>t.far?null:{distance:l,point:po.clone(),object:i}}function mo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,lo),i.getVertexPosition(c,uo),i.getVertexPosition(l,ho);let u=ym(i,e,t,n,lo,uo,ho,xh);if(u){let d=new O;fi.getBarycoord(xh,lo,uo,ho,d),s&&(u.uv=fi.getInterpolatedAttribute(s,a,c,l,d,new Oe)),r&&(u.uv1=fi.getInterpolatedAttribute(r,a,c,l,d,new Oe)),o&&(u.normal=fi.getInterpolatedAttribute(o,a,c,l,d,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new O,materialIndex:0};fi.getNormal(lo,uo,ho,h.normal),u.face=h,u.barycoord=d}return u}var or=new Je,Mh=new Je,vh=new Je,xm=new Je,wh=new De,go=new O,kc=new Kt,Sh=new De,Ic=new Fi,xr=class extends Ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fc,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,go),this.boundingBox.expandByPoint(go)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,go),this.boundingSphere.expandByPoint(go)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kc.copy(this.boundingSphere),kc.applyMatrix4(s),e.ray.intersectsSphere(kc)!==!1&&(Sh.copy(s).invert(),Ic.copy(e.ray).applyMatrix4(Sh),!(this.boundingBox!==null&&Ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ic)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Je,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===dd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Mh.fromBufferAttribute(s.attributes.skinIndex,e),vh.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(or.copy(t),t.set(0,0,0,0)):(or.set(t.x,t.y,t.z,1),t.set(0,0,0)),or.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=vh.getComponent(r);if(o!==0){let a=Mh.getComponent(r);wh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(xm.copy(or).applyMatrix4(wh),o)}}return t.isVector4&&(t.w=or.w),t.applyMatrix4(this.bindMatrixInverse)}},Es=class extends at{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ts=class extends kt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=pt,u=pt,d,h){super(null,o,a,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Eh=new De,Mm=new De,Mr=class i{constructor(e=[],t=[]){this.uuid=Nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Se("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Mm;Eh.multiplyMatrices(a,t[r]),Eh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ts(t,e,e,fn,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Se("Skeleton: No bone found with UUID:",r),o=new Es),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Kn=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},hs=new De,Th=new De,bo=[],Ah=new wt,vm=new De,ar=new Ue,cr=new Kt,As=class extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),Ah.copy(e.boundingBox).applyMatrix4(hs),this.boundingBox.union(Ah)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,hs),cr.copy(e.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),e.ray.intersectsSphere(cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hs),Th.multiplyMatrices(n,hs),ar.matrixWorld=Th,ar.raycast(e,bo);for(let o=0,a=bo.length;o<a;o++){let c=bo[o];c.instanceId=r,c.object=this,t.push(c)}bo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(s*this.count),s,this.count,sa,nn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ki=new Kt,wm=new Oe(.5,.5),_o=new O,gi=class{constructor(e=new ln,t=new ln,n=new ln,s=new ln,r=new ln,o=new ln){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],S=r[13],v=r[14],E=r[15];if(s[0].setComponents(l-o,f-u,p-g,E-M).normalize(),s[1].setComponents(l+o,f+u,p+g,E+M).normalize(),s[2].setComponents(l+a,f+d,p+_,E+S).normalize(),s[3].setComponents(l-a,f-d,p-_,E-S).normalize(),n)s[4].setComponents(c,h,m,v).normalize(),s[5].setComponents(l-c,f-h,p-m,E-v).normalize();else if(s[4].setComponents(l-c,f-h,p-m,E-v).normalize(),t===hn)s[5].setComponents(l+c,f+h,p+m,E+v).normalize();else if(t===_s)s[5].setComponents(c,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){ki.center.set(0,0,0);let t=wm.distanceTo(e.center);return ki.radius=.7071067811865476+t,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_o.x=s.normal.x>0?e.max.x:e.min.x,_o.y=s.normal.y>0?e.max.y:e.min.y,_o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rh=new De,Fo=class i{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Rh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new gi),n[s].setFromProjectionMatrix(Rh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new gi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Oi=class extends Dt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Oo=new O,Uo=new O,Ch=new De,lr=new Fi,yo=new Kt,Lc=new O,Ph=new O,Ui=class extends at{constructor(e=new yt,t=new Oi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Oo.fromBufferAttribute(t,s-1),Uo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Oo.distanceTo(Uo);e.setAttribute("lineDistance",new ot(n,1))}else Se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(s),yo.radius+=r,e.ray.intersectsSphere(yo)===!1)return;Ch.copy(s).invert(),lr.copy(e.ray).applyMatrix4(Ch);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=u.getX(_),M=u.getX(_+1),S=xo(this,e,lr,c,p,M,_);S&&t.push(S)}if(this.isLineLoop){let _=u.getX(g-1),m=u.getX(f),p=xo(this,e,lr,c,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=xo(this,e,lr,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=xo(this,e,lr,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Oo.fromBufferAttribute(a,s),Uo.fromBufferAttribute(a,r),t.distanceSqToSegment(Oo,Uo,Lc,Ph)>n)return;Lc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Lc);if(!(l<e.near||l>e.far))return{distance:l,point:Ph.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var kh=new O,Ih=new O,Rs=class extends Ui{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)kh.fromBufferAttribute(t,s),Ih.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kh.distanceTo(Ih);e.setAttribute("lineDistance",new ot(n,1))}else Se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vr=class extends Ui{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Bi=class extends Dt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lh=new De,Hc=new Fi,Mo=new Kt,vo=new O,Cs=class extends at{constructor(e=new yt,t=new Bi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;Lh.copy(s).invert(),Hc.copy(e.ray).applyMatrix4(Lh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=h,_=f;g<_;g++){let m=l.getX(g);vo.fromBufferAttribute(d,m),Nh(vo,m,c,s,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=h,_=f;g<_;g++)vo.fromBufferAttribute(d,g),Nh(vo,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nh(i,e,t,n,s,r,o){let a=Hc.distanceSqToPoint(i);if(a<t){let c=new O;Hc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wr=class extends kt{constructor(e=[],t=Yi,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Zn=class extends kt{constructor(e,t,n=xn,s,r,o,a=pt,c=pt,l,u=qn,d=1){if(u!==qn&&u!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sr=class extends Zn{constructor(e,t=xn,n=Yi,s,r,o=pt,a=pt,c,l=qn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Er=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zi=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function g(_,m,p,M,S,v,E,T,b,w,N){let A=v/b,P=E/w,k=v/2,F=E/2,C=T/2,H=b+1,W=w+1,G=0,ee=0,X=new O;for(let j=0;j<W;j++){let Q=j*P-F;for(let be=0;be<H;be++){let Ce=be*A-k;X[_]=Ce*M,X[m]=Q*S,X[p]=C,l.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[p]=T>0?1:-1,u.push(X.x,X.y,X.z),d.push(be/b),d.push(1-j/w),G+=1}}for(let j=0;j<w;j++)for(let Q=0;Q<b;Q++){let be=h+Q+H*j,Ce=h+Q+H*(j+1),q=h+(Q+1)+H*(j+1),pe=h+(Q+1)+H*j;c.push(be,Ce,pe),c.push(Ce,q,pe),ee+=6}a.addGroup(f,ee,N),f+=ee,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ps=class i extends yt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new O,u=new Oe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bi=class i extends yt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,_=[],m=n/2,p=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(f,2));function M(){let v=new O,E=new O,T=0,b=(t-e)/n;for(let w=0;w<=r;w++){let N=[],A=w/r,P=A*(t-e)+e;for(let k=0;k<=s;k++){let F=k/s,C=F*c+a,H=Math.sin(C),W=Math.cos(C);E.x=P*H,E.y=-A*n+m,E.z=P*W,d.push(E.x,E.y,E.z),v.set(H,b,W).normalize(),h.push(v.x,v.y,v.z),f.push(F,1-A),N.push(g++)}_.push(N)}for(let w=0;w<s;w++)for(let N=0;N<r;N++){let A=_[N][w],P=_[N+1][w],k=_[N+1][w+1],F=_[N][w+1];(e>0||N!==0)&&(u.push(A,P,F),T+=3),(t>0||N!==r-1)&&(u.push(P,k,F),T+=3)}l.addGroup(p,T,0),p+=T}function S(v){let E=g,T=new Oe,b=new O,w=0,N=v===!0?e:t,A=v===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*A,0),h.push(0,A,0),f.push(.5,.5),g++;let P=g;for(let k=0;k<=s;k++){let C=k/s*c+a,H=Math.cos(C),W=Math.sin(C);b.x=N*W,b.y=m*A,b.z=N*H,d.push(b.x,b.y,b.z),h.push(0,A,0),T.x=H*.5+.5,T.y=W*.5*A+.5,f.push(T.x,T.y),g++}for(let k=0;k<s;k++){let F=E+k,C=P+k;v===!0?u.push(C,C+1,F):u.push(C+1,C,F),w+=3}l.addGroup(p,w,v===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ks=class i extends bi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Is=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=e/a,h=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let M=p*h-o;for(let S=0;S<l;S++){let v=S*d-r;g.push(v,-M,0),_.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let S=M+l*p,v=M+l*(p+1),E=M+1+l*(p+1),T=M+1+l*p;f.push(S,v,T),f.push(v,E,T)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(_,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Zi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Dh(s))s.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Dh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zt(i){let e={};for(let t=0;t<i.length;t++){let n=Zi(i[t]);for(let s in n)e[s]=n[s]}return e}function Dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function El(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ge.workingColorSpace}var Td={clone:Zi,merge:zt},Em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Dt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Em,this.fragmentShader=Tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Sm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new we().setHex(s.value);break;case"v2":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bo=class extends An{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Hi=class extends Dt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wt=class extends Hi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return We(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ii('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $n=class extends Dt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Br,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zo=class extends Dt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ho=class extends Dt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function di(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ur(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Am(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Fh(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Rm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Rn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends Rn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bc:r=e,a=2*t-n;break;case zc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bc:o=e,c=2*n-t;break;case zc:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,S=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+M*o[l+E]+S*o[c+E]+v*o[d+E];return r}},Vo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[l+h]*d+o[c+h]*u;return r}},Wo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xo=class extends Rn{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*g;return r}let h=a*2,f=e-1;for(let g=0;g!==a;++g){let _=o[l+g],m=o[c+g],p=f*h+g*2,M=d[p],S=d[p+1],v=e*h+g*2,E=u[v],T=u[v+1],b=Pm(n,t,M,E,s);r[g]=Ad(b,_,S,T,m)}return r}};function Ad(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Pm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ad(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Cm(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Zt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=di(t,this.TimeBufferType),this.values=di(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:di(e.times,Array),values:di(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ur(e.settings)&&(n.settings={inTangents:di(e.settings.inTangents,Array),outTangents:di(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Li:t=this.InterpolantFactoryMethodDiscrete;break;case Ni:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break;case Oc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Se("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Li;case this.InterpolantFactoryMethodLinear:return Ni;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ur(this.settings)&&(Oh(this.settings.inTangents,e),Oh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ur(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ke("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ke("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Hp(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ke("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let _=t[d+g];if(_!==t[h+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ur(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Oh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Zt.prototype.ValueTypeName="";Zt.prototype.TimeBufferType=Float32Array;Zt.prototype.ValueBufferType=Float32Array;Zt.prototype.DefaultInterpolation=Ni;var jn=class extends Zt{constructor(e,t,n){super(e,t,n)}};jn.prototype.ValueTypeName="bool";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=Li;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Tr=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};Tr.prototype.ValueTypeName="color";var Jn=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};Jn.prototype.ValueTypeName="number";var Yo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Qt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Qn=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}};Qn.prototype.ValueTypeName="quaternion";Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var ei=class extends Zt{constructor(e,t,n){super(e,t,n)}};ei.prototype.ValueTypeName="string";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Li;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends Zt{constructor(e,t,n,s){super(e,t,n,s)}};_i.prototype.ValueTypeName="vector";var Ar=class{constructor(e="",t=-1,n=[],s=fd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Nn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Im(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Zt.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Am(c);c=Fh(c,1,u),l=Fh(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Jn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function km(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Jn;case"vector":case"vector2":case"vector3":case"vector4":return _i;case"color":return Tr;case"quaternion":return Qn;case"bool":case"boolean":return jn;case"string":return ei}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Im(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=km(i.type);if(i.times===void 0){let n=[],s=[];Rm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),ur(i.settings)&&(t.settings={inTangents:di(i.settings.inTangents,Float32Array),outTangents:di(i.settings.outTangents,Float32Array)}),t}var Sn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Bh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Bh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var qo=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rd=new qo,Cn=class{constructor(e){this.manager=e!==void 0?e:Rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xn={},Gc=class extends Error{constructor(e,t){super(e),this.response=t}},Ls=class extends Cn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Sn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Xn[e]!==void 0){Xn[e].push({onLoad:t,onProgress:n,onError:s});return}Xn[e]=[],Xn[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Se("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Xn[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,_=0,m=new ReadableStream({start(p){M();function M(){d.read().then(({done:S,value:v})=>{if(S)p.close();else{_+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let T=0,b=u.length;T<b;T++){let w=u[T];w.onProgress&&w.onProgress(E)}p.enqueue(v),M()}},S=>{p.error(S)})}}});return new Response(m)}else throw new Gc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Sn.add(`file:${e}`,l);let u=Xn[e];delete Xn[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Xn[e];if(u===void 0)throw this.manager.itemError(e),l;delete Xn[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ds=new WeakMap,Ko=class extends Cn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Sn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=ds.get(o);d===void 0&&(d=[],ds.set(o,d)),d.push({onLoad:t,onError:s})}return o}let a=ys("img");function c(){u(),t&&t(this);let d=ds.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}ds.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),Sn.remove(`image:${e}`);let h=ds.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}ds.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Sn.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Gi=class extends Cn{constructor(e){super(e)}load(e,t,n,s){let r=new kt,o=new Ko(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Vi=class extends at{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yi=class extends Vi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Nc=new De,zh=new O,Hh=new O,Ns=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=$t,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gi,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(zh),Hh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Nc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===_s||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Nc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wo=new O,So=new Qt,wn=new O,Rr=class extends at{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,So,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,So,wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(wo,So,wn),wn.x===1&&wn.y===1&&wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,So,wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hi=new O,Gh=new Oe,Vh=new Oe,_t=class extends Rr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Di*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Di*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Gh,Vh),t.subVectors(Vh,Gh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vc=class extends Ns{constructor(){super(new _t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Di*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ds=class extends Vi{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Wc=class extends Ns{constructor(){super(new _t(90,1,.5,500)),this.isPointLightShadow=!0}},Cr=class extends Vi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Pn=class extends Rr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xc=class extends Ns{constructor(){super(new Pn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kn=class extends Vi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.shadow=new Xc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ti=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Dc=new WeakMap,Pr=class extends Cn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Se("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Se("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Sn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{Dc.has(o)===!0?(s&&s(Dc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Sn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Dc.set(c,l),Sn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Sn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var fs=-90,ps=1,Fs=class extends at{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _t(fs,ps,e,t);s.layers=this.layers,this.add(s);let r=new _t(fs,ps,e,t);r.layers=this.layers,this.add(r);let o=new _t(fs,ps,e,t);o.layers=this.layers,this.add(o);let a=new _t(fs,ps,e,t);a.layers=this.layers,this.add(a);let c=new _t(fs,ps,e,t);c.layers=this.layers,this.add(c);let l=new _t(fs,ps,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zo=class extends _t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tl="\\[\\]\\.:\\/",Lm=new RegExp("["+Tl+"]","g"),Al="[^"+Tl+"]",Nm="[^"+Tl.replace("\\.","")+"]",Dm=/((?:WC+[\/:])*)/.source.replace("WC",Al),Fm=/(WCOD+)?/.source.replace("WCOD",Nm),Om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Al),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Al),Bm=new RegExp("^"+Dm+Fm+Om+Um+"$"),zm=["material","materials","bones","map"],Yc=class{constructor(e,t,n){let s=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},st=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(e){let t=Bm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=Yc;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vx=new Float32Array(1);var qc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Rl(i,e,t,n){let s=Hm(n);switch(t){case dl:return i*e;case sa:return i*e/s.components*s.byteLength;case ra:return i*e/s.components*s.byteLength;case xi:return i*e*2/s.components*s.byteLength;case oa:return i*e*2/s.components*s.byteLength;case fl:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case aa:return i*e*4/s.components*s.byteLength;case Ir:case Lr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case la:case ha:return Math.max(i,16)*Math.max(e,8)/4;case ca:case ua:return Math.max(i,8)*Math.max(e,8)/2;case da:case fa:case ma:case ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pa:case Fr:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ma:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ea:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pa:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ia:case La:case Na:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Da:case Fa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Or:case Oa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hm(i){switch(i){case $t:case cl:return{byteLength:1,components:1};case Hs:case ll:case Mn:return{byteLength:2,components:1};case na:case ia:return{byteLength:2,components:4};case xn:case ta:case nn:return{byteLength:4,components:1};case ul:case hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $d(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jm(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qm=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mg=`#define PI 3.141592653589793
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
} // validated`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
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
#endif`,Zg=`uniform sampler2D dfgLUT;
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
}`,$g=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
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
#endif`,d0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,M0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`uniform float backgroundBlurriness;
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
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`#include <common>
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
}`,sb=`#if DEPTH_PACKING == 3200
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
}`,rb=`#define DISTANCE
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
}`,ob=`#define DISTANCE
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
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lb=`uniform float scale;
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
}`,ub=`uniform vec3 diffuse;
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
}`,hb=`#include <common>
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
}`,db=`uniform vec3 diffuse;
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
}`,fb=`#define LAMBERT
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
}`,pb=`#define LAMBERT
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
}`,mb=`#define MATCAP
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
}`,gb=`#define MATCAP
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
}`,bb=`#define NORMAL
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
}`,_b=`#define NORMAL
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
}`,yb=`#define PHONG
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
}`,xb=`#define PHONG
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
}`,Mb=`#define STANDARD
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
}`,vb=`#define STANDARD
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
}`,wb=`#define TOON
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
}`,Sb=`#define TOON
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
}`,Eb=`uniform float size;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Rb=`uniform vec3 color;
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
}`,Cb=`uniform float rotation;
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
}`,Pb=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Jm,alphahash_pars_fragment:Qm,alphamap_fragment:eg,alphamap_pars_fragment:tg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:og,batching_vertex:ag,begin_vertex:cg,beginnormal_vertex:lg,bsdfs:ug,iridescence_fragment:hg,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:bg,color_pars_fragment:_g,color_pars_vertex:yg,color_vertex:xg,common:Mg,defaultnormal_vertex:vg,displacementmap_pars_vertex:wg,displacementmap_vertex:Sg,emissivemap_fragment:Eg,emissivemap_pars_fragment:Tg,colorspace_fragment:Ag,colorspace_pars_fragment:Rg,envmap_fragment:Cg,envmap_common_pars_fragment:Pg,envmap_pars_fragment:kg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Vg,envmap_vertex:Lg,fog_vertex:Ng,fog_pars_vertex:Dg,fog_fragment:Fg,fog_pars_fragment:Og,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Bg,lights_lambert_fragment:zg,lights_lambert_pars_fragment:Hg,lights_pars_begin:Gg,lights_toon_fragment:Wg,lights_toon_pars_fragment:Xg,lights_phong_fragment:Yg,lights_phong_pars_fragment:qg,lights_physical_fragment:Kg,lights_physical_pars_fragment:Zg,lights_fragment_begin:$g,lights_fragment_maps:jg,lights_fragment_end:Jg,lightprobes_pars_fragment:Qg,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:o0,map_particle_pars_fragment:a0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:l0,morphinstance_vertex:u0,morphcolor_vertex:h0,morphnormal_vertex:d0,morphtarget_pars_vertex:f0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:b0,normal_pars_vertex:_0,normal_vertex:y0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:M0,clearcoat_normal_fragment_maps:v0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:S0,opaque_fragment:E0,packing:T0,premultiplied_alpha_fragment:A0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:P0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:N0,shadowmap_vertex:D0,shadowmask_pars_fragment:F0,skinbase_vertex:O0,skinning_pars_vertex:U0,skinning_vertex:B0,skinnormal_vertex:z0,specularmap_fragment:H0,specularmap_pars_fragment:G0,tonemapping_fragment:V0,tonemapping_pars_fragment:W0,transmission_fragment:X0,transmission_pars_fragment:Y0,uv_pars_fragment:q0,uv_pars_vertex:K0,uv_vertex:Z0,worldpos_vertex:$0,background_vert:j0,background_frag:J0,backgroundCube_vert:Q0,backgroundCube_frag:eb,cube_vert:tb,cube_frag:nb,depth_vert:ib,depth_frag:sb,distance_vert:rb,distance_frag:ob,equirect_vert:ab,equirect_frag:cb,linedashed_vert:lb,linedashed_frag:ub,meshbasic_vert:hb,meshbasic_frag:db,meshlambert_vert:fb,meshlambert_frag:pb,meshmatcap_vert:mb,meshmatcap_frag:gb,meshnormal_vert:bb,meshnormal_frag:_b,meshphong_vert:yb,meshphong_frag:xb,meshphysical_vert:Mb,meshphysical_frag:vb,meshtoon_vert:wb,meshtoon_frag:Sb,points_vert:Eb,points_frag:Tb,shadow_vert:Ab,shadow_frag:Rb,sprite_vert:Cb,sprite_frag:Pb},fe={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Fn={basic:{uniforms:zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new we(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:zt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:zt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new we(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:zt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:zt([fe.points,fe.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:zt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:zt([fe.common,fe.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:zt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:zt([fe.sprite,fe.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:zt([fe.common,fe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:zt([fe.lights,fe.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};Fn.physical={uniforms:zt([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Ba={r:0,b:0,g:0},kb=new De,jd=new Ie;jd.set(-1,0,0,0,1,0,0,0,1);function Ib(i,e,t,n,s,r){let o=new we(0),a=s===!0?0:1,c,l,u=null,d=0,h=null;function f(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let v=M.backgroundBlurriness>0;S=e.get(S,v)}return S}function g(M){let S=!1,v=f(M);v===null?m(o,a):v&&v.isColor&&(m(v,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,S){let v=f(S);v&&v.isCubeTexture?(l===void 0&&(l=new Ue(new zi(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Zi(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(kb.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(jd),l.material.toneMapped=Ge.getTransfer(v.colorSpace)!==Qe,(u!==v||d!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ue(new Is(2,2),new An({name:"BackgroundMaterial",uniforms:Zi(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(v.colorSpace)!==Qe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,S){M.getRGB(Ba,El(i)),t.buffers.color.setClear(Ba.r,Ba.g,Ba.b,S,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:g,addToRenderList:_,dispose:p}}function Lb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(P,k,F,C,H){let W=!1,G=d(P,C,F,k);r!==G&&(r=G,l(r.object)),W=f(P,C,F,H),W&&g(P,C,F,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,v(P,k,F,C),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(P){return i.bindVertexArray(P)}function u(P){return i.deleteVertexArray(P)}function d(P,k,F,C){let H=C.wireframe===!0,W=n[k.id];W===void 0&&(W={},n[k.id]=W);let G=P.isInstancedMesh===!0?P.id:0,ee=W[G];ee===void 0&&(ee={},W[G]=ee);let X=ee[F.id];X===void 0&&(X={},ee[F.id]=X);let j=X[H];return j===void 0&&(j=h(c()),X[H]=j),j}function h(P){let k=[],F=[],C=[];for(let H=0;H<t;H++)k[H]=0,F[H]=0,C[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:C,object:P,attributes:{},index:null}}function f(P,k,F,C){let H=r.attributes,W=k.attributes,G=0,ee=F.getAttributes();for(let X in ee)if(ee[X].location>=0){let Q=H[X],be=W[X];if(be===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(be=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(be=P.instanceColor)),Q===void 0||Q.attribute!==be||be&&Q.data!==be.data)return!0;G++}return r.attributesNum!==G||r.index!==C}function g(P,k,F,C){let H={},W=k.attributes,G=0,ee=F.getAttributes();for(let X in ee)if(ee[X].location>=0){let Q=W[X];Q===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));let be={};be.attribute=Q,Q&&Q.data&&(be.data=Q.data),H[X]=be,G++}r.attributes=H,r.attributesNum=G,r.index=C}function _(){let P=r.newAttributes;for(let k=0,F=P.length;k<F;k++)P[k]=0}function m(P){p(P,0)}function p(P,k){let F=r.newAttributes,C=r.enabledAttributes,H=r.attributeDivisors;F[P]=1,C[P]===0&&(i.enableVertexAttribArray(P),C[P]=1),H[P]!==k&&(i.vertexAttribDivisor(P,k),H[P]=k)}function M(){let P=r.newAttributes,k=r.enabledAttributes;for(let F=0,C=k.length;F<C;F++)k[F]!==P[F]&&(i.disableVertexAttribArray(F),k[F]=0)}function S(P,k,F,C,H,W,G){G===!0?i.vertexAttribIPointer(P,k,F,H,W):i.vertexAttribPointer(P,k,F,C,H,W)}function v(P,k,F,C){_();let H=C.attributes,W=F.getAttributes(),G=k.defaultAttributeValues;for(let ee in W){let X=W[ee];if(X.location>=0){let j=H[ee];if(j===void 0&&(ee==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),ee==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let Q=j.normalized,be=j.itemSize,Ce=e.get(j);if(Ce===void 0)continue;let q=Ce.buffer,pe=Ce.type,ye=Ce.bytesPerElement,Ae=pe===i.INT||pe===i.UNSIGNED_INT||j.gpuType===ta;if(j.isInterleavedBufferAttribute){let me=j.data,Fe=me.isInterleavedBuffer===!0?me.stride:me.itemSize,mt=j.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Pe=0;Pe<X.locationSize;Pe++)p(X.location+Pe,me.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Pe=0;Pe<X.locationSize;Pe++)m(X.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Pe=0;Pe<X.locationSize;Pe++)S(X.location+Pe,be/X.locationSize,pe,Q,Fe*ye,(mt+be/X.locationSize*Pe)*ye,Ae)}else{if(j.isInstancedBufferAttribute){for(let me=0;me<X.locationSize;me++)p(X.location+me,j.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let me=0;me<X.locationSize;me++)m(X.location+me);i.bindBuffer(i.ARRAY_BUFFER,q);for(let me=0;me<X.locationSize;me++)S(X.location+me,be/X.locationSize,pe,Q,be*ye,be/X.locationSize*me*ye,Ae)}}else if(G!==void 0){let Q=G[ee];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(X.location,Q);break;case 3:i.vertexAttrib3fv(X.location,Q);break;case 4:i.vertexAttrib4fv(X.location,Q);break;default:i.vertexAttrib1fv(X.location,Q)}}}}M()}function E(){N();for(let P in n){let k=n[P];for(let F in k){let C=k[F];for(let H in C){let W=C[H];for(let G in W)u(W[G].object),delete W[G];delete C[H]}}delete n[P]}}function T(P){if(n[P.id]===void 0)return;let k=n[P.id];for(let F in k){let C=k[F];for(let H in C){let W=C[H];for(let G in W)u(W[G].object),delete W[G];delete C[H]}}delete n[P.id]}function b(P){for(let k in n){let F=n[k];for(let C in F){let H=F[C];if(H[P.id]===void 0)continue;let W=H[P.id];for(let G in W)u(W[G].object),delete W[G];delete H[P.id]}}}function w(P){for(let k in n){let F=n[k],C=P.isInstancedMesh===!0?P.id:0,H=F[C];if(H!==void 0){for(let W in H){let G=H[W];for(let ee in G)u(G[ee].object),delete G[ee];delete H[W]}delete F[C],Object.keys(F).length===0&&delete n[k]}}}function N(){A(),o=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Nb(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Db(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==fn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let w=b===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==$t&&b!==nn&&!w&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Se("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:T}}function Fb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ln,a=new Ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let M=r?0:n,S=M*4,v=p.clippingState||null;c.value=v,v=u(g,h,S,f);for(let E=0;E!==S;++E)v[E]=t[E];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=f;S!==_;++S,v+=4)o.copy(d[S]).applyMatrix4(M,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Gr=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new wr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zi(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:Wi});r.uniforms.tEquirect.value=t;let o=new Ue(s,r),a=t.minFilter;return t.minFilter===dn&&(t.minFilter=vt),new Fs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Cd=256,Ob=3,Ub=20,Jd=256,Qd=16,Bb=3,zb=new O,Hb=new we,Ha=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new Ue(new zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=zb}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Hb));let m=new Fs(n,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=g,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Id(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cd,vl(e))}_fromTexture(e,t){e.mapping===Yi||e.mapping===Bs?this._setSize(e.image.length===0?Cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pd(e,!1,!1),n=Math.log2(e)-Ob;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Yi||e.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Id()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gb(),this._integrationMaterial=Vb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Bb)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Jd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Pd(i,e,t){return new Gr(i,{minFilter:dn,generateMipmaps:e,type:Mn,colorSpace:Vt,depthBuffer:t})}function Vr(i,e,t){return new An({name:i,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:Xt,blending:Wi,depthTest:!1,depthWrite:!1})}function Gb(){return Vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jd}u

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
	`)}function Vb(){return Vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qd}},`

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
	`)}function Wb(){return Vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ub}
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
	`)}function kd(){return Vr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Id(){return Vr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Jo||f===Qo)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new Gr(g.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",l),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Jo||f===Qo,_=f===Yi||f===Bs;if(g||_){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new Ha(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return g&&M&&M.height>0||_&&M&&c(M)?(n===null&&(n=new Ha(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===Jo?h.mapping=Yi:f===Qo&&(h.mapping=Bs),h}function c(h){let f=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Yb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ii("WebGLRenderer: "+n+" extension not supported."),s}}}function qb(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function d(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let M=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?yr:_r,v=new S(Math.ceil(M/3)*6,1),E=v.array;if(_!==null){let b=_.array;p=_.version;for(let w=0,N=0;w<M;w+=3){let A=b[w+0],P=b[w+1],k=b[w+2];E[N++]=A,E[N++]=P,E[N++]=P,E[N++]=k,E[N++]=k,E[N++]=A}}else{p=m.version;for(let b=0,w=0;b<M;b+=3){let N=b+0,A=b+1,P=b+2;E[w++]=N,E[w++]=A,E[w++]=A,E[w++]=P,E[w++]=P,E[w++]=N}}v.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,v)}function h(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function Kb(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*o),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Zb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $b(i,e,t){let n=new WeakMap,s=new Je;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let N=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=a.attributes.position.count*S,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*E*4*d),b=new gr(T,v,E,d);b.type=nn,b.needsUpdate=!0;let w=S*4;for(let A=0;A<d;A++){let P=m[A],k=p[A],F=M[A],C=v*E*4*A;for(let H=0;H<P.count;H++){let W=H*w;f===!0&&(s.fromBufferAttribute(P,H),T[C+W+0]=s.x,T[C+W+1]=s.y,T[C+W+2]=s.z,T[C+W+3]=0),g===!0&&(s.fromBufferAttribute(k,H),T[C+W+4]=s.x,T[C+W+5]=s.y,T[C+W+6]=s.z,T[C+W+7]=0),_===!0&&(s.fromBufferAttribute(F,H),T[C+W+8]=s.x,T[C+W+9]=s.y,T[C+W+10]=s.z,T[C+W+11]=F.itemSize===4?s.w:1)}}h={count:d,texture:b,size:new Oe(v,E)},n.set(a,h),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function jb(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Jb={[el]:"LINEAR_TONE_MAPPING",[tl]:"REINHARD_TONE_MAPPING",[nl]:"CINEON_TONE_MAPPING",[il]:"ACES_FILMIC_TONE_MAPPING",[rl]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[sl]:"CUSTOM_TONE_MAPPING"};function Qb(i,e,t,n,s,r){let o=new en(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new yt;u.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ot([0,2,0,0,2,0],2));let d=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ue(u,d),f=new Pn(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,M=null,S=[],v=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),c!==null&&c.setSize(E,T);for(let b=0;b<S.length;b++){let w=S[b];w.setSize&&w.setSize(E,T)}},this.setEffects=function(E){S=E,v=S.length>0&&S[0].isRenderPass===!0;let T=o.width,b=o.height;S.length>0&&a===null&&(a=new en(T,b,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),c=new en(T,b,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&S.some(N=>N.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new Zn(T,b),r===!0&&(l.format=ni,l.type=Ki)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let N=0;N<S.length;N++){let A=S[N];A.setSize&&A.setSize(T,b),w&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(l)}},this.begin=function(E,T){if(m||E.toneMapping===Ln&&S.length===0)return!1;if(M=T,T!==null){let b=T.width,w=T.height;(o.width!==b||o.height!==w)&&this.setSize(b,w)}return v===!1&&E.setRenderTarget(o),p=E.toneMapping,E.toneMapping=Ln,!0},this.hasRenderPass=function(){return v},this.end=function(E,T){E.toneMapping=p,m=!0;let b=o,w=a;for(let N=0;N<S.length;N++){let A=S[N];A.enabled!==!1&&(A.render(E,w,b,T),A.needsSwap!==!1&&(b=w,w=w===a?c:a))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,d.defines={},Ge.getTransfer(g)===Qe&&(d.defines.SRGB_TRANSFER="");let N=Jb[_];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,E.setRenderTarget(M),E.render(h,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var ef=new kt,tf=new Zn(1,1),nf=new Sr(1),sf=new gr,rf=new Do,of=new wr,Ld=[],Nd=[],Dd=new Float32Array(16),Fd=new Float32Array(9),Od=new Float32Array(4);function Ws(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ld[s];if(r===void 0&&(r=new Float32Array(s),Ld[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function St(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ga(i,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function e1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function t1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function s1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;Od.set(n),i.uniformMatrix2fv(this.addr,!1,Od),Et(t,n)}}function r1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;Fd.set(n),i.uniformMatrix3fv(this.addr,!1,Fd),Et(t,n)}}function o1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(St(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(St(t,n))return;Dd.set(n),i.uniformMatrix4fv(this.addr,!1,Dd),Et(t,n)}}function a1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function c1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function h1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function f1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function Va(i){return i.version===0&&(i.compareFunction=_l,i.needsUpdate=!0),i}function m1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Va(tf):r=ef,t.setTexture2D(e||r,s)}function g1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rf,s)}function b1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Va(nf):r=of,t.setTextureCube(e||r,s)}function _1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sf,s)}function y1(i){switch(i){case 5126:return e1;case 35664:return t1;case 35665:return n1;case 35666:return i1;case 35674:return s1;case 35675:return r1;case 35676:return o1;case 5124:case 35670:return a1;case 35667:case 35671:return c1;case 35668:case 35672:return l1;case 35669:case 35673:return u1;case 5125:return h1;case 36294:return d1;case 36295:return f1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return m1;case 35679:case 36299:case 36307:return g1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return _1}}function x1(i,e){i.uniform1fv(this.addr,e)}function M1(i,e){let t=Ws(e,this.size,2);i.uniform2fv(this.addr,t)}function v1(i,e){let t=Ws(e,this.size,3);i.uniform3fv(this.addr,t)}function w1(i,e){let t=Ws(e,this.size,4);i.uniform4fv(this.addr,t)}function S1(i,e){let t=Ws(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function E1(i,e){let t=Ws(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function T1(i,e){let t=Ws(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function A1(i,e){i.uniform1iv(this.addr,e)}function R1(i,e){i.uniform2iv(this.addr,e)}function C1(i,e){i.uniform3iv(this.addr,e)}function P1(i,e){i.uniform4iv(this.addr,e)}function k1(i,e){i.uniform1uiv(this.addr,e)}function I1(i,e){i.uniform2uiv(this.addr,e)}function L1(i,e){i.uniform3uiv(this.addr,e)}function N1(i,e){i.uniform4uiv(this.addr,e)}function D1(i,e,t){let n=this.cache,s=e.length,r=Ga(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Va(tf):o=ef;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function F1(i,e,t){let n=this.cache,s=e.length,r=Ga(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||rf,r[o])}function O1(i,e,t){let n=this.cache,s=e.length,r=Ga(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Va(nf):o=of;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function U1(i,e,t){let n=this.cache,s=e.length,r=Ga(t,s);St(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||sf,r[o])}function B1(i){switch(i){case 5126:return x1;case 35664:return M1;case 35665:return v1;case 35666:return w1;case 35674:return S1;case 35675:return E1;case 35676:return T1;case 5124:case 35670:return A1;case 35667:case 35671:return R1;case 35668:case 35672:return C1;case 35669:case 35673:return P1;case 5125:return k1;case 36294:return I1;case 36295:return L1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return F1;case 35680:case 36300:case 36308:case 36293:return O1;case 36289:case 36303:case 36311:case 36292:return U1}}var kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y1(t.type)}},Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=B1(t.type)}},Ll=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Cl=/(\w+)(\])?(\[|\.)?/g;function Ud(i,e){i.seq.push(e),i.map[e.id]=e}function z1(i,e,t){let n=i.name,s=n.length;for(Cl.lastIndex=0;;){let r=Cl.exec(n),o=Cl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ud(t,l===void 0?new kl(a,i,e):new Il(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Ll(a),Ud(t,d)),t=d}}}var Vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);z1(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Bd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var H1=37297,G1=0;function V1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var zd=new Ie;function W1(i){Ge._getMatrix(zd,Ge.workingColorSpace,i);let e=`mat3( ${zd.elements.map(t=>t.toFixed(4))} )`;switch(Ge.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return Se("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+V1(i.getShaderSource(e),a)}else return r}function X1(i,e){let t=W1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y1={[el]:"Linear",[tl]:"Reinhard",[nl]:"Cineon",[il]:"ACESFilmic",[rl]:"AgX",[ol]:"Neutral",[sl]:"Custom"};function q1(i,e){let t=Y1[e];return t===void 0?(Se("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var za=new O;function K1(){Ge.getLuminanceCoefficients(za);let i=za.x.toFixed(4),e=za.y.toFixed(4),t=za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function $1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function j1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Hr(i){return i!==""}function Gd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var J1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(J1,Q1)}function Q1(i,e){let t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nl(t)}var e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(i){return i.replace(e_,t_)}function t_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var n_={[kr]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function i_(i){return n_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var s_={[Bs]:"ENVMAP_MODE_REFRACTION"};function r_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":s_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var o_={[jo]:"ENVMAP_BLENDING_MULTIPLY",[ud]:"ENVMAP_BLENDING_MIX",[hd]:"ENVMAP_BLENDING_ADD"};function a_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":o_[i.combine]||"ENVMAP_BLENDING_NONE"}function c_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=i_(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=r_(t),d=a_(t),h=Z1(t),f=$1(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Hr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Hr).join(`
`),m.length>0&&(m+=`
`)):(_=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),m=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?He.tonemapping_pars_fragment:"",t.toneMapping!==Ln?q1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,X1("linearToOutputTexel",t.outputColorSpace),K1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),o=Nl(o),o=Gd(o,t),o=Vd(o,t),a=Nl(a),a=Gd(a,t),a=Vd(a,t),o=Wd(o),a=Wd(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+_+o,S=p+m+a,v=Bd(s,s.VERTEX_SHADER,M),E=Bd(s,s.FRAGMENT_SHADER,S);s.attachShader(g,v),s.attachShader(g,E),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(E)||"",C=P.trim(),H=k.trim(),W=F.trim(),G=!0,ee=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,E);else{let X=Hd(s,v,"vertex"),j=Hd(s,E,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+X+`
`+j)}else C!==""?Se("WebGLProgram: Program Info Log:",C):(H===""||W==="")&&(ee=!1);ee&&(A.diagnostics={runnable:G,programLog:C,vertexShader:{log:H,prefix:_},fragmentShader:{log:W,prefix:m}})}s.deleteShader(v),s.deleteShader(E),b=new Vs(s,g),w=j1(s,g)}let b;this.getUniforms=function(){return b===void 0&&T(this),b};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,H1)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=E,this}var l_=0,Dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fl(e),t.set(e,n)),n}},Fl=class{constructor(e){this.id=l_++,this.code=e,this.usedTimes=0}};function u_(i){return i===xi||i===Fr||i===Or}function h_(i,e,t,n,s,r){let o=new br,a=new Dl,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,w,N,A,P,k){let F=A.fog,C=P.geometry,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?A.environment:null,W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,G=e.get(b.envMap||H,W),ee=h[b.type],X=n.precision;b.precision!==null&&(X=n.getMaxPrecision(b.precision),X!==b.precision&&Se("WebGLProgram.getParameters:",b.precision,"not supported, using",X,"instead."));let j=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Q=j!==void 0?j.length:0,be=0;C.morphAttributes.position!==void 0&&(be=1),C.morphAttributes.normal!==void 0&&(be=2),C.morphAttributes.color!==void 0&&(be=3);let Ce,q,pe,ye;if(ee){let de=Fn[ee];Ce=de.vertexShader,q=de.fragmentShader}else{Ce=b.vertexShader,q=b.fragmentShader;let de=a.getVertexShaderStage(b),tt=a.getFragmentShaderStage(b);a.update(b,de,tt),pe=de.id,ye=tt.id}let Ae=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),Fe=P.isInstancedMesh===!0,mt=P.isBatchedMesh===!0,Pe=!!b.map,et=!!b.matcap,nt=!!G,Xe=nt&&G.isPMREMTexture===!0,It=!!b.aoMap,xt=!!b.lightMap,qt=!!b.bumpMap&&b.wireframe===!1,ut=!!b.normalMap,vn=!!b.displacementMap,Tt=!!b.emissiveMap,sn=!!b.metalnessMap,rn=!!b.roughnessMap,on=b.anisotropy>0,D=b.clearcoat>0,an=b.diffuseRoughness>0,ct=b.dispersion>0,lt=b.retroreflectivity>0,he=b.iridescence>0,Mt=b.sheen>0,Re=b.transmission>0,Le=on&&!!b.anisotropyMap,R=D&&!!b.clearcoatMap,y=D&&!!b.clearcoatNormalMap,B=D&&!!b.clearcoatRoughnessMap,te=an&&!!b.diffuseRoughnessMap,J=he&&!!b.iridescenceMap,se=he&&!!b.iridescenceThicknessMap,le=Mt&&!!b.sheenColorMap,K=Mt&&!!b.sheenRoughnessMap,Z=!!b.specularMap,oe=!!b.specularColorMap,I=!!b.specularIntensityMap,$=Re&&!!b.transmissionMap,Y=Re&&!!b.thicknessMap,ae=!!b.gradientMap,ie=!!b.alphaMap,re=b.alphaTest>0,Ee=!!b.alphaHash,ze=!!b.extensions,ne=Ln;b.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Te=Xe?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Be={shaderID:ee,shaderType:b.type,shaderName:b.name,vertexShader:Ce,fragmentShader:q,defines:b.defines,customVertexShaderID:pe,customFragmentShaderID:ye,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:X,batching:mt,batchingColor:mt&&P._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&P.instanceColor!==null,instancingMorph:Fe&&P.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:Ge.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Pe,matcap:et,envMap:nt,envMapMode:nt&&G.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Te.length-1:null,envMapSize:Xe?Te[0].width:null,aoMap:It,lightMap:xt,bumpMap:qt,normalMap:ut,displacementMap:vn,emissiveMap:Tt,normalMapObjectSpace:ut&&b.normalMapType===md,normalMapTangentSpace:ut&&b.normalMapType===Br,packedNormalMap:ut&&b.normalMapType===Br&&u_(b.normalMap.format),metalnessMap:sn,roughnessMap:rn,anisotropy:on,anisotropyMap:Le,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:B,diffuseRoughness:an,diffuseRoughnessMap:te,dispersion:ct,retroreflection:lt,iridescence:he,iridescenceMap:J,iridescenceThicknessMap:se,sheen:Mt,sheenColorMap:le,sheenRoughnessMap:K,specularMap:Z,specularColorMap:oe,specularIntensityMap:I,transmission:Re,transmissionMap:$,thicknessMap:Y,gradientMap:ae,opaque:b.transparent===!1&&b.blending===Us&&b.alphaToCoverage===!1,alphaMap:ie,alphaTest:re,alphaHash:Ee,combine:b.combine,mapUv:Pe&&f(b.map.channel),aoMapUv:It&&f(b.aoMap.channel),lightMapUv:xt&&f(b.lightMap.channel),bumpMapUv:qt&&f(b.bumpMap.channel),normalMapUv:ut&&f(b.normalMap.channel),displacementMapUv:vn&&f(b.displacementMap.channel),emissiveMapUv:Tt&&f(b.emissiveMap.channel),metalnessMapUv:sn&&f(b.metalnessMap.channel),roughnessMapUv:rn&&f(b.roughnessMap.channel),anisotropyMapUv:Le&&f(b.anisotropyMap.channel),clearcoatMapUv:R&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:le&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(b.sheenRoughnessMap.channel),specularMapUv:Z&&f(b.specularMap.channel),specularColorMapUv:oe&&f(b.specularColorMap.channel),specularIntensityMapUv:I&&f(b.specularIntensityMap.channel),transmissionMapUv:$&&f(b.transmissionMap.channel),thicknessMapUv:Y&&f(b.thicknessMap.channel),alphaMapUv:ie&&f(b.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ut||on),vertexNormals:!!C.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!C.attributes.uv&&(Pe||ie),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||C.attributes.normal===void 0&&ut===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:be,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(de=>de.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Pe&&b.map.isVideoTexture===!0&&Ge.getTransfer(b.map.colorSpace)===Qe,decodeVideoTextureEmissive:Tt&&b.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(b.emissiveMap.colorSpace)===Qe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===tn,flipSided:b.side===Xt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function _(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let N in b.defines)w.push(N),w.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(m(w,b),p(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function m(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function p(b,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),b.push(o.mask)}function M(b){let w=h[b.type],N;if(w){let A=Fn[w];N=Td.clone(A.uniforms)}else N=b.uniforms;return N}function S(b,w){let N=u.get(w);return N!==void 0?++N.usedTimes:(N=new c_(i,w,b,s),l.push(N),u.set(w,N)),N}function v(b){if(--b.usedTimes===0){let w=l.indexOf(b);l[w]=l[l.length-1],l.pop(),u.delete(b.cacheKey),b.destroy()}}function E(b){a.remove(b)}function T(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:l,dispose:T}}function d_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function qd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,_,m,p){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:g,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},i[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=g,M.materialVariant=o(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=p),e++,M}function c(h,f,g,_,m,p,M){M.reversedDepth===!0&&(m=-m);let S=a(h,f,g,_,m,p);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(h,f,g,_,m,p){let M=a(h,f,g,_,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||f_),n.length>1&&n.sort(f||Yd),s.length>1&&s.sort(f||Yd)}function d(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function p_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new qd,i.set(n,[o])):s>=r.length?(o=new qd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function m_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new we};break;case"SpotLight":t={position:new O,direction:new O,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function g_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var b_=0;function __(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function y_(i){let e=new m_,t=g_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new De,o=new De;function a(l){let u=0,d=0,h=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,S=0,v=0,E=0,T=0,b=0,w=0,N=0,A=0;l.sort(__);for(let k=0,F=l.length;k<F;k++){let C=l[k],H=C.color,W=C.intensity,G=C.distance,ee=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===xi?ee=C.shadow.map.texture:ee=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=H.r*W,d+=H.g*W,h+=H.b*W;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],W);A++}else if(C.isSunLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,Q=t.get(C);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=ee;let be=j.getViewportCount();for(let Ce=0;Ce<be;Ce++)n.sunShadowMatrix[_+Ce]=j.getMatrix(Ce),n.sunShadowCascade[_+Ce]=j._cascadeData[Ce];_+=be,g++}n.sun[f]=X,f++}else if(C.isDirectionalLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let j=C.shadow,Q=t.get(C);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=ee,n.directionalShadowMatrix[m]=C.shadow.matrix,E++}n.directional[m]=X,m++}else if(C.isSpotLight){let X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(H).multiplyScalar(W),X.distance=G,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[M]=X;let j=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,j.updateMatrices(C),C.castShadow&&N++),n.spotLightMatrix[M]=j.matrix,C.castShadow){let Q=t.get(C);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=ee,b++}M++}else if(C.isRectAreaLight){let X=e.get(C);X.color.copy(H).multiplyScalar(W),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=X,S++}else if(C.isPointLight){let X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let j=C.shadow,Q=t.get(C);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,Q.shadowCameraNear=j.camera.near,Q.shadowCameraFar=j.camera.far,n.pointShadow[p]=Q,n.pointShadowMap[p]=ee,n.pointShadowMatrix[p]=C.shadow.matrix,T++}n.point[p]=X,p++}else if(C.isHemisphereLight){let X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(W),X.groundColor.copy(C.groundColor).multiplyScalar(W),n.hemi[v]=X,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==M||P.rectAreaLength!==S||P.hemiLength!==v||P.numSunShadows!==g||P.numDirectionalShadows!==E||P.numPointShadows!==T||P.numSpotShadows!==b||P.numSpotMaps!==w||P.numLightProbes!==A)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=S,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=A,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=M,P.rectAreaLength=S,P.hemiLength=v,P.numSunShadows=g,P.numDirectionalShadows=E,P.numPointShadows=T,P.numSpotShadows=b,P.numSpotMaps=w,P.numLightProbes=A,n.version=b_++)}function c(l,u){let d=0,h=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let M=0,S=l.length;M<S;M++){let v=l[M];if(v.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(v.isSpotLight){let E=n.spot[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:n}}function Kd(i){let e=new y_(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):t.push(d)}function a(d){n.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function x_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Kd(i),e.set(s,[a])):r>=o.length?(a=new Kd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var M_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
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
}`,w_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],S_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Zd=new De,zr=new O,Pl=new O;function E_(i,e,t){let n=new gi,s=new Oe,r=new Oe,o=new Je,a=new zo,c=new Ho,l={},u=t.maxTextureSize,d={[In]:Xt,[Xt]:In,[tn]:tn},h=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:M_,fragmentShader:v_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new yt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ue(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let p=this.type;this.render=function(T,b,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Zc&&(Se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);let N=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Wi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=p!==this.type;F&&b.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(H=>H.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,H=T.length;C<H;C++){let W=T[C],G=W.shadow;if(G===void 0){Se("WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ee=G.getFrameExtents();s.multiply(ee),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,G.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=X,G.map===null||F===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Os){if(W.isPointLight){Se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new en(s.x,s.y,{format:xi,type:Mn,minFilter:vt,magFilter:vt,generateMipmaps:!1}),G.map.texture.name=W.name+".shadowMap",G.map.depthTexture=new Zn(s.x,s.y,nn),G.map.depthTexture.name=W.name+".shadowMapDepth",G.map.depthTexture.format=qn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pt,G.map.depthTexture.magFilter=pt}else W.isPointLight?(G.map=new Gr(s.x),G.map.depthTexture=new Sr(s.x,xn)):(G.map=new en(s.x,s.y),G.map.depthTexture=new Zn(s.x,s.y,xn)),G.map.depthTexture.name=W.name+".shadowMap",G.map.depthTexture.format=qn,this.type===kr?(G.map.depthTexture.compareFunction=X?bl:gl,G.map.depthTexture.minFilter=vt,G.map.depthTexture.magFilter=vt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=pt,G.map.depthTexture.magFilter=pt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();W.isPointLight!==!0&&G.updateMatrices(W,w);let Q=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let be=0;be<j;be++){let Ce=G.getCamera(be);if(W.isPointLight){let q=G.camera,pe=G.matrix,ye=W.distance||q.far;ye!==q.far&&(q.far=ye,q.updateProjectionMatrix()),zr.setFromMatrixPosition(W.matrixWorld),q.position.copy(zr),Pl.copy(q.position),Pl.add(w_[be]),q.up.copy(S_[be]),q.lookAt(Pl),q.updateMatrixWorld(),pe.makeTranslation(-zr.x,-zr.y,-zr.z),Zd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Zd,q.coordinateSystem,q.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,be),i.clear();else{be===0&&(i.setRenderTarget(G.map),i.clear());let q=G.getViewport(be);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),k.viewport(o)}n=G.getFrustum(be),v(b,w,Ce,W,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Os&&M(G,w),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(N,A,P)};function M(T,b){let w=e.update(_);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new en(s.x,s.y,{format:xi,type:Mn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,w,h,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,w,f,_,null)}function S(T,b,w,N){let A=null,P=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)A=P;else if(A=w.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let k=A.uuid,F=b.uuid,C=l[k];C===void 0&&(C={},l[k]=C);let H=C[F];H===void 0&&(H=A.clone(),C[F]=H,b.addEventListener("dispose",E)),A=H}if(A.visible=b.visible,A.wireframe=b.wireframe,N===Os?A.side=b.shadowSide!==null?b.shadowSide:b.side:A.side=b.shadowSide!==null?b.shadowSide:d[b.side],A.alphaMap=b.alphaMap,A.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,A.map=b.map,A.clipShadows=b.clipShadows,A.clippingPlanes=b.clippingPlanes,A.clipIntersection=b.clipIntersection,A.displacementMap=b.displacementMap,A.displacementScale=b.displacementScale,A.displacementBias=b.displacementBias,A.wireframeLinewidth=b.wireframeLinewidth,A.linewidth=b.linewidth,w.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let k=i.properties.get(A);k.light=w}return A}function v(T,b,w,N,A,P){if(T.visible===!1)return;if(T.layers.test(A)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Os)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let C=e.update(T),H=T.material;if(Array.isArray(H)){let W=C.groups;for(let G=0,ee=W.length;G<ee;G++){let X=W[G],j=H[X.materialIndex];if(j&&j.visible){let Q=S(T,j,N,P);T.onBeforeShadow(i,T,b,w,C,Q,X),i.renderBufferDirect(w,null,C,Q,T,X),T.onAfterShadow(i,T,b,w,C,Q,X)}}}else if(H.visible){let W=S(T,H,N,P);T.onBeforeShadow(i,T,b,w,C,W,null),i.renderBufferDirect(w,null,C,W,T,null),T.onAfterShadow(i,T,b,w,C,W,null)}}let F=T.children;for(let C=0,H=F.length;C<H;C++)v(F[C],b,w,N,A,P)}function E(T){T.target.removeEventListener("dispose",E);for(let w in l){let N=l[w],A=T.target.uuid;A in N&&(N[A].dispose(),delete N[A])}}}function T_(i,e){function t(){let I=!1,$=new Je,Y=null,ae=new Je(0,0,0,0);return{setMask:function(ie){Y!==ie&&!I&&(i.colorMask(ie,ie,ie,ie),Y=ie)},setLocked:function(ie){I=ie},setClear:function(ie,re,Ee,ze,ne){ne===!0&&(ie*=ze,re*=ze,Ee*=ze),$.set(ie,re,Ee,ze),ae.equals($)===!1&&(i.clearColor(ie,re,Ee,ze),ae.copy($))},reset:function(){I=!1,Y=null,ae.set(-1,0,0,0)}}}function n(){let I=!1,$=!1,Y=null,ae=null,ie=null;return{setReversed:function(re){if($!==re){let Ee=e.get("EXT_clip_control");re?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),$=re;let ze=ie;ie=null,this.setClear(ze)}},getReversed:function(){return $},setTest:function(re){re?me(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(re){Y!==re&&!I&&(i.depthMask(re),Y=re)},setFunc:function(re){if($&&(re=Sd[re]),ae!==re){switch(re){case To:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Ro:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=re}},setLocked:function(re){I=re},setClear:function(re){ie!==re&&(ie=re,$&&(re=1-re),i.clearDepth(re))},reset:function(){I=!1,Y=null,ae=null,ie=null,$=!1}}}function s(){let I=!1,$=null,Y=null,ae=null,ie=null,re=null,Ee=null,ze=null,ne=null;return{setTest:function(Te){I||(Te?me(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Te){$!==Te&&!I&&(i.stencilMask(Te),$=Te)},setFunc:function(Te,Be,de){(Y!==Te||ae!==Be||ie!==de)&&(i.stencilFunc(Te,Be,de),Y=Te,ae=Be,ie=de)},setOp:function(Te,Be,de){(re!==Te||Ee!==Be||ze!==de)&&(i.stencilOp(Te,Be,de),re=Te,Ee=Be,ze=de)},setLocked:function(Te){I=Te},setClear:function(Te){ne!==Te&&(i.clearStencil(Te),ne=Te)},reset:function(){I=!1,$=null,Y=null,ae=null,ie=null,re=null,Ee=null,ze=null,ne=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,S=null,v=null,E=null,T=null,b=null,w=new we(0,0,0),N=0,A=!1,P=null,k=null,F=null,C=null,H=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),G=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),G=ee>=2);let j=null,Q={},be=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),q=new Je().fromArray(be),pe=new Je().fromArray(Ce);function ye(I,$,Y,ae){let ie=new Uint8Array(4),re=i.createTexture();i.bindTexture(I,re),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<Y;Ee++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D($+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return re}let Ae={};Ae[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(gs),qt(!1),ut(Kc),me(i.CULL_FACE),It(Wi);function me(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Fe(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function mt(I,$){return h[I]!==$?(i.bindFramebuffer(I,$),h[I]=$,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=$),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Pe(I,$){let Y=g,ae=!1;if(I){Y=f.get($),Y===void 0&&(Y=[],f.set($,Y));let ie=I.textures;if(Y.length!==ie.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Ee=ie.length;re<Ee;re++)Y[re]=i.COLOR_ATTACHMENT0+re;Y.length=ie.length,ae=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ae=!0);ae&&i.drawBuffers(Y)}function et(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let nt={[Xi]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Kh]:i.FUNC_REVERSE_SUBTRACT};nt[Zh]=i.MIN,nt[$h]=i.MAX;let Xe={[jh]:i.ZERO,[Jh]:i.ONE,[Qh]:i.SRC_COLOR,[Jc]:i.SRC_ALPHA,[rd]:i.SRC_ALPHA_SATURATE,[id]:i.DST_COLOR,[td]:i.DST_ALPHA,[ed]:i.ONE_MINUS_SRC_COLOR,[Qc]:i.ONE_MINUS_SRC_ALPHA,[sd]:i.ONE_MINUS_DST_COLOR,[nd]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ad]:i.ONE_MINUS_CONSTANT_COLOR,[cd]:i.CONSTANT_ALPHA,[ld]:i.ONE_MINUS_CONSTANT_ALPHA};function It(I,$,Y,ae,ie,re,Ee,ze,ne,Te){if(I===Wi){m===!0&&(Fe(i.BLEND),m=!1);return}if(m===!1&&(me(i.BLEND),m=!0),I!==Yh){if(I!==p||Te!==A){if((M!==Xi||E!==Xi)&&(i.blendEquation(i.FUNC_ADD),M=Xi,E=Xi),Te)switch(I){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.ONE,i.ONE);break;case $c:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",I);break}else switch(I){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $c:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",I);break}S=null,v=null,T=null,b=null,w.set(0,0,0),N=0,p=I,A=Te}return}ie=ie||$,re=re||Y,Ee=Ee||ae,($!==M||ie!==E)&&(i.blendEquationSeparate(nt[$],nt[ie]),M=$,E=ie),(Y!==S||ae!==v||re!==T||Ee!==b)&&(i.blendFuncSeparate(Xe[Y],Xe[ae],Xe[re],Xe[Ee]),S=Y,v=ae,T=re,b=Ee),(ze.equals(w)===!1||ne!==N)&&(i.blendColor(ze.r,ze.g,ze.b,ne),w.copy(ze),N=ne),p=I,A=!1}function xt(I,$){I.side===tn?Fe(i.CULL_FACE):me(i.CULL_FACE);let Y=I.side===Xt;$&&(Y=!Y),qt(Y),I.blending===Us&&I.transparent===!1?It(Wi):It(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let ae=I.stencilWrite;a.setTest(ae),ae&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Tt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function ut(I){I!==Wh?(me(i.CULL_FACE),I!==k&&(I===Kc?i.cullFace(i.BACK):I===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),k=I}function vn(I){I!==F&&(G&&i.lineWidth(I),F=I)}function Tt(I,$,Y){I?(me(i.POLYGON_OFFSET_FILL),(C!==$||H!==Y)&&(C=$,H=Y,o.getReversed()&&($=-$,Y=-Y),i.polygonOffset($,Y))):Fe(i.POLYGON_OFFSET_FILL)}function sn(I){I?me(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function rn(I){I===void 0&&(I=i.TEXTURE0+W-1),j!==I&&(i.activeTexture(I),j=I)}function on(I,$,Y){Y===void 0&&(j===null?Y=i.TEXTURE0+W-1:Y=j);let ae=Q[Y];ae===void 0&&(ae={type:void 0,texture:void 0},Q[Y]=ae),(ae.type!==I||ae.texture!==$)&&(j!==Y&&(i.activeTexture(Y),j=Y),i.bindTexture(I,$||Ae[I]),ae.type=I,ae.texture=$)}function D(){let I=Q[j];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function an(){try{i.compressedTexImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function lt(){try{i.texSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function he(){try{i.texSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function Le(){try{i.texStorage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function R(){try{i.texStorage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function y(){try{i.texImage2D(...arguments)}catch(I){ke("WebGLState:",I)}}function B(){try{i.texImage3D(...arguments)}catch(I){ke("WebGLState:",I)}}function te(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function J(I,$){d[I]!==$&&(i.pixelStorei(I,$),d[I]=$)}function se(I){q.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),q.copy(I))}function le(I){pe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),pe.copy(I))}function K(I,$){let Y=l.get($);Y===void 0&&(Y=new WeakMap,l.set($,Y));let ae=Y.get(I);ae===void 0&&(ae=i.getUniformBlockIndex($,I.name),i.uniformBlockBinding($,ae,ae),Y.set(I,ae))}function Z(I,$,Y){let ie=l.get($).get(I);c[ie]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,Y),c[ie]=Y)}function oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},j=null,Q={},h={},c={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,S=null,v=null,E=null,T=null,b=null,w=new we(0,0,0),N=0,A=!1,P=null,k=null,F=null,C=null,H=null,q.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:Fe,bindFramebuffer:mt,drawBuffers:Pe,useProgram:et,setBlending:It,setMaterial:xt,setFlipSided:qt,setCullFace:ut,setLineWidth:vn,setPolygonOffset:Tt,setScissorTest:sn,activeTexture:rn,bindTexture:on,unbindTexture:D,compressedTexImage2D:an,compressedTexImage3D:ct,texImage2D:y,texImage3D:B,pixelStorei:J,getParameter:te,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:Le,texStorage3D:R,texSubImage2D:lt,texSubImage3D:he,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Re,scissor:se,viewport:le,reset:oe}}function A_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,y){return m?new OffscreenCanvas(R,y):ys("canvas")}function M(R,y,B){let te=1,J=Le(R);if((J.width>B||J.height>B)&&(te=B/Math.max(J.width,J.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let se=Math.floor(te*J.width),le=Math.floor(te*J.height);h===void 0&&(h=p(se,le));let K=y?p(se,le):h;return K.width=se,K.height=le,K.getContext("2d").drawImage(R,0,0,se,le),Se("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+se+"x"+le+")."),K}else return"data"in R&&Se("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function S(R){return R.generateMipmaps}function v(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,y,B,te,J,se=!1){if(R!==null){if(i[R]!==void 0)return i[R];Se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let le;te&&(le=e.get("EXT_texture_norm16"),le||Se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=y;if(y===i.RED&&(B===i.FLOAT&&(K=i.R32F),B===i.HALF_FLOAT&&(K=i.R16F),B===i.UNSIGNED_BYTE&&(K=i.R8),B===i.UNSIGNED_SHORT&&le&&(K=le.R16_EXT),B===i.SHORT&&le&&(K=le.R16_SNORM_EXT)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.R8UI),B===i.UNSIGNED_SHORT&&(K=i.R16UI),B===i.UNSIGNED_INT&&(K=i.R32UI),B===i.BYTE&&(K=i.R8I),B===i.SHORT&&(K=i.R16I),B===i.INT&&(K=i.R32I)),y===i.RG&&(B===i.FLOAT&&(K=i.RG32F),B===i.HALF_FLOAT&&(K=i.RG16F),B===i.UNSIGNED_BYTE&&(K=i.RG8),B===i.UNSIGNED_SHORT&&le&&(K=le.RG16_EXT),B===i.SHORT&&le&&(K=le.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RG8UI),B===i.UNSIGNED_SHORT&&(K=i.RG16UI),B===i.UNSIGNED_INT&&(K=i.RG32UI),B===i.BYTE&&(K=i.RG8I),B===i.SHORT&&(K=i.RG16I),B===i.INT&&(K=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGB8UI),B===i.UNSIGNED_SHORT&&(K=i.RGB16UI),B===i.UNSIGNED_INT&&(K=i.RGB32UI),B===i.BYTE&&(K=i.RGB8I),B===i.SHORT&&(K=i.RGB16I),B===i.INT&&(K=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),B===i.UNSIGNED_INT&&(K=i.RGBA32UI),B===i.BYTE&&(K=i.RGBA8I),B===i.SHORT&&(K=i.RGBA16I),B===i.INT&&(K=i.RGBA32I)),y===i.RGB&&(B===i.UNSIGNED_SHORT&&le&&(K=le.RGB16_EXT),B===i.SHORT&&le&&(K=le.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),y===i.RGBA){let Z=se?pr:Ge.getTransfer(J);B===i.FLOAT&&(K=i.RGBA32F),B===i.HALF_FLOAT&&(K=i.RGBA16F),B===i.UNSIGNED_BYTE&&(K=Z===Qe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&le&&(K=le.RGBA16_EXT),B===i.SHORT&&le&&(K=le.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function b(R,y){let B;return R?y===null||y===xn||y===Ki?B=i.DEPTH24_STENCIL8:y===nn?B=i.DEPTH32F_STENCIL8:y===Hs&&(B=i.DEPTH24_STENCIL8,Se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===xn||y===Ki?B=i.DEPTH_COMPONENT24:y===nn?B=i.DEPTH_COMPONENT32F:y===Hs&&(B=i.DEPTH_COMPONENT16),B}function w(R,y){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==pt&&R.minFilter!==vt?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function N(R){let y=new WeakRef(R);n.get(R).__ref=y,g.add(y),_.register(R,y,y)}function A(R){let y=n.get(R).__ref;y!==void 0&&(g.delete(y),_.unregister(y))}function P(R){F(R.target)}function k(R){C(R.target)}function F(R){R.removeEventListener("dispose",P),A(R),W(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function C(R){R.removeEventListener("dispose",k),A(R),ee(R)}function H(){for(let R of g){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?C(y):F(y))}g.clear(),d.clear()}function W(R){let y=n.get(R);if(y.__webglInit===void 0)return;let B=R.source,te=f.get(B);if(te){let J=te[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&G(R),Object.keys(te).length===0&&f.delete(B)}n.remove(R)}function G(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let B=R.source,te=f.get(B);delete te[y.__cacheKey],o.memory.textures--}function ee(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&F(B),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let se=0;se<y.__webglFramebuffer[J].length;se++)i.deleteFramebuffer(y.__webglFramebuffer[J][se]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let te=R.textures;for(let J=0,se=te.length;J<se;J++){let le=n.get(te[J]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(te[J])}n.remove(R)}let X=0;function j(){X=0}function Q(){return X}function be(R){X=R}function Ce(){let R=X;return R>=s.maxTextures&&Se("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function q(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function pe(R,y){let B=n.get(R);if(R.isVideoTexture&&Mt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let te=R.image;if(te===null)Se("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Se("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(B,R,y);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function ye(R,y){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){xt(B,R,y);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function Ae(R,y){let B=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){xt(B,R,y);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function me(R,y){let B=n.get(R);if(R.version>0&&B.__version!==R.version){qt(B,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}let Fe={[pi]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[bs]:i.MIRRORED_REPEAT},mt={[pt]:i.NEAREST,[ea]:i.NEAREST_MIPMAP_NEAREST,[qi]:i.NEAREST_MIPMAP_LINEAR,[vt]:i.LINEAR,[zs]:i.LINEAR_MIPMAP_NEAREST,[dn]:i.LINEAR_MIPMAP_LINEAR},Pe={[gd]:i.NEVER,[_l]:i.ALWAYS,[bd]:i.LESS,[gl]:i.LEQUAL,[_d]:i.EQUAL,[bl]:i.GEQUAL,[yd]:i.GREATER,[xd]:i.NOTEQUAL};function et(R,y){if(y.type===nn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===vt||y.magFilter===zs||y.magFilter===qi||y.magFilter===dn||y.minFilter===vt||y.minFilter===zs||y.minFilter===qi||y.minFilter===dn)&&Se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Fe[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Fe[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Fe[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,mt[y.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,mt[y.minFilter]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Pe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===pt||y.minFilter!==qi&&y.minFilter!==dn||y.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function nt(R,y){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",P),N(y));let te=y.source,J=f.get(te);J===void 0&&(J={},f.set(te,J));let se=q(y);if(se!==R.__cacheKey){J[se]===void 0&&(J[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),J[se].usedTimes++;let le=J[R.__cacheKey];le!==void 0&&(J[R.__cacheKey].usedTimes--,le.usedTimes===0&&G(y)),R.__cacheKey=se,R.__webglTexture=J[se].texture}return B}function Xe(R,y,B){return Math.floor(Math.floor(R/B)/y)}function It(R,y,B,te){let se=R.updateRanges;if(se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,B,te,y.data);else{se.sort((I,$)=>I.start-$.start);let le=0;for(let I=1;I<se.length;I++){let $=se[le],Y=se[I],ae=$.start+$.count,ie=Xe(Y.start,y.width,4),re=Xe($.start,y.width,4);Y.start<=ae+1&&ie===re&&Xe(Y.start+Y.count-1,y.width,4)===ie?$.count=Math.max($.count,Y.start+Y.count-$.start):(++le,se[le]=Y)}se.length=le+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let I=0,$=se.length;I<$;I++){let Y=se[I],ae=Math.floor(Y.start/4),ie=Math.ceil(Y.count/4),re=ae%y.width,Ee=Math.floor(ae/y.width),ze=ie,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(i.TEXTURE_2D,0,re,Ee,ze,ne,B,te,y.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function xt(R,y,B){let te=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(te=i.TEXTURE_3D);let J=nt(R,y),se=y.source;t.bindTexture(te,R.__webglTexture,i.TEXTURE0+B);let le=n.get(se);if(se.version!==le.__version||J===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ne=Ge.getPrimaries(Ge.workingColorSpace),Te=y.colorSpace===ii?null:Ge.getPrimaries(y.colorSpace),Be=y.colorSpace===ii||ne===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Z=M(y.image,!1,s.maxTextureSize);Z=Re(y,Z);let oe=r.convert(y.format,y.colorSpace),I=r.convert(y.type),$=T(y.internalFormat,oe,I,y.normalized,y.colorSpace,y.isVideoTexture);et(te,y);let Y,ae=y.mipmaps,ie=y.isVideoTexture!==!0,re=le.__version===void 0||J===!0,Ee=se.dataReady,ze=w(y,Z);if(y.isDepthTexture)$=b(y.format===ni,y.type),re&&(ie?t.texStorage2D(i.TEXTURE_2D,1,$,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,oe,I,null));else if(y.isDataTexture)if(ae.length>0){ie&&re&&t.texStorage2D(i.TEXTURE_2D,ze,$,ae[0].width,ae[0].height);for(let ne=0,Te=ae.length;ne<Te;ne++)Y=ae[ne],ie?Ee&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,oe,I,Y.data):t.texImage2D(i.TEXTURE_2D,ne,$,Y.width,Y.height,0,oe,I,Y.data);y.generateMipmaps=!1}else ie?(re&&t.texStorage2D(i.TEXTURE_2D,ze,$,Z.width,Z.height),Ee&&It(y,Z,oe,I)):t.texImage2D(i.TEXTURE_2D,0,$,Z.width,Z.height,0,oe,I,Z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ie&&re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,$,ae[0].width,ae[0].height,Z.depth);for(let ne=0,Te=ae.length;ne<Te;ne++)if(Y=ae[ne],y.format!==fn)if(oe!==null)if(ie){if(Ee)if(y.layerUpdates.size>0){let Be=Rl(Y.width,Y.height,y.format,y.type);for(let de of y.layerUpdates){let tt=Y.data.subarray(de*Be/Y.data.BYTES_PER_ELEMENT,(de+1)*Be/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,de,Y.width,Y.height,1,oe,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,Z.depth,oe,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,$,Y.width,Y.height,Z.depth,0,Y.data,0,0);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Y.width,Y.height,Z.depth,oe,I,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,$,Y.width,Y.height,Z.depth,0,oe,I,Y.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ie&&re&&t.texStorage2D(i.TEXTURE_2D,ze,$,ae[0].width,ae[0].height);for(let ne=0,Te=ae.length;ne<Te;ne++)Y=ae[ne],y.format!==fn?oe!==null?ie?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,oe,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,$,Y.width,Y.height,0,Y.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?Ee&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Y.width,Y.height,oe,I,Y.data):t.texImage2D(i.TEXTURE_2D,ne,$,Y.width,Y.height,0,oe,I,Y.data)}else if(y.isDataArrayTexture)if(ie){if(re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ze,$,Z.width,Z.height,Z.depth),Ee)if(y.layerUpdates.size>0){let ne=Rl(Z.width,Z.height,y.format,y.type);for(let Te of y.layerUpdates){let Be=Z.data.subarray(Te*ne/Z.data.BYTES_PER_ELEMENT,(Te+1)*ne/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,Z.width,Z.height,1,oe,I,Be)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,oe,I,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Z.width,Z.height,Z.depth,0,oe,I,Z.data);else if(y.isData3DTexture)ie?(re&&t.texStorage3D(i.TEXTURE_3D,ze,$,Z.width,Z.height,Z.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,oe,I,Z.data)):t.texImage3D(i.TEXTURE_3D,0,$,Z.width,Z.height,Z.depth,0,oe,I,Z.data);else if(y.isFramebufferTexture){if(re)if(ie)t.texStorage2D(i.TEXTURE_2D,ze,$,Z.width,Z.height);else{let ne=Z.width,Te=Z.height;for(let Be=0;Be<ze;Be++)t.texImage2D(i.TEXTURE_2D,Be,$,ne,Te,0,oe,I,null),ne>>=1,Te>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),Z.parentNode!==ne){ne.appendChild(Z),d.add(y),ne.onpaint=Te=>{let Be=Te.changedElements;for(let de of d)Be.includes(de.image)&&(de.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{let Be=i.RGBA,de=i.RGBA,tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Be,de,tt,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ie&&re){let ne=Le(ae[0]);t.texStorage2D(i.TEXTURE_2D,ze,$,ne.width,ne.height)}for(let ne=0,Te=ae.length;ne<Te;ne++)Y=ae[ne],ie?Ee&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,oe,I,Y):t.texImage2D(i.TEXTURE_2D,ne,$,oe,I,Y);y.generateMipmaps=!1}else if(ie){if(re){let ne=Le(Z);t.texStorage2D(i.TEXTURE_2D,ze,$,ne.width,ne.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,I,Z)}else t.texImage2D(i.TEXTURE_2D,0,$,oe,I,Z);S(y)&&y.mipmapsAutoUpdate===!0&&v(te),le.__version=se.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function qt(R,y,B){if(y.image.length!==6)return;let te=nt(R,y),J=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+B);let se=n.get(J);if(J.version!==se.__version||te===!0){t.activeTexture(i.TEXTURE0+B);let le=Ge.getPrimaries(Ge.workingColorSpace),K=y.colorSpace===ii?null:Ge.getPrimaries(y.colorSpace),Z=y.colorSpace===ii||le===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let oe=y.isCompressedTexture||y.image[0].isCompressedTexture,I=y.image[0]&&y.image[0].isDataTexture,$=[];for(let de=0;de<6;de++)!oe&&!I?$[de]=M(y.image[de],!0,s.maxCubemapSize):$[de]=I?y.image[de].image:y.image[de],$[de]=Re(y,$[de]);let Y=$[0],ae=r.convert(y.format,y.colorSpace),ie=r.convert(y.type),re=T(y.internalFormat,ae,ie,y.normalized,y.colorSpace),Ee=y.isVideoTexture!==!0,ze=se.__version===void 0||te===!0,ne=J.dataReady,Te=w(y,Y);et(i.TEXTURE_CUBE_MAP,y);let Be;if(y.isDepthTexture){if(re=b(y.format===ni,y.type),ze)if(Ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,re,Y.width,Y.height);else for(let de=0;de<6;de++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,Y.width,Y.height,0,ae,ie,null)}else if(oe){Ee&&ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,re,Y.width,Y.height);for(let de=0;de<6;de++){Be=$[de].mipmaps;for(let tt=0;tt<Be.length;tt++){let At=Be[tt];y.format!==fn?ae!==null?Ee?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,tt,0,0,At.width,At.height,ae,At.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,tt,re,At.width,At.height,0,At.data):Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,tt,0,0,At.width,At.height,ae,ie,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,tt,re,At.width,At.height,0,ae,ie,At.data)}}}else{if(Be=y.mipmaps,Ee&&ze){Be.length>0&&Te++;let de=Le($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,re,de.width,de.height)}for(let de=0;de<6;de++)if(I){Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,$[de].width,$[de].height,ae,ie,$[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,$[de].width,$[de].height,0,ae,ie,$[de].data);for(let tt=0;tt<Be.length;tt++){let ri=Be[tt].image[de].image;Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,tt+1,0,0,ri.width,ri.height,ae,ie,ri.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,tt+1,re,ri.width,ri.height,0,ae,ie,ri.data)}}else{Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ae,ie,$[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,re,ae,ie,$[de]);for(let tt=0;tt<Be.length;tt++){let At=Be[tt];Ee?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,tt+1,0,0,ae,ie,At.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,tt+1,re,ae,ie,At.image[de])}}}S(y)&&y.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),se.__version=J.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ut(R,y,B,te,J,se){let le=r.convert(B.format,B.colorSpace),K=r.convert(B.type),Z=T(B.internalFormat,le,K,B.normalized,B.colorSpace),oe=n.get(y),I=n.get(B);if(I.__renderTarget=y,!oe.__hasExternalTextures){let $=Math.max(1,y.width>>se),Y=Math.max(1,y.height>>se);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,se,Z,$,Y,y.depth,0,le,K,null):t.texImage2D(J,se,Z,$,Y,0,le,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),he(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,J,I.__webglTexture,0,lt(y)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,J,I.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function vn(R,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let te=y.depthTexture,J=te&&te.isDepthTexture?te.type:null,se=b(y.stencilBuffer,J),le=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;he(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(y),se,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(y),se,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,se,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,R)}else{let te=y.textures;for(let J=0;J<te.length;J++){let se=te[J],le=r.convert(se.format,se.colorSpace),K=r.convert(se.type),Z=T(se.internalFormat,le,K,se.normalized,se.colorSpace);he(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(y),Z,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(y),Z,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Z,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(R,y,B){let te=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(y.depthTexture);J.__renderTarget=y;let se=te?y.depthTexture.image[0]:y.depthTexture.image;(!J.__webglTexture||se.width!==y.width||se.height!==y.height)&&(se.width=y.width,se.height=y.height,y.depthTexture.needsUpdate=!0),te?me(y.depthTexture,0):pe(y.depthTexture,0);let le=J.__webglTexture,K=lt(y),Z=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,oe=y.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===qn)he(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Z,le,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Z,le,0);else if(y.depthTexture.format===ni)he(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Z,le,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Z,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function sn(R){let y=n.get(R),B=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),te){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,te.removeEventListener("dispose",J)};te.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=te}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(B)for(let te=0;te<6;te++)Tt(y.__webglFramebuffer[te],R,te);else R.texture.mipmaps.length>0?Tt(y.__webglFramebuffer[0],R,0):Tt(y.__webglFramebuffer,R,0);else if(B){y.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[te]),y.__webglDepthbuffer[te]===void 0)y.__webglDepthbuffer[te]=i.createRenderbuffer(),vn(y.__webglDepthbuffer[te],R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=y.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,se)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),vn(y.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(R,y,B){let te=n.get(R);y!==void 0&&ut(te.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&sn(R)}function on(R){let y=R.texture,B=n.get(R),te=n.get(y);R.addEventListener("dispose",k),N(R);let J=R.textures,se=R.isWebGLCubeRenderTarget===!0,le=J.length>1;if(le||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=y.version,o.memory.textures++),se){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(y.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let Z=0;Z<y.mipmaps.length;Z++)B.__webglFramebuffer[K][Z]=i.createFramebuffer()}else B.__webglFramebuffer[K]=i.createFramebuffer()}else{if(y.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<y.mipmaps.length;K++)B.__webglFramebuffer[K]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(le)for(let K=0,Z=J.length;K<Z;K++){let oe=n.get(J[K]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&he(R)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<J.length;K++){let Z=J[K];B.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[K]);let oe=r.convert(Z.format,Z.colorSpace),I=r.convert(Z.type),$=T(Z.internalFormat,oe,I,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),Y=lt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,$,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,B.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),vn(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),et(i.TEXTURE_CUBE_MAP,y);for(let K=0;K<6;K++)if(y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)ut(B.__webglFramebuffer[K][Z],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else ut(B.__webglFramebuffer[K],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(y)?v(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(le){for(let K=0,Z=J.length;K<Z;K++){let oe=J[K],I=n.get(oe),$=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,I.__webglTexture),et($,oe),ut(B.__webglFramebuffer,R,oe,i.COLOR_ATTACHMENT0+K,$,0),S(oe)&&v($)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),et(K,y),y.mipmaps.length>0)for(let Z=0;Z<y.mipmaps.length;Z++)ut(B.__webglFramebuffer[Z],R,y,i.COLOR_ATTACHMENT0,K,Z);else ut(B.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,K,0);S(y)?v(K):y.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&sn(R)}function D(R){let y=R.textures;for(let B=0,te=y.length;B<te;B++){let J=y[B];if(S(J)&&J.mipmapsAutoUpdate===!0){let se=E(R),le=n.get(J).__webglTexture;t.bindTexture(se,le),v(se),t.unbindTexture()}}}let an=[];function ct(R){if(R.samples>0){if(he(R)===!1){let y=R.textures,B=R.width,te=R.height,J=i.COLOR_BUFFER_BIT,se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=n.get(R),K=y.length>1;if(K)for(let oe=0;oe<y.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let oe=0;oe<y.length;oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);let I=n.get(y[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,B,te,0,0,B,te,J,i.NEAREST),c===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+oe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&an.push(se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let oe=0;oe<y.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,le.__webglColorRenderbuffer[oe]);let I=n.get(y[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function lt(R){return Math.min(s.maxSamples,R.samples)}function he(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Mt(R){let y=o.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function Re(R,y){let B=R.colorSpace,te=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Vt&&B!==ii&&(Ge.getTransfer(B)===Qe?(te!==fn||J!==$t)&&Se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",B)),y}function Le(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Ce,this.resetTextureUnits=j,this.getTextureUnits=Q,this.setTextureUnits=be,this.setTexture2D=pe,this.setTexture2DArray=ye,this.setTexture3D=Ae,this.setTextureCube=me,this.rebindTextures=rn,this.setupRenderTarget=on,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=sn,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=he,this.dispose=H}function R_(i,e){function t(n,s=ii){let r,o=Ge.getTransfer(s);if(n===$t)return i.UNSIGNED_BYTE;if(n===na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ul)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cl)return i.BYTE;if(n===ll)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===ta)return i.INT;if(n===xn)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===dl)return i.ALPHA;if(n===fl)return i.RGB;if(n===fn)return i.RGBA;if(n===qn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===sa)return i.RED;if(n===ra)return i.RED_INTEGER;if(n===xi)return i.RG;if(n===oa)return i.RG_INTEGER;if(n===aa)return i.RGBA_INTEGER;if(n===Ir||n===Lr||n===Nr||n===Dr)if(o===Qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ca||n===la||n===ua||n===ha)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===da||n===fa||n===pa||n===ma||n===ga||n===Fr||n===ba)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===da||n===fa)return o===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pa)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ma)return r.COMPRESSED_R11_EAC;if(n===ga)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===ba)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_a||n===ya||n===xa||n===Ma||n===va||n===wa||n===Sa||n===Ea||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===ka)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_a)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xa)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ma)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===va)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wa)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ea)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ta)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Aa)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ra)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ca)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pa)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ka)return o===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ia||n===La||n===Na)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ia)return o===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Da||n===Fa||n===Or||n===Oa)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var C_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,P_=`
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

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Er(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new An({vertexShader:C_,fragmentShader:P_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new Is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ul=class extends En{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Ol,p={},M=t.getContextAttributes(),S=null,v=null,E=[],T=[],b=new Oe,w=null,N=null,A=new _t;A.viewport=new Je;let P=new _t;P.viewport=new Je;let k=[A,P],F=new Zo,C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let pe=E[q];return pe===void 0&&(pe=new vs,E[q]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(q){let pe=E[q];return pe===void 0&&(pe=new vs,E[q]=pe),pe.getGripSpace()},this.getHand=function(q){let pe=E[q];return pe===void 0&&(pe=new vs,E[q]=pe),pe.getHandSpace()};function W(q){let pe=T.indexOf(q.inputSource);if(pe===-1)return;let ye=E[pe];ye!==void 0&&(ye.update(q.inputSource,q.frame,l||o),ye.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ee);for(let q=0;q<E.length;q++){let pe=T[q];pe!==null&&(T[q]=null,E[q].disconnect(pe))}C=null,H=null,m.reset();for(let q in p)delete p[q];if(e.setRenderTarget(S),f=null,h=null,d=null,s=null,v=null,Ce.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),N!==null){let q=N.camera;q.fov=N.fov,q.zoom=N.zoom,q.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ae=null,me=null;M.depth&&(me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=M.stencil?ni:qn,Ae=M.stencil?Ki:xn);let Fe={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Fe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new en(h.textureWidth,h.textureHeight,{format:fn,type:$t,depthTexture:new Zn(h.textureWidth,h.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ye={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new en(f.framebufferWidth,f.framebufferHeight,{format:fn,type:$t,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(q){for(let pe=0;pe<q.removed.length;pe++){let ye=q.removed[pe],Ae=T.indexOf(ye);Ae>=0&&(T[Ae]=null,E[Ae].disconnect(ye))}for(let pe=0;pe<q.added.length;pe++){let ye=q.added[pe],Ae=T.indexOf(ye);if(Ae===-1){for(let Fe=0;Fe<E.length;Fe++)if(Fe>=T.length){T.push(ye),Ae=Fe;break}else if(T[Fe]===null){T[Fe]=ye,Ae=Fe;break}if(Ae===-1)break}let me=E[Ae];me&&me.connect(ye)}}function X(q,pe){pe===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(pe.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let pe=q.near,ye=q.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),F.near=P.near=A.near=pe,F.far=P.far=A.far=ye,(C!==F.near||H!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),C=F.near,H=F.far),F.layers.mask=q.layers.mask|6,A.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let Ae=q.parent,me=F.cameras;X(F,Ae);for(let Fe=0;Fe<me.length;Fe++)X(me[Fe],Ae);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),N===null&&q.isPerspectiveCamera&&(N={camera:q,fov:q.fov,zoom:q.zoom}),j(q,F,Ae)};function j(q,pe,ye){ye===null?q.matrix.copy(pe.matrixWorld):(q.matrix.copy(ye.matrixWorld),q.matrix.invert(),q.matrix.multiply(pe.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(pe.projectionMatrix),q.projectionMatrixInverse.copy(pe.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Di*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(q){return p[q]};let Q=null;function be(q,pe){if(u=pe.getViewerPose(l||o),g=pe,u!==null){let ye=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Ae=!1;ye.length!==F.cameras.length&&(F.cameras.length=0,Ae=!0);for(let Pe=0;Pe<ye.length;Pe++){let et=ye[Pe],nt=null;if(f!==null)nt=f.getViewport(et);else{let It=d.getViewSubImage(h,et);nt=It.viewport,Pe===0&&(e.setRenderTargetTextures(v,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(v))}let Xe=k[Pe];Xe===void 0&&(Xe=new _t,Xe.layers.enable(Pe),Xe.viewport=new Je,k[Pe]=Xe),Xe.matrix.fromArray(et.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(et.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(nt.x,nt.y,nt.width,nt.height),Pe===0&&(F.matrix.copy(Xe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ae===!0&&F.cameras.push(Xe)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Pe=d.getDepthInformation(ye[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,s.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Pe=0;Pe<ye.length;Pe++){let et=ye[Pe].camera;if(et){let nt=p[et];nt||(nt=new Er,p[et]=nt);let Xe=d.getCameraImage(et);nt.sourceTexture=Xe}}}}for(let ye=0;ye<E.length;ye++){let Ae=T[ye],me=E[ye];Ae!==null&&me!==void 0&&me.update(Ae,pe,l||o)}Q&&Q(q,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),g=null}let Ce=new $d;Ce.setAnimationLoop(be),this.setAnimationLoop=function(q){Q=q},this.dispose=function(){}}},k_=new De,af=new Ie;af.set(-1,0,0,0,1,0,0,0,1);function I_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,El(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,S,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),S=M.envMap,v=M.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(k_.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(af),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L_(i,e,t,n){let s={},r={};function o(M,S){let v=S.program;n.uniformBlockBinding(M,v,s[M.id])}function a(M,S){let v=s[M.id];v===void 0&&(g(M),v=c(M),s[M.id]=v,M.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(M,E);let T=e.render.frame;r[M.id]!==T&&(l(M),r[M.id]=T)}function c(M){let S=i.createBuffer(),v=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(M){let S=s[M.id],v=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,b=v.length;T<b;T++){let w=v[T];if(Array.isArray(w))for(let N=0,A=w.length;N<A;N++)u(w[N],T,N,E);else u(w,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,S,v,E){if(h(M,S,v,E)===!0){let T=M.__offset,b=M.value;if(Array.isArray(b)){let w=0;for(let N=0;N<b.length;N++){let A=b[N],P=_(A,!0);d(A,M.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,M.__data)}}function d(M,S,v){typeof M=="number"||typeof M=="boolean"?S[v]=M:M.isMatrix3?(S[v]=M.elements[0],S[v+1]=M.elements[1],S[v+2]=M.elements[2],S[v+3]=0,S[v+4]=M.elements[3],S[v+5]=M.elements[4],S[v+6]=M.elements[5],S[v+7]=0,S[v+8]=M.elements[6],S[v+9]=M.elements[7],S[v+10]=M.elements[8],S[v+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-v),v):M.toArray(S,v)}function h(M,S,v,E){let T=M.value,b=S+"_"+v;if(Array.isArray(T)){E[b]===void 0&&(E[b]=[]);let w=E[b],N=!1;for(let A=0;A<T.length;A++)f(T[A],w,A)===!0&&(N=!0);return N}return f(T,E,b)}function f(M,S,v){if(S[v]===void 0)return typeof M=="number"||typeof M=="boolean"?S[v]=M:ArrayBuffer.isView(M)?S[v]=M.slice():S[v]=M.clone(),!0;{let E=S[v];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return S[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function g(M){let S=M.uniforms,v=0,E=16;for(let b=0,w=S.length;b<w;b++){let N=Array.isArray(S[b])?S[b]:[S[b]];for(let A=0,P=N.length;A<P;A++){let k=N[A],F=Array.isArray(k.value)?k.value:[k.value],C=Array.isArray(S[b])||Array.isArray(k.value),H=v;for(let G=0,ee=F.length;G<ee;G++){let X=F[G],j=_(X,C),Q=v%E,be=Q%j.boundary,Ce=Q+be;v+=be,Ce!==0&&E-Ce<j.storage&&(v+=E-Ce),G===0&&(H=v),v+=j.storage}let W=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new W((v-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let T=v%E;return T>0&&(v+=E-T),M.__size=v,M.__cache={},this}function _(M,S){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Se("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(M){let S=M.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var N_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;function D_(){return Dn===null&&(Dn=new Ts(N_,16,16,xi,Mn),Dn.name="DFG_LUT",Dn.minFilter=vt,Dn.magFilter=vt,Dn.wrapS=un,Dn.wrapT=un,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var $i=class{constructor(e={}){let{canvas:t=Md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=$t}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=f,m=new Set([aa,oa,ra]),p=new Set([$t,xn,Hs,Ki,na,ia]),M=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},E=null,T=null,b=[],w=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,k=null,F=null,C=null,H=null;this._outputColorSpace=ft;let W=0,G=0,ee=null,X=-1,j=null,Q=new Je,be=new Je,Ce=null,q=new we(0),pe=0,ye=t.width,Ae=t.height,me=1,Fe=null,mt=null,Pe=new Je(0,0,ye,Ae),et=new Je(0,0,ye,Ae),nt=!1,Xe=new gi,It=new Fo,xt=!1,qt=!1,ut=new De,vn=new O,Tt=new Je,sn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function on(){return ee===null?me:1}let D=n;function an(x,L){return t.getContext(x,L)}let ct,lt,he,Mt,Re,Le,R,y,B,te,J,se,le,K,Z,oe,I,$,Y,ae,ie,re,Ee;try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",de,!1),D===null){let L="webgl2";if(D=an(L,x),D===null)throw an(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ze()}catch(x){throw t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",de,!1),ke("WebGLRenderer: "+x.message),x}function ze(){ct=new Yb(D),ct.init(),ie=new R_(D,ct),lt=new Db(D,ct,e,ie),he=new T_(D,ct),lt.reversedDepthBuffer&&h&&he.buffers.depth.setReversed(!0),F=D.createFramebuffer(),C=D.createFramebuffer(),H=D.createFramebuffer(),Mt=new Zb(D),Re=new d_,Le=new A_(D,ct,he,Re,lt,ie,Mt),R=new Xb(A),y=new jm(D),re=new Lb(D,y),B=new qb(D,y,Mt,re),te=new jb(D,B,y,re,Mt),$=new $b(D,lt,Le),Z=new Fb(Re),J=new h_(A,R,ct,lt,re,Z),se=new I_(A,Re),le=new p_,K=new x_(ct),I=new Ib(A,R,he,te,g,c),oe=new E_(A,te,lt),Ee=new L_(D,Mt,lt,he),Y=new Nb(D,ct,Mt),ae=new Kb(D,ct,Mt),Mt.programs=J.programs,A.capabilities=lt,A.extensions=ct,A.properties=Re,A.renderLists=le,A.shadowMap=oe,A.state=he,A.info=Mt}_!==$t&&(N=new Qb(_,t.width,t.height,a,s,r));let ne=new Ul(A,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let x=ct.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=ct.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(x){x!==void 0&&(me=x,this.setSize(ye,Ae,!1))},this.getSize=function(x){return x.set(ye,Ae)},this.setSize=function(x,L,V=!0){if(ne.isPresenting){Se("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=x,Ae=L,t.width=Math.floor(x*me),t.height=Math.floor(L*me),V===!0&&(t.style.width=x+"px",t.style.height=L+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,x,L)},this.getDrawingBufferSize=function(x){return x.set(ye*me,Ae*me).floor()},this.setDrawingBufferSize=function(x,L,V){ye=x,Ae=L,me=V,t.width=Math.floor(x*V),t.height=Math.floor(L*V),this.setViewport(0,0,x,L)},this.setEffects=function(x){if(_===$t){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let L=0;L<x.length;L++)if(x[L].isOutputPass===!0){Se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(Q)},this.getViewport=function(x){return x.copy(Pe)},this.setViewport=function(x,L,V,U){x.isVector4?Pe.set(x.x,x.y,x.z,x.w):Pe.set(x,L,V,U),he.viewport(Q.copy(Pe).multiplyScalar(on()).round())},this.getScissor=function(x){return x.copy(et)},this.setScissor=function(x,L,V,U){x.isVector4?et.set(x.x,x.y,x.z,x.w):et.set(x,L,V,U),he.scissor(be.copy(et).multiplyScalar(on()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(x){he.setScissorTest(nt=x)},this.setOpaqueSort=function(x){Fe=x},this.setTransparentSort=function(x){mt=x},this.getClearColor=function(x){return x.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(x=!0,L=!0,V=!0){let U=0;if(x){let z=!1;if(ee!==null){let ue=ee.texture.format;z=m.has(ue)}if(z){let ue=ee.texture.type,_e=p.has(ue),ce=I.getClearColor(),ge=I.getClearAlpha(),ve=ce.r,Ne=ce.g,Ye=ce.b;_e?(M[0]=ve,M[1]=Ne,M[2]=Ye,M[3]=ge,D.clearBufferuiv(D.COLOR,0,M)):(S[0]=ve,S[1]=Ne,S[2]=Ye,S[3]=ge,D.clearBufferiv(D.COLOR,0,S))}else U|=D.COLOR_BUFFER_BIT}L&&(U|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(U|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&D.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),k=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",de,!1),I.dispose(),le.dispose(),K.dispose(),Le.dispose(),Re.dispose(),R.dispose(),te.dispose(),B.dispose(),re.dispose(),Ee.dispose(),J.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",Ku),ne.removeEventListener("sessionend",Zu),Ei.stop()};function Te(x){x.preventDefault(),mr("WebGLRenderer: Context Lost."),P=!0}function Be(){mr("WebGLRenderer: Context Restored."),P=!1;let x=Mt.autoReset,L=oe.enabled,V=oe.autoUpdate,U=oe.needsUpdate,z=oe.type;ze(),Mt.autoReset=x,oe.enabled=L,oe.autoUpdate=V,oe.needsUpdate=U,oe.type=z}function de(x){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function tt(x){let L=x.target;L.removeEventListener("dispose",tt),At(L)}function At(x){ri(x),Re.remove(x)}function ri(x){let L=Re.get(x).programs;L!==void 0&&(L.forEach(function(V){J.releaseProgram(V)}),x.isShaderMaterial&&J.releaseShaderCache(x))}this.renderBufferDirect=function(x,L,V,U,z,ue){L===null&&(L=sn);let _e=z.isMesh&&z.matrixWorld.determinantAffine()<0,ce=Op(x,L,V,U,z);he.setMaterial(U,_e);let ge=V.index,ve=1;if(U.wireframe===!0){if(ge=B.getWireframeAttribute(V),ge===void 0)return;ve=2}let Ne=V.drawRange,Ye=V.attributes.position,xe=Ne.start*ve,qe=(Ne.start+Ne.count)*ve;ue!==null&&(xe=Math.max(xe,ue.start*ve),qe=Math.min(qe,(ue.start+ue.count)*ve)),ge!==null?(xe=Math.max(xe,0),qe=Math.min(qe,ge.count)):Ye!=null&&(xe=Math.max(xe,0),qe=Math.min(qe,Ye.count));let gt=qe-xe;if(gt<0||gt===1/0)return;re.setup(z,U,ce,V,ge);let rt,it=Y;if(ge!==null&&(rt=y.get(ge),it=ae,it.setIndex(rt)),z.isMesh)U.wireframe===!0?(he.setLineWidth(U.wireframeLinewidth*on()),it.setMode(D.LINES)):it.setMode(D.TRIANGLES);else if(z.isLine){let Ft=U.linewidth;Ft===void 0&&(Ft=1),he.setLineWidth(Ft*on()),z.isLineSegments?it.setMode(D.LINES):z.isLineLoop?it.setMode(D.LINE_LOOP):it.setMode(D.LINE_STRIP)}else z.isPoints?it.setMode(D.POINTS):z.isSprite&&it.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))it.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ft=z._multiDrawStarts,Me=z._multiDrawCounts,Ht=z._multiDrawCount,je=ge?y.get(ge).bytesPerElement:1,Ti=Re.get(U).currentProgram.getUniforms();for(let Ot=0;Ot<Ht;Ot++)Ti.setValue(D,"_gl_DrawID",Ot),it.render(Ft[Ot]/je,Me[Ot])}else if(z.isInstancedMesh)it.renderInstances(xe,gt,z.count);else if(V.isInstancedBufferGeometry){let Ft=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Me=Math.min(V.instanceCount,Ft);it.renderInstances(xe,gt,Me)}else it.render(xe,gt)};function qu(x,L,V,U){k!==null&&x.isNodeMaterial&&k.setObject(U,x),xt===!0&&Z.setState(x,V,!1),x.transparent===!0&&x.side===tn&&x.forceSinglePass===!1?(x.side=Xt,x.needsUpdate=!0,tr(x,L,U),x.side=In,x.needsUpdate=!0,tr(x,L,U),x.side=tn):tr(x,L,U)}this.compile=function(x,L,V=null){V===null&&(V=x),k!==null&&k.renderStart(x,L,V),T=K.get(V),T.init(L),w.push(T),V.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),x!==V&&x.traverseVisible(function(z){z.isLight&&z.layers.test(L.layers)&&(T.pushLight(z),z.castShadow&&T.pushShadow(z))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),qt=this.localClippingEnabled,xt=Z.init(this.clippingPlanes,qt),xt===!0&&Z.setGlobalState(this.clippingPlanes,L),k!==null&&oe.render(T.state.shadowsArray,V,L);let U=new Set;return x.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ue=z.material;if(ue)if(Array.isArray(ue))for(let _e=0;_e<ue.length;_e++){let ce=ue[_e];qu(ce,V,L,z),U.add(ce)}else qu(ue,V,L,z),U.add(ue)}),T=w.pop(),k!==null&&k.renderEnd(),U},this.compileAsync=function(x,L,V=null){let U=this.compile(x,L,V);return new Promise(z=>{function ue(){if(U.forEach(function(_e){let ge=Re.get(_e).currentProgram;(ge===void 0||ge.isReady())&&U.delete(_e)}),U.size===0){z(x);return}setTimeout(ue,10)}ct.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let uc=null;function Dp(x){uc&&uc(x)}function Ku(){Ei.stop()}function Zu(){Ei.start()}let Ei=new $d;Ei.setAnimationLoop(Dp),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(x){uc=x,ne.setAnimationLoop(x),x===null?Ei.stop():Ei.start()},ne.addEventListener("sessionstart",Ku),ne.addEventListener("sessionend",Zu),this.render=function(x,L){if(L!==void 0&&L.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;k!==null&&k.renderStart(x,L);let V=ne.enabled===!0&&ne.isPresenting===!0,U=N!==null&&(ee===null||V)&&N.begin(A,ee);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(L),L=ne.getCamera()),x.isScene===!0&&x.onBeforeRender(A,x,L,ee),T=K.get(x,w.length),T.init(L),T.state.textureUnits=Le.getTextureUnits(),w.push(T),ut.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?It.setFromArrayCamera(L):Xe.setFromProjectionMatrix(ut,hn,L.reversedDepth),qt=this.localClippingEnabled,xt=Z.init(this.clippingPlanes,qt),E=le.get(x,b.length),E.init(),b.push(E),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let _e=A.xr.getDepthSensingMesh();_e!==null&&hc(_e,L,-1/0,A.sortObjects)}hc(x,L,0,A.sortObjects),E.finish(),k!==null&&k.updateLights(T.state.lightsArray),A.sortObjects===!0&&E.sort(Fe,mt),rn=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,rn&&I.addToRenderList(E,x),this.info.autoReset===!0&&this.info.reset(),xt===!0&&Z.beginShadows();let z=T.state.shadowsArray;if(oe.render(z,x,L),xt===!0&&Z.endShadows(),(U&&N.hasRenderPass())===!1){let _e=E.opaque,ce=E.transmissive;if(T.setupLights(),L.isArrayCamera){let ge=L.cameras;if(ce.length>0)for(let ve=0,Ne=ge.length;ve<Ne;ve++){let Ye=ge[ve];ju(_e,ce,x,Ye)}rn&&I.render(x);for(let ve=0,Ne=ge.length;ve<Ne;ve++){let Ye=ge[ve];$u(E,x,Ye,Ye.viewport)}}else ce.length>0&&ju(_e,ce,x,L),rn&&I.render(x),$u(E,x,L)}ee!==null&&G===0&&(Le.updateMultisampleRenderTarget(ee),Le.updateRenderTargetMipmap(ee)),U&&N.end(A),x.isScene===!0&&x.onAfterRender(A,x,L),re.resetDefaultState(),X=-1,j=null,w.pop(),w.length>0?(T=w[w.length-1],Le.setTextureUnits(T.state.textureUnits),xt===!0&&Z.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,b.pop(),b.length>0?E=b[b.length-1]:E=null,k!==null&&k.renderEnd()};function hc(x,L,V,U){if(x.visible===!1)return;if(x.layers.test(L.layers)){if(x.isGroup)V=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(L);else if(x.isLight)T.pushLight(x),x.castShadow&&T.pushShadow(x);else if(x.isSprite){let _e=L.isArrayCamera?It:Xe;if(!x.frustumCulled||x.intersectsFrustum(_e)){U&&Tt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(ut);let ce=te.update(x),ge=x.material;ge.visible&&E.push(x,ce,ge,V,Tt.z,null,L)}}else if(x.isMesh||x.isLine||x.isPoints){let _e=L.isArrayCamera?It:Xe;if(!x.frustumCulled||x.intersectsFrustum(_e)){let ce=te.update(x),ge=x.material;if(U&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Tt.copy(x.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Tt.copy(ce.boundingSphere.center)),Tt.applyMatrix4(x.matrixWorld).applyMatrix4(ut)),Array.isArray(ge)){let ve=ce.groups;for(let Ne=0,Ye=ve.length;Ne<Ye;Ne++){let xe=ve[Ne],qe=ge[xe.materialIndex];qe&&qe.visible&&E.push(x,ce,qe,V,Tt.z,xe,L)}}else ge.visible&&E.push(x,ce,ge,V,Tt.z,null,L)}}}let ue=x.children;for(let _e=0,ce=ue.length;_e<ce;_e++)hc(ue[_e],L,V,U)}function $u(x,L,V,U){let{opaque:z,transmissive:ue,transparent:_e}=x;T.setupLightsView(V),xt===!0&&Z.setGlobalState(A.clippingPlanes,V),U&&he.viewport(Q.copy(U)),z.length>0&&jr(z,L,V),ue.length>0&&jr(ue,L,V),_e.length>0&&jr(_e,L,V),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function ju(x,L,V,U){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[U.id]===void 0){let xe=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[U.id]=new en(1,1,{generateMipmaps:!0,type:xe?Mn:$t,minFilter:dn,samples:Math.max(4,lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}let ue=T.state.transmissionRenderTarget[U.id],_e=U.viewport||Q;ue.setSize(_e.z*A.transmissionResolutionScale,_e.w*A.transmissionResolutionScale);let ce=A.getRenderTarget(),ge=A.getActiveCubeFace(),ve=A.getActiveMipmapLevel();A.setRenderTarget(ue),A.getClearColor(q),pe=A.getClearAlpha(),pe<1&&A.setClearColor(16777215,.5),A.clear(),rn&&I.render(V);let Ne=A.toneMapping;A.toneMapping=Ln;let Ye=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),T.setupLightsView(U),xt===!0&&Z.setGlobalState(A.clippingPlanes,U),jr(x,V,U),Le.updateMultisampleRenderTarget(ue),Le.updateRenderTargetMipmap(ue),ct.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let qe=0,gt=L.length;qe<gt;qe++){let rt=L[qe],{object:it,geometry:Ft,material:Me,group:Ht}=rt;if(Me.side===tn&&it.layers.test(U.layers)){let je=Me.side;Me.side=Xt,Me.needsUpdate=!0,Ju(it,V,U,Ft,Me,Ht),Me.side=je,Me.needsUpdate=!0,xe=!0}}xe===!0&&(Le.updateMultisampleRenderTarget(ue),Le.updateRenderTargetMipmap(ue))}A.setRenderTarget(ce,ge,ve),A.setClearColor(q,pe),Ye!==void 0&&(U.viewport=Ye),A.toneMapping=Ne}function jr(x,L,V){let U=L.isScene===!0?L.overrideMaterial:null;for(let z=0,ue=x.length;z<ue;z++){let _e=x[z],{object:ce,geometry:ge,group:ve}=_e,Ne=_e.material;Ne.allowOverride===!0&&U!==null&&(Ne=U),ce.layers.test(V.layers)&&Ju(ce,L,V,ge,Ne,ve)}}function Ju(x,L,V,U,z,ue){k!==null&&z.isNodeMaterial&&k.setObject(x,z),x.onBeforeRender(A,L,V,U,z,ue),x.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),z.onBeforeRender(A,L,V,U,x,ue),z.transparent===!0&&z.side===tn&&z.forceSinglePass===!1?(z.side=Xt,z.needsUpdate=!0,A.renderBufferDirect(V,L,U,z,x,ue),z.side=In,z.needsUpdate=!0,A.renderBufferDirect(V,L,U,z,x,ue),z.side=tn):A.renderBufferDirect(V,L,U,z,x,ue),x.onAfterRender(A,L,V,U,z,ue)}function Qu(x){let L=0;for(let V of x)V.texture!==null&&L++;return L}function tr(x,L,V){L.isScene!==!0&&(L=sn);let U=Re.get(x),z=T.state.lights,ue=T.state.shadowsArray,_e=z.state.version,ce=J.getParameters(x,z.state,ue,L,V,T.state.lightProbeGridArray),ge=J.getProgramCacheKey(ce),ve=U.programs;U.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,U.fog=L.fog;let Ne=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;U.envMap=R.get(x.envMap||U.environment,Ne),U.envMapRotation=U.environment!==null&&x.envMap===null?L.environmentRotation:x.envMapRotation,ve===void 0&&(x.addEventListener("dispose",tt),ve=new Map,U.programs=ve,U.programVariants=new Map);let Ye=ve.get(ge);if(Ye!==void 0){if(U.currentProgram===Ye&&U.lightsStateVersion===_e)return th(x,ce),Ye}else ce.uniforms=J.getUniforms(x),k!==null&&x.isNodeMaterial&&k.build(x,V,ce),x.onBeforeCompile(ce,A),Ye=J.acquireProgram(ce,ge),ve.set(ge,Ye),U.uniforms=ce.uniforms;let xe=U.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(xe.clippingPlanes=Z.uniform),th(x,ce),U.needsLights=Bp(x),U.lightsStateVersion=_e,U.needsLights&&(xe.ambientLightColor.value=z.state.ambient,xe.lightProbe.value=z.state.probe,xe.sunLights.value=z.state.sun,xe.sunLightShadows.value=z.state.sunShadow,xe.directionalLights.value=z.state.directional,xe.directionalLightShadows.value=z.state.directionalShadow,xe.spotLights.value=z.state.spot,xe.spotLightShadows.value=z.state.spotShadow,xe.rectAreaLights.value=z.state.rectArea,xe.ltc_1.value=z.state.rectAreaLTC1,xe.ltc_2.value=z.state.rectAreaLTC2,xe.pointLights.value=z.state.point,xe.pointLightShadows.value=z.state.pointShadow,xe.hemisphereLights.value=z.state.hemi,xe.sunShadowMatrix.value=z.state.sunShadowMatrix,xe.sunShadowCascade.value=z.state.sunShadowCascade,xe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,xe.spotLightMatrix.value=z.state.spotLightMatrix,xe.spotLightMap.value=z.state.spotLightMap,xe.pointShadowMatrix.value=z.state.pointShadowMatrix),U.numLightProbeGrids=Qu(T.state.lightProbeGridArray),U.currentProgram=Ye,U.uniformsList=null,Ye}function Fp(x,L,V,U,z){let ue=Re.get(x),_e=ue.currentProgram.id+","+U+","+z,ce=ue.programVariants.get(_e);return ce===void 0?(ce=tr(x,L,V),ue.programVariants.set(_e,ce)):(ue.currentProgram=ce,ue.uniformsList=null,ue.outputColorSpace=U,ue.toneMapping=z),ce}function eh(x){if(x.uniformsList===null){let L=x.currentProgram.getUniforms();x.uniformsList=Vs.seqWithValue(L.seq,x.uniforms)}return x.uniformsList}function th(x,L){let V=Re.get(x);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function Op(x,L,V,U,z){L.isScene!==!0&&(L=sn),Le.resetTextureUnits();let ue=L.fog,_e=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?L.environment:null,ce=ee===null?A.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Ge.workingColorSpace,ge=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,ve=R.get(U.envMap||_e,ge),Ne=U.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ye=!!V.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),xe=!!V.morphAttributes.position,qe=!!V.morphAttributes.normal,gt=!!V.morphAttributes.color,rt=Ln;U.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(rt=A.toneMapping);let it=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ft=it!==void 0?it.length:0,Me=Re.get(U),Ht=T.state.lights;if(xt===!0&&(qt===!0||x!==j)){let ht=x===j&&U.id===X;Z.setState(U,x,ht)}let je=!1,Ti=!1;U.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Ht.state.version||z.isBatchedMesh&&Me.batching===!1||!z.isBatchedMesh&&Me.batching===!0||z.isBatchedMesh&&Me.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Me.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Me.instancing===!1||!z.isInstancedMesh&&Me.instancing===!0||z.isSkinnedMesh&&Me.skinning===!1||!z.isSkinnedMesh&&Me.skinning===!0||z.isInstancedMesh&&Me.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Me.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Me.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Me.instancingMorph===!1&&z.morphTexture!==null||Me.envMap!==ve||U.fog===!0&&Me.fog!==ue||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Z.numPlanes||Me.numIntersection!==Z.numIntersection)||Me.vertexAlphas!==Ne||Me.vertexTangents!==Ye||Me.morphTargets!==xe||Me.morphNormals!==qe||Me.morphColors!==gt||Me.morphTargetsCount!==Ft||Me.numLightProbeGrids!==Qu(T.state.lightProbeGridArray)?je=!0:(Me.outputColorSpace!==ce||Me.toneMapping!==rt)&&(Ti=!0):(je=!0,Me.__version=U.version);let Ot=Me.currentProgram;(je===!0||Ti===!0)&&(Ot=Ti===!0?Fp(U,L,z,ce,rt):tr(U,L,z),k&&U.isNodeMaterial&&k.onUpdateProgram(U,Ot,Me));let Jr=!1,oi=!1,Ai=!1,Ke=Ot.getUniforms(),Lt=Me.uniforms;if(he.useProgram(Ot.program)&&(Jr=!0,oi=!0,Ai=!0),U.id!==X&&(X=U.id,oi=!0),Jr||j!==x){he.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Ke.setValue(D,"projectionMatrix",x.projectionMatrix),Ke.setValue(D,"viewMatrix",x.matrixWorldInverse);let Rt=Ke.map.cameraPosition;Rt!==void 0&&Rt.setValue(D,vn.setFromMatrixPosition(x.matrixWorld)),lt.logarithmicDepthBuffer&&Ke.setValue(D,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Ke.setValue(D,"isOrthographic",x.isOrthographicCamera===!0),j!==x&&(j=x,oi=!0,Ai=!0)}if(Me.needsLights&&(Ht.state.sunShadowMap.length>0&&Ke.setValue(D,"sunShadowMap",Ht.state.sunShadowMap,Le),Ht.state.directionalShadowMap.length>0&&Ke.setValue(D,"directionalShadowMap",Ht.state.directionalShadowMap,Le),Ht.state.spotShadowMap.length>0&&Ke.setValue(D,"spotShadowMap",Ht.state.spotShadowMap,Le),Ht.state.pointShadowMap.length>0&&Ke.setValue(D,"pointShadowMap",Ht.state.pointShadowMap,Le)),z.isSkinnedMesh){Ke.setOptional(D,z,"bindMatrix"),Ke.setOptional(D,z,"bindMatrixInverse");let ht=z.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),Ke.setValue(D,"boneTexture",ht.boneTexture,Le))}z.isBatchedMesh&&(Ke.setOptional(D,z,"batchingTexture"),Ke.setValue(D,"batchingTexture",z._matricesTexture,Le),Ke.setOptional(D,z,"batchingIdTexture"),Ke.setValue(D,"batchingIdTexture",z._indirectTexture,Le),Ke.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Ke.setValue(D,"batchingColorTexture",z._colorsTexture,Le));let mn=V.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&$.update(z,V,Ot),(oi||Me.receiveShadow!==z.receiveShadow)&&(Me.receiveShadow=z.receiveShadow,Ke.setValue(D,"receiveShadow",z.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&L.environment!==null&&(Lt.envMapIntensity.value=L.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=D_()),oi){if(Ke.setValue(D,"toneMappingExposure",A.toneMappingExposure),Me.needsLights&&Up(Lt,Ai),ue&&U.fog===!0&&se.refreshFogUniforms(Lt,ue),se.refreshMaterialUniforms(Lt,U,me,Ae,T.state.transmissionRenderTarget[x.id]),Me.needsLights&&Me.numLightProbeGrids>0){let ht=v,Rt=0;for(let Bn of T.state.lightProbeGridArray)Bn.texture!==null&&(ht.textures[Rt]=Bn.texture,ht.min[Rt]=Bn.boundingBox.min,ht.max[Rt]=Bn.boundingBox.max,ht.resolution[Rt]=Bn.resolution,Rt++);for(let Bn in ht)ht[Bn].length=Rt;Lt.probesSH.value=ht.textures,Lt.probesMin.value=ht.min,Lt.probesMax.value=ht.max,Lt.probesResolution.value=ht.resolution}Vs.upload(D,eh(Me),Lt,Le)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Vs.upload(D,eh(Me),Lt,Le),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Ke.setValue(D,"center",z.center),Ke.setValue(D,"modelViewMatrix",z.modelViewMatrix),Ke.setValue(D,"normalMatrix",z.normalMatrix),Ke.setValue(D,"modelMatrix",z.matrixWorld),U.uniformsGroups!==void 0){let ht=U.uniformsGroups;for(let Rt=0,Bn=ht.length;Rt<Bn;Rt++){let ih=ht[Rt];Ee.update(ih,Ot),Ee.bind(ih,Ot)}}return Ot}function Up(x,L){x.ambientLightColor.needsUpdate=L,x.lightProbe.needsUpdate=L,x.sunLights.needsUpdate=L,x.sunLightShadows.needsUpdate=L,x.directionalLights.needsUpdate=L,x.directionalLightShadows.needsUpdate=L,x.pointLights.needsUpdate=L,x.pointLightShadows.needsUpdate=L,x.spotLights.needsUpdate=L,x.spotLightShadows.needsUpdate=L,x.rectAreaLights.needsUpdate=L,x.hemisphereLights.needsUpdate=L}function Bp(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(x,L,V){let U=Re.get(x);U.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Re.get(x.texture).__webglTexture=L,Re.get(x.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:V,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,L){let V=Re.get(x);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(x,L=0,V=0){ee=x,W=L,G=V;let U=null,z=!1,ue=!1;if(x){let ce=Re.get(x);if(ce.__useDefaultFramebuffer!==void 0){he.bindFramebuffer(D.FRAMEBUFFER,ce.__webglFramebuffer),Q.copy(x.viewport),be.copy(x.scissor),Ce=x.scissorTest,he.viewport(Q),he.scissor(be),he.setScissorTest(Ce),X=-1;return}else if(ce.__webglFramebuffer===void 0)Le.setupRenderTarget(x);else if(ce.__hasExternalTextures)Le.rebindTextures(x,Re.get(x.texture).__webglTexture,Re.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Ne=x.depthTexture;if(ce.__boundDepthTexture!==Ne){if(Ne!==null&&Re.has(Ne)&&(x.width!==Ne.image.width||x.height!==Ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(x)}}let ge=x.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ue=!0);let ve=Re.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(ve[L])?U=ve[L][V]:U=ve[L],z=!0):x.samples>0&&Le.useMultisampledRTT(x)===!1?U=Re.get(x).__webglMultisampledFramebuffer:Array.isArray(ve)?U=ve[V]:U=ve,Q.copy(x.viewport),be.copy(x.scissor),Ce=x.scissorTest}else Q.copy(Pe).multiplyScalar(me).floor(),be.copy(et).multiplyScalar(me).floor(),Ce=nt;if(V!==0&&(U=F),he.bindFramebuffer(D.FRAMEBUFFER,U)&&he.drawBuffers(x,U),he.viewport(Q),he.scissor(be),he.setScissorTest(Ce),z){let ce=Re.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce.__webglTexture,V)}else if(ue){let ce=L;for(let ge=0;ge<x.textures.length;ge++){let ve=Re.get(x.textures[ge]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ge,ve.__webglTexture,V,ce)}}else if(x!==null&&V!==0){let ce=Re.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ce.__webglTexture,V)}X=-1};function nh(x){let L=Re.get(x);return(L.__readFormat!==x.format||L.__readType!==x.type)&&(L.__readFormat=x.format,L.__readType=x.type,L.__formatReadable=lt.textureFormatReadable(x.format),L.__typeReadable=lt.textureTypeReadable(x.type)),L}this.readRenderTargetPixels=function(x,L,V,U,z,ue,_e,ce=0){if(!(x&&x.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Re.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&_e!==void 0&&(ge=ge[_e],Array.isArray(ge)&&(ge=ge[0])),ge){he.bindFramebuffer(D.FRAMEBUFFER,ge);try{let ve=x.textures[ce],Ne=ve.format,Ye=ve.type;x.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ce);let xe=nh(ve);if(xe.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=x.width-U&&V>=0&&V<=x.height-z&&D.readPixels(L,V,U,z,ie.convert(Ne),ie.convert(Ye),ue)}finally{let ve=ee!==null?Re.get(ee).__webglFramebuffer:null;he.bindFramebuffer(D.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(x,L,V,U,z,ue,_e,ce=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Re.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&_e!==void 0&&(ge=ge[_e],Array.isArray(ge)&&(ge=ge[0])),ge)if(L>=0&&L<=x.width-U&&V>=0&&V<=x.height-z){he.bindFramebuffer(D.FRAMEBUFFER,ge);let ve=x.textures[ce],Ne=ve.format,Ye=ve.type;x.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ce);let xe=nh(ve);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.bufferData(D.PIXEL_PACK_BUFFER,ue.byteLength,D.STREAM_READ),D.readPixels(L,V,U,z,ie.convert(Ne),ie.convert(Ye),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let gt=ee!==null?Re.get(ee).__webglFramebuffer:null;he.bindFramebuffer(D.FRAMEBUFFER,gt);let rt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await wd(D,rt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,qe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ue),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(qe),D.deleteSync(rt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,L=null,V=0){let U=Math.pow(2,-V),z=Math.floor(x.image.width*U),ue=Math.floor(x.image.height*U),_e=L!==null?L.x:0,ce=L!==null?L.y:0;Le.setTexture2D(x,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,_e,ce,z,ue),he.unbindTexture()},this.copyTextureToTexture=function(x,L,V=null,U=null,z=0,ue=0){let _e,ce,ge,ve,Ne,Ye,xe,qe,gt,rt=x.isCompressedTexture?x.mipmaps[ue]:x.image;if(V!==null)_e=V.max.x-V.min.x,ce=V.max.y-V.min.y,ge=V.isBox3?V.max.z-V.min.z:1,ve=V.min.x,Ne=V.min.y,Ye=V.isBox3?V.min.z:0;else{let Ke=Math.pow(2,-z);_e=Math.floor(rt.width*Ke),ce=Math.floor(rt.height*Ke),x.isDataArrayTexture?ge=rt.depth:x.isData3DTexture?ge=Math.floor(rt.depth*Ke):ge=1,ve=0,Ne=0,Ye=0}U!==null?(xe=U.x,qe=U.y,gt=U.z):(xe=0,qe=0,gt=0);let it=ie.convert(L.format),Ft=ie.convert(L.type),Me;L.isData3DTexture?(Le.setTexture3D(L,0),Me=D.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Le.setTexture2DArray(L,0),Me=D.TEXTURE_2D_ARRAY):(Le.setTexture2D(L,0),Me=D.TEXTURE_2D),he.activeTexture(D.TEXTURE0),he.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,L.flipY),he.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),he.pixelStorei(D.UNPACK_ALIGNMENT,L.unpackAlignment);let Ht=he.getParameter(D.UNPACK_ROW_LENGTH),je=he.getParameter(D.UNPACK_IMAGE_HEIGHT),Ti=he.getParameter(D.UNPACK_SKIP_PIXELS),Ot=he.getParameter(D.UNPACK_SKIP_ROWS),Jr=he.getParameter(D.UNPACK_SKIP_IMAGES);he.pixelStorei(D.UNPACK_ROW_LENGTH,rt.width),he.pixelStorei(D.UNPACK_IMAGE_HEIGHT,rt.height),he.pixelStorei(D.UNPACK_SKIP_PIXELS,ve),he.pixelStorei(D.UNPACK_SKIP_ROWS,Ne),he.pixelStorei(D.UNPACK_SKIP_IMAGES,Ye);let oi=x.isDataArrayTexture||x.isData3DTexture,Ai=L.isDataArrayTexture||L.isData3DTexture;if(x.isDepthTexture){let Ke=Re.get(x),Lt=Re.get(L),mn=Re.get(Ke.__renderTarget),ht=Re.get(Lt.__renderTarget);he.bindFramebuffer(D.READ_FRAMEBUFFER,mn.__webglFramebuffer),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let Rt=0;Rt<ge;Rt++)oi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(x).__webglTexture,z,Ye+Rt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(L).__webglTexture,ue,gt+Rt)),D.blitFramebuffer(ve,Ne,ve+_e,Ne+ce,xe,qe,xe+_e,qe+ce,D.DEPTH_BUFFER_BIT,D.NEAREST);he.bindFramebuffer(D.READ_FRAMEBUFFER,null),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||x.isRenderTargetTexture||Re.has(x)){let Ke=Re.get(x),Lt=Re.get(L);he.bindFramebuffer(D.READ_FRAMEBUFFER,C),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,H);for(let mn=0;mn<ge;mn++)oi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ke.__webglTexture,z,Ye+mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ke.__webglTexture,z),Ai?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,ue,gt+mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Lt.__webglTexture,ue),z!==0?D.blitFramebuffer(ve,Ne,ve+_e,Ne+ce,xe,qe,xe+_e,qe+ce,D.COLOR_BUFFER_BIT,D.NEAREST):Ai?D.copyTexSubImage3D(Me,ue,xe,qe,gt+mn,ve,Ne,_e,ce):D.copyTexSubImage2D(Me,ue,xe,qe,ve,Ne,_e,ce);he.bindFramebuffer(D.READ_FRAMEBUFFER,null),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ai?x.isDataTexture||x.isData3DTexture?D.texSubImage3D(Me,ue,xe,qe,gt,_e,ce,ge,it,Ft,rt.data):L.isCompressedArrayTexture?D.compressedTexSubImage3D(Me,ue,xe,qe,gt,_e,ce,ge,it,rt.data):D.texSubImage3D(Me,ue,xe,qe,gt,_e,ce,ge,it,Ft,rt):x.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ue,xe,qe,_e,ce,it,Ft,rt.data):x.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ue,xe,qe,rt.width,rt.height,it,rt.data):D.texSubImage2D(D.TEXTURE_2D,ue,xe,qe,_e,ce,it,Ft,rt);he.pixelStorei(D.UNPACK_ROW_LENGTH,Ht),he.pixelStorei(D.UNPACK_IMAGE_HEIGHT,je),he.pixelStorei(D.UNPACK_SKIP_PIXELS,Ti),he.pixelStorei(D.UNPACK_SKIP_ROWS,Ot),he.pixelStorei(D.UNPACK_SKIP_IMAGES,Jr),ue===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&D.generateMipmap(Me),he.unbindTexture()},this.initRenderTarget=function(x){Re.get(x).__webglFramebuffer===void 0&&Le.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Le.setTextureCube(x,0):x.isData3DTexture?Le.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Le.setTexture2DArray(x,0):Le.setTexture2D(x,0),he.unbindTexture()},this.resetState=function(){W=0,G=0,ee=null,he.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}};function zl(i,e){if(e===pl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Gs||e===Ur){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Gs)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function cf(i){let e=new Map,t=new Map,n=i.clone();return lf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function lf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)lf(i.children[n],e.children[n],t)}var Ji=class extends Cn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ql(t)}),this.register(function(t){return new Kl(t)}),this.register(function(t){return new Zl(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new jl(t)}),this.register(function(t){return new Jl(t)}),this.register(function(t){return new Ql(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new Yl(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new $l(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new Wl(t)}),this.register(function(t){return new Wa(t,Ve.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wa(t,Ve.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new au(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=ti.extractUrlBase(e);o=ti.resolveURL(l,this.path)}else o=ti.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ls(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===pf){try{o[Ve.KHR_BINARY_GLTF]=new cu(e)}catch(d){s&&s(d);return}r=JSON.parse(o[Ve.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new mu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case Ve.KHR_MATERIALS_UNLIT:o[d]=new Xl;break;case Ve.KHR_DRACO_MESH_COMPRESSION:o[d]=new lu(r,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:o[d]=new uu;break;case Ve.KHR_MESH_QUANTIZATION:o[d]=new hu;break;default:h.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function F_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function dt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Wl=class{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new we(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Vt);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new kn(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Cr(u),l.distance=d;break;case"spot":l=new Ds(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),On(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Xl=class{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return yn}extendParams(e,t,n){let s=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Vt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ft))}return Promise.all(s)}},Yl=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=dt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ql=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return dt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Oe(r,r)}return Promise.all(s)}},Kl=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return dt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Zl=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){return dt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=dt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},$l=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return dt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},jl=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){return dt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Vt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Jl=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return dt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ql=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){return dt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(r[0],r[1],r[2],Vt),Promise.all(s)}},eu=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){return dt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=dt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},tu=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){return dt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(r[0],r[1],r[2],Vt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,ft)),Promise.all(s)}},nu=class{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){return dt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},iu=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return dt(this.parser,e,this.name)!==null?Wt:null}extendMaterialParams(e,t){let n=dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},su=class{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ru=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ou=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Wa=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},au=class{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==pn.TRIANGLES&&l.mode!==pn.TRIANGLE_STRIP&&l.mode!==pn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let g of d){let _=new De,m=new O,p=new Qt,M=new O(1,1,1),S=new As(g.geometry,g.material,h);for(let E=0;E<h;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,E),c.SCALE&&M.fromBufferAttribute(c.SCALE,E),S.setMatrixAt(E,_.compose(m,p,M));let v=null;for(let E in c)if(E==="_COLOR_0"){let T=c[E];S.instanceColor=new Kn(T.array,T.itemSize,T.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(v===null){let b=S.geometry;v=new yt,v.name=b.name;for(let w in b.attributes)v.setAttribute(w,b.attributes[w]);for(let w in b.morphAttributes)v.morphAttributes[w]=b.morphAttributes[w];b.index!==null&&v.setIndex(b.index),v.morphTargetsRelative=b.morphTargetsRelative;for(let w of b.groups)v.addGroup(w.start,w.count,w.materialIndex);b.boundingBox!==null&&(v.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(v.boundingSphere=b.boundingSphere.clone()),v.drawRange.start=b.drawRange.start,v.drawRange.count=b.drawRange.count,v.userData=Object.assign({},b.userData),S.geometry=v}let T=c[E];v.setAttribute(E,new Kn(T.array,T.itemSize,T.normalized))}at.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},pf="glTF",Wr=12,uf={JSON:1313821514,BIN:5130562},cu=class{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Wr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Wr,r=new DataView(e,Wr),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===uf.JSON){let l=new Uint8Array(e,Wr+o,a);this.content=n.decode(l)}else if(c===uf.BIN){let l=Wr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},lu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let d=fu[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=fu[u]||u.toLowerCase();if(o[u]!==void 0){let h=n.accessors[e.attributes[u]],f=Xs[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}d(f)},a,l,Vt,h)})})}},uu=class{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},hu=class{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}},Xa=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,d=(n-t)/u,h=d*d,f=h*d,g=e*l,_=g-l,m=-2*f+3*h,p=f-h,M=1-m,S=p-h+d;for(let v=0;v!==a;v++){let E=o[_+v+a],T=o[_+v+c]*u,b=o[g+v+a],w=o[g+v]*u;r[v]=M*E+S*T+m*b+p*w}return r}},O_=new Qt,du=class extends Xa{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return O_.fromArray(r).normalize().toArray(r),r}},pn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},hf={9728:pt,9729:vt,9984:ea,9985:zs,9986:qi,9987:dn},df={33071:un,33648:bs,10497:pi},Hl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},fu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},U_={CUBICSPLINE:void 0,LINEAR:Ni,STEP:Li},Gl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function B_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Hi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:In})),i.DefaultMaterial}function ji(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function On(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function z_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function H_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function G_(i){let e,t=i.extensions&&i.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vl(t.attributes):e=i.indices+":"+Vl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Vl(i.targets[n]);return e}function Vl(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function pu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function V_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var W_=new De,mu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new F_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new Gi(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Pr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ls(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ji(r,a,s),On(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ti.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Hl[s.type],a=Xs[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Pt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Hl[s.type],l=Xs[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==d){let p=Math.floor(h/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(M);S||(_=new l(a,p*f,s.count*f/u),S=new ws(_,f/u),t.cache.add(M,S)),m=new Ss(S,c,h%f/u,g)}else a===null?_=new l(s.count*c):_=new l(a,h,s.count*c),m=new Pt(_,c,g);if(s.sparse!==void 0){let p=Hl.SCALAR,M=Xs[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,E=new M(o[1],S,s.sparse.count*p),T=new l(o[2],v,s.sparse.count*c);a!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let b=0,w=E.length;b<w;b++){let N=E[b];if(m.setX(N,T[b*c]),c>=2&&m.setY(N,T[b*c+1]),c>=3&&m.setZ(N,T[b*c+2]),c>=4&&m.setW(N,T[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(r.samplers||{})[o.sampler]||{};return u.magFilter=hf[h.magFilter]||vt,u.minFilter=hf[h.minFilter]||dn,u.wrapS=df[h.wrapS]||pi,u.wrapT=df[h.wrapT]||pi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==pt&&u.minFilter!==vt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(f,g){t.parse(h,f,g)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(f,g){let _=f;t.isImageBitmapLoader===!0&&(_=function(m){let p=new kt(m);p.needsUpdate=!0,f(p)}),t.load(ti.resolveURL(h,r.path),_,void 0,g)})})}let d=u.then(function(h){return l===!0&&a.revokeObjectURL(c),On(h,o),h.userData.mimeType=o.mimeType||V_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ve.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Bi,Dt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Oi,Dt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Hi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Ve.KHR_MATERIALS_UNLIT]){let d=s[Ve.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new we(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Vt),a.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,ft)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=tn);let u=r.alphaMode||Gl.OPAQUE;if(u===Gl.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Gl.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==yn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Oe(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==yn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==yn){let d=r.emissiveFactor;a.emissive=new we().setRGB(d[0],d[1],d[2],Vt)}return r.emissiveTexture!==void 0&&o!==yn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ft)),Promise.all(l).then(function(){let d=new o(a);return r.name&&(d.name=r.name),On(d,r),t.associations.set(d,{materials:e}),r.extensions&&ji(s,d,r),d})}createUniqueName(e){let t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return ff(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=G_(l),d=s[u];if(d)o.push(d.promise);else{let h;l.extensions&&l.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=ff(new yt,l,t),l.mode===pn.TRIANGLE_STRIP?h=h.then(f=>zl(f,Ur)):l.mode===pn.TRIANGLE_FAN&&(h=h.then(f=>zl(f,Gs))),s[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?B_(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let _=u[f],m=o[f],p,M=l[f];if(m.mode===pn.TRIANGLES||m.mode===pn.TRIANGLE_STRIP||m.mode===pn.TRIANGLE_FAN||m.mode===void 0){let S=r.isSkinnedMesh===!0,v=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");S&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=S&&v?new xr(_,M):new Ue(_,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(m.mode===pn.LINES)p=new Rs(_,M);else if(m.mode===pn.LINE_STRIP)p=new Ui(_,M);else if(m.mode===pn.LINE_LOOP)p=new vr(_,M);else if(m.mode===pn.POINTS)p=new Cs(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&H_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),On(p,r),m.extensions&&ji(s,p,m),t.assignFinalMaterial(p),d.push(p)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&ji(s,d[0],r),d[0];let h=new Nt;r.extensions&&ji(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _t(Ze.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Pn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),On(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let d=o[l];if(d){a.push(d);let h=new De;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Mr(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],_=d[3],m=d[4],p=[];for(let S=0,v=h.length;S<v;S++){let E=h[S],T=f[S],b=g[S],w=_[S],N=m[S];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let A=n._createAnimationTracks(E,T,b,w,N);if(A)for(let P=0;P<A.length;P++)p.push(A[P])}let M=new Ar(r,void 0,p);return On(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,W_)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,g=d[0];u.pivot=new O().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Es:l.length>1?u=new Nt:l.length===1?u=l[0]:u=new at,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=o),On(u,r),r.extensions&&ji(n,u,r),r.matrix!==void 0){let d=new De;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Nt;n.name&&(r.name=s.createUniqueName(n.name)),On(r,n),n.extensions&&ji(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,d=c.length;u<d;u++){let h=c[u];h.parent!==null?r.add(cf(h)):r.add(h)}let l=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof Dt||h instanceof kt)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Mi[r.path]===Mi.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Mi[r.path]){case Mi.weights:u=Jn;break;case Mi.rotation:u=Qn;break;case Mi.translation:case Mi.scale:u=_i;break;default:n.itemSize===1?u=Jn:u=_i;break}let d=s.interpolation!==void 0?U_[s.interpolation]:Ni,h=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let _=new u(c[f]+"."+Mi[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=pu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Qn?du:Xa;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function X_(i,e,t){let n=e.attributes,s=new wt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){let u=pu(Xs[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new O,c=new O;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let _=pu(Xs[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Kt;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function ff(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=fu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Ge.workingColorSpace!==Vt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ge.workingColorSpace}" not supported.`),On(i,e),X_(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?z_(i,e.targets,t):i})}function mf(i){let e=i*(1-i);return{spread:i,lift:.74*i+.4*e,pitch:-.64*i}}var gf={version:1,species:[{species_sci:"Acanthis flammea",species_common:"Common Redpoll",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#75685b",breast:"#d95b65",belly:"#eeece6",crown:"#8e8377",cheek:"#a69589",throat:"#23201f",eye:"#1c1b1e",beak:"#dcb332",crest:"#8e8377",wing:"#4a423b",wingtip:"#332e2a",tail:"#38332f",tailtip:"#302b28",leg:"#292524"},marks:{forehead:"#c61a21",wingbars:"#efede6"}},{species_sci:"Accipiter cooperii",species_common:"Cooper's Hawk",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.4,colors:{back:"#66707c",breast:"#cf9468",belly:"#ece4d8",crown:"#2f3238",cheek:"#a0978f",throat:"#eee9e0",eye:"#d4501e",beak:"#2a2a2e",crest:"#2f3238",wing:"#6b7480",wingtip:"#4e545d",tail:"#6e7580",tailtip:"#3b3e44",leg:"#e8b830"},marks:{}},{species_sci:"Accipiter striatus",species_common:"Sharp-shinned Hawk",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male",crest:!1,size:1.3,colors:{back:"#4c5460",breast:"#c26c49",belly:"#d69174",crown:"#3d434d",cheek:"#b36649",throat:"#f0ede6",eye:"#a82419",beak:"#2a2d32",crest:"#3d434d",wing:"#48505b",wingtip:"#33373e",tail:"#525a66",tailtip:"#2b2e33",leg:"#dfb324"},marks:{}},{species_sci:"Actitis macularius",species_common:"Spotted Sandpiper",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#8a7a5c",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#84755a",cheek:"#b8ab92",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#e07a3a",crest:"#84755a",wing:"#8a7a5c",wingtip:"#5e5240",tail:"#7e6f53",tailtip:"#4a4034",leg:"#e0c4a0"},marks:{eyestripe:"#4a3e2e",eyebrow:"#f3f1ea",backbars:"#4a3e2e",spots:"#1c1b1e"}},{species_sci:"Agelaius phoeniceus",species_common:"Red-winged Blackbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#1c1b1e",breast:"#1c1b1e",belly:"#1c1b1e",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#0e0d0f",beak:"#232226",crest:"#1c1b1e",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#26252a"},marks:{wingbars:"#e8d9a0",wingpatch:"#d8361f"}},{species_sci:"Aix sponsa",species_common:"Wood Duck",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.5,colors:{back:"#1e241f",breast:"#6e2c22",belly:"#f3f1ea",crown:"#1f4d30",cheek:"#211c26",throat:"#f3f1ea",eye:"#d9261c",beak:"#e0463a",crest:"#1a3b28",wing:"#1c2838",wingtip:"#3b4c63",tail:"#1c201e",tailtip:"#1c201e",leg:"#cf962b"},marks:{eyebrow:"#f3f1ea",eyering:"#e32b1e",flanks:"#c9bc97"}},{species_sci:"Ammodramus savannarum",species_common:"Grasshopper Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:.88,colors:{back:"#8a6a4e",breast:"#dcc49a",belly:"#ece4d2",crown:"#5a4232",cheek:"#c99a68",throat:"#ece2cc",eye:"#1c1b1e",beak:"#c8a49a",crest:"#5a4232",wing:"#8c6248",wingtip:"#7e746a",tail:"#8a7a68",tailtip:"#7e7062",leg:"#e0a898"},marks:{eyering:"#f3f1ea",crownstripe:"#c9b69a"}},{species_sci:"Anas acuta",species_common:"Northern Pintail",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#9c9c9a",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#4a3326",cheek:"#5a3e2c",throat:"#5a3e2c",eye:"#2a1f1a",beak:"#5f6b78",crest:"#4a3326",wing:"#8f8f8d",wingtip:"#4a4a4c",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#7a7d82"},marks:{rump:"#1c1b1e",flanks:"#a5a5a3"}},{species_sci:"Anas crecca",species_common:"Green-winged Teal",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.4,colors:{back:"#8a8a87",breast:"#c4a57e",belly:"#e2c97a",crown:"#8a3e22",cheek:"#9a4526",throat:"#6e3020",eye:"#2a1d18",beak:"#3a3d42",crest:"#8a3e22",wing:"#8c8c8a",wingtip:"#6f6c66",tail:"#4a4a4c",tailtip:"#2a2a2c",leg:"#7a7b78"},marks:{eyestripe:"#1f5e5a",eyebrow:"#e6d9a8",flanks:"#9a9a96",wingpatch:"#f3f1ea"}},{species_sci:"Anas platyrhynchos",species_common:"Mallard",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#8a8075",breast:"#663125",belly:"#d9d7d1",crown:"#075742",cheek:"#075742",throat:"#075742",eye:"#3a2418",beak:"#efba32",crest:"#075742",wing:"#9a8f84",wingtip:"#6e655d",tail:"#1c1b1e",tailtip:"#f3f1ea",leg:"#e8742a"},marks:{bib:"#f3f1ea",rump:"#1c1b1e",tailsides:"#f3f1ea"}},{species_sci:"Anas rubripes",species_common:"American Black Duck",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#382e28",breast:"#3d322b",belly:"#352b25",crown:"#362d26",cheek:"#a69680",throat:"#b0a18b",eye:"#1c1b1e",beak:"#bfc258",crest:"#362d26",wing:"#3d332c",wingtip:"#26211e",tail:"#332a24",tailtip:"#453a32",leg:"#cf5838"},marks:{eyestripe:"#362d26",eyebrow:"#b8a892"}},{species_sci:"Anser albifrons",species_common:"Greater White-fronted Goose",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#7a6e60",breast:"#968a7a",belly:"#8c8070",crown:"#6e6052",cheek:"#7a6c5c",throat:"#7d6f5f",eye:"#1c1b1e",beak:"#e59a7a",crest:"#6e6052",wing:"#75695c",wingtip:"#4a423b",tail:"#5a5048",tailtip:"#f3f1ea",leg:"#f08a30"},marks:{forehead:"#f3f1ea",rump:"#f3f1ea",spots:"#2a2522"}},{species_sci:"Anser caerulescens",species_common:"Snow Goose",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult white morph",crest:!1,size:1.5,colors:{back:"#f3f1ea",breast:"#f3f1ea",belly:"#eceae2",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#d46b64",crest:"#f3f1ea",wing:"#f3f1ea",wingtip:"#1c1b1e",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#9e5858"},marks:{}},{species_sci:"Anthus rubescens",species_common:"American Pipit",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1,colors:{back:"#7b7467",breast:"#dfc3a0",belly:"#e7d2b2",crown:"#787064",cheek:"#8a7e6e",throat:"#ede2ca",eye:"#1c1b1e",beak:"#3a3430",crest:"#787064",wing:"#6e6658",wingtip:"#4e473f",tail:"#3f3b37",tailtip:"#3f3b37",leg:"#3a302a"},marks:{eyebrow:"#e8d8ba",moustache:"#5a4e42",streaks:"#6a5a4a",wingbars:"#d9cdb1",tailsides:"#f3f1ea"}},{species_sci:"Antigone canadensis",species_common:"Sandhill Crane",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.5,colors:{back:"#a9a6a1",breast:"#bab7b2",belly:"#b1aea9",crown:"#c4253a",cheek:"#eae7df",throat:"#efede6",eye:"#e07a2c",beak:"#2a2a2d",crest:"#a9a6a1",wing:"#a7a29b",wingtip:"#8b857d",tail:"#8f8981",tailtip:"#726d66",leg:"#3a3a3d"},marks:{}},{species_sci:"Archilochus colubris",species_common:"Ruby-throated Hummingbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.8,colors:{back:"#5e7f3e",breast:"#f0eee6",belly:"#d3d0c2",crown:"#5a7a3c",cheek:"#2f302b",throat:"#c4202a",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#5a7a3c",wing:"#5f5650",wingtip:"#4a4340",tail:"#3a3036",tailtip:"#2a2428",leg:"#2a2826"},marks:{flanks:"#7f8a5e"}},{species_sci:"Ardea alba",species_common:"Great Egret",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#f3f1ea",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#e8c832",beak:"#e8a62a",crest:"#f3f1ea",wing:"#f3f1ea",wingtip:"#f3f1ea",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#1c1b1e"},marks:{eyering:"#8fcf4a"}},{species_sci:"Ardea herodias",species_common:"Great Blue Heron",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.5,colors:{back:"#7f8c9c",breast:"#a3a8ae",belly:"#6e7580",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#e8c63a",beak:"#e0a838",crest:"#1c1b1e",wing:"#8593a3",wingtip:"#3e4652",tail:"#6f7b8a",tailtip:"#5e6976",leg:"#4a4a48"},marks:{eyebrow:"#1c1b1e",streaks:"#3a3a40"}},{species_sci:"Aythya affinis",species_common:"Lesser Scaup",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#dcded9",breast:"#1c1b1e",belly:"#f3f1ea",crown:"#1e1c24",cheek:"#1e1c24",throat:"#1c1b1e",eye:"#f2bd16",beak:"#95acc2",crest:"#1e1c24",wing:"#989a9c",wingtip:"#2d2a29",tail:"#222021",tailtip:"#222021",leg:"#4d5359"},marks:{backbars:"#2e2d30",rump:"#1e1d1f"}},{species_sci:"Aythya americana",species_common:"Redhead",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#7d7e7d",breast:"#1c1b1e",belly:"#efede6",crown:"#9c3414",cheek:"#9c3414",throat:"#9c3414",eye:"#f5b800",beak:"#b2c6d1",crest:"#9c3414",wing:"#8c8d8b",wingtip:"#6b6259",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#667078"},marks:{rump:"#1c1b1e",flanks:"#b8b8b3"}},{species_sci:"Aythya collaris",species_common:"Ring-necked Duck",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#1c1b1e",breast:"#1c1b1e",belly:"#f3f1ea",crown:"#1f1c24",cheek:"#1f1c24",throat:"#1c1b1e",eye:"#f5a600",beak:"#7e8c99",crest:"#1f1c24",wing:"#222421",wingtip:"#363836",tail:"#232225",tailtip:"#1c1b1e",leg:"#686e73"},marks:{flanks:"#b8b7b0"}},{species_sci:"Aythya marila",species_common:"Greater Scaup",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#c0c2c4",breast:"#1c1b1e",belly:"#f3f1ea",crown:"#18281d",cheek:"#1d3123",throat:"#19231c",eye:"#f5c211",beak:"#9eb2c7",crest:"#18281d",wing:"#b0b3b6",wingtip:"#29292c",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#545a60"},marks:{rump:"#1c1b1e"}},{species_sci:"Aythya valisineria",species_common:"Canvasback",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#e5e5e2",breast:"#1e1d20",belly:"#ebeae4",crown:"#5c2614",cheek:"#873a19",throat:"#6e2d14",eye:"#e31b1b",beak:"#212123",crest:"#5c2614",wing:"#dedfda",wingtip:"#98999b",tail:"#1e1d20",tailtip:"#1e1d20",leg:"#5c6268"},marks:{forehead:"#241c19",rump:"#1e1d20"}},{species_sci:"Baeolophus bicolor",species_common:"Tufted Titmouse",source:"hand",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description+notes",plumage:"adult",crest:!0,size:.9,colors:{back:"#757d85",breast:"#e5dfd3",belly:"#ddd6c8",crown:"#757d85",cheek:"#dfd9cd",throat:"#ebe6dc",eye:"#1c1b1e",beak:"#26292e",crest:"#757d85",wing:"#6b737b",wingtip:"#585f67",tail:"#687078",tailtip:"#5e656d",leg:"#5d6975"},marks:{frontlet:"#232122",flanks:"#d4a77c"}},{species_sci:"Bombycilla cedrorum",species_common:"Cedar Waxwing",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.1,colors:{back:"#9a8068",breast:"#b39874",belly:"#d9cf82",crown:"#a5805e",cheek:"#a8875f",throat:"#9f7f5c",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#a5805e",wing:"#77777c",wingtip:"#4a4a50",tail:"#6e6e74",tailtip:"#e2c02e",leg:"#1c1b1e"},marks:{eyestripe:"#1c1b1e",wingspots:"#d42a1e"}},{species_sci:"Bonasa umbellus",species_common:"Ruffed Grouse",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, rufous morph",crest:!0,size:1.45,colors:{back:"#785a42",breast:"#bfa27e",belly:"#d9c8ae",crown:"#73563f",cheek:"#9c8269",throat:"#cbb79b",eye:"#362218",beak:"#3d3936",crest:"#59402c",wing:"#6e5139",wingtip:"#3b322b",tail:"#b8763d",tailtip:"#1e1d1f",leg:"#7d746b"},marks:{eyebrow:"#e3d6c1",nape:"#171c22",spots:"#59402b"}},{species_sci:"Botaurus lentiginosus",species_common:"American Bittern",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#6b4c30",breast:"#e5d4b3",belly:"#ebddc2",crown:"#75482b",cheek:"#ae936c",throat:"#f0eadc",eye:"#dfb838",beak:"#a59449",crest:"#75482b",wing:"#63462b",wingtip:"#2f2d2c",tail:"#6b4c30",tailtip:"#5c4027",leg:"#858d3b"},marks:{eyebrow:"#dec89f",moustache:"#222120",streaks:"#884a20"}},{species_sci:"Branta canadensis",species_common:"Canada Goose",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.5,colors:{back:"#8a7563",breast:"#ddd5c9",belly:"#d6ccbf",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#1c1b1e",wing:"#7f6b5a",wingtip:"#3b3633",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#2a292c"},marks:{eyestripe:"#1c1b1e",bib:"#1c1b1e",rump:"#f3f1ea"}},{species_sci:"Branta hutchinsii",species_common:"Cackling Goose",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#6b5c4f",breast:"#7c6d5f",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#181617",beak:"#232326",crest:"#1c1b1e",wing:"#6e5f52",wingtip:"#222021",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#2b2a2d"},marks:{eyestripe:"#1c1b1e",nape:"#1c1b1e",bib:"#1c1b1e",rump:"#f3f1ea",flanks:"#635549"}},{species_sci:"Bucephala albeola",species_common:"Bufflehead",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.35,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#1f3629",throat:"#2b1c30",eye:"#161416",beak:"#8e96a0",crest:"#f3f1ea",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#585a5e",tailtip:"#585a5e",leg:"#d68a92"},marks:{forehead:"#1e1b2e",nape:"#f3f1ea",wingpatch:"#f3f1ea"}},{species_sci:"Bucephala clangula",species_common:"Common Goldeneye",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1f3a2a",cheek:"#1f4a30",throat:"#1c2e24",eye:"#e8c81e",beak:"#1c1b1e",crest:"#1f3a2a",wing:"#f3f1ea",wingtip:"#1c1b1e",tail:"#2a2a2e",tailtip:"#2a2a2e",leg:"#e89a2c"},marks:{}},{species_sci:"Buteo jamaicensis",species_common:"Red-tailed Hawk",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, light morph",crest:!1,size:1.5,colors:{back:"#5e4330",breast:"#f0e6d3",belly:"#e8d9bf",crown:"#55392a",cheek:"#6b4c35",throat:"#e9dcc6",eye:"#5a3420",beak:"#3a3537",crest:"#55392a",wing:"#6a4c36",wingtip:"#3e2c22",tail:"#bb5a30",tailtip:"#a64a26",leg:"#e2c24c"},marks:{streaks:"#5a3d26"}},{species_sci:"Buteo lagopus",species_common:"Rough-legged Hawk",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, light morph",crest:!1,size:1.5,colors:{back:"#6e543d",breast:"#e8dcc4",belly:"#4a3528",crown:"#e2d6bf",cheek:"#e0d3ba",throat:"#ebe1cc",eye:"#3b2a1e",beak:"#2a2a2e",crest:"#e2d6bf",wing:"#6b5039",wingtip:"#3a2c24",tail:"#efebe0",tailtip:"#3a2c24",leg:"#d9c8a8"},marks:{streaks:"#5a4232"}},{species_sci:"Buteo lineatus",species_common:"Red-shouldered Hawk",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#6b4a32",breast:"#c9783e",belly:"#d9a273",crown:"#86674a",cheek:"#a8805a",throat:"#e3cfae",eye:"#3a2418",beak:"#3a3a3e",crest:"#86674a",wing:"#6b4a32",wingtip:"#2a2522",tail:"#2a2522",tailtip:"#f3f1ea",leg:"#e8c22e"},marks:{wingspots:"#f3f1ea",wingpatch:"#b8582a"}},{species_sci:"Buteo platypterus",species_common:"Broad-winged Hawk",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, light morph",crest:!1,size:1.4,colors:{back:"#5a4232",breast:"#9a5a3a",belly:"#e6d6c0",crown:"#5c4434",cheek:"#6e5442",throat:"#ebe4d6",eye:"#3a2418",beak:"#2e2b2b",crest:"#5c4434",wing:"#5a4332",wingtip:"#3a2e26",tail:"#2b2826",tailtip:"#ece8de",leg:"#e0b83a"},marks:{}},{species_sci:"Butorides virescens",species_common:"Green Heron",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.45,colors:{back:"#3b4843",breast:"#6c3833",belly:"#6a696d",crown:"#1f2a2c",cheek:"#6c3833",throat:"#ebe6d8",eye:"#e8b820",beak:"#2a2a2c",crest:"#1f2a2c",wing:"#2e3a35",wingtip:"#283030",tail:"#283030",tailtip:"#283030",leg:"#d9824a"},marks:{moustache:"#ebe6d8"}},{species_sci:"Calidris melanotos",species_common:"Pectoral Sandpiper",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.15,colors:{back:"#6e5236",breast:"#b8a488",belly:"#f3f1ea",crown:"#7a5536",cheek:"#b59d80",throat:"#e8e0d2",eye:"#1c1b1e",beak:"#3b332b",crest:"#7a5536",wing:"#7a5c3e",wingtip:"#3a2e26",tail:"#4a3a2e",tailtip:"#2e2622",leg:"#c9b13a"},marks:{eyebrow:"#e6dccb"}},{species_sci:"Calidris minutilla",species_common:"Least Sandpiper",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:.85,colors:{back:"#7a5a3a",breast:"#a88f70",belly:"#f3f1ea",crown:"#5e4330",cheek:"#a08a6c",throat:"#e8e0d0",eye:"#1c1b1e",beak:"#2a2622",crest:"#5e4330",wing:"#6e5034",wingtip:"#3a2e26",tail:"#4a3c30",tailtip:"#3a302a",leg:"#b8a040"},marks:{eyebrow:"#e2d6c0"}},{species_sci:"Calidris pusilla",species_common:"Semipalmated Sandpiper",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:.85,colors:{back:"#6b5947",breast:"#d1c8bc",belly:"#f3f1ea",crown:"#66503d",cheek:"#a89a8c",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#212124",crest:"#66503d",wing:"#80705f",wingtip:"#2b2623",tail:"#594f46",tailtip:"#332e2a",leg:"#232426"},marks:{eyestripe:"#544437",eyebrow:"#f3f1ea"}},{species_sci:"Cardellina canadensis",species_common:"Canada Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#5e6b78",breast:"#f2d218",belly:"#edd226",crown:"#56626e",cheek:"#56626e",throat:"#f5d616",eye:"#1c1b1e",beak:"#4a484c",crest:"#56626e",wing:"#55616d",wingtip:"#464f59",tail:"#525e6a",tailtip:"#464f59",leg:"#d98850"},marks:{moustache:"#1c1b1e",eyering:"#f3f1ea",forehead:"#23252b",bib:"#1c1b1e"}},{species_sci:"Cardellina pusilla",species_common:"Wilson's Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#6d7c1e",breast:"#e8c115",belly:"#dec018",crown:"#1c1c1e",cheek:"#efc314",throat:"#f5c814",eye:"#18171a",beak:"#695b53",crest:"#1c1c1e",wing:"#57651b",wingtip:"#414a1a",tail:"#58661c",tailtip:"#46501a",leg:"#85654d"},marks:{eyebrow:"#ffd114",frontlet:"#f7b812"}},{species_sci:"Cardinalis cardinalis",species_common:"Northern Cardinal",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.15,colors:{back:"#b8413a",breast:"#de3a2a",belly:"#d4473a",crown:"#e0402c",cheek:"#dc3c2c",throat:"#1c1b1e",eye:"#1c1b1e",beak:"#ff6132",crest:"#e0402c",wing:"#a8433b",wingtip:"#8e4a44",tail:"#9c403a",tailtip:"#8a3b36",leg:"#b5827c"},marks:{eyestripe:"#1c1b1e"}},{species_sci:"Cathartes aura",species_common:"Turkey Vulture",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult",crest:!1,size:1.5,colors:{back:"#242226",breast:"#242124",belly:"#262325",crown:"#a8293b",cheek:"#b82d3e",throat:"#a8293b",eye:"#382522",beak:"#ece6dc",crest:"#a8293b",wing:"#3c312b",wingtip:"#4a413b",tail:"#292525",tailtip:"#292525",leg:"#a68984"},marks:{}},{species_sci:"Catharus fuscescens",species_common:"Veery",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.05,colors:{back:"#b07a45",breast:"#e6d3b4",belly:"#efebe2",crown:"#b0743f",cheek:"#c29b70",throat:"#ece0c8",eye:"#1c1b1e",beak:"#6e6258",crest:"#b0743f",wing:"#b27b46",wingtip:"#a5713f",tail:"#b07a45",tailtip:"#a8733f",leg:"#cfa89c"},marks:{}},{species_sci:"Catharus guttatus",species_common:"Hermit Thrush",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.05,colors:{back:"#7a6146",breast:"#f2efe6",belly:"#f0ede4",crown:"#7a5f42",cheek:"#8a7055",throat:"#f3f0e6",eye:"#1c1b1e",beak:"#38302c",crest:"#7a5f42",wing:"#7d6040",wingtip:"#5c432c",tail:"#9c4f27",tailtip:"#914722",leg:"#ad8376"},marks:{eyering:"#f3eee1",flanks:"#a39586",spots:"#3d281a"}},{species_sci:"Catharus minimus",species_common:"Gray-cheeked Thrush",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.05,colors:{back:"#76695a",breast:"#e6e1d5",belly:"#efece4",crown:"#73675a",cheek:"#8e887f",throat:"#ece8df",eye:"#1c1b1e",beak:"#4a4038",crest:"#73675a",wing:"#7a6b59",wingtip:"#6e6150",tail:"#71645a",tailtip:"#6c5f54",leg:"#c9a99a"},marks:{spots:"#3a3330"}},{species_sci:"Catharus ustulatus",species_common:"Swainson's Thrush",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.05,colors:{back:"#6e6353",breast:"#e6d3b8",belly:"#eeece6",crown:"#6e6353",cheek:"#85755f",throat:"#ecd6b4",eye:"#1c1b1e",beak:"#38322d",crest:"#6e6353",wing:"#665b4c",wingtip:"#50463a",tail:"#685d4e",tailtip:"#685d4e",leg:"#a88574"},marks:{moustache:"#453b30",eyering:"#f2d8aa",flanks:"#8a8173",spots:"#4a4035"}},{species_sci:"Centronyx henslowii",species_common:"Henslow's Sparrow",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:.85,colors:{back:"#6b4a35",breast:"#d8cdb0",belly:"#eae7de",crown:"#2b2721",cheek:"#96954f",throat:"#edeae0",eye:"#1c1b1e",beak:"#bfa6a0",crest:"#2b2721",wing:"#914d31",wingtip:"#696144",tail:"#7d543c",tailtip:"#694835",leg:"#dbb8b2"},marks:{eyestripe:"#24211d",eyebrow:"#a8a548",moustache:"#24211d",eyering:"#efece2",crownstripe:"#dbd5b6",streaks:"#29241f"}},{species_sci:"Certhia americana",species_common:"Brown Creeper",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.85,colors:{back:"#6b5238",breast:"#f2efe7",belly:"#e8e0cc",crown:"#5c4530",cheek:"#6a5640",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#4a3e33",crest:"#5c4530",wing:"#5a4430",wingtip:"#3e3226",tail:"#7a6248",tailtip:"#6c5640",leg:"#a98466"},marks:{eyebrow:"#ece6d8",rump:"#a5784c",wingbars:"#d9bd85"}},{species_sci:"Chaetura pelagica",species_common:"Chimney Swift",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, sexes alike",crest:!1,size:.9,colors:{back:"#57514a",breast:"#6b645b",belly:"#5f5850",crown:"#4f4a44",cheek:"#5e5850",throat:"#a49c90",eye:"#141314",beak:"#1c1b1e",crest:"#4f4a44",wing:"#2f2c2a",wingtip:"#252322",tail:"#4a4540",tailtip:"#2e2b29",leg:"#3a3532"},marks:{}},{species_sci:"Charadrius semipalmatus",species_common:"Semipalmated Plover",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.1,colors:{back:"#7a6a58",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#7a6a58",cheek:"#1c1b1e",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#e07a2a",crest:"#7a6a58",wing:"#7a6a58",wingtip:"#4a3f35",tail:"#6e604f",tailtip:"#2a2522",leg:"#e08a3a"},marks:{eyering:"#e8832e",forehead:"#f3f1ea",nape:"#f3f1ea",bib:"#1c1b1e"}},{species_sci:"Charadrius vociferus",species_common:"Killdeer",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.3,colors:{back:"#7d6448",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#6f5a42",cheek:"#6f5a42",throat:"#f3f1ea",eye:"#2a1a14",beak:"#1c1b1e",crest:"#6f5a42",wing:"#7d6448",wingtip:"#3a3029",tail:"#b8743a",tailtip:"#1c1b1e",leg:"#c9bfa8"},marks:{eyebrow:"#f3f1ea",eyering:"#e0452a",forehead:"#f3f1ea",bib:"#1c1b1e",rump:"#d98a3a"}},{species_sci:"Chordeiles minor",species_common:"Common Nighthawk",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.3,colors:{back:"#6b5e4e",breast:"#75665a",belly:"#a8987f",crown:"#5e5244",cheek:"#6a5c4b",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#2a2520",crest:"#5e5244",wing:"#62574a",wingtip:"#3a332c",tail:"#5a4e42",tailtip:"#3e362e",leg:"#6b5a4c"},marks:{}},{species_sci:"Chroicocephalus philadelphia",species_common:"Bonaparte's Gull",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.35,colors:{back:"#b7bcc4",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#202125",cheek:"#202125",throat:"#202125",eye:"#161618",beak:"#1c1b1e",crest:"#202125",wing:"#b7bcc4",wingtip:"#202125",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#cc4e2a"},marks:{eyering:"#f3f1ea",rump:"#f3f1ea"}},{species_sci:"Circus hudsonius",species_common:"Northern Harrier",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#6e7075",breast:"#f1efe8",belly:"#f3f1ea",crown:"#73757a",cheek:"#8a8c91",throat:"#a0a2a7",eye:"#f5c700",beak:"#2b2c30",crest:"#73757a",wing:"#76787d",wingtip:"#222124",tail:"#7e8085",tailtip:"#505155",leg:"#eba81b"},marks:{bib:"#a4a6ab",rump:"#f3f1ea",spots:"#b56b43"}},{species_sci:"Cistothorus palustris",species_common:"Marsh Wren",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#8a5a34",breast:"#ece6d8",belly:"#d6b488",crown:"#4a3424",cheek:"#c9b49a",throat:"#f1ede3",eye:"#1c1b1e",beak:"#5e4a3a",crest:"#4a3424",wing:"#9a6236",wingtip:"#7a5030",tail:"#8c5c36",tailtip:"#5e3e26",leg:"#b8805e"},marks:{eyebrow:"#f3f1ea",backstripe:"#2a2420"}},{species_sci:"Cistothorus stellaris",species_common:"Sedge Wren",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding (sexes alike)",crest:!1,size:.8,colors:{back:"#86684a",breast:"#e6d4b2",belly:"#dcb98a",crown:"#5e4632",cheek:"#c9a674",throat:"#eee6d6",eye:"#1c1b1e",beak:"#9c8568",crest:"#5e4632",wing:"#8e6c46",wingtip:"#755739",tail:"#8a6a45",tailtip:"#6f5236",leg:"#d2b694"},marks:{eyebrow:"#e2d1ae",flanks:"#d3a066"}},{species_sci:"Clangula hyemalis",species_common:"Long-tailed Duck",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, spring",crest:!1,size:1.5,colors:{back:"#eae8e1",breast:"#1e1c1e",belly:"#f2f0e8",crown:"#f0ede4",cheek:"#3d322c",throat:"#f2f0e8",eye:"#7a3322",beak:"#e26d69",crest:"#f0ede4",wing:"#eceae2",wingtip:"#36241c",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#5a636b"},marks:{eyering:"#f3f1ea",bib:"#f2f0e8",backstripe:"#1e1c1e",tailsides:"#f3f1ea"}},{species_sci:"Coccyzus americanus",species_common:"Yellow-billed Cuckoo",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.3,colors:{back:"#8b7f70",breast:"#f3f1ea",belly:"#efece2",crown:"#857b70",cheek:"#7a7068",throat:"#f3f1ea",eye:"#2a2422",beak:"#e8b830",crest:"#857b70",wing:"#9c7a58",wingtip:"#b5683a",tail:"#4a4440",tailtip:"#f3f1ea",leg:"#8a8f99"},marks:{}},{species_sci:"Coccyzus erythropthalmus",species_common:"Black-billed Cuckoo",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.25,colors:{back:"#6b5341",breast:"#f2f0e8",belly:"#eae8e0",crown:"#6e594b",cheek:"#756050",throat:"#ede7d8",eye:"#1c1b1e",beak:"#26292e",crest:"#6e594b",wing:"#694e3a",wingtip:"#594130",tail:"#665141",tailtip:"#786556",leg:"#6b7682"},marks:{eyering:"#db1f1f"}},{species_sci:"Colaptes auratus",species_common:"Northern Flicker",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, yellow-shafted",crest:!1,size:1.3,colors:{back:"#a08a70",breast:"#eee2c8",belly:"#f0e6c6",crown:"#8e8e93",cheek:"#d8b8a0",throat:"#dcbca6",eye:"#100e13",beak:"#2c3036",crest:"#8e8e93",wing:"#9a8266",wingtip:"#6a5838",tail:"#2a2622",tailtip:"#1c1b1e",leg:"#7e7572"},marks:{moustache:"#1c1b1e",nape:"#d42a1f",bib:"#1c1b1e",backbars:"#1c1b1e",rump:"#f3f1ea",spots:"#1c1b1e"}},{species_sci:"Colinus virginianus",species_common:"Northern Bobwhite",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#8a4835",breast:"#b5745e",belly:"#e8e1d5",crown:"#593124",cheek:"#1e1c1e",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#2d2e30",crest:"#593124",wing:"#824532",wingtip:"#635248",tail:"#73787d",tailtip:"#666b70",leg:"#8a7e73"},marks:{eyebrow:"#f3f1ea",bib:"#1e1c1e",flanks:"#9c4228",streaks:"#292322"}},{species_sci:"Columba livia",species_common:"Rock Pigeon",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.25,colors:{back:"#b8bfcc",breast:"#a3abbc",belly:"#aab1c0",crown:"#8f98ab",cheek:"#8f98ab",throat:"#8a93a6",eye:"#e0782a",beak:"#3a3638",crest:"#8f98ab",wing:"#c6ccd8",wingtip:"#6f7480",tail:"#8a909c",tailtip:"#2b2a2f",leg:"#d9506a"},marks:{bib:"#4f9b84",wingbars:"#2a292e"}},{species_sci:"Contopus virens",species_common:"Eastern Wood-Pewee",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, sexes alike",crest:!1,size:.95,colors:{back:"#6e6a60",breast:"#a9a69c",belly:"#e8e6dc",crown:"#5f5b54",cheek:"#7a766e",throat:"#e4e2da",eye:"#1c1b1e",beak:"#3a3734",crest:"#5f5b54",wing:"#56524c",wingtip:"#4a4743",tail:"#5a5752",tailtip:"#4e4b47",leg:"#2a2826"},marks:{wingbars:"#cfcbbf"}},{species_sci:"Coragyps atratus",species_common:"Black Vulture",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult",crest:!1,size:1.5,colors:{back:"#211f21",breast:"#211f21",belly:"#1e1c1e",crown:"#595554",cheek:"#615c5a",throat:"#595554",eye:"#3a231a",beak:"#827d76",crest:"#595554",wing:"#242224",wingtip:"#1b1a1c",tail:"#1b1a1c",tailtip:"#1b1a1c",leg:"#9c9b94"},marks:{}},{species_sci:"Corthylio calendula",species_common:"Ruby-crowned Kinglet",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.8,colors:{back:"#7a7d4e",breast:"#c9c7a0",belly:"#d6d2a8",crown:"#6f7248",cheek:"#7f8358",throat:"#cfcca8",eye:"#1c1b1e",beak:"#2a2a2c",crest:"#6f7248",wing:"#5f6440",wingtip:"#3e4230",tail:"#5f6440",tailtip:"#4a4e34",leg:"#3a3430"},marks:{eyering:"#f3f1ea",crownstripe:"#e8402a",wingbars:"#f3f1ea"}},{species_sci:"Corvus brachyrhynchos",species_common:"American Crow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, sexes alike",crest:!1,size:1.45,colors:{back:"#1c1b1e",breast:"#1c1b1e",belly:"#1c1b1e",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#2a2224",beak:"#1a191c",crest:"#1c1b1e",wing:"#1e1d24",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#1a191c"},marks:{}},{species_sci:"Corvus corax",species_common:"Common Raven",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, sexes alike",crest:!1,size:1.5,colors:{back:"#1c1b22",breast:"#1c1b20",belly:"#1c1b1e",crown:"#1c1b22",cheek:"#1c1b20",throat:"#1e1d22",eye:"#141316",beak:"#1a191c",crest:"#1c1b22",wing:"#1e1d26",wingtip:"#1a1a20",tail:"#1c1b22",tailtip:"#1c1b22",leg:"#1a191c"},marks:{}},{species_sci:"Cyanocitta cristata",species_common:"Blue Jay",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, sexes alike (no seasonal change)",crest:!0,size:1.25,colors:{back:"#5b7fc9",breast:"#e2e3e6",belly:"#f3f1ea",crown:"#6a90d8",cheek:"#e8e9ec",throat:"#efefec",eye:"#1c1b1e",beak:"#27262a",crest:"#6a90d8",wing:"#3f8fd8",wingtip:"#3a6fc0",tail:"#4a9ee0",tailtip:"#3f86d0",leg:"#3a3a40"},marks:{eyestripe:"#1c1b1e",bib:"#1c1b1e",wingbars:"#f3f1ea"}},{species_sci:"Cygnus buccinator",species_common:"Trumpeter Swan",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.5,colors:{back:"#f3f1ea",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#f3f1ea",wing:"#f3f1ea",wingtip:"#f3f1ea",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#1c1b1e"},marks:{}},{species_sci:"Cygnus columbianus",species_common:"Tundra Swan",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, all-white swan",crest:!1,size:1.5,colors:{back:"#f3f1ea",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#f3f1ea",wing:"#f3f1ea",wingtip:"#f3f1ea",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#1c1b1e"},marks:{}},{species_sci:"Cygnus olor",species_common:"Mute Swan",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#f3f1ea",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#e0784a",crest:"#f3f1ea",wing:"#f3f1ea",wingtip:"#f3f1ea",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#2a292c"},marks:{}},{species_sci:"Dolichonyx oryzivorus",species_common:"Bobolink",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#1c1b1e",breast:"#1c1b1e",belly:"#1c1b1e",crown:"#efe2b0",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#1a1414",beak:"#4a494e",crest:"#efe2b0",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#5a4c44"},marks:{forehead:"#1c1b1e",nape:"#efe2b0",rump:"#f3f1ea",wingpatch:"#f3f1ea"}},{species_sci:"Dryobates pubescens",species_common:"Downy Woodpecker",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male",crest:!1,size:.8,colors:{back:"#1c1b1e",breast:"#ece8df",belly:"#e8e4da",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#4b4f59",crest:"#1c1b1e",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#667079"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",moustache:"#1c1b1e",nape:"#d42a2a",backstripe:"#f3f1ea",wingspots:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Dryobates villosus",species_common:"Hairy Woodpecker",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male",crest:!1,size:1.2,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#4b4f59",crest:"#1c1b1e",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#667079"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",moustache:"#1c1b1e",nape:"#d62a1e",backstripe:"#f3f1ea",wingspots:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Dryocopus pileatus",species_common:"Pileated Woodpecker",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male",crest:!0,size:1.5,colors:{back:"#19191e",breast:"#1c1b1e",belly:"#1f1e22",crown:"#e21f21",cheek:"#f5f2e8",throat:"#f5f2e8",eye:"#15110f",beak:"#3c4049",crest:"#e21f21",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#5a5c60"},marks:{eyestripe:"#19191e",eyebrow:"#f5f2e8",moustache:"#e21f21"}},{species_sci:"Dumetella carolinensis",species_common:"Gray Catbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#6a6c74",breast:"#7b7d85",belly:"#8a3f2a",crown:"#1c1b1e",cheek:"#6e7078",throat:"#7d7f87",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#1c1b1e",wing:"#5f6169",wingtip:"#4a4b52",tail:"#2a2a2e",tailtip:"#232326",leg:"#2e2d30"},marks:{}},{species_sci:"Empidonax alnorum",species_common:"Alder Flycatcher",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:.9,colors:{back:"#75705c",breast:"#c7c4b4",belly:"#eae8d8",crown:"#6b6654",cheek:"#7d7866",throat:"#f0eee6",eye:"#1c1b1e",beak:"#7a5b3e",crest:"#6b6654",wing:"#363029",wingtip:"#453e35",tail:"#574f44",tailtip:"#574f44",leg:"#262528"},marks:{eyering:"#ebe7dc",wingbars:"#e6e2d5"}},{species_sci:"Empidonax minimus",species_common:"Least Flycatcher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.85,colors:{back:"#837a60",breast:"#d9d9cc",belly:"#ecebdc",crown:"#7a705c",cheek:"#8e8876",throat:"#ecebe3",eye:"#1c1b1e",beak:"#7a5e48",crest:"#7a705c",wing:"#5c4b3e",wingtip:"#54463b",tail:"#5e5044",tailtip:"#54473c",leg:"#2a2628"},marks:{eyering:"#f3f1ea",wingbars:"#f0eee4"}},{species_sci:"Empidonax traillii",species_common:"Willow Flycatcher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.9,colors:{back:"#76765c",breast:"#d9d9cc",belly:"#ecebd6",crown:"#7f796a",cheek:"#8b8678",throat:"#f1f0e8",eye:"#1c1b1e",beak:"#8a7663",crest:"#7f796a",wing:"#4f473b",wingtip:"#3f3931",tail:"#5a5246",tailtip:"#524a3f",leg:"#2a292c"},marks:{wingbars:"#e4e0cc"}},{species_sci:"Empidonax virescens",species_common:"Acadian Flycatcher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, sexes alike",crest:!1,size:.9,colors:{back:"#7a7f5e",breast:"#d9dcc0",belly:"#eef0d2",crown:"#767b5c",cheek:"#80856a",throat:"#e6e6d6",eye:"#1c1b1e",beak:"#5a4a40",crest:"#767b5c",wing:"#4e4a48",wingtip:"#545050",tail:"#625f58",tailtip:"#5a5752",leg:"#3a3a40"},marks:{eyering:"#ece9d8",wingbars:"#e8e5d0"}},{species_sci:"Eremophila alpestris",species_common:"Horned Lark",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.1,colors:{back:"#9a7a5e",breast:"#f0ece4",belly:"#f3f1ea",crown:"#7e604a",cheek:"#ebe4c4",throat:"#ece2a8",eye:"#1c1b1e",beak:"#3a3a3e",crest:"#1c1b1e",wing:"#8e6a4e",wingtip:"#5e4a3c",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#3a3330"},marks:{eyestripe:"#1c1b1e",eyebrow:"#ece6c8",moustache:"#1c1b1e",forehead:"#1c1b1e",bib:"#1c1b1e",flanks:"#c49a7a"}},{species_sci:"Euphagus carolinus",species_common:"Rusty Blackbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#1e1f22",breast:"#1d1d20",belly:"#1c1b1e",crown:"#1e1f22",cheek:"#1d1d20",throat:"#1d1d20",eye:"#efe6a2",beak:"#1a1a1c",crest:"#1e1f22",wing:"#1f2423",wingtip:"#1c1f1f",tail:"#1c1d1f",tailtip:"#1c1d1f",leg:"#1a1a1c"},marks:{}},{species_sci:"Falco columbarius",species_common:"Merlin",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.35,colors:{back:"#5e6f86",breast:"#d9a46a",belly:"#e0b47e",crown:"#5a6a80",cheek:"#d8c3a0",throat:"#f0ebdf",eye:"#1c1b1e",beak:"#4a4f5a",crest:"#5a6a80",wing:"#5e6f86",wingtip:"#2e3138",tail:"#64758c",tailtip:"#1c1b1e",leg:"#e8c23a"},marks:{eyebrow:"#e6d6b8",streaks:"#6a4128"}},{species_sci:"Falco sparverius",species_common:"American Kestrel",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.25,colors:{back:"#c4643a",breast:"#e8c49a",belly:"#efe3cf",crown:"#7d8aa8",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#6f7a8a",crest:"#7d8aa8",wing:"#7f8ca6",wingtip:"#2a2829",tail:"#c4643a",tailtip:"#1c1b1e",leg:"#e8a33a"},marks:{moustache:"#1c1b1e",crownstripe:"#c4643a",backbars:"#1c1b1e",spots:"#1c1b1e",wingspots:"#1c1b1e"}},{species_sci:"Fulica americana",species_common:"American Coot",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.45,colors:{back:"#3f3e41",breast:"#3b393b",belly:"#373638",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#ba1e26",beak:"#f2ebe2",crest:"#1c1b1e",wing:"#3f3e41",wingtip:"#2c2b2e",tail:"#2a292c",tailtip:"#2a292c",leg:"#9a9b36"},marks:{frontlet:"#f2ebe2"}},{species_sci:"Gallinago delicata",species_common:"Wilson's Snipe",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.2,colors:{back:"#3b291d",breast:"#ab8865",belly:"#f0eee6",crown:"#36251a",cheek:"#cfb593",throat:"#ede7db",eye:"#1c1b1e",beak:"#4f443e",crest:"#36251a",wing:"#6e5038",wingtip:"#3d2e24",tail:"#8c5432",tailtip:"#d9c4a3",leg:"#8c9182"},marks:{eyestripe:"#36251a",eyebrow:"#ead9ba",crownstripe:"#ead9ba",backstripe:"#e6d4b3",flanks:"#6b5340"}},{species_sci:"Gavia immer",species_common:"Common Loon",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.5,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1d2824",cheek:"#1d2824",throat:"#1d2824",eye:"#b3121a",beak:"#2a2a2e",crest:"#1d2824",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#2a2a2e"},marks:{backbars:"#f3f1ea",wingspots:"#f3f1ea"}},{species_sci:"Geothlypis formosa",species_common:"Kentucky Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.88,colors:{back:"#5d6b34",breast:"#f2d310",belly:"#dfc51c",crown:"#1e2022",cheek:"#5d6b34",throat:"#fae008",eye:"#18171a",beak:"#484346",crest:"#1e2022",wing:"#566331",wingtip:"#434a2d",tail:"#535f30",tailtip:"#464f2a",leg:"#dfb9b8"},marks:{eyestripe:"#1c1b1e",eyebrow:"#fae008",moustache:"#1c1b1e",eyering:"#fae008",flanks:"#869336"}},{species_sci:"Geothlypis trichas",species_common:"Common Yellowthroat",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.83,colors:{back:"#7f7a45",breast:"#e6cf43",belly:"#e9e3c4",crown:"#86784a",cheek:"#1c1b1e",throat:"#f2d02a",eye:"#1c1b1e",beak:"#2a2828",crest:"#86784a",wing:"#857650",wingtip:"#766a4a",tail:"#8a8a3c",tailtip:"#7e7c3a",leg:"#c99a7a"},marks:{eyebrow:"#d9d8cf",forehead:"#1c1b1e"}},{species_sci:"Haemorhous mexicanus",species_common:"House Finch",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, red",crest:!1,size:1,colors:{back:"#907761",breast:"#d64a4d",belly:"#e8dfcf",crown:"#bd4340",cheek:"#946651",throat:"#dc3b40",eye:"#1c1b1e",beak:"#9c938a",crest:"#bd4340",wing:"#8a705a",wingtip:"#614b40",tail:"#6e5745",tailtip:"#6e5745",leg:"#8c6c63"},marks:{forehead:"#dc3b40",rump:"#dc3b40",streaks:"#725846"}},{species_sci:"Haemorhous purpureus",species_common:"Purple Finch",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.95,colors:{back:"#8c3636",breast:"#de546d",belly:"#f0ece6",crown:"#be1931",cheek:"#8f2030",throat:"#cc2943",eye:"#1c1b1e",beak:"#b38e74",crest:"#be1931",wing:"#693c34",wingtip:"#3d2c26",tail:"#47352e",tailtip:"#47352e",leg:"#4d3b3a"},marks:{rump:"#db3b56",flanks:"#e38695",wingbars:"#bd555a"}},{species_sci:"Haliaeetus leucocephalus",species_common:"Bald Eagle",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1.5,colors:{back:"#3b2b1f",breast:"#36271c",belly:"#33251b",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f1efe8",eye:"#e9d79a",beak:"#f0b52a",crest:"#f3f1ea",wing:"#3f2d20",wingtip:"#2a1f18",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#f2b733"},marks:{}},{species_sci:"Hirundo rustica",species_common:"Barn Swallow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.95,colors:{back:"#25396c",breast:"#ead3b2",belly:"#ecd8bb",crown:"#25396c",cheek:"#22325f",throat:"#9a4a2e",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#25396c",wing:"#1f2744",wingtip:"#1c1b1e",tail:"#1f2744",tailtip:"#1c1b1e",leg:"#2a2426"},marks:{forehead:"#9a4a2e",bib:"#22325f"}},{species_sci:"Hydroprogne caspia",species_common:"Caspian Tern",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.5,colors:{back:"#c9cacf",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#e0452c",crest:"#1c1b1e",wing:"#c9cacf",wingtip:"#8f9197",tail:"#e6e6e8",tailtip:"#e6e6e8",leg:"#1c1b1e"},marks:{eyestripe:"#1c1b1e"}},{species_sci:"Hylocichla mustelina",species_common:"Wood Thrush",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding (sexes alike)",crest:!1,size:1.1,colors:{back:"#9a6a3e",breast:"#f3f1ea",belly:"#f1efe8",crown:"#a95e30",cheek:"#8f7a64",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#5e504a",crest:"#a95e30",wing:"#95663b",wingtip:"#8a5f38",tail:"#8c6440",tailtip:"#8c6440",leg:"#d9aaa0"},marks:{moustache:"#3a2e26",eyering:"#f3f1ea",spots:"#2a2420"}},{species_sci:"Icteria virens",species_common:"Yellow-breasted Chat",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#6b6d3e",breast:"#f2cf13",belly:"#f2f0e8",crown:"#636642",cheek:"#535652",throat:"#f5d311",eye:"#1c1b1e",beak:"#222225",crest:"#636642",wing:"#616239",wingtip:"#4c4c33",tail:"#656442",tailtip:"#5c5b3d",leg:"#4a4c4e"},marks:{eyestripe:"#232326",eyebrow:"#f3f1ea",moustache:"#f3f1ea",eyering:"#f3f1ea"}},{species_sci:"Icterus galbula",species_common:"Baltimore Oriole",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.1,colors:{back:"#1c1b1e",breast:"#f7941d",belly:"#f9a22e",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#141316",beak:"#8e97a3",crest:"#1c1b1e",wing:"#1c1b1e",wingtip:"#2a292d",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#7d8796"},marks:{rump:"#f7941d",wingbars:"#f3f1ea",wingpatch:"#f7941d",tailsides:"#f5a623"}},{species_sci:"Icterus spurius",species_common:"Orchard Oriole",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1,colors:{back:"#1e1d21",breast:"#9e3e1e",belly:"#ad4b22",crown:"#1c1b1f",cheek:"#1c1b1f",throat:"#1c1b1f",eye:"#110f12",beak:"#768391",crest:"#1c1b1f",wing:"#242226",wingtip:"#2c292d",tail:"#211f24",tailtip:"#211f24",leg:"#525e69"},marks:{bib:"#1c1b1f",rump:"#a3421f",wingpatch:"#a84622"}},{species_sci:"Junco hyemalis",species_common:"Dark-eyed Junco",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, slate-colored",crest:!1,size:.95,colors:{back:"#5a5d64",breast:"#5d6067",belly:"#f3f1ea",crown:"#55585f",cheek:"#585b62",throat:"#5a5d64",eye:"#090910",beak:"#f7c4b1",crest:"#55585f",wing:"#53565d",wingtip:"#3e4046",tail:"#3a3c42",tailtip:"#33353a",leg:"#9a7972"},marks:{eyestripe:"#24232c",tailsides:"#f3f1ea"}},{species_sci:"Lanius borealis",species_common:"Northern Shrike",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#979da4",breast:"#e9e9e4",belly:"#efeee9",crown:"#9ea4ab",cheek:"#efeee8",throat:"#f2f1eb",eye:"#161518",beak:"#222125",crest:"#9ea4ab",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#333438"},marks:{eyestripe:"#1c1b1e",tailsides:"#f2f1eb"}},{species_sci:"Larus argentatus",species_common:"Herring Gull",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#b9bec5",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#e6dc9c",beak:"#e8c246",crest:"#f3f1ea",wing:"#b9bec5",wingtip:"#1c1b1e",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#e0a9a6"},marks:{}},{species_sci:"Larus delawarensis",species_common:"Ring-billed Gull",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.5,colors:{back:"#b3b5ba",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#e6dc9c",beak:"#e3b030",crest:"#f3f1ea",wing:"#b3b5ba",wingtip:"#1c1b1e",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#dfa53a"},marks:{eyering:"#c63a2e"}},{species_sci:"Leiothlypis celata",species_common:"Orange-crowned Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#7d8244",breast:"#b5b74a",belly:"#bcb942",crown:"#8d8f72",cheek:"#a9a890",throat:"#b7b68e",eye:"#1c1a19",beak:"#6b675e",crest:"#8d8f72",wing:"#656839",wingtip:"#464731",tail:"#626539",tailtip:"#4e5030",leg:"#7d6443"},marks:{eyestripe:"#686a52",eyering:"#e6e4d5"}},{species_sci:"Leiothlypis peregrina",species_common:"Tennessee Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#8f9940",breast:"#eeece4",belly:"#f3f1ea",crown:"#899199",cheek:"#9fa5ab",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#3b3b3e",crest:"#899199",wing:"#838c3d",wingtip:"#54533f",tail:"#646646",tailtip:"#525140",leg:"#4d4443"},marks:{eyestripe:"#43464a",eyebrow:"#f3f1ea"}},{species_sci:"Leiothlypis ruficapilla",species_common:"Nashville Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#6d782b",breast:"#d8bc10",belly:"#e3cf36",crown:"#6b7073",cheek:"#707577",throat:"#dec212",eye:"#1c1b1e",beak:"#363837",crest:"#6b7073",wing:"#5a6328",wingtip:"#434632",tail:"#4b5036",tailtip:"#434731",leg:"#4e4b44"},marks:{eyering:"#f3f1ea"}},{species_sci:"Lophodytes cucullatus",species_common:"Hooded Merganser",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.45,colors:{back:"#1e1d20",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#f5b816",beak:"#2b2c30",crest:"#f3f1ea",wing:"#212023",wingtip:"#2e2b29",tail:"#463f3a",tailtip:"#3b3531",leg:"#8c7343"},marks:{nape:"#f3f1ea",flanks:"#a8683e",wingbars:"#f3f1ea"}},{species_sci:"Mareca americana",species_common:"American Wigeon",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#8a7969",breast:"#a17467",belly:"#f3f1ea",crown:"#f3efe2",cheek:"#9a8c7a",throat:"#7d7062",eye:"#241a16",beak:"#bccad4",crest:"#f3efe2",wing:"#9c8f80",wingtip:"#211f21",tail:"#2b2827",tailtip:"#1f1d1e",leg:"#6d7378"},marks:{eyestripe:"#197a38",nape:"#197a38",flanks:"#a4786a",wingpatch:"#f3f1ea"}},{species_sci:"Mareca strepera",species_common:"Gadwall",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#857d73",breast:"#8c8884",belly:"#9b9690",crown:"#7a7166",cheek:"#9a9187",throat:"#a59d93",eye:"#3a2a20",beak:"#2a2826",crest:"#7a7166",wing:"#a29d97",wingtip:"#6e6a66",tail:"#2a292c",tailtip:"#77726d",leg:"#e0a030"},marks:{rump:"#1c1b1e",wingpatch:"#8a4a2e"}},{species_sci:"Megaceryle alcyon",species_common:"Belted Kingfisher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.3,colors:{back:"#4e6782",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#465d78",cheek:"#465d78",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#2a2b30",crest:"#465d78",wing:"#4e6782",wingtip:"#2f3d50",tail:"#4a6078",tailtip:"#2f3d50",leg:"#6b6f78"},marks:{nape:"#f3f1ea",bib:"#4e6782"}},{species_sci:"Melanerpes carolinus",species_common:"Red-bellied Woodpecker",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male",crest:!1,size:1.2,colors:{back:"#1a1f2a",breast:"#eee3cf",belly:"#efd7b3",crown:"#e41f1e",cheek:"#f2e6cd",throat:"#f6efdf",eye:"#19141a",beak:"#242935",crest:"#e41f1e",wing:"#1a1f2a",wingtip:"#19191e",tail:"#25252b",tailtip:"#19191e",leg:"#626d79"},marks:{forehead:"#e41f1e",nape:"#f94a1e",backbars:"#f3f1ea"}},{species_sci:"Melanerpes erythrocephalus",species_common:"Red-headed Woodpecker",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#c8102e",cheek:"#c8102e",throat:"#c8102e",eye:"#1c1b1e",beak:"#8a8f96",crest:"#c8102e",wing:"#f3f1ea",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#6e7178"},marks:{rump:"#f3f1ea",wingpatch:"#1c1b1e"}},{species_sci:"Meleagris gallopavo",species_common:"Wild Turkey",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description+notes+photos",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#332821",breast:"#2b2420",belly:"#241f1c",crown:"#e8d5dc",cheek:"#68a0c4",throat:"#d93649",eye:"#2b1911",beak:"#cca893",crest:"#e8d5dc",wing:"#4a382b",wingtip:"#26211e",tail:"#5e3922",tailtip:"#cfa16b",leg:"#9e5256"},marks:{eyebrow:"#d45064",eyering:"#395d8f",forehead:"#cf3e52",bib:"#874b2b",rump:"#854c2b",wingspots:"#e6e1d6"}},{species_sci:"Melospiza georgiana",species_common:"Swamp Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#7a5a3e",breast:"#a9a9a6",belly:"#d8cdb8",crown:"#8e3e22",cheek:"#9d9c99",throat:"#ebe8df",eye:"#1c1b1e",beak:"#4a4a4c",crest:"#8e3e22",wing:"#9a5530",wingtip:"#5e4535",tail:"#7d5a42",tailtip:"#7d5a42",leg:"#b88a6e"},marks:{eyestripe:"#4a3a30",moustache:"#4a3e36",flanks:"#c8a77f"}},{species_sci:"Melospiza lincolnii",species_common:"Lincoln's Sparrow",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:.95,colors:{back:"#75583c",breast:"#d9b37e",belly:"#ece7dd",crown:"#664026",cheek:"#7d6d5c",throat:"#f0ede4",eye:"#1c1917",beak:"#59534d",crest:"#664026",wing:"#7c5333",wingtip:"#4d392a",tail:"#5c4532",tailtip:"#543e2d",leg:"#7a5848"},marks:{eyebrow:"#99958c",moustache:"#e0ba84",eyering:"#f0e6d2",crownstripe:"#8f8b82",flanks:"#d4b07f",streaks:"#261e18"}},{species_sci:"Melospiza melodia",species_common:"Song Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1,colors:{back:"#8a6a4f",breast:"#ece7dc",belly:"#e6e0d2",crown:"#8a5a3e",cheek:"#b8aea0",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#8d8780",crest:"#8a5a3e",wing:"#9a6a45",wingtip:"#7a5a42",tail:"#8f6545",tailtip:"#7f5a3f",leg:"#c9907a"},marks:{eyestripe:"#7a4f38",eyebrow:"#c4bdb3",moustache:"#5e3f2e",bib:"#5a3a2a",streaks:"#6a4532"}},{species_sci:"Mergus merganser",species_common:"Common Merganser",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#1e1e21",breast:"#f6f0e4",belly:"#f6f0e4",crown:"#1e3023",cheek:"#1f2e23",throat:"#1d2920",eye:"#1c1917",beak:"#cc2424",crest:"#1e3023",wing:"#f3f1ea",wingtip:"#1e1e21",tail:"#6e737a",tailtip:"#6e737a",leg:"#d93824"},marks:{rump:"#7c8187"}},{species_sci:"Mergus serrator",species_common:"Red-breasted Merganser",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!0,size:1.5,colors:{back:"#1c1b1e",breast:"#a8805f",belly:"#a9a9a7",crown:"#1d2824",cheek:"#1d2824",throat:"#1d2824",eye:"#b8282a",beak:"#c8502e",crest:"#1d2824",wing:"#f3f1ea",wingtip:"#2a2a2c",tail:"#6e6e70",tailtip:"#6e6e70",leg:"#d8603a"},marks:{bib:"#f3f1ea",wingbars:"#1c1b1e"}},{species_sci:"Mimus polyglottos",species_common:"Northern Mockingbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#8e8b88",breast:"#e6e2d9",belly:"#ece8de",crown:"#8f8c89",cheek:"#a9a6a2",throat:"#efece4",eye:"#c9b85a",beak:"#1c1b1e",crest:"#8f8c89",wing:"#4a4746",wingtip:"#3a3837",tail:"#3c3a3a",tailtip:"#343232",leg:"#3a3634"},marks:{eyestripe:"#5e5b59",wingbars:"#f3f1ea",wingpatch:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Mniotilta varia",species_common:"Black-and-white Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#1f2024",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#222225",throat:"#1c1b1e",eye:"#141315",beak:"#3a3b3e",crest:"#1c1b1e",wing:"#232224",wingtip:"#363230",tail:"#232224",tailtip:"#232224",leg:"#58534c"},marks:{eyebrow:"#f3f1ea",moustache:"#f3f1ea",eyering:"#f3f1ea",crownstripe:"#f3f1ea",backstripe:"#f3f1ea",streaks:"#1c1b1e",wingbars:"#f3f1ea"}},{species_sci:"Molothrus ater",species_common:"Brown-headed Cowbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#1f2229",breast:"#22252c",belly:"#1f2128",crown:"#6b4429",cheek:"#6b4429",throat:"#6b4429",eye:"#1c1b1e",beak:"#2a2a2e",crest:"#6b4429",wing:"#232731",wingtip:"#1f2128",tail:"#1f2128",tailtip:"#1f2128",leg:"#1c1b1e"},marks:{}},{species_sci:"Myiarchus crinitus",species_common:"Great Crested Flycatcher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#6b6548",breast:"#a8a998",belly:"#e2d462",crown:"#6f6a58",cheek:"#9c9c98",throat:"#b8b8b4",eye:"#221d1b",beak:"#2c2928",crest:"#6f6a58",wing:"#4f4636",wingtip:"#8a5a32",tail:"#a3663a",tailtip:"#a86c3e",leg:"#2e2b2c"},marks:{wingbars:"#d9d3bd"}},{species_sci:"Nannopterum auritum",species_common:"Double-crested Cormorant",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#212322",breast:"#1e2020",belly:"#1c1e1e",crown:"#1f2220",cheek:"#212422",throat:"#f28c18",eye:"#1fa68e",beak:"#635d56",crest:"#1f2220",wing:"#38332e",wingtip:"#262423",tail:"#1d1e1f",tailtip:"#1d1e1f",leg:"#252627"},marks:{frontlet:"#f28c18"}},{species_sci:"Nycticorax nycticorax",species_common:"Black-crowned Night-Heron",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#1f2a33",breast:"#ebebe8",belly:"#f0efea",crown:"#1c1e24",cheek:"#eeede8",throat:"#f3f1ea",eye:"#c8141e",beak:"#1c1b1e",crest:"#f3f1ea",wing:"#a4a6ab",wingtip:"#9a9ca2",tail:"#9fa1a6",tailtip:"#9a9ca1",leg:"#e0c56a"},marks:{}},{species_sci:"Oxyura jamaicensis",species_common:"Ruddy Duck",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.45,colors:{back:"#8c3119",breast:"#822c17",belly:"#dfdcd2",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#7a2817",eye:"#1c1b1e",beak:"#6bb6f0",crest:"#1c1b1e",wing:"#852f19",wingtip:"#332d2b",tail:"#242122",tailtip:"#242122",leg:"#4d5359"},marks:{eyestripe:"#1c1b1e",nape:"#1c1b1e",flanks:"#8c3119"}},{species_sci:"Pandion haliaetus",species_common:"Osprey",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#3a2a20",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f0ece2",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#e8c42a",beak:"#1f1e22",crest:"#f0ece2",wing:"#3a2a20",wingtip:"#241d1a",tail:"#4a382b",tailtip:"#2a211c",leg:"#c8cbc6"},marks:{eyestripe:"#2e221b"}},{species_sci:"Parkesia motacilla",species_common:"Louisiana Waterthrush",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:.95,colors:{back:"#544a3c",breast:"#f3f1ea",belly:"#e8d2b0",crown:"#4a4033",cheek:"#bfb5a6",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#2e2925",crest:"#4a4033",wing:"#4c4235",wingtip:"#3b3328",tail:"#4c4235",tailtip:"#4c4235",leg:"#c49786"},marks:{eyestripe:"#362d23",eyebrow:"#f3f1ea",moustache:"#3d3328",streaks:"#3d3328"}},{species_sci:"Parkesia noveboracensis",species_common:"Northern Waterthrush",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:.92,colors:{back:"#5c4b33",breast:"#efe19d",belly:"#ede09e",crown:"#4d3e29",cheek:"#786547",throat:"#f1e6b2",eye:"#1c1b1e",beak:"#3d3430",crest:"#4d3e29",wing:"#55442d",wingtip:"#483925",tail:"#55442d",tailtip:"#4e3e29",leg:"#8c6356"},marks:{eyestripe:"#36291a",eyebrow:"#f0cf7b",moustache:"#36291a",streaks:"#2b2015"}},{species_sci:"Passer domesticus",species_common:"House Sparrow",source:"hand",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description+notes+photos",plumage:"adult male, nonbreeding",crest:!1,size:1,colors:{back:"#866042",breast:"#d0c5b5",belly:"#e6decf",crown:"#958877",cheek:"#e4d8c2",throat:"#24201f",eye:"#191619",beak:"#655c53",crest:"#958877",wing:"#925731",wingtip:"#473529",tail:"#544134",tailtip:"#45352a",leg:"#af7962"},marks:{eyestripe:"#302625",eyebrow:"#a56a3f",nape:"#90482b"}},{species_sci:"Passerculus sandwichensis",species_common:"Savannah Sparrow",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:.9,colors:{back:"#6e5540",breast:"#f2eee4",belly:"#f3f1ea",crown:"#453021",cheek:"#b89f82",throat:"#f3f0e8",eye:"#1c1b1e",beak:"#a88b80",crest:"#453021",wing:"#8c603e",wingtip:"#594230",tail:"#5c4635",tailtip:"#5c4635",leg:"#d49c8e"},marks:{eyestripe:"#4f3928",eyebrow:"#e6cc44",moustache:"#3d291d",crownstripe:"#e8dfc8",streaks:"#4a3323"}},{species_sci:"Passerella iliaca",species_common:"Fox Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, red (taiga) form",crest:!1,size:1.15,colors:{back:"#8a5e4a",breast:"#f3f1ea",belly:"#f1eee6",crown:"#7d7a78",cheek:"#a0532e",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#b39a78",crest:"#7d7a78",wing:"#a5542c",wingtip:"#9a5030",tail:"#b25a2c",tailtip:"#a85228",leg:"#c9907e"},marks:{eyebrow:"#8a8886",moustache:"#9a4a2a",spots:"#a84f2c"}},{species_sci:"Passerina caerulea",species_common:"Blue Grosbeak",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.1,colors:{back:"#3a5cc4",breast:"#3d5fc8",belly:"#3a58bc",crown:"#4062cc",cheek:"#3a5cc4",throat:"#3a5ac2",eye:"#2a1a14",beak:"#b9bec4",crest:"#4062cc",wing:"#2e3a6a",wingtip:"#1f2430",tail:"#24304e",tailtip:"#1c1b1e",leg:"#7a7d82"},marks:{wingbars:"#a8582a"}},{species_sci:"Passerina cyanea",species_common:"Indigo Bunting",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.87,colors:{back:"#2b7cc6",breast:"#2f86cc",belly:"#3a8fcc",crown:"#2f4cc4",cheek:"#3158c8",throat:"#3466cc",eye:"#1c1b1e",beak:"#a7abb2",crest:"#2f4cc4",wing:"#2c5f96",wingtip:"#3a3632",tail:"#2a5280",tailtip:"#283a52",leg:"#4a494d"},marks:{}},{species_sci:"Pelecanus erythrorhynchos",species_common:"American White Pelican",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.5,colors:{back:"#f3f1ea",breast:"#f5f2e6",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#242220",beak:"#eb8426",crest:"#f5f2e6",wing:"#f3f1ea",wingtip:"#1c1b1e",tail:"#f3f1ea",tailtip:"#f3f1ea",leg:"#f08c1d"},marks:{eyering:"#f2b718"}},{species_sci:"Petrochelidon pyrrhonota",species_common:"Cliff Swallow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.95,colors:{back:"#2a3346",breast:"#e3d8c4",belly:"#f1ede3",crown:"#1f2533",cheek:"#a44b27",throat:"#8e3a20",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#1f2533",wing:"#3a3a42",wingtip:"#2c2b31",tail:"#363539",tailtip:"#363539",leg:"#3d3530"},marks:{forehead:"#efe4cc",nape:"#a29d95",bib:"#2a2226",rump:"#d8b88a"}},{species_sci:"Phasianus colchicus",species_common:"Ring-necked Pheasant",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#a8743a",breast:"#b5532a",belly:"#9a5a2e",crown:"#3d5a3f",cheek:"#c8282a",throat:"#3a3f6e",eye:"#d9a03a",beak:"#d8cfa8",crest:"#3d5a3f",wing:"#b9ab90",wingtip:"#8a7458",tail:"#a88a5a",tailtip:"#7a6040",leg:"#8a8a88"},marks:{bib:"#f3f1ea",spots:"#2a1d1a"}},{species_sci:"Pheucticus ludovicianus",species_common:"Rose-breasted Grosbeak",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#1c1b1e",beak:"#e6dcd0",crest:"#1c1b1e",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#6f6a72"},marks:{bib:"#d8213a",wingbars:"#f3f1ea"}},{species_sci:"Pipilo erythrophthalmus",species_common:"Eastern Towhee",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#1c1b1e",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#a3201c",beak:"#1c1b1e",crest:"#1c1b1e",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#c9a08e"},marks:{bib:"#1c1b1e",flanks:"#a8572a",tailsides:"#f3f1ea"}},{species_sci:"Piranga olivacea",species_common:"Scarlet Tanager",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#e8321e",breast:"#ec3a22",belly:"#e8361f",crown:"#e8321e",cheek:"#e8321e",throat:"#ec3a22",eye:"#1c1b1e",beak:"#c9c08a",crest:"#e8321e",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#8a8f9a"},marks:{}},{species_sci:"Piranga rubra",species_common:"Summer Tanager",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.08,colors:{back:"#c92812",breast:"#dd3314",belly:"#d62f12",crown:"#d92e14",cheek:"#de3316",throat:"#e03616",eye:"#1c1b1e",beak:"#bda057",crest:"#d92e14",wing:"#ab2918",wingtip:"#872418",tail:"#b82916",tailtip:"#9e2617",leg:"#474442"},marks:{}},{species_sci:"Plectrophenax nivalis",species_common:"Snow Bunting",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#1d1c20",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#f3f1ea",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#141316",beak:"#232327",crest:"#f3f1ea",wing:"#f3f1ea",wingtip:"#1d1c20",tail:"#1d1c20",tailtip:"#1d1c20",leg:"#212024"},marks:{tailsides:"#f3f1ea"}},{species_sci:"Podiceps auritus",species_common:"Horned Grebe",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!0,size:1.35,colors:{back:"#2b2c2f",breast:"#9e3d1b",belly:"#efede6",crown:"#222225",cheek:"#1d1d20",throat:"#1d1d20",eye:"#e61922",beak:"#242528",crest:"#f08b32",wing:"#333336",wingtip:"#28282b",tail:"#262629",tailtip:"#262629",leg:"#3c3e42"},marks:{eyebrow:"#f08b32",flanks:"#a3401c"}},{species_sci:"Podilymbus podiceps",species_common:"Pied-billed Grebe",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.35,colors:{back:"#3d332b",breast:"#8c765f",belly:"#edeae0",crown:"#473d35",cheek:"#877562",throat:"#1c1b1e",eye:"#1c1b1e",beak:"#dfded7",crest:"#473d35",wing:"#453a31",wingtip:"#332b25",tail:"#453a31",tailtip:"#453a31",leg:"#4a4d47"},marks:{eyering:"#f3f1ea",flanks:"#7d5c3f"}},{species_sci:"Poecile atricapillus",species_common:"Black-capped Chickadee",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult",crest:!1,size:.85,colors:{back:"#6b7076",breast:"#f7f5ef",belly:"#f0e6d2",crown:"#141418",cheek:"#fbfaf6",throat:"#141418",eye:"#141216",beak:"#1b1b20",crest:"#141418",wing:"#5a5e66",wingtip:"#3e4149",tail:"#444851",tailtip:"#444851",leg:"#59626f"},marks:{bib:"#141418",flanks:"#e2be88"}},{species_sci:"Poecile carolinensis",species_common:"Carolina Chickadee",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.83,colors:{back:"#8e8a8c",breast:"#e8e5df",belly:"#ddd5ca",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#1c1b1e",eye:"#141316",beak:"#2a2a2d",crest:"#1c1b1e",wing:"#706c70",wingtip:"#5f5b5f",tail:"#6a6669",tailtip:"#615d60",leg:"#4a4f5c"},marks:{}},{species_sci:"Polioptila caerulea",species_common:"Blue-gray Gnatcatcher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.8,colors:{back:"#8798ad",breast:"#f1f0ec",belly:"#f3f1ea",crown:"#8a9bb0",cheek:"#8d9db1",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#8a9bb0",wing:"#5f6873",wingtip:"#3a3d44",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#1c1b1e"},marks:{eyebrow:"#1c1b1e",eyering:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Porzana carolina",species_common:"Sora",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#6b4629",breast:"#7b8794",belly:"#ede7d8",crown:"#6e492c",cheek:"#7b8794",throat:"#1e1d20",eye:"#7a281d",beak:"#f0d418",crest:"#6e492c",wing:"#734b2b",wingtip:"#4a3321",tail:"#5c3c24",tailtip:"#4a3321",leg:"#7d8c38"},marks:{crownstripe:"#1e1d20",frontlet:"#1e1d20",flanks:"#5e5146"}},{species_sci:"Progne subis",species_common:"Purple Martin",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#262a52",breast:"#252950",belly:"#23264a",crown:"#262a54",cheek:"#24284e",throat:"#24284e",eye:"#1a1517",beak:"#232125",crest:"#262a54",wing:"#20202e",wingtip:"#1c1b22",tail:"#1f1e2a",tailtip:"#1c1b22",leg:"#3d3032"},marks:{}},{species_sci:"Protonotaria citrea",species_common:"Prothonotary Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.88,colors:{back:"#9fa230",breast:"#f5cd11",belly:"#ebd642",crown:"#ffc800",cheek:"#ffd008",throat:"#ffd008",eye:"#18171a",beak:"#232429",crest:"#ffc800",wing:"#737b86",wingtip:"#4e545e",tail:"#666d78",tailtip:"#535963",leg:"#46484f"},marks:{rump:"#737b86"}},{species_sci:"Quiscalus quiscula",species_common:"Common Grackle",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.35,colors:{back:"#3a2a3a",breast:"#3b2d45",belly:"#2c2230",crown:"#2e2f8a",cheek:"#3b2f86",throat:"#3d2f80",eye:"#e8dc6a",beak:"#1c1b1e",crest:"#2e2f8a",wing:"#33252e",wingtip:"#2a2026",tail:"#241c24",tailtip:"#1f191f",leg:"#1c1b1e"},marks:{}},{species_sci:"Regulus satrapa",species_common:"Golden-crowned Kinglet",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.8,colors:{back:"#7d8a68",breast:"#d9d9d3",belly:"#e3e1d7",crown:"#1c1b1e",cheek:"#8f9590",throat:"#e8e6df",eye:"#1c1b1e",beak:"#2a292c",crest:"#1c1b1e",wing:"#6f7d4e",wingtip:"#4b5034",tail:"#6f7a52",tailtip:"#3c3f31",leg:"#4a3f35"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",crownstripe:"#f5a623",wingbars:"#f3f1ea"}},{species_sci:"Riparia riparia",species_common:"Bank Swallow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.85,colors:{back:"#6b5644",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#614d3d",cheek:"#665140",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#614d3d",wing:"#5e4a3a",wingtip:"#3f3229",tail:"#57463a",tailtip:"#4a3c31",leg:"#4a3a30"},marks:{bib:"#7a6452"}},{species_sci:"Sayornis phoebe",species_common:"Eastern Phoebe",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:1,colors:{back:"#6e6559",breast:"#e9e3cd",belly:"#efe7c3",crown:"#4d463f",cheek:"#5a5349",throat:"#f1eee2",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#4d463f",wing:"#5e564b",wingtip:"#3f3a34",tail:"#4a443d",tailtip:"#3a3530",leg:"#2a2826"},marks:{}},{species_sci:"Scolopax minor",species_common:"American Woodcock",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.25,colors:{back:"#2e231c",breast:"#c6844c",belly:"#be7940",crown:"#241d18",cheek:"#b3967b",throat:"#d9c7b2",eye:"#171516",beak:"#916b5d",crest:"#241d18",wing:"#786d64",wingtip:"#594332",tail:"#26201c",tailtip:"#bab3aa",leg:"#b88276"},marks:{eyestripe:"#291f18",eyering:"#ede9e0",forehead:"#bfb3a4",backbars:"#ba8958"}},{species_sci:"Seiurus aurocapilla",species_common:"Ovenbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.95,colors:{back:"#7d7a3e",breast:"#f3f1ea",belly:"#f1eee2",crown:"#2e2a22",cheek:"#9a9050",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#c9a99a",crest:"#2e2a22",wing:"#7d7a3e",wingtip:"#757240",tail:"#7a773e",tailtip:"#757240",leg:"#e0a8a8"},marks:{moustache:"#1c1b1e",eyering:"#f3f1ea",crownstripe:"#d6893a",streaks:"#1c1b1e"}},{species_sci:"Setophaga americana",species_common:"Northern Parula",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.82,colors:{back:"#586e87",breast:"#f7ce16",belly:"#f2f0e8",crown:"#566c85",cheek:"#50657d",throat:"#f7ce16",eye:"#1c1b1e",beak:"#c79a36",crest:"#566c85",wing:"#52667d",wingtip:"#333b45",tail:"#465463",tailtip:"#3b4654",leg:"#9c6b3e"},marks:{eyering:"#f3f1ea",bib:"#8a4117",backstripe:"#7b9148",wingbars:"#f3f1ea"}},{species_sci:"Setophaga caerulescens",species_common:"Black-throated Blue Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#3b598a",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#3b598a",cheek:"#1c1b1e",throat:"#1c1b1e",eye:"#141416",beak:"#1c1b1e",crest:"#3b598a",wing:"#344e7a",wingtip:"#2c3340",tail:"#314870",tailtip:"#26334a",leg:"#252429"},marks:{eyestripe:"#1c1b1e",nape:"#3b598a",flanks:"#1c1b1e"}},{species_sci:"Setophaga castanea",species_common:"Bay-breasted Warbler",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#7a7d7c",breast:"#efe8da",belly:"#f1ede3",crown:"#7e2a1e",cheek:"#1c1b1e",throat:"#8a3a22",eye:"#1c1b1e",beak:"#2a2a2c",crest:"#7e2a1e",wing:"#4a4c50",wingtip:"#2e2f33",tail:"#6b6e72",tailtip:"#6b6e72",leg:"#5a5050"},marks:{forehead:"#1c1b1e",bib:"#8a3a22",flanks:"#9a4a2a",wingbars:"#f3f1ea"}},{species_sci:"Setophaga cerulea",species_common:"Cerulean Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#3f86b3",breast:"#f1f2f0",belly:"#eef0ef",crown:"#3489bd",cheek:"#4d8cb3",throat:"#f2f3f1",eye:"#1c1b1e",beak:"#3b464f",crest:"#3489bd",wing:"#2a3e4d",wingtip:"#363d42",tail:"#2c4254",tailtip:"#263847",leg:"#3f454a"},marks:{bib:"#1e2d38",streaks:"#284152",wingbars:"#f2f3f1"}},{species_sci:"Setophaga citrina",species_common:"Hooded Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#63761e",breast:"#f2da18",belly:"#ebd41d",crown:"#1c1b1e",cheek:"#f7df16",throat:"#1c1b1e",eye:"#18171a",beak:"#262628",crest:"#1c1b1e",wing:"#53631d",wingtip:"#363b26",tail:"#58681e",tailtip:"#58681e",leg:"#dfbeba"},marks:{forehead:"#f7df16",nape:"#1c1b1e",bib:"#1c1b1e",tailsides:"#f3f1ea"}},{species_sci:"Setophaga coronata",species_common:"Yellow-rumped Warbler",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding (Myrtle)",crest:!1,size:.9,colors:{back:"#5f6c7f",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#5f6c7f",cheek:"#1c1b1e",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#5f6c7f",wing:"#4a4f5a",wingtip:"#2e3036",tail:"#2a2b30",tailtip:"#2a2b30",leg:"#1c1b1e"},marks:{eyebrow:"#f3f1ea",crownstripe:"#f2d22e",bib:"#1c1b1e",rump:"#f2d22e",flanks:"#f2d22e",wingbars:"#f3f1ea"}},{species_sci:"Setophaga discolor",species_common:"Prairie Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#787724",breast:"#f4d10d",belly:"#e6c817",crown:"#969219",cheek:"#f4d20e",throat:"#f5d40f",eye:"#1c1b1e",beak:"#353437",crest:"#969219",wing:"#4e4a2b",wingtip:"#3b3726",tail:"#423e2f",tailtip:"#363328",leg:"#3d3532"},marks:{eyestripe:"#1f1e1c",eyebrow:"#f5d612",moustache:"#1f1e1c",streaks:"#1f1e1c",wingbars:"#ead457",tailsides:"#f2f0e8"}},{species_sci:"Setophaga dominica",species_common:"Yellow-throated Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#525b63",breast:"#f2f0e8",belly:"#f2f0e8",crown:"#4c555d",cheek:"#1e1f22",throat:"#f7cf16",eye:"#161618",beak:"#1c1d20",crest:"#4c555d",wing:"#272a2e",wingtip:"#222528",tail:"#2b2f33",tailtip:"#2b2f33",leg:"#3b3530"},marks:{eyebrow:"#f3f1ea",eyering:"#f3f1ea",forehead:"#1e1f22",bib:"#f7cf16",wingbars:"#f3f1ea"}},{species_sci:"Setophaga fusca",species_common:"Blackburnian Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#1f1f26",breast:"#f5e49c",belly:"#f2efe4",crown:"#1c1c22",cheek:"#ff8c00",throat:"#ff6f00",eye:"#141416",beak:"#333136",crest:"#1c1c22",wing:"#222229",wingtip:"#282830",tail:"#222229",tailtip:"#222229",leg:"#4a4042"},marks:{eyestripe:"#1c1c22",eyebrow:"#ff8c00",crownstripe:"#ff9500",bib:"#ff7b00",wingpatch:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Setophaga magnolia",species_common:"Magnolia Warbler",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#2a2b2e",breast:"#f2d625",belly:"#efd62e",crown:"#8e959c",cheek:"#1c1b1e",throat:"#f2d625",eye:"#1c1b1e",beak:"#2a2a2c",crest:"#8e959c",wing:"#3a3c40",wingtip:"#4a4b4f",tail:"#3a3b3f",tailtip:"#1c1b1e",leg:"#6b5a4a"},marks:{eyebrow:"#f3f1ea",bib:"#1c1b1e",rump:"#f2d625",streaks:"#1c1b1e",wingpatch:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Setophaga palmarum",species_common:"Palm Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding (eastern)",crest:!1,size:.85,colors:{back:"#6a6845",breast:"#e3ce22",belly:"#cdd02c",crown:"#8f3819",cheek:"#6f6a52",throat:"#f4d616",eye:"#1c1b1e",beak:"#2d2926",crest:"#8f3819",wing:"#5e563b",wingtip:"#413c2f",tail:"#3b3c37",tailtip:"#343530",leg:"#3b332e"},marks:{eyestripe:"#433626",eyebrow:"#f2d61d",rump:"#9ba62b",streaks:"#7d3c1d"}},{species_sci:"Setophaga pensylvanica",species_common:"Chestnut-sided Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#6b703d",breast:"#f2f0ea",belly:"#f2f0ea",crown:"#dbd22c",cheek:"#f2f0ea",throat:"#f2f0ea",eye:"#1c1b1e",beak:"#343438",crest:"#dbd22c",wing:"#3b3a32",wingtip:"#2b2926",tail:"#353436",tailtip:"#353436",leg:"#46464c"},marks:{eyestripe:"#1f1e21",moustache:"#1f1e21",flanks:"#9e3d24",wingbars:"#e6e595"}},{species_sci:"Setophaga petechia",species_common:"Yellow Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#b4be10",breast:"#f9da08",belly:"#f5d40a",crown:"#964119",cheek:"#fce008",throat:"#fde208",eye:"#1c1b1e",beak:"#4b5054",crest:"#964119",wing:"#96a012",wingtip:"#5a6016",tail:"#98a114",tailtip:"#6b7217",leg:"#b5863b"},marks:{eyebrow:"#fce008",streaks:"#9c4518"}},{species_sci:"Setophaga pinus",species_common:"Pine Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.88,colors:{back:"#858536",breast:"#e2c312",belly:"#eceae2",crown:"#9fa01e",cheek:"#8d8c27",throat:"#e8ca10",eye:"#1c1b1e",beak:"#2b2c2f",crest:"#9fa01e",wing:"#4c4c4a",wingtip:"#383837",tail:"#4f504e",tailtip:"#3b3c3a",leg:"#3a3530"},marks:{eyering:"#f5df2d",wingbars:"#f0efe8",tailsides:"#f0efe8"}},{species_sci:"Setophaga ruticilla",species_common:"American Redstart",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#1e1e21",breast:"#1e1e21",belly:"#f3f1ea",crown:"#1e1e21",cheek:"#1e1e21",throat:"#1e1e21",eye:"#161414",beak:"#2a292d",crest:"#1e1e21",wing:"#1e1e21",wingtip:"#2c2623",tail:"#f58714",tailtip:"#1e1e21",leg:"#2b292c"},marks:{flanks:"#f58714",wingbars:"#f58714"}},{species_sci:"Setophaga striata",species_common:"Blackpoll Warbler",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.88,colors:{back:"#85877f",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#3a3a3c",crest:"#1c1b1e",wing:"#5a5a5e",wingtip:"#4a4a4f",tail:"#5e5f62",tailtip:"#55565a",leg:"#e09a3a"},marks:{moustache:"#1c1b1e",streaks:"#1c1b1e",wingbars:"#f3f1ea"}},{species_sci:"Setophaga tigrina",species_common:"Cape May Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#696624",breast:"#f2c116",belly:"#ebe4a4",crown:"#211f1d",cheek:"#b84d16",throat:"#f5c214",eye:"#1a191a",beak:"#262528",crest:"#211f1d",wing:"#383328",wingtip:"#2c2822",tail:"#332f29",tailtip:"#292622",leg:"#2b2725"},marks:{eyebrow:"#f2a616",nape:"#f7c914",rump:"#edc118",streaks:"#1e1d1b",wingpatch:"#f2f0ea"}},{species_sci:"Setophaga virens",species_common:"Black-throated Green Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#888c1f",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#888c1f",cheek:"#f7d10e",throat:"#1c1b1e",eye:"#18171a",beak:"#232225",crest:"#888c1f",wing:"#3e3d40",wingtip:"#2d2c30",tail:"#363538",tailtip:"#2d2c30",leg:"#2f2e31"},marks:{eyestripe:"#70731d",eyebrow:"#f7d10e",bib:"#1c1b1e",wingbars:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Sialia sialis",species_common:"Eastern Bluebird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#3a5fc4",breast:"#c8743a",belly:"#f3f1ea",crown:"#3d62c8",cheek:"#3a5cbf",throat:"#c27038",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#3d62c8",wing:"#3460cc",wingtip:"#2a4aa8",tail:"#3358c4",tailtip:"#26408f",leg:"#2a2629"},marks:{}},{species_sci:"Sitta canadensis",species_common:"Red-breasted Nuthatch",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#6a7f9c",breast:"#d99a5e",belly:"#cf8a4e",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#4a4c52",crest:"#1c1b1e",wing:"#6a7f9c",wingtip:"#4f5c70",tail:"#5f7290",tailtip:"#2a2a2e",leg:"#8a7a5a"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea"}},{species_sci:"Sitta carolinensis",species_common:"White-breasted Nuthatch",source:"hand",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description+notes",plumage:"adult male",crest:!1,size:.9,colors:{back:"#6d8299",breast:"#f3f1ea",belly:"#ebe6dd",crown:"#182033",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#303543",crest:"#f3f1ea",wing:"#5c6f84",wingtip:"#333d47",tail:"#5c6f84",tailtip:"#2b333c",leg:"#5c6066"},marks:{nape:"#1c2d42",tailsides:"#f3f1ea"}},{species_sci:"Spatula clypeata",species_common:"Northern Shoveler",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.5,colors:{back:"#2f2b27",breast:"#f3f1ea",belly:"#8a4626",crown:"#1d3328",cheek:"#2a5a45",throat:"#1f3a2c",eye:"#e8b820",beak:"#1c1b1e",crest:"#1d3328",wing:"#2b2a2c",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#e8752a"},marks:{wingpatch:"#8fb0cf",tailsides:"#f3f1ea"}},{species_sci:"Spatula discors",species_common:"Blue-winged Teal",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.4,colors:{back:"#5e4a36",breast:"#b48c62",belly:"#ad8760",crown:"#2c3140",cheek:"#58637a",throat:"#4c5468",eye:"#2a2420",beak:"#2a2c33",crest:"#2c3140",wing:"#5a4636",wingtip:"#3a3028",tail:"#3a3128",tailtip:"#2a2420",leg:"#e0a040"},marks:{spots:"#2e2620",wingpatch:"#8fb3d9"}},{species_sci:"Sphyrapicus varius",species_common:"Yellow-bellied Sapsucker",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#2a2926",breast:"#ece3b0",belly:"#efe8bf",crown:"#c8202a",cheek:"#f3f1ea",throat:"#c8202a",eye:"#1c1b1e",beak:"#2b2a2c",crest:"#c8202a",wing:"#1c1b1e",wingtip:"#1c1b1e",tail:"#1c1b1e",tailtip:"#1c1b1e",leg:"#6b6a66"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",moustache:"#1c1b1e",bib:"#1c1b1e",backbars:"#e6dcc0",wingspots:"#f3f1ea",wingpatch:"#f3f1ea"}},{species_sci:"Spinus pinus",species_common:"Pine Siskin",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#8a7a62",breast:"#ece6da",belly:"#f0ece2",crown:"#8a7a62",cheek:"#9a8a72",throat:"#e2dacb",eye:"#1c1b1e",beak:"#6e6a66",crest:"#8a7a62",wing:"#3a342c",wingtip:"#2e2a26",tail:"#2e2a26",tailtip:"#2e2a26",leg:"#5a4e46"},marks:{streaks:"#6e5e4c",wingbars:"#e8d24a",tailsides:"#e0cc3a"}},{species_sci:"Spinus tristis",species_common:"American Goldfinch",source:"hand",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#f3d825",breast:"#ffdf10",belly:"#ffe84a",crown:"#ffe122",cheek:"#ffe52f",throat:"#ffe21c",eye:"#1c1b1e",beak:"#f69539",crest:"#ffe122",wing:"#191921",wingtip:"#1c1b1e",tail:"#212028",tailtip:"#ede8d9",leg:"#b57e6a"},marks:{forehead:"#1c1b1e"}},{species_sci:"Spiza americana",species_common:"Dickcissel",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1,colors:{back:"#8a6e4e",breast:"#e6c84a",belly:"#ece6d4",crown:"#8c8c84",cheek:"#9a9a92",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#8f969c",crest:"#8c8c84",wing:"#8a6a4a",wingtip:"#6e5a44",tail:"#857560",tailtip:"#857560",leg:"#c9b49a"},marks:{eyebrow:"#e3c63a",bib:"#1c1b1e",wingpatch:"#c0622c"}},{species_sci:"Spizella passerina",species_common:"Chipping Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#9a7650",breast:"#c9cbcc",belly:"#dcdcd8",crown:"#b5482a",cheek:"#b9bcbe",throat:"#e6e5e0",eye:"#1c1b1e",beak:"#2e2d31",crest:"#b5482a",wing:"#8f6a45",wingtip:"#6e5640",tail:"#6b5a4a",tailtip:"#5c4c3f",leg:"#d9a38f"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",wingbars:"#ece6d8"}},{species_sci:"Spizella pusilla",species_common:"Field Sparrow",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#7d5238",breast:"#cbbba6",belly:"#efece4",crown:"#8f492c",cheek:"#9e968d",throat:"#dfd7cc",eye:"#1c1b1e",beak:"#df8475",crest:"#8f492c",wing:"#734a32",wingtip:"#524236",tail:"#6e5e50",tailtip:"#645548",leg:"#c98a76"},marks:{eyering:"#f3f1ea",wingbars:"#efeae0"}},{species_sci:"Spizelloides arborea",species_common:"American Tree Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.95,colors:{back:"#9a6a40",breast:"#c9c4ba",belly:"#ece6da",crown:"#b5552c",cheek:"#b9b9b6",throat:"#cbc9c3",eye:"#1c1b1e",beak:"#d9a83a",crest:"#b5552c",wing:"#a3622f",wingtip:"#5e4a3a",tail:"#5d4f45",tailtip:"#5d4f45",leg:"#4f3f36"},marks:{eyestripe:"#a8522e",bib:"#5c4838",flanks:"#d4b089",wingbars:"#f3f1ea"}},{species_sci:"Stelgidopteryx serripennis",species_common:"Northern Rough-winged Swallow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#7a6a57",breast:"#a99b88",belly:"#efece4",crown:"#72614f",cheek:"#7f6f5c",throat:"#b8ab98",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#72614f",wing:"#6c5c4a",wingtip:"#4c4035",tail:"#5a4b3d",tailtip:"#4c4035",leg:"#3a3230"},marks:{}},{species_sci:"Sterna forsteri",species_common:"Forster's Tern",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.35,colors:{back:"#cfd4dc",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#141416",beak:"#ee4b18",crest:"#1c1b1e",wing:"#d4d8e0",wingtip:"#9ea4ae",tail:"#c6ccd5",tailtip:"#b8bec8",leg:"#f04816"},marks:{eyestripe:"#1c1b1e",nape:"#1c1b1e",rump:"#f3f1ea",tailsides:"#f3f1ea"}},{species_sci:"Sterna hirundo",species_common:"Common Tern",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.35,colors:{back:"#c4c8ce",breast:"#eceef0",belly:"#f3f1ea",crown:"#1c1b1e",cheek:"#f3f1ea",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#d8302a",crest:"#1c1b1e",wing:"#c4c8ce",wingtip:"#a4a9b1",tail:"#e6e8eb",tailtip:"#f3f1ea",leg:"#d8352a"},marks:{eyestripe:"#1c1b1e",nape:"#1c1b1e"}},{species_sci:"Strix varia",species_common:"Barred Owl",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult (sexes alike)",crest:!1,size:1.5,colors:{back:"#86705e",breast:"#ece6dc",belly:"#efeae1",crown:"#97816f",cheek:"#d9d3ca",throat:"#e6dfd4",eye:"#2a1e18",beak:"#e3c86a",crest:"#97816f",wing:"#7d6655",wingtip:"#6e5a4b",tail:"#86705e",tailtip:"#a8988a",leg:"#e3d9c8"},marks:{bib:"#a8927e",backbars:"#e5ddd0",streaks:"#7a5640",wingspots:"#e5dccd"}},{species_sci:"Sturnella magna",species_common:"Eastern Meadowlark",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.25,colors:{back:"#8a6a45",breast:"#f2c420",belly:"#e8dec4",crown:"#3e3226",cheek:"#dcd8cc",throat:"#f2c420",eye:"#1c1b1e",beak:"#a39e96",crest:"#3e3226",wing:"#8d7049",wingtip:"#7a6448",tail:"#7d6544",tailtip:"#7d6544",leg:"#d9b8a5"},marks:{eyestripe:"#3e3226",eyebrow:"#ece6d6",crownstripe:"#d9cdb5",bib:"#1c1b1e",tailsides:"#f3f1ea"}},{species_sci:"Sturnus vulgaris",species_common:"European Starling",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.15,colors:{back:"#1f2628",breast:"#1f2230",belly:"#1d1f28",crown:"#1e2829",cheek:"#1f2629",throat:"#25202e",eye:"#2a1e18",beak:"#e8c32e",crest:"#1e2829",wing:"#23272b",wingtip:"#2c2a2a",tail:"#222324",tailtip:"#222324",leg:"#d98a84"},marks:{}},{species_sci:"Tachycineta bicolor",species_common:"Tree Swallow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.95,colors:{back:"#1f6688",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#1f6688",cheek:"#1d5a78",throat:"#f3f1ea",eye:"#2a1e18",beak:"#1c1b1e",crest:"#1f6688",wing:"#2b4560",wingtip:"#26262c",tail:"#2a2c33",tailtip:"#25262b",leg:"#9b7f6e"},marks:{}},{species_sci:"Thryothorus ludovicianus",species_common:"Carolina Wren",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#8f5a32",breast:"#c79552",belly:"#bf8a4e",crown:"#8a4a26",cheek:"#b8a68e",throat:"#ebe3d3",eye:"#1c1b1e",beak:"#6e6660",crest:"#8a4a26",wing:"#8a5530",wingtip:"#7a4a2a",tail:"#8a5530",tailtip:"#6a3e24",leg:"#c9958c"},marks:{eyestripe:"#4a2e1c",eyebrow:"#f3f1ea"}},{species_sci:"Toxostoma rufum",species_common:"Brown Thrasher",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#b0612e",breast:"#ecdcbf",belly:"#efe5d0",crown:"#b0612e",cheek:"#a07658",throat:"#f1eadb",eye:"#e8c12a",beak:"#3a3634",crest:"#b0612e",wing:"#ad5e2c",wingtip:"#9c5226",tail:"#b0612e",tailtip:"#a85a2a",leg:"#a87a68"},marks:{streaks:"#3a2a20",wingbars:"#efe6d4"}},{species_sci:"Tringa flavipes",species_common:"Lesser Yellowlegs",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.3,colors:{back:"#665a50",breast:"#bdb7ae",belly:"#f3f1ea",crown:"#7a7068",cheek:"#b5afa6",throat:"#e9e6df",eye:"#1c1b1e",beak:"#2a292b",crest:"#7a7068",wing:"#6a5d52",wingtip:"#3a332e",tail:"#dedad1",tailtip:"#857d73",leg:"#efb81f"},marks:{eyering:"#f3f1ea",rump:"#f3f1ea",wingspots:"#ebe7de"}},{species_sci:"Tringa melanoleuca",species_common:"Greater Yellowlegs",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.35,colors:{back:"#4a4642",breast:"#e4e2dc",belly:"#f3f1ea",crown:"#858482",cheek:"#c4c3bf",throat:"#e8e6e0",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#858482",wing:"#4a4642",wingtip:"#2e2c2b",tail:"#bdbab3",tailtip:"#6b6660",leg:"#e0a52a"},marks:{eyering:"#f3f1ea",streaks:"#3a3836",wingspots:"#f3f1ea"}},{species_sci:"Tringa semipalmata",species_common:"Willet",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:1.35,colors:{back:"#786f64",breast:"#d2cdc4",belly:"#edeae3",crown:"#524a42",cheek:"#877f75",throat:"#e3dfd7",eye:"#1c1b1e",beak:"#5a5c63",crest:"#524a42",wing:"#786f64",wingtip:"#2e2b28",tail:"#9c958c",tailtip:"#7a736b",leg:"#6e767a"},marks:{eyering:"#f3f1ea",backbars:"#3b342d",rump:"#f3f1ea",streaks:"#4a423a"}},{species_sci:"Tringa solitaria",species_common:"Solitary Sandpiper",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:1.3,colors:{back:"#5a4b3b",breast:"#968470",belly:"#f3f1ea",crown:"#65543f",cheek:"#8a7864",throat:"#d9d1c3",eye:"#1c1b1e",beak:"#2c2a29",crest:"#65543f",wing:"#4f4234",wingtip:"#2f2a25",tail:"#3a3430",tailtip:"#2f2a26",leg:"#a9a14c"},marks:{eyering:"#f3f1ea",wingspots:"#ece6d6",tailsides:"#e8e4da"}},{species_sci:"Troglodytes aedon",species_common:"House Wren",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.8,colors:{back:"#7a5a3e",breast:"#d8d0c2",belly:"#c4b09a",crown:"#7d6048",cheek:"#9a8470",throat:"#e2dbcf",eye:"#1c1b1e",beak:"#5e544c",crest:"#7d6048",wing:"#7e5838",wingtip:"#6e4e34",tail:"#80583a",tailtip:"#6a4a30",leg:"#c49a8c"},marks:{eyering:"#e6ddd0"}},{species_sci:"Troglodytes hiemalis",species_common:"Winter Wren",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.8,colors:{back:"#7a5233",breast:"#94704e",belly:"#7a5839",crown:"#77502f",cheek:"#8c6847",throat:"#a3805e",eye:"#1c1b1e",beak:"#4a3f38",crest:"#77502f",wing:"#6e4a2e",wingtip:"#5e3f28",tail:"#6e4a2e",tailtip:"#5a3c26",leg:"#c08a6e"},marks:{eyebrow:"#c4a37c",wingspots:"#c9a57e"}},{species_sci:"Turdus migratorius",species_common:"American Robin",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.2,colors:{back:"#55565c",breast:"#c8622a",belly:"#c2612c",crown:"#1f1e22",cheek:"#232226",throat:"#2a292d",eye:"#2a1c14",beak:"#e6b022",crest:"#1f1e22",wing:"#4a4b51",wingtip:"#3a3a40",tail:"#2e2e33",tailtip:"#2a2a2e",leg:"#5a4a40"},marks:{eyering:"#f3f1ea"}},{species_sci:"Tyrannus tyrannus",species_common:"Eastern Kingbird",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.1,colors:{back:"#5a5d63",breast:"#ecebe6",belly:"#f3f1ea",crown:"#2a2b30",cheek:"#2f3035",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#1c1b1e",crest:"#2a2b30",wing:"#55575c",wingtip:"#3a3b3f",tail:"#26262a",tailtip:"#f3f1ea",leg:"#1c1b1e"},marks:{}},{species_sci:"Vermivora chrysoptera",species_common:"Golden-winged Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#73777c",breast:"#eff0ec",belly:"#dcdfe0",crown:"#73777c",cheek:"#f3f1ea",throat:"#1c1b1e",eye:"#181719",beak:"#262729",crest:"#73777c",wing:"#5d6061",wingtip:"#3b3c39",tail:"#5e6266",tailtip:"#4e5155",leg:"#3a3936"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",forehead:"#f6d014",bib:"#1c1b1e",wingpatch:"#e5c51a"}},{species_sci:"Vermivora cyanoptera",species_common:"Blue-winged Warbler",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.85,colors:{back:"#7e8e26",breast:"#f0cf07",belly:"#e6ca12",crown:"#f4c800",cheek:"#edd00a",throat:"#f4ce04",eye:"#1c1b1e",beak:"#26282b",crest:"#f4c800",wing:"#566a78",wingtip:"#43525d",tail:"#4f616d",tailtip:"#43525d",leg:"#58554c"},marks:{eyestripe:"#1c1b1e",wingbars:"#f2f0e8"}},{species_sci:"Vireo flavifrons",species_common:"Yellow-throated Vireo",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.95,colors:{back:"#7d8743",breast:"#e6cf22",belly:"#f2f1eb",crown:"#8c962e",cheek:"#9aa32e",throat:"#edd61f",eye:"#1c1b1e",beak:"#4d565e",crest:"#8c962e",wing:"#484a47",wingtip:"#2e2f2d",tail:"#454745",tailtip:"#363836",leg:"#57636c"},marks:{eyering:"#fae628",rump:"#767d80",wingbars:"#f3f1ea"}},{species_sci:"Vireo gilvus",species_common:"Warbling Vireo",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:.9,colors:{back:"#8c8872",breast:"#eeede3",belly:"#e7e5cc",crown:"#888474",cheek:"#b0aa98",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#968579",crest:"#888474",wing:"#7d7661",wingtip:"#67604e",tail:"#7a7460",tailtip:"#7a7460",leg:"#6b6e75"},marks:{eyebrow:"#f3f1ea",flanks:"#dddaa4"}},{species_sci:"Vireo griseus",species_common:"White-eyed Vireo",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult, breeding",crest:!1,size:.88,colors:{back:"#6b7430",breast:"#f1efe6",belly:"#ecead9",crown:"#6e7438",cheek:"#8d8f86",throat:"#f2f0e8",eye:"#eff1f3",beak:"#2b2c2f",crest:"#6e7438",wing:"#3d3f2c",wingtip:"#363828",tail:"#53582d",tailtip:"#484c28",leg:"#4d5259"},marks:{eyering:"#e5c717",frontlet:"#e5c717",flanks:"#dbd43b",wingbars:"#f2f0e4"}},{species_sci:"Vireo olivaceus",species_common:"Red-eyed Vireo",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult breeding",crest:!1,size:.95,colors:{back:"#6d7442",breast:"#f2f0e8",belly:"#eeede3",crown:"#676d70",cheek:"#9e997b",throat:"#f3f1ea",eye:"#9a1f24",beak:"#48494b",crest:"#676d70",wing:"#636a3c",wingtip:"#464935",tail:"#565b3d",tailtip:"#4c5037",leg:"#646973"},marks:{eyestripe:"#373834",eyebrow:"#f3f1ea"}},{species_sci:"Vireo philadelphicus",species_common:"Philadelphia Vireo",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult, breeding (sexes alike)",crest:!1,size:.85,colors:{back:"#7d7f5e",breast:"#e4d87e",belly:"#ece8cc",crown:"#6f706a",cheek:"#b8b69c",throat:"#e8de8e",eye:"#1c1b1e",beak:"#4a4a4d",crest:"#6f706a",wing:"#7a7352",wingtip:"#5f5a45",tail:"#6c6a51",tailtip:"#66644c",leg:"#7a8290"},marks:{eyestripe:"#4e4d48",eyebrow:"#eeeadc"}},{species_sci:"Vireo solitarius",species_common:"Blue-headed Vireo",source:"generated",model:"google/gemini-4-carbon",generated:"2026-12-18",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:.9,colors:{back:"#7d8645",breast:"#f3f1ea",belly:"#f3f1ea",crown:"#687382",cheek:"#687382",throat:"#f3f1ea",eye:"#1c1b1e",beak:"#3e434a",crest:"#687382",wing:"#3f4236",wingtip:"#494c3c",tail:"#494c3c",tailtip:"#494c3c",leg:"#555e6b"},marks:{eyering:"#f3f1ea",flanks:"#cbd14e",wingbars:"#f2f2d9"}},{species_sci:"Zenaida macroura",species_common:"Mourning Dove",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.25,colors:{back:"#a08a6c",breast:"#d9a988",belly:"#d8bf9a",crown:"#aaa3a2",cheek:"#d6ab84",throat:"#dcb48e",eye:"#1c1b1e",beak:"#2a2a2e",crest:"#aaa3a2",wing:"#a38b6a",wingtip:"#6e6a68",tail:"#8a7c66",tailtip:"#e8e4da",leg:"#d77a7a"},marks:{eyering:"#8fb4d6",wingspots:"#1c1b1e"}},{species_sci:"Zonotrichia albicollis",species_common:"White-throated Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding (white-striped morph)",crest:!1,size:1.1,colors:{back:"#8a5a35",breast:"#b8b9ba",belly:"#dcdad5",crown:"#1c1b1e",cheek:"#a9abad",throat:"#f3f1ea",eye:"#3a2a20",beak:"#5a5a60",crest:"#1c1b1e",wing:"#95562c",wingtip:"#7a5236",tail:"#8a6440",tailtip:"#7a5638",leg:"#d9a38a"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",crownstripe:"#f3f1ea",wingbars:"#f3f1ea"}},{species_sci:"Zonotrichia leucophrys",species_common:"White-crowned Sparrow",source:"generated",model:"anthropic/claude-opus-5.5",generated:"2026-12-17",basis:"portrait+description",plumage:"adult male, breeding",crest:!1,size:1.05,colors:{back:"#8a6f55",breast:"#b9b8b3",belly:"#cdc4b5",crown:"#1c1b1e",cheek:"#a9a9a6",throat:"#cfcfca",eye:"#2a1f1a",beak:"#e08a5a",crest:"#1c1b1e",wing:"#8f5a36",wingtip:"#7a6350",tail:"#8a7865",tailtip:"#7d6c5b",leg:"#d9916a"},marks:{eyestripe:"#1c1b1e",eyebrow:"#f3f1ea",crownstripe:"#f3f1ea",wingbars:"#f3f1ea"}}]};var bf={"Accipiter cooperii":{forms:{adult:{paint:"coopers-hawk-adult.png",weight:2},immature:{paint:"coopers-hawk-immature.png",weight:1,colors:{back:"#5a4636",breast:"#e6dccb",belly:"#f1ece0",crown:"#5c4532",cheek:"#8a6d52",throat:"#efe8da",eye:"#e2d473",wing:"#5e4a3a",wingtip:"#48392d",tail:"#8f8172",tailtip:"#40322a",leg:"#e3cc58"}}}},"Anas platyrhynchos":{forms:{Male:{paint:"mallard-male.png"},Female:{paint:"mallard-female.png",colors:{back:"#67462f",breast:"#986940",belly:"#b79165",crown:"#563e2a",cheek:"#c79f70",throat:"#b49672",eye:"#291b12",beak:"#b46f37",wing:"#715338",wingtip:"#44362f",tail:"#5d4230",tailtip:"#e1c499",leg:"#d76b29"},marks:{bib:null,rump:null,tailsides:null,eyestripe:"#493629",eyebrow:"#dfba88"}}}},"Cardinalis cardinalis":{companions:!0,forms:{male:{paint:"northern-cardinal-male.png"},female:{paint:"northern-cardinal-female.png",colors:{back:"#958676",breast:"#dba96d",belly:"#e7cea2",crown:"#b09676",cheek:"#d0a577",throat:"#493c39",crest:"#d65a34",wing:"#95554a",wingtip:"#b64632",tail:"#c74f39",tailtip:"#813935"}}}},"Colaptes auratus":{forms:{"yellow-shafted":{paint:"northern-flicker-yellow.png"},"red-shafted":{paint:"northern-flicker-red.png",colors:{crown:"#887568",cheek:"#a69890",throat:"#b6afa7"},marks:{moustache:"#e43422",nape:null}}}},"Cyanocitta cristata":"blue-jay.png","Dryobates pubescens":{forms:{male:{paint:"downy-woodpecker-male.png"},female:{paint:"downy-woodpecker-female.png",marks:{nape:null}}}},"Dryobates villosus":{forms:{male:{paint:"hairy-woodpecker-male.png"},female:{paint:"hairy-woodpecker-female.png",marks:{nape:null}}}},"Dryocopus pileatus":"pileated-woodpecker.png","Haemorhous mexicanus":{forms:{"Male Red":{paint:"house-finch-red.png",weight:5},"Male Yellow":{paint:"house-finch-yellow.png",weight:1,colors:{breast:"#e6b758",crown:"#d69e38",cheek:"#a4865f",throat:"#edb641",crest:"#d69e38"},marks:{forehead:"#edb641",rump:"#edb641"}},Female:{paint:"house-finch-female.png",weight:6,colors:{back:"#918170",breast:"#d3c4ae",crown:"#998775",cheek:"#b19d86",throat:"#cbbda9",crest:"#998775"},marks:{eyering:"#c6b69f",forehead:null,rump:null}}}},"Junco hyemalis":{forms:{"slate-colored":{paint:"dark-eyed-junco-slate.png",weight:5},"red-backed":{paint:"dark-eyed-junco-red.png",weight:1,colors:{back:"#a95f3b",breast:"#b3b2b5",belly:"#e2dfdd",crown:"#888897",cheek:"#a5a5b1",throat:"#d5d2ce",beak:"#625d67",wing:"#747585"}}}},"Melanerpes carolinus":"red-bellied-woodpecker.png","Passer domesticus":{forms:{Male:{paint:"house-sparrow-male.png",weight:1},"Male Breeding":{paint:"house-sparrow-breeding.png",weight:1,colors:{back:"#7e4929",breast:"#dad7d3",belly:"#eae6de",crown:"#929092",cheek:"#f3ece0",throat:"#19171c",beak:"#24232a",crest:"#929092",wing:"#984623"},marks:{eyestripe:"#19171c",eyebrow:"#8b3c21",nape:"#83311e",bib:"#19171c"}},Female:{paint:"house-sparrow-female.png",weight:2,colors:{back:"#93714e",breast:"#d6c9b3",belly:"#e5dac4",crown:"#917557",cheek:"#c7ae90",throat:"#e7d8bc",beak:"#947250",crest:"#917557",wing:"#97714a"},marks:{eyestripe:"#634931",eyebrow:"#edce99",nape:null}}}},"Poecile atricapillus":"black-capped-chickadee.png","Sitta carolinensis":"white-breasted-nuthatch.png","Spinus tristis":{forms:{"Breeding Male":{paint:"american-goldfinch-breeding.png",weight:1},Male:{paint:"american-goldfinch-male.png",weight:1,colors:{back:"#99826a",breast:"#ceb28a",belly:"#f1e7d7",crown:"#ac914d",cheek:"#e2c364",throat:"#ead570",beak:"#897168",crest:"#ac914d",wing:"#29272a",tail:"#302c2b"},marks:{forehead:null}},Female:{paint:"american-goldfinch-female.png",weight:2,colors:{back:"#9f994d",breast:"#edd857",belly:"#f4e8ac",crown:"#b8aa48",cheek:"#dbc64f",throat:"#f4da37",beak:"#e89046",crest:"#b8aa48",wing:"#343033",tail:"#393432"},marks:{forehead:null}}}}};var Ya=["back","breast","belly","crown","cheek","throat","eye","beak","crest","wing","wingtip","tail","tailtip","leg"],Mf=["eyestripe","eyebrow","moustache","eyering","crownstripe","forehead","frontlet","nape","bib","backstripe","backbars","rump","flanks","streaks","spots","wingbars","wingspots","wingpatch","tailsides"],Ys="mark_",K_={colors:{}},vf=gf.species,_u="Dryobates pubescens",qa="Colaptes auratus",yu="Dryobates villosus",Qi="Junco hyemalis",qs="Dryocopus pileatus",Yr="Melanerpes carolinus",Xr=/^#[0-9a-f]{6}$/i,_f=/^[a-z0-9-]+\.png$/,wf=bf,gu=new Map,xu=new Map,Z_=new Map,bu=new Set,$_=4;for(let[i,e]of Object.entries(wf)){if(typeof e=="string"){_f.test(e)&&(gu.set(i,e),bu.add(e));continue}let t=Object.keys(e.forms).filter(n=>_f.test(e.forms[n].paint)).slice(0,$_);if(t.length){gu.set(i,e.forms[t[0]].paint),t.length>1&&(xu.set(i,t),Z_.set(i,t.map(n=>{let s=e.forms[n].weight;return typeof s=="number"&&Number.isFinite(s)&&s>0?s:1})));for(let n of t)bu.add(e.forms[n].paint)}}function Mu(i){return xu.get(i)}var j_=gu,Sf=[...bu];function J_(i){let e={};for(let r of Ya){let o=i.colors[r];typeof o=="string"&&Xr.test(o)&&(e[r]=o)}let t={};for(let r of Mf){let o=i.marks?.[r];typeof o=="string"&&Xr.test(o)&&(t[r]=o)}let n={colors:e,marks:t,crest:i.crest===!0,size:Number.isFinite(i.size)?i.size:1},s=j_.get(i.species_sci);return s&&(n.paint=s),n}var Q_=new Map(vf.map(i=>[i.species_sci,J_(i)]));function qr(i,e){let t=Q_.get(i)??K_,n=wf[i];if(!e||typeof n!="object"||!xu.get(i)?.includes(e))return t;let s=n.forms[e],r={...t.colors},o={...t.marks};for(let a of Ya){let c=s.colors?.[a];c&&Xr.test(c)&&(r[a]=c)}for(let a of Mf){let c=s.marks?.[a];c===null?delete o[a]:c&&Xr.test(c)&&(o[a]=c)}return{...t,paint:s.paint,colors:r,marks:o}}var yf="#f4f0e6",ey="#9aa0a8";function Ef(i){if(!Xr.test(i))return yf;let e=[1,3,5].map(o=>parseInt(i.slice(o,o+2),16)),t=(.2126*e[0]+.7152*e[1]+.0722*e[2])/255,n=t>.8?ey:yf,s=t>.8?.5:t<.12?.22:.62,r=[1,3,5].map(o=>parseInt(n.slice(o,o+2),16));return"#"+e.map((o,a)=>Math.round(o+(r[a]-o)*s).toString(16).padStart(2,"0")).join("")}var ty=["Anas","Mareca","Spatula","Aix","Aythya","Bucephala","Lophodytes","Mergus","Clangula","Oxyura","Melanitta","Histrionicus","Somateria"],ny={Meleagris:"turkey",Phasianus:"pheasant",...Object.fromEntries(ty.map(i=>[i,"duck"]))};function vu(i){return ny[i.split(" ")[0]]??null}var kw=vf.map(i=>i.species_sci),$e=(i,e,t,n=[1,1],s)=>({shape:i,style:e,span:t,flock:n,...s?{neck:s}:{}}),Un=(i,e)=>({...$e("hawk","soar",i),manner:e}),iy=["Hirundo","Tachycineta","Petrochelidon","Stelgidopteryx","Riparia","Progne"],sy=["Charadrius","Tringa","Calidris","Actitis","Limosa","Numenius","Pluvialis","Bartramia","Gallinago","Scolopax"],xf={Buteo:Un(2.4,"buteo"),Haliaeetus:Un(3,"eagle"),Aquila:Un(3,"eagle"),Pandion:Un(2.6,"osprey"),Circus:Un(2.3,"harrier"),Cathartes:Un(3,"vulture"),Coragyps:Un(2.8,"eagle"),Accipiter:Un(1.7,"accipiter"),Astur:Un(1.9,"accipiter"),Falco:$e("falcon","dash",1.4),Strix:$e("owl","glide",2.1),Bubo:$e("owl","glide",2.4),Tyto:$e("owl","glide",2),Asio:$e("owl","glide",1.9),Megascops:$e("owl","glide",1.2),Aegolius:$e("owl","glide",1),Branta:$e("goose","skein",2.6,[5,9],"crown"),Anser:$e("goose","skein",2.6,[5,9],"crown"),Chen:$e("goose","skein",2.4,[5,9],"crown"),Anser_caerulescens:$e("goose","skein",2.4,[5,9],"throat"),Cygnus:$e("goose","line",3,[2,4],"throat"),Antigone:$e("crane","line",3,[2,4],"breast"),Grus:$e("crane","line",3,[2,4],"breast"),Gavia:$e("goose","flap",2.2,[1,1],"crown"),Phalacrocorax:$e("goose","skein",2.2,[3,7],"back"),Nannopterum:$e("goose","skein",2.2,[3,7],"back"),Ardea:$e("heron","flap",2.7,[1,1],"breast"),Egretta:$e("heron","flap",2,[1,1],"throat"),Nycticorax:$e("heron","flap",2,[1,1],"breast"),Butorides:$e("heron","flap",1.4,[1,1],"breast"),Botaurus:$e("heron","flap",2,[1,1],"breast"),Larus:$e("falcon","flap",2.4,[1,3]),Leucophaeus:$e("falcon","flap",1.9,[1,3]),Hydroprogne:$e("falcon","flap",2.1,[1,2]),Sterna:$e("falcon","flap",1.7,[1,2]),...Object.fromEntries(iy.map(i=>[i,$e("falcon","dart",.85,[2,4])])),Chaetura:$e("falcon","dart",.8,[2,4]),Chordeiles:$e("falcon","dart",1.2,[1,2]),...Object.fromEntries(sy.map(i=>[i,$e("falcon","dash",1,[1,4])])),Megaceryle:$e("falcon","dash",1.2),Accipiter_cooperii:{...Un(1.7,"accipiter"),shape:"accipiter"}};function wu(i){let[e,t]=i.split(" ");return xf[`${e}_${t}`]??xf[e]??null}var Tf=["hawk","falcon","owl","goose","crane","heron","accipiter"];function Af(i){let e=vu(i);if(e)return{kind:"ground",ground:e};let t=wu(i);return t?{kind:"flier",fly:t}:{kind:"perch"}}var ry={body:-.12,head:.08,peck:0},oy={body:-.21,head:.155,peck:-.25},ay={body:-.3,head:.2,peck:-.3},cy={body:-.21,head:.155,peck:0},ly={body:-.21,head:.155,peck:-.3};function js(i){if(i===Yr)return oy;if(i===qs)return ay;if(i===_u)return cy;if(i===yu)return ly;if(i===qa)return ry}var uy=new WeakMap,hy=new WeakMap,dy=new WeakMap,$s=new WeakMap,Ks=.9,Kr=.305,Ka=[[-.11,.08,-.153,-.02,-.161,-.025],[-.09875,.02818,-.145,-.046,-.151,-.05],[-.08,-.02789,-.122,-.082,-.128,-.08],[-.053125,-.05104,-.088,-.115,-.084,-.119],[-.02,-.06193,-.043,-.132,-.037,-.144],[.018125,-.06952,.015,-.149,.02,-.164],[.06,-.07164,.061,-.145,.079,-.171],[.105,-.06947,.116,-.122,.115,-.151],[.15,-.06183,.134,-.085,.149,-.113],[.1925,-.0472,.164,-.045,.183,-.062],[.23,-.02769,.197,-.01,.205,-.021],[.258438,-.00482,.227,.014,.236,.01],[.28,.02115,.257,.031,.264,.03],[.295625,.05363,.287,.055,.286,.047],[Kr,.08,Kr,.08,Kr,.08]];function fy(i,e){let t=e?2:4,n=i.clone(),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r),l=1;for(;l<Ka.length-1&&c>Ka[l][0];)l++;let u=Ka[l-1],d=Ka[l],h=Ze.clamp((c-u[0])/(d[0]-u[0]),0,1),f=Ze.lerp(u[1],d[1],h),g=Ze.lerp(u[t],d[t],h),_=Ze.lerp(u[t+1],d[t+1],h),m=1-Ze.smoothstep(a,f,e?.103:.105);if(!e){let S=(1-Ze.smoothstep(c,-.12,.113))*(1-m),v=Ze.smoothstep(a,.166,.253);s.setXYZ(r,o*(1-.1*m-.06*v),a+(_-f)*m-.021*v-.094*S,c+(g-c)*m-.056*S);continue}let p=(1-Ze.smoothstep(c,-.117,-.004))*(1-m),M=Ze.smoothstep(a,.142,.244);s.setXYZ(r,o*(1-.075*m-.03*M),a+(_-f)*m-.014*M-.067*p,c+(g-c)*m-.033*p)}return n}function py(i){let e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t),o=Ze.smoothstep(r,.285,.459),a=.0605*o*(1-.32*Ze.smoothstep(r,.411,.448))*(1-Ze.smoothstep(s,0,.214));e.setXYZ(t,n*(1-.14*o),s+a*.665,r-a*.767)}}var Zs=[.14,.129,.185];function my(i,e,t){let n=e?.56:.85,s=e?.004:t?-.003:0,r=i.clone(),o=r.attributes.position;for(let a=0;a<o.count;a++){let c=o.getX(a);o.setXYZ(a,Math.sign(c)*(Zs[0]+s+(Math.abs(c)-Zs[0])*n),Zs[1]+(o.getY(a)-Zs[1])*n,Zs[2]+(o.getZ(a)-Zs[2])*n)}return r}function Cf(i){return $s.get(i)}function Pf(i){let e={value:0,barred:!1,songbird:!0};$s.set(i,e);for(let t of["wing_L_1","wing_R_1"]){let n=i.getObjectByName(t);n&&$s.set(n,e)}}function Zr(i,e){let t=i.index?i.toNonIndexed():i.clone(),{position:n,uv:s}=t.attributes;for(let r=0;r<n.count;r++){let o=n.getZ(r),a=Math.max(0,-.25*o-.023,.21*o-.026),c=Math.atan2(n.getX(r),a-n.getY(r)),l=374-o*255;if(e){let u=Math.asin(Math.max(-1,Math.min(1,(o+.045)/.445))),d=Math.max(0,(o-.18)/.22);n.setXYZ(r,n.getX(r)*(1-d*.16),n.getY(r)+d*.03,o+d*.067),l=384-u*77}s.setXY(r,l/512,(128+c*116/Math.PI)/512)}for(let r=0;r<s.count;r+=3){let o=s.getY(r),a=s.getY(r+1),c=s.getY(r+2);if(!(Math.max(o,a,c)-Math.min(o,a,c)<116/512))for(let l=r;l<r+3;l++)s.getY(l)<128/512&&s.setY(l,Math.min(254/512,s.getY(l)+232/512))}return t}var Rf=[[0,-.5],[.65,-1],[.95,-.68],[1,0],[.95,.68],[.65,1],[0,.5]],gy=[.58,0],by=[[.11,.32],[.23,.35],[.36,.35],[.48,.32],[.59,.27],[.68,.19],[.72,.09],[.69,-.01],[.58,-.073]];function _y(i,e,t){if(i==="tail"||i==="tailtip"){let n=Math.abs(e-3);return n===0?5:n===3?7:6}return i==="wingtip"?e<3?2:e<5?3:4:t?1:0}function yy(i,e,t){let n=i.geometry.clone(),s=n.attributes.uv,r=n.index;if(!r||r.count%42!==0)return n;let o=i.parent?.name.startsWith("wing_R"),a=e==="tail"||e==="tailtip",c=t?32:64;for(let l=0;l<r.count;l+=42){let u=i.parent?.name.endsWith("_1")===!0&&e==="wing"&&l<294,d=l/42,h=e==="wingtip"&&by[d],f=t?_y(e,d,u):a?3:e==="wingtip"?2:u?1:0;for(let g=0;g<7;g++){let _=[Rf[(g+6)%7],Rf[g],gy];for(let m of[0,1]){let p=m===1,M=(f+.5)*c+(p?256:0);for(let S=0;S<3;S++){let[v,E]=_[p!==o?2-S:S],T=r.getX(l+g*6+m*3+S);if(h){let b=.114-d*.025,[w,N]=h,A=t&&d>=5,P=v>.9?A?.016:.028:.061,k=E*P/Math.hypot(w,N-b),F=n.attributes.position,C=A?w+.045:w;F.setX(T,(o?-1:1)*(v*C-k*(N-b))),F.setZ(T,-b-v*(N-b)-k*w)}if(t&&a){let b=n.attributes.position;b.setX(T,1.19*b.getX(T)),b.setZ(T,b.getZ(T)+Math.abs(d-3)*.015*v)}s.setXY(T,(M+c*(7/16)*E)/512,(267+235*v)/512)}}}}return n}function kf(i,e,t){let n=$s.get(i);n&&(n.value=1-t,!n.songbird&&(n.barred&&(i.scale.x*=1+.13*t,i.rotation.y+=Math.sign(i.position.x)*.06*t),i.scale.z*=1-(n.barred?.084:.23)*t,e.scale.x=1-.09*t,e.scale.z*=1-.26*t))}function If(i,e){let t=e===qs,n=e===_u,s=e===yu,r=e===Yr||t||n||s,o=t?dy:r?hy:uy,a={value:0,barred:r};$s.set(i,a);for(let h of["wing_L_1","wing_R_1"]){let f=i.getObjectByName(h);f&&($s.set(f,a),r&&(f.position.z+=.02))}for(let h of["beak_upper","beak_lower"]){let f=i.getObjectByName(h);f&&(r?(t?f.scale.set(1.2,1.3,1.95).divideScalar(Ks):n?f.scale.set(.85,.85,.92).divideScalar(Ks):s?f.scale.set(1.14,1.2,1.9).divideScalar(Ks):f.scale.set(1.05,1.04,1.83).divideScalar(Ks),f.position.z=Kr-(Kr-f.position.z)/Ks):f.scale.set(.99,.83,1.72))}let c=i.getObjectByName("head");c&&(r?c.scale.set(.87,.945,1.03).multiplyScalar(Ks):c.scale.set(.86,.97,1.02),c.position.y+=r?.038:.055,c.position.z+=r?.08:.058);let l=i.getObjectByName("tail");if(l&&(!r||n)&&(l.scale.z=.9),r)for(let h of i.getObjectByName("body")?.children??[])h instanceof Ue&&(t?h.scale.set(.9,.92,1.06):h.scale.set(.94,.965,1));let d=["crown","cheek","throat",...t?["mark_eyestripe","mark_eyebrow","mark_moustache"]:r?["mark_forehead","mark_nape"]:["mark_moustache","mark_nape"]];i.traverse(h=>{if(!(h instanceof Ue))return;let f=h.material.name,g=d.includes(f),_=(t||!r)&&(f==="eye"||f==="glint");if(!g&&!_&&!h.geometry.hasAttribute("uv"))return;let m=["back","breast","belly"].includes(f),p=["wing","wingtip","wingedge"].includes(f);if(!g&&!_&&!m&&!p&&f!=="tail"&&f!=="tailtip")return;let M=o.get(h.geometry);M||(_?M=my(h.geometry,t,f==="glint"):g?M=fy(h.geometry,r):m?(M=Zr(h.geometry,!0),r&&py(M)):M=yy(h,f,r),M.computeBoundingBox(),M.computeBoundingSphere(),o.set(h.geometry,M)),h.geometry=M})}var Ff="Poecile atricapillus",Lf=new WeakMap,Nf=[[0,-.5],[.65,-1],[.95,-.68],[1,0],[.95,.68],[.65,1],[0,.5]],xy=[.58,0],My=31,Df=448;function vy(i,e,t){return i==="wingtip"?t<3?4:t<6?5:6:i==="wingedge"?1:e?t>=7?0:t<2?2:3:7}function wy(i,e){let t=Math.abs(i-3);return e?t<3?3:4:t<2?0:t-1}function Sy(i,e){let t=i.geometry.clone(),n=i.geometry.attributes.uv,s=t.attributes.uv,r=t.index;if(!r||r.count%42!==0)return t;let o=i.parent?.name.startsWith("wing_R")===!0,a=i.parent?.name.endsWith("_1")===!0,c=e==="tail"||e==="tailtip";for(let l=0;l<r.count;l+=42){let u=l/42,d=u<3?-1:1,h=c?0:vy(e,a,u);for(let f=0;f<7;f++){let g=[Nf[(f+6)%7],Nf[f],xy];for(let _ of[0,1]){let m=_===1;for(let p=0;p<3;p++){let[M,S]=g[m!==o?2-p:p],v=r.getX(l+f*6+_*3+p);c?s.setXY(v,(262+244*M)/512,(Df+6+12*wy(u,m)+4.5*d*S)/512):m?s.setXY(v,n.getX(v)+.5,n.getY(v)-My/512):s.setXY(v,(h*32+16+14*S)/512,(Df+3+58*M)/512)}}}}return t}function Of(i){Pf(i),i.traverse(t=>{if(!(t instanceof Ue)||!t.geometry.hasAttribute("uv"))return;let n=t.material.name,s=["back","breast","belly"].includes(n);if(!s&&!["wing","wingtip","wingedge","tail","tailtip"].includes(n))return;let r=Lf.get(t.geometry);r||(r=s?Zr(t.geometry,!1):Sy(t,n),r.computeBoundingBox(),r.computeBoundingSphere(),Lf.set(t.geometry,r)),t.geometry=r});for(let t of["beak_upper","beak_lower"])i.getObjectByName(t)?.scale.set(.74,.78,.6);for(let t of i.getObjectByName("body")?.children??[])t instanceof Ue&&t.scale.set(1,1.05,.95);let e=i.getObjectByName("tail");e&&(e.scale.x=.9);for(let t of["wing_L_1","wing_R_1"]){let n=i.getObjectByName(t);n&&(n.userData.slimFold=!0)}}var Uf=new WeakMap,Su=.9,Bf=.305;function zf(i,e){let t=Uf.get(i);if(t)return t;let n=i.clone(),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r),a=s.getY(r),c=s.getZ(r);if(e){let l=Ze.smoothstep(a,.145,.24),u=1-Ze.smoothstep(c,-.052,.123),d=1-Ze.smoothstep(c,-.092,.012),h=(1-Ze.smoothstep(a,-.038,.062))*Ze.smoothstep(c,.055,.22);s.setXYZ(r,o,a-.01*l-.044*h-.03*u+.018*d,c+.019*l-.018*u+.034*h)}else{let l=Ze.smoothstep(c,.1,.352)*(1-Ze.smoothstep(a,0,.115)),u=Ze.smoothstep(c,.115,.295)*Ze.smoothstep(a,.115,.23);s.setXYZ(r,o,a-.028*l+.014*u,c+.059*l)}}return n.computeBoundingBox(),n.computeBoundingSphere(),Uf.set(i,n),n}function Hf(i){let e=i.getObjectByName("head");if(e){e.position.y-=.028,e.position.z-=.035,e.scale.set(1.06,1.16,1.01).multiplyScalar(Su);for(let t of e.children)t.name==="beak_upper"||t.name==="beak_lower"?(t.scale.set(1.22,1.2,.77).divideScalar(Su),t.position.z=Bf-(Bf-t.position.z)/Su):t instanceof Ue&&["crown","cheek","throat","mark_eyestripe"].includes(t.material.name)&&(t.geometry=zf(t.geometry,!0));for(let t of i.getObjectByName("body")?.children??[])t instanceof Ue&&["back","breast"].includes(t.material.name)&&(t.geometry=zf(t.geometry,!1))}}function Ey(){let i=[],e=[],t=[];for(let s=0;s<3;s++)for(let r=-2;r<=2;r++){let o=r*.041,a=.07-s*.06,c=.166-Math.abs(r)*.032-[.04,0,.05][s],l=i.length/3;for(let u of[0,.54,1]){let d=-.095+(c+.095)*u,h=a-(.151-s*.028)*u,f=.054*(1-u);i.push(o-f,d,h,o,d,h+f,o+f,d,h,o,d,h-f);for(let g=0;g<4;g++)e.push((155+u*85)/512,(242+r*2)/512)}for(let u=0;u<8;u++){let d=l+u,h=u%4===3?d-3:d+1;t.push(d,h,d+4),u<4&&t.push(h,h+4,d+4)}}let n=new yt;return n.setAttribute("position",new ot(i,3)),n.setAttribute("uv",new ot(e,2)),n.setIndex(t),n.computeVertexNormals(),n.name="cardinalCrest",n}var Eu=[[.14,-.02,-.08,.08],[.05,.02,-.08,.098],[-.04,.05,-.1,.095],[-.12,.07,-.15,.075],[-.2,.085,-.035,.048],[-.28,.092,.035,.026]],Ty=[[.24,-.085],[-.365,.09]],Ay=[[0,-.15,.07,-.335,.135],[0,-.16,-.005,-.315,.03],[1,-.1,.02,-.29,.078]];function Ry(){let i=[],e=[],t=[],n=(c,l)=>e.push((20+216*(.24-c)/.605)/512,(238+l*3.5)/512),[s,r]=Ty;i.push(0,s[1],s[0]),n(s[0],1);for(let[c,l,u,d]of Eu){let h=l-u;for(let[f,[g,_]]of[[0,0],[.7,.25],[1,.6],[0,1],[-1,.6],[-.7,.25]].entries())i.push(g*d,l-_*h,c),n(c,[0,2,1,3,1,2][f])}i.push(0,r[1],r[0]),n(r[0],2);let o=1+Eu.length*6;for(let c=0;c<6;c++){let l=(c+1)%6;t.push(0,1+c,1+l,o,o-6+l,o-6+c);for(let u=0;u<Eu.length-1;u++){let d=1+u*6;t.push(d+c,d+6+c,d+l,d+l,d+6+c,d+6+l)}}for(let[c,l,u,d,h]of Ay)for(let f of c?[-1,1]:[1]){let g=f*c*.03,_=Math.hypot(d-l,h-u),m=-(d-l)/_,p=(h-u)/_,M=i.length/3;for(let[S,v]of[[0,.7],[.45,1],[1,0]]){let E=u+(h-u)*S,T=l+(d-l)*S,b=.026*v,w=.018*v;i.push(g-b,E,T,g,E+m*w,T+p*w,g+b,E,T,g,E-m*w,T-p*w);for(let N=0;N<4;N++)n(T,(M+N)%4)}for(let S=0;S<8;S++){let v=M+S,E=S%4===3?v-3:v+1;t.push(v,E,v+4),S<4&&t.push(E,E+4,v+4)}}let a=new yt;return a.setAttribute("position",new ot(i,3)),a.setAttribute("uv",new ot(e,2)),a.setIndex(t),a.computeVertexNormals(),a.name="pileatedCrest",a}var Gf="Spinus tristis",Tu="Haemorhous mexicanus",Vf="Passer domesticus",Wf,Xf,Cy=new WeakMap,Py=new WeakMap;function ky(i,e){let t=e?Py:Cy,n=i.geometry;if(!n.hasAttribute("uv"))return;let s=t.get(n);if(!s){s=n.clone();let{position:r,uv:o}=s.attributes;for(let a=0;a<r.count;a++){let c=Math.max(0,r.getZ(a)/.153);o.setXY(a,(30+c*190)/512,(12-r.getY(a)*160)/512),e&&r.setY(a,r.getY(a)+.038*c*(.72-c))}s.name="paintedBill",s.computeBoundingBox(),s.computeBoundingSphere(),t.set(n,s)}i.geometry=s}var Yf=new WeakMap,qf=new WeakMap;function Iy(i){let e=i.getObjectByName("tail");if(e){e.scale.z=.92;for(let t of e.children){if(!(t instanceof Ue)||!["tail","tailtip"].includes(t.material.name))continue;let n=t.geometry,s=qf.get(n);if(!s){s=n.clone();let r=s.attributes.position;for(let o=0;o<r.count;o++){let a=Math.max(0,-r.getZ(o)-.22);r.setZ(o,r.getZ(o)-a*(3*Math.abs(r.getX(o))-.08))}s.computeBoundingBox(),s.computeBoundingSphere(),qf.set(n,s)}t.geometry=s}}}var Kf=new WeakMap;function Ly(i){let e=Kf.get(i);if(e)return e;let t=i.clone(),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=n.getY(s),o=n.getZ(s),a=1-Ze.smoothstep(r,-.05,.08);n.setXYZ(s,n.getX(s)*(1+.16*a),r-.064*a,o-.028*a)}return t.computeBoundingBox(),t.computeBoundingSphere(),Kf.set(i,t),t}function Ny(i){for(let t of i.getObjectByName("body")?.children??[])(t.name==="wing_L_1"||t.name==="wing_R_1")&&(t.position.y+=.036),t instanceof Ue&&(t.scale.z=1.035,t.position.z+=.02);let e=i.getObjectByName("head");if(e){e.position.y+=.028,e.position.z-=.018,e.scale.setScalar(.9);for(let t of e.children)(t.name==="beak_upper"||t.name==="beak_lower")&&t.scale.set(1.24,1.28,.88),t instanceof Ue&&(["cheek","throat"].includes(t.material.name)&&(t.geometry=Ly(t.geometry)),t.material.name==="glint"&&t.scale.set(.98,.99,.99))}}function Dy(i){for(let t of i.getObjectByName("body")?.children??[])(t.name==="wing_L_1"||t.name==="wing_R_1")&&(t.position.y+=.052),t instanceof Ue&&(t.scale.set(1,1.16,1.07),t.position.z+=.017);let e=i.getObjectByName("head");if(e){e.position.y-=.006,e.position.z-=.047,e.scale.set(1,.96,.98);for(let t of e.children)(t.name==="beak_upper"||t.name==="beak_lower")&&t.scale.set(1.36,1.4,.9),t instanceof Ue&&t.material.name==="glint"&&t.scale.set(.98,.99,.99)}}function Au(i,e){if(i!==Qi)return 0;let t=e%5.8;return t<.6?Math.sin(t*Math.PI/.6)**2:0}function Ru(i,e){let t=i.clone(!0),n=js(e);n&&If(t,e);let s=e===Tu||e===Gf;s&&Iy(t),e===Ff&&Of(t);let r=s||e===Vf;if(e===Qi||n||r)for(let o of["beak_upper","beak_lower"]){let a=t.getObjectByName(o);e===Tu&&a?.scale.set(1.46,1.6,.84),a instanceof Ue&&ky(a,e===qa)}if(e===Qi||r){for(let a of t.getObjectByName("body")?.children??[])if((a.name==="wing_L_1"||a.name==="wing_R_1")&&(a.userData.slimFold=!0),a instanceof Ue&&(a.scale.y=1.1,r&&a.geometry.hasAttribute("uv")&&["back","breast","belly"].includes(a.material.name))){let c=a.geometry,l=Yf.get(c)??Zr(c,!1);Yf.set(c,l),a.geometry=l}let o=t.getObjectByName("head");o&&e===Tu&&(o.position.y-=.032,o.position.z-=.012,o.scale.set(1.08,1.12,1.02)),e===Gf&&Ny(t),e===Vf&&Dy(t),e===Qi&&Hf(t)}if(e==="Cardinalis cardinalis"){for(let c of["beak_upper","beak_lower"])t.getObjectByName(c)?.scale.set(1.5,1.75,.87);let o=t.getObjectByName("tail");o&&(o.scale.z=1.04);let a=t.getObjectByName("crest");a instanceof Ue&&(Wf??=Ey(),a.geometry=Wf,a.position.z+=.102)}if(e===qs){let o=t.getObjectByName("crest");o instanceof Ue&&(Xf??=Ry(),o.geometry=Xf)}if(e==="Sitta carolinensis"){for(let c of["beak_upper","beak_lower"])t.getObjectByName(c)?.scale.set(.78,.61,1.35);let o=t.getObjectByName("tail");o&&(o.scale.z=.52);let a=t.getObjectByName("head");a&&(a.position.y-=.052,a.position.z-=.015,a.scale.y=.92)}return t}function Za(i,e){return i===qs?.22*Math.max(0,Math.sin(e*.7))**8:i!=="Cardinalis cardinalis"?0:.025+.39*Math.max(0,Math.sin(e*1.1))**4}var Zf=i=>Math.min(1,Math.max(0,i)),Cu=i=>i*i*(3-2*i),$a=(i,e,t)=>i+(e-i)*t;var Pu=i=>30+(i-.5)*8;function ku(i,e,t,n){let{body:s,head:r,tail:o,wingL1:a,wingR1:c}=i,l=Cu(Zf(n*1.25));s.rotation.x+=.13*l,s.scale.x*=1+.27*l,s.scale.y*=1+.34*l,s.scale.z*=1+.09*l,e.rotation.x-=.58*l,r.rotation.x+=.29*l,r.scale.set(1/s.scale.x,1/s.scale.y,1/s.scale.z);let u=r.getObjectByName("snood");u&&(u.scale.y=.42+.72*l);let d=t,h=d.morphTargetInfluences,f=d.morphTargetDictionary;if(h&&f&&f.Folded!==void 0&&f.Half!==void 0){t.visible=!0;let _=Cu(Zf((n-.12)/.88));h[f.Folded]=Math.max(0,1-2*_),h[f.Half]=1-Math.abs(2*_-1),t.rotation.x=$a(o.rotation.x-Math.PI/2,-.23,n),t.scale.set(1-.12*l,1-.17*l,1)}else t.visible=n>.02,o.visible=n<.5,t.rotation.x=$a(-1.35,-.22,n),t.scale.set($a(.2,1,n),$a(.55,1,n),1);let g=Cu(n);a.rotation.set(-.88*g,-.19*g,.26*g),c.rotation.set(-.88*g,.19*g,-.26*g)}var jw=30*86400,Jw=48*3600,Qw=120*86400;var eS=24*3600,tS=7*86400;var Fy=14*86400;var nS=2*86400;var lS=7*86400;var ec={turkey:{tall:1.31,reach:.95,leg:.44},pheasant:{tall:.8,reach:1.25,leg:.27},duck:{tall:.64,reach:.5,leg:.15}};var jf=.46;var ja=jf/2,Oy=[{name:"upright",dx:ja+.03,dy:-.17,facing:-1,roll:0},{name:"under",dx:-.12,dy:-ja-.04,facing:-1,roll:-Math.PI/2},{name:"under-turned",dx:.12,dy:-ja-.04,facing:1,roll:Math.PI/2},{name:"head-down",dx:ja+.03,dy:.17,facing:1,roll:Math.PI}];var Uy=1/60;function Lu(i,e,t=Uy){let n=Math.floor(e/t);return n>=0&&n<i.length?i[n]:0}var Qa=.22,$r=.36,Iu=.28,$f=.75,Ja=.62;function Nu(i,e){let t=Math.max(1,Math.floor(e)),n=r=>{let o=Math.min(1,Math.max(0,r));return o*o*(3-2*o)};if(i<0)return{dip:0,beak:0,done:!1};let s=i;if(s<Qa)return{dip:Ja*n(s/Qa),beak:0,done:!1};if(s-=Qa,s<t*$r){let r=s%$r/$r,o=r<.3?n(r/.3):1-n((r-.3)/.7);return{dip:Ja+(1-Ja)*o,beak:o>.8?.35:0,done:!1}}return s-=t*$r,s<Iu?{dip:Ja*(1-n(s/Iu)),beak:.12,done:!1}:(s-=Iu,s<$f?{dip:0,beak:.3*Math.abs(Math.sin(s/$f*Math.PI*3)),done:!1}:{dip:0,beak:0,done:!0})}var By=.48;function Du(i){let e=Math.sin(i)*By,t=Math.cos(i);return{legL:e,legR:-e,liftL:Math.max(0,-t),liftR:Math.max(0,t),sink:1-Math.cos(e),nod:Math.sin(i*2)}}var uS=300*1e3;var si=.62;var zy={soar:{duration:[22,28],depth:[9,15],height:[.36,.56],hz:2.2,amp:.55,dihedral:.16},dash:{duration:[4.5,6],depth:[4,9],height:[.3,.52],hz:5.5,amp:.7,dihedral:.05},glide:{duration:[9,11],depth:[3,7],height:[.28,.45],hz:1.7,amp:.75,dihedral:.08},skein:{duration:[14,18],depth:[8,14],height:[.38,.56],hz:2.6,amp:.5,dihedral:.04},line:{duration:[15,19],depth:[10,15],height:[.36,.55],hz:1.9,amp:.55,dihedral:.04},flap:{duration:[10,13],depth:[7,13],height:[.34,.55],hz:1.8,amp:.6,dihedral:.06},dart:{duration:[9,12],depth:[3,8],height:[.3,.55],hz:7,amp:.75,dihedral:.06}};var Hy={buteo:{dihedral:.16,crook:.04,rock:.05,every:7,burst:1.3,hz:2.2,amp:.55,figures:[5,2,1.5,2],hover:!1},eagle:{dihedral:.04,crook:.03,rock:.02,every:9.5,burst:1.8,hz:1.5,amp:.6,figures:[6,1.5,2.5,0],hover:!1},vulture:{dihedral:.34,crook:0,rock:.16,every:15,burst:1.2,hz:1.6,amp:.45,figures:[6,2.5,1.5,0],hover:!1},harrier:{dihedral:.27,crook:.02,rock:.11,every:5,burst:1.4,hz:2.4,amp:.55,figures:[1.5,1,4.5,3],hover:!1},osprey:{dihedral:.2,crook:-.24,rock:.04,every:6,burst:1.5,hz:2.3,amp:.55,figures:[4.5,1.5,1.5,2.5],hover:!0},accipiter:{dihedral:.08,crook:.03,rock:.04,every:2.9,burst:1,hz:4.6,amp:.6,figures:[3.5,1,5.5,0],hover:!1}};function Jf(i,e,t,n){let s=zy[i],r=0,{hz:o,amp:a,dihedral:c}=s,l=.04;if(i==="soar"){let f=Hy[n??"buteo"];({hz:o,amp:a,dihedral:c,crook:l}=f);let g=e+t,_=Math.floor(g/f.every),m=g-_*f.every,p=n!=null&&Math.sin(_*2.399+t*1.7)<-.45;r=m<f.burst&&!p?1-Math.sin(m/f.burst*Math.PI):1}else if(i==="dart"||i==="dash"||i==="flap"){let f=(e+t*.5)%(i==="flap"?5:2.2),g=i==="flap"?[3.2,4.6]:[1.4,2];r=f>g[0]&&f<g[1]?Math.sin((f-g[0])/(g[1]-g[0])*Math.PI):0}else if(i==="glide"){let f=(e+t*.3)%4;r=f>2.6?Math.sin((f-2.6)/1.4*Math.PI):0}let u=Math.sin(e*o*Math.PI*2+t),d=Math.sin(e*o*Math.PI*2+t-.9),h=1-r;return{arm:c+u*a*h,hand:d*a*.7*h+l*r,gliding:r}}var Js=i=>{let e=Math.min(1,Math.max(0,i));return e*e*(3-2*e)},Uu={phase:0,lift:0,accent:0,beak:null};function tp(i,e,t){let n=Math.max(0,Math.min(1,i.phase+(e===null?-t/.56:t/.44)));if(n===0&&e===null)return Uu;let s=e===null?i.accent:i.accent+(e-i.accent)*(1-Math.exp(-12*t));return{phase:n,lift:Js(n),accent:s,beak:e}}var Fu=.7,Gy=3;function tc(i,e){return{out:!1,until:i+14+e*16}}function np(i,e,t,n){if(i.until===null)return i;if(i.out){if(!t||e>=i.until)return tc(e+Fu,n())}else if(t&&e>=i.until)return{out:!0,until:e+Fu+Gy};return i}function ip(i,e,t){return Math.min(1,Math.max(0,i+(e?t:-t)/Fu))}var fS=Math.PI*1.6,Bu={perch:.12,ground:.12,flier:.45},Qf=Math.PI/2-.03;var nc=2.5,Vy=2.2;function Wy(i){let e=(i+Math.PI)%(Math.PI*2);return(e<0?e+Math.PI*2:e)-Math.PI}function sp(i,e,t){if(e<nc)return i;let n=1-Math.exp(-Vy*t),s=Wy(i.yaw),r=o=>Math.abs(o*(1-n))<1e-4?0:o*(1-n);return{yaw:r(s),tilt:r(i.tilt)}}var es=.35,rp=1.9,Ou=.45,Xy=es*2+rp+Ou;function op(i,e){let t={headYaw:0,headPitch:0,wing:0,beak:0,shake:0,fluff:0,done:!1};if(i<0)return t;if(i>=Xy)return{...t,done:!0};let n=es+rp,s=i<n?Js(i/es):1-Js((i-n)/es),o=i>es&&i<n?Math.abs(Math.sin((i-es)*Math.PI*4.5)):0,a=i-(n+es),c=a>=0,l=c?1-a/Ou:0;return{headYaw:e*1.75*s,headPitch:(.45+o*.12)*s,wing:s*(.55+o*.25),beak:o*.45,shake:c?Math.sin(a*Math.PI*2*9)*.12*l:0,fluff:c?Math.sin(a/Ou*Math.PI):0,done:!1}}function ep(i,e,t){let n=Math.tan(e*Math.PI/360),s=n*t;return Math.max(i.h/n,i.w/s)+i.d}function Yy(i,e,t=0){let n=Math.abs(Math.cos(e)),s=Math.abs(Math.sin(e)),r=Math.max(i.w,i.d)+t;return{w:i.w+(r-i.w)*s,h:i.h*n+r*s,d:i.h*s+i.d*n}}var ap=.5;function cp(i,e,t,n,s,r=0,o=0){let a=ep(i,e,t),c=ep(Yy(i,s,o),e,t),l=s>=n?(s-n)/(Qf-n):(n-s)/(Qf+n),u=a+Math.max(0,c-a)*Math.min(1,Math.max(0,l));if(r<=0)return u;let d=Math.abs(Math.cos(s)),h=Math.abs(Math.sin(s)),f=(i.h+r)*d+i.d*h;return Math.max(u,f/Math.tan(e*Math.PI/360)+i.h*h+i.d*d)}var qy=3e6;function lp(i,e,t,n=qy){let s=Math.min(t>0?t:1,2),r=i*e;return r>0?Math.min(s,Math.sqrt(n/r)):s}var zu={perch:1,ground:1.25,flier:1.15};function up(i,e){return i==="ground"?e<.5?"left":"right":e<1/3?"left":e<2/3?"right":"top"}function hp(i,e,t,n){let s=t.halfW+t.reach;if(e==="top"){let a=n<.5?-1:1,c=a*t.halfW*.5;return{kind:i,side:e,dir:a<0?1:-1,from:{x:c,y:t.top+t.reach*1.6},ctrl:{x:c*.9,y:t.top*.15}}}let r=e==="left"?1:-1;if(i==="ground")return{kind:i,side:e,dir:r,from:{x:-r*s,y:0},ctrl:{x:-r*s/2,y:0}};let o=t.top*(i==="perch"?.45:.25);return{kind:i,side:e,dir:r,from:{x:-r*s,y:o},ctrl:{x:-r*s*.3,y:o*.35}}}var Ky={perch:2.4,ground:1.6,flier:2.2};function dp(i,e){let t=Math.min(1,Math.max(0,e/zu[i.kind])),n=u=>{let d=1-Math.pow(1-u,Ky[i.kind]),h=(1-d)*(1-d),f=2*(1-d)*d;return{x:h*i.from.x+f*i.ctrl.x,y:h*i.from.y+f*i.ctrl.y}},s=n(t),r=n(Math.min(1,t+.02)),o=n(Math.max(0,t-.02)),a=r.x-o.x,c=r.y-o.y,l=i.kind==="perch"?.5:i.kind==="ground"?.7:.45;return{x:s.x,y:s.y,dir:Math.abs(a)<1e-6?i.dir:a>0?1:-1,climb:c/Math.max(1e-6,Math.hypot(a,c)),raw:t,flare:Js((t-l)/(1-l)),glide:i.kind==="perch"?Js((t-.22)/.12)*(1-Js((t-.52)/.14)):0,done:t>=1}}var $y=["winter","spring","summer","fall"],pp={winter:15,spring:130,summer:196,fall:288},ic=365,mp="feeder_snow",jy=/^#[0-9a-f]{6}$/i,Hu=/^[a-z][a-z0-9_]*$/;function sc(i,e){return((e-i)%ic+ic)%ic}function Jy(i,e){return sc(i.from,e)<=sc(i.from,i.to)}function Gu(i){let e=i?.seasons;if(!Array.isArray(e)||e.length===0)return null;let t=[],n=null;for(let s of e){if(!s||typeof s.name!="string"||!Hu.test(s.name))return null;for(let a of[s.from,s.to])if(typeof a!="number"||!Number.isInteger(a)||a<1||a>ic)return null;if(!s.colors||typeof s.colors!="object"||Array.isArray(s.colors))return null;let r=Object.entries(s.colors);if(r.length===0||!r.every(([a,c])=>Hu.test(a)&&typeof c=="string"&&jy.test(c)))return null;let o=r.map(([a])=>a).sort().join(" ");if(n!==null&&o!==n||(n=o,!Array.isArray(s.show)||!s.show.every(a=>typeof a=="string"&&Hu.test(a))))return null;t.push({name:s.name,from:s.from,to:s.to,colors:Object.fromEntries(r),show:[...s.show]})}if(new Set(t.map(s=>s.name)).size!==t.length)return null;t.sort((s,r)=>s.from-r.from);for(let s=0;s<t.length&&t.length>1;s++){let r=t[(s+1)%t.length];if(sc(t[s].from,t[s].to)>=sc(t[s].from,r.from))return null}for(let s of $y){let r=t.find(o=>o.name===s);if(!r||!Jy(r,pp[s]))return null}return{seasons:t}}var Qs={fir_a:"#2f5d4a",fir_b:"#3a6b55",snow:"#f4f7fb"},Qy=Gu({seasons:[{name:"winter",from:335,to:64,colors:{ground:"#eef3f8",ridge_a:"#dfe8f1",ridge_b:"#d3dfeb",...Qs},show:["fir_snow",mp]},{name:"thaw",from:85,to:92,colors:{ground:"#b9b58d",ridge_a:"#b7bfa6",ridge_b:"#a9b39c",...Qs},show:[]},{name:"spring",from:110,to:151,colors:{ground:"#a3c97f",ridge_a:"#b6d09e",ridge_b:"#a5c490",fir_a:"#2f6149",fir_b:"#3c7257",snow:Qs.snow},show:[]},{name:"summer",from:171,to:248,colors:{ground:"#79aa5c",ridge_a:"#88b172",ridge_b:"#76a264",fir_a:"#2a5a41",fir_b:"#35694e",snow:Qs.snow},show:[]},{name:"fall",from:274,to:309,colors:{ground:"#b7a763",ridge_a:"#cc8743",ridge_b:"#b56a35",...Qs},show:[]},{name:"bare",from:316,to:324,colors:{ground:"#b5a37c",ridge_a:"#aa9d88",ridge_b:"#9c9181",...Qs},show:[]}]}),fp={sun:"#ffffff",haze:"#ffffff",top:"#ffffff",bounce:"#ffffff"},RS=Gu({seasons:[{name:"winter",from:335,to:64,colors:fp,show:[]},{name:"thaw",from:85,to:92,colors:{...fp,bounce:"#ece4cf"},show:[]},{name:"spring",from:110,to:151,colors:{sun:"#fffcf5",haze:"#f5fbf3",top:"#f3f8ff",bounce:"#dcecc9"},show:[]},{name:"summer",from:171,to:248,colors:{sun:"#fff7e8",haze:"#fbf6ea",top:"#e9f1ff",bounce:"#d0e2b9"},show:[]},{name:"fall",from:274,to:309,colors:{sun:"#ffedd0",haze:"#fff1de",top:"#f1f4fc",bounce:"#ead8ac"},show:[]},{name:"bare",from:316,to:324,colors:{sun:"#fff7ec",haze:"#fbf7f0",top:"#ffffff",bounce:"#e4d9bf"},show:[]}]});var PS=90*86400;var kS=12*3600;var IS=3*3600;var LS=10*3600;var NS=Math.PI/180;var _p="/models/songbird.glb",yp={turkey:"/models/turkey.glb",pheasant:"/models/pheasant.glb",duck:"/models/duck.glb"};var xp=Object.fromEntries(Tf.map(i=>[i,`/models/flier-${i}.glb`]));var Mp=.95,vp=.68,wp=.3;var Vu=1.7,ex=-1.77,tx=.69,nx=.73;var WE=new wt(new O(-8,-1,-8),new O(8,10,8));var Sp={turkey:{...ec.turkey,pace:1.25,body:-.05,neck:0,head:0,tail:-.5,waddle:0},pheasant:{...ec.pheasant,pace:1.45,body:-.1,neck:.05,head:0,tail:.1,waddle:0},duck:{...ec.duck,pace:1,body:-.17,neck:0,head:.28,tail:.08,waddle:.11}},Ep=1.4,rc=1.12;var Tp={turkey:{body:.82,neck:1.5,head:-.42},pheasant:{body:.75,neck:1.2,head:-.2},duck:{body:.55,neck:.8,head:-.3}};var er=(i,e,t)=>i+(e-i)*t;var XE=new we("#ffffff");var YE=new we("#d9ff5c");async function ix(i){try{let e=await new Gi().loadAsync(`/models/${i}`);return e.name=i,e.colorSpace=ft,e.flipY=!1,e}catch{return}}async function Ap(i=Sf){let e=await Promise.all(i.map(async n=>[n,await ix(n)])),t=new Map;for(let[n,s]of e)s&&t.set(n,s);return t}function Rp(i,e){return i.paint?e.get(i.paint):void 0}var sx=new Set(["back","breast","belly","crown","cheek","throat","wing","wingtip","wingedge","tail","tailtip"]);function Cp(i,e,t,n={},s){let r=i.userData.paint==="whole";if(s){let l=!1;i.traverse(u=>{let d=u;d.isMesh&&d.geometry.hasAttribute("uv")&&(l=!0)}),l||(s=void 0)}let o=i.userData.paint==="duck",a=o&&s?.name==="mallard-male.png";if(o){let l=i.getObjectByName("curl");l&&(l.visible=a)}let c=new Map;return i.traverse(l=>{let u=l;if(!u.isMesh)return;let d=u.material,h=d.name,f=h.startsWith(Ys)?n[h.slice(Ys.length)]:void 0;if(h.startsWith(Ys)&&(s||!f)){u.visible=!1;return}let g=c.get(h);if(!g){let _=Ya.includes(h)?e[h]:f;h==="wingedge"&&e.wing&&(_=Ef(e.wing));let m=["cardinalCrest","pileatedCrest","paintedBill"].includes(u.geometry.name),p=d.map??(sx.has(h)||m||r||o&&h==="beak"?s:null),M=a&&(h==="crown"||h==="cheek"||h==="throat"),S=new $n({map:p??null,color:p?16777215:_?new we(_):d.color.clone(),flatShading:!M});S.name=h,f&&(S.polygonOffset=!0,S.polygonOffsetFactor=-2,S.polygonOffsetUnits=-2);let v=!!d.map&&(h==="breast"||h==="back"||h==="wing"),E=p&&h.startsWith("wing")?Cf(i):void 0;ox(S,t,M?"emerald":v?"bronze":void 0,E),g=S,c.set(h,g)}u.material=g,u.castShadow=!0,u.receiveShadow=!0}),[...c.values()]}var rx=`
  float green = smoothstep(0.008, 0.05, diffuseColor.g - diffuseColor.r);
  float facing = saturate(dot(normal, normalize(normalize(vViewPosition) + vec3(-0.42, 0.46, 0.78))));
  float shine = smoothstep(0.65, 0.99, facing);
  vec3 shift = mix(vec3(0.33, 0.36, 0.72), vec3(0.80, 2.30, 1.62), shine);
  diffuseColor.rgb *= mix(vec3(1.0), shift, green);
  diffuseColor.rgb += vec3(0.008, 0.121, 0.098) * green * smoothstep(0.92, 1.0, facing);
`;function ox(i,e,t,n){let s=e.front??{value:new we(0,0,0)};i.onBeforeCompile=r=>{n&&(r.uniforms.wingOpen=n,r.fragmentShader=`uniform float wingOpen;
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
`:t==="emerald"?rx:"")+`totalEmissiveRadiance += rimColor * pow( rimEdge, 2.5 ) * rimStrength * ( 0.35 + 0.65 * diffuseColor.rgb );
float frontFace = saturate( ( dot( normal, vec3( ${ax.join(", ")} ) ) + 0.3 ) / 1.3 );
totalEmissiveRadiance += frontLight * frontFace * diffuseColor.rgb * RECIPROCAL_PI;`)},i.customProgramCacheKey=()=>n?"feeder-rim-flicker":t?`feeder-rim-${t}`:"feeder-rim"}function vi(i,e,t,n,s,r,o){let a=1-n,c=Math.max(0,Math.cos(s))*(1-o)*r,l=Math.sin(s)*r,u=.28*Math.sin(s-.95)*r-.44*c;i.position.x=t*er(.155,.25,n),i.rotation.set(ex*n+a*c*.19,t*(Vu*n+a*c*.12),t*a*er(l+.12,.22,o),"YXZ");let d=i.userData.slimFold;i.scale.set(er(1,d?.79:tx,n),1,er(1,d?.62:nx,n)),e.scale.z=er(1,d?.51:.71,n),kf(i,e,n),e.rotation.set(.24*c*a,t*((d?-.19:-.05)*n+.58*c*a),t*((d?.27:.17)*n+a*er(u,-.09,o)))}var ax=(()=>{let[i,e,t]=[-.3,.45,1],n=Math.hypot(i,e,t);return[i/n,e/n,t/n].map(s=>s.toFixed(4))})();var Wu=24,cx={perch:.95,ground:1.1,flier:1},oc=.95,lx=.05,ux=5,hx="#5c432c",dx="#6b5a3e",fx="#56703f",Xu=i=>Math.min(1,Math.max(0,i)),ac=i=>i*i*(3-2*i),wi=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),Yt=(i,e,t)=>i+(e-i)*t,Pp=.6,px=.3,mx=2.6;function kp(i){let e=i>>>0||1;return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var cc=class{constructor(e,t,n){this.canvas=e;this.species_sci=t;this.thumbnailRenderer=n;this.scene=new mi;this.camera=new _t(Wu,1,.05,100);this.rim={color:{value:new we("#fff1d6")},strength:{value:.35}};this.spin=new Nt;this.root=new Nt;this.parts=null;this.bodyRestY=0;this.plumages=new Map;this.wings=tc(0,Math.random());this.playback=!1;this.extension=0;this.duckWings=[];this.materials=[];this.settingMaterials=[];this.target=new O;this.distance=4;this.radius=1;this.half={w:.5,h:.5,d:.5};this.aspect=1;this.raf=0;this.last=0;this.clock=0;this.disposed=!1;this.song=null;this.voice=Uu;this.turn={yaw:0,tilt:0};this.zoom=1;this.idle=99;this.held=!1;this.keepTurn=!1;this.homing=!1;this.yaw=oc;this.yawTo=oc;this.headYaw=0;this.headYawTo=0;this.headTilt=0;this.headTiltTo=0;this.lookIn=1;this.peckIn=4;this.peckT=-1;this.pecks=3;this.dip=0;this.hopIn=9;this.hop=1;this.preenIn=7;this.preenT=-1;this.preenSide=1;this.strutIn=10;this.strutT=-1;this.strut=0;this.stepT=-1;this.gait=0;this.entrance=null;this.waiting=!1;this.flap=0;this.fold=1;this.landed=0;this.show=Af(t),this.look=qr(t),this.rnd=kp(t.length*7919+t.charCodeAt(0)),this.renderer=n??new $i({canvas:e,antialias:!0,alpha:!0,powerPreference:"low-power"}),this.renderer.setClearColor(0,0),this.scene.add(new yi("#ffffff","#9fb4cc",1.55));let s=new kn("#fff4e0",1.8);s.position.set(3,6,5),this.scene.add(s),this.spin.add(this.root),this.scene.add(this.spin)}setPlumage(e){this.changePlumage?.(e),this.draw()}setWings(e){this.wings={out:e,until:null},e&&(this.peckT=this.preenT=this.stepT=-1,this.hop=1,this.idle=0),this.running||(this.extension=e?1:0,this.step(0))}async load(){let e=this.show.kind==="ground"?yp[this.show.ground]:this.show.kind==="flier"?xp[this.show.fly.shape]:_p,t=this.look.paint?[this.look.paint]:[],n=this.thumbnailRenderer?void 0:Mu(this.species_sci);for(let d of n?.slice(1)??[]){let h=qr(this.species_sci,d).paint;h&&t.push(h)}let[s,r]=await Promise.all([new Ji().loadAsync(e),Ap(t)]);if(this.disposed){for(let d of r.values())d.dispose();return}this.plumages=r;let o=s.scene.getObjectByName("bird")??s.scene,a=Ru(o,this.species_sci),c=d=>Cp(a,d.colors,this.rim,d.marks,Rp(d,r));if(n){let d=new Map;a.traverse(h=>{h instanceof Ue&&d.set(h,h.material)}),this.changePlumage=h=>{for(let f of this.materials)f.dispose();for(let[f,g]of d)f.material=g,g instanceof Dt&&g.name.startsWith(Ys)&&(f.visible=!0);this.materials=c(qr(this.species_sci,h))}}if(this.materials=c(this.look),this.show.kind==="flier"){let d=this.materials.find(f=>f.name==="neck"),h=this.show.fly.neck&&this.look.colors[this.show.fly.neck]||this.look.colors.back;d&&h&&d.color.set(h)}a.traverse(d=>{d.castShadow=!1,d.receiveShadow=!1});let l=d=>a.getObjectByName(d)??null,u=d=>{let h=l(d);if(!h)throw new Error(`the model has no part "${d}"`);return h};this.parts={body:u("body"),head:u("head"),beakUpper:u("beak_upper"),beakLower:u("beak_lower"),tail:u("tail"),wingL1:u("wing_L_1"),wingL2:u("wing_L_2"),wingR1:u("wing_R_1"),wingR2:u("wing_R_2"),crest:l("crest"),legL:l("leg_L"),legR:l("leg_R"),neck:l("neck"),fan:l("fan")},this.parts.crest&&(this.parts.crest.visible=!!this.look.crest),this.parts.fan&&(this.parts.fan.visible=!1),this.bodyRestY=this.parts.body.position.y;for(let d of[this.parts.wingL1,this.parts.wingR1])d.rotation.order="YXZ";if(a.userData.paint==="duck")for(let d of[this.parts.wingL1,this.parts.wingR1])d.traverse(h=>{h instanceof Ue&&h.morphTargetInfluences&&this.duckWings.push(h.morphTargetInfluences)});this.root.add(a),this.show.kind==="perch"?(this.root.scale.setScalar(this.look.size??1),this.pose(0)):this.show.kind==="flier"?(this.root.scale.setScalar(this.show.fly.span),this.yaw=this.yawTo=Pp,this.pose(0)):(this.yaw=this.yawTo=rc,this.pose(0)),this.frameBird(),this.thumbnailRenderer||this.setting(),this.draw()}get ready(){return this.parts!==null}frameBird(){this.root.updateWorldMatrix(!0,!0);let e=this.parts?.fan&&this.parts.neck,t=new wt().setFromObject(this.root,!!e||this.duckWings.length>0);e&&(t.expandByPoint(new O(.96,1.65,0)),t.expandByPoint(new O(-.96,0,0)));let n=t.getSize(new O);t.getCenter(this.target),this.target.x=0;let s=Math.max(Math.abs(t.min.x),Math.abs(t.max.x));this.half={w:s,h:n.y/2,d:n.z/2},this.species_sci==="Cardinalis cardinalis"&&(this.half.d*=1.13),(js(this.species_sci)||this.species_sci===Qi)&&(this.half.w*=1.15),this.duckWings.length&&(this.half.w*=1.18),this.radius=Math.hypot(Math.max(n.x,n.z),n.y)/2,this.place()}setting(){let e=this.radius*2;if(this.show.kind==="perch"){let t=e*lx,n=new $n({color:hx,flatShading:!0});this.settingMaterials.push(n);let s=new Ue(new bi(t*.8,t*1.2,e*ux,10,1),n);s.rotation.z=Math.PI/2+.07,s.position.y=-t*.95;let r=new Ue(new bi(t*.25,t*.5,e*.9,5,1),n);r.position.set(e*.85,e*.3,-t),r.rotation.set(-.35,0,-.55);let o=new Ue(new bi(t*.2,t*.4,e*.35,5,1),n);o.position.set(-e*.9,-e*.14,t*.3),o.rotation.set(.4,0,-2.3),this.scene.add(s,r,o)}else if(this.show.kind==="ground"){let t=new $n({color:dx,flatShading:!0}),n=new $n({color:fx,flatShading:!0});this.settingMaterials.push(t,n);let s=new Ue(new Ps(e*.62,11),t);s.rotation.x=-Math.PI/2,s.position.y=-.002,this.scene.add(s);let r=kp(7);for(let o=0;o<9;o++){let a=o/9*Math.PI*2+r()*.4,c=e*(.4+r()*.2),l=new Ue(new ks(e*.03,e*(.08+r()*.07),4),n);l.position.set(Math.cos(a)*c,e*.05,Math.sin(a)*c),this.scene.add(l)}}}resize(e,t){e<=0||t<=0||(this.aspect=e/t,this.renderer.setDrawingBufferSize(e,t,lp(e,t,window.devicePixelRatio||1)),this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix(),this.place(),this.draw())}fit(e){let t=Bu[this.show.kind],n=this.show.kind==="flier"&&!this.thumbnailRenderer?this.half.w*ap:0,s=Math.hypot(this.target.x,this.target.z);return cp(this.half,Wu,e,t,t+this.turn.tilt,n,s)}place(){let e=Bu[this.show.kind]+this.turn.tilt;this.distance=this.fit(this.aspect)*cx[this.show.kind]*this.zoom,this.camera.position.set(this.target.x,this.target.y+Math.sin(e)*this.distance,this.target.z+Math.cos(e)*this.distance),this.camera.lookAt(this.target)}sing(e){this.song=e}hideForEntrance(){this.parts&&(this.waiting=!0,this.root.visible=!1,this.draw())}arrive(e,t=Math.random){if(!this.parts)return 0;let n=this.show.kind,s=Math.tan(Wu*Math.PI/360)*this.distance,r={halfW:s*this.aspect*1.1,top:this.target.y+s*1.15,reach:n==="ground"?this.half.w*.8:this.radius*1.3},o=hp(n,e??up(n,t()),r,t());this.entrance={plan:o,t:0},this.waiting=!1,this.root.visible=!0,this.turn={yaw:0,tilt:0},this.peckT=this.preenT=this.stepT=-1,this.hop=1,this.fold=n==="perch"?0:1;let a=n==="perch"?oc:n==="ground"?rc:Pp;return this.yaw=this.yawTo=o.dir*a,this.place(),this.step(0),n==="perch"?zu.perch:0}land(){this.parts&&(this.wings.until!==null&&(this.wings=tc(this.clock,Math.random())),this.extension=this.wings.out?1:0,this.entrance=null,this.waiting=!1,this.root.visible=!0,this.root.position.set(0,0,0),this.fold=1,this.landed=0,this.hop=1,this.step(0))}get entering(){return this.entrance!==null||this.waiting}hold(e){this.held=e,this.idle=0,e&&(this.homing=!1)}turnTo(e){this.turn=e,this.idle=0,this.homing=!1,this.place(),this.draw()}home(){this.raf?this.homing=!0:this.turnTo({yaw:0,tilt:0})}scaleFor(e,t){return t/this.fit(e/Math.max(1,t))}zoomTo(e){this.wings.out||(this.idle=0),this.zoom=e,this.place(),this.draw()}start(){if(this.raf||this.disposed)return;this.last=performance.now();let e=t=>{let n=Math.min(.05,(t-this.last)/1e3);this.last=t,this.step(n),this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf),this.raf=0}get running(){return this.raf!==0}step(e){if(!this.parts)return;this.waiting||(this.clock+=e),e&&!this.entering&&this.fold===1&&this.moveWings(e);let t=!this.held&&!this.wings.out;if(t&&(this.idle+=e),this.homing||t&&!this.keepTurn){let r=this.turn;this.turn=sp(this.turn,this.homing?nc:this.idle,e),this.turn!==r&&this.place(),!this.turn.yaw&&!this.turn.tilt&&(this.homing=!1)}let n=this.entrance,s=n?dp(n.plan,n.t+=e):null;this.pose(e,s),this.show.kind==="perch"&&(this.root.position.y=0),this.root.position.x=s?.x??0,this.root.position.y+=s?.y??0,s?.done&&(this.entrance=null,this.show.kind==="perch"&&(this.hop=0,this.landed=1)),this.draw()}moveWings(e){if(this.wings.until!==null&&this.held)return;let t=this.idle>=nc&&!this.playback&&!this.song&&!this.voice.lift&&this.peckT<0&&this.preenT<0&&this.hop===1&&this.stepT<0&&this.strutT<0&&!this.strut;this.wings=np(this.wings,this.clock,t,Math.random),this.extension!==(this.wings.out?1:0)&&(this.extension=ip(this.extension,this.wings.out,e))}draw(){this.disposed||(this.spin.rotation.y=this.turn.yaw,this.renderer.render(this.scene,this.camera))}dispose(){for(let e of this.plumages.values())e.dispose();this.disposed=!0,this.stop();for(let e of this.materials)e.dispose();for(let e of this.settingMaterials)e.dispose();this.scene.traverse(e=>e.geometry?.dispose()),this.thumbnailRenderer||this.renderer.dispose()}lookAbout(e,t){this.lookIn-=e,!(this.lookIn>0)&&(this.headYawTo=(this.rnd()-.5)*t,this.headTiltTo=(this.rnd()-.5)*.5,this.lookIn=.5+this.rnd()*2.4)}peck(e,t){let n=this.show.kind==="ground",s=0,r=0;if(!t)this.peckT=-1;else if(this.peckT<0)this.peckIn-=e,this.peckIn<=0&&(this.peckT=0,this.pecks=2+Math.floor(this.rnd()*(n?4:3)),this.peckIn=n?3+this.rnd()*6:5+this.rnd()*8);else{this.peckT+=e;let o=Nu(this.peckT,this.pecks);o.done&&(this.peckT=-1),s=o.dip,r=o.beak,s>0&&(this.headYawTo=this.headTiltTo=0,this.lookIn=Math.max(this.lookIn,.25))}return this.dip=wi(this.dip,s,n?22:30,e),r}pose(e,t=null){let n=null;if(this.song){let r=this.song.clock();r>=this.song.durationS?this.song=null:n=Lu(this.song.track,r)}let s=t&&this.show.kind==="perch";this.voice=tp(this.voice,n,s?0:e),this.show.kind==="ground"?this.poseGround(e,this.show.ground,t):this.show.kind==="flier"?this.poseFlier(this.show,t):t?this.poseArriving(e,t):this.posePerched(e)}poseArriving(e,t){let n=this.parts,s=t.flare,r=t.dir*Yt(Math.PI/2,oc,s),o=Yt(.95,1.2,s);this.flap+=e*Yt(7,11,s)*Math.PI*2;let a=1-t.glide;this.root.rotation.set(0,r,0,"ZYX"),n.body.rotation.x=Yt(-t.climb*.6-.1,-.85,s),n.body.position.y=this.bodyRestY-.019*a*Math.sin(this.flap),n.body.scale.setScalar(1),n.head.rotation.set(Yt(.1,.6,s),0,0,"YXZ"),n.tail.scale.x=1.68,n.tail.rotation.x=Yt(0,-.5,s)+.06*a*Math.sin(this.flap-.7),n.beakLower.rotation.x=(this.voice.beak??0)*si,n.beakUpper.rotation.x=-n.beakLower.rotation.x*.3,n.crest&&(n.crest.rotation.x=Za(this.species_sci,this.clock)-.3);let c=Yt(1.25,-.35,s);n.legL&&(n.legL.rotation.x=c),n.legR&&(n.legR.rotation.x=c),vi(n.wingL1,n.wingL2,1,0,this.flap,o,t.glide),vi(n.wingR1,n.wingR2,-1,0,this.flap,o,t.glide),this.headYaw=this.headYawTo=0,this.headTilt=this.headTiltTo=0}posePerched(e){let t=this.parts,{lift:n,accent:s,beak:r}=this.voice,o=1-n,a=n&&!this.extension?0:e,c=-.5+Math.sin(this.clock*1.7)*.02,l=.42,u=js(this.species_sci),d=this.species_sci===Yr;u&&(c+=u.body,l+=u.head);let h=.22,f=0,g=0,_=0,m=0,p=0,M=Ze.smoothstep(this.extension,0,1),S=this.fold<1;S&&(this.fold=Math.min(1,this.fold+e/px),this.flap+=e*11*Math.PI*2),this.landed=wi(this.landed,0,9,e),this.landed<.002&&(this.landed=0),c-=.35*this.landed,l+=.18*this.landed,h-=.72*this.landed;let v=this.hop>=1&&M===0&&!S;this.lookAbout(a,1.9),this.preenT<0&&v&&this.peckT<0&&(this.preenIn-=a,this.preenIn<=0&&(this.preenT=0,this.preenSide=this.rnd()<.5?1:-1,this.preenIn=12+this.rnd()*12));let E=!1;if(this.preenT>=0){this.preenT+=a;let k=op(this.preenT,this.preenSide);k.done?this.preenT=-1:(E=!0,this.headYawTo=k.headYaw,this.headTiltTo=k.headYaw*.15,this.lookIn=Math.max(this.lookIn,.3),l+=k.headPitch*o,c+=k.headPitch*.25*o,m=k.wing*o,f=k.beak,_=k.shake*o,p=k.fluff*o)}let T=this.peck(a,v&&!E);E||(f=T);let b=this.dip*o;c+=b*(Mp+(u?.peck??0)),l+=b*vp,h+=b*wp,g-=b*.05,M||(this.hopIn-=a),this.hopIn<=0&&!n&&v&&this.peckT<0&&!E&&(this.hop=0,this.yawTo=-this.yawTo,this.hopIn=9+this.rnd()*9),this.hop<1&&(this.hop=Math.min(1,this.hop+e/.45),g+=-Math.sin(this.hop*Math.PI*2)*(1-this.hop)*.09,g+=Math.sin(this.hop*Math.PI)*.05),this.yaw=wi(this.yaw,this.yawTo,9,e);let w=n*s+o*f;f=r??f*o,l-=n*(.28+s*.12),c-=n*.08,h-=n*s*.3,this.headYaw=wi(this.headYaw,this.headYawTo,E?9:16,a),this.headTilt=wi(this.headTilt,this.headTiltTo,16,a);let N=this.yaw*(1-M);c-=(d?.13:.18)*M,l+=(d?.115:.15)*M,this.root.rotation.set(0,N,_,"ZYX"),t.body.rotation.x=c,t.body.position.y=this.bodyRestY+g,t.body.scale.set(1+w*.035+p*.06,1+w*.035+p*.04,1+w*.035+p*.06),t.head.rotation.set(l,this.headYaw*o+M*.4,this.headTilt*o,"YXZ");let A=Au(this.species_sci,this.clock)*(1-M);t.tail.scale.x=1+1.45*M+.75*A+.68*this.landed,t.tail.rotation.x=h+.21*A+Math.max(0,Math.sin(this.clock*.9))**12*.25,t.beakLower.rotation.x=f*si,t.beakUpper.rotation.x=-f*si*.3,t.crest&&(t.crest.rotation.x=Za(this.species_sci,this.clock)-w*.25);let P=M?(.59+.035*Math.sin(this.clock*2.4))*M:0;t.legL&&(t.legL.rotation.x=0),t.legR&&(t.legR.rotation.x=0);for(let[k,F,C]of[[t.wingL1,t.wingL2,1],[t.wingR1,t.wingR2,-1]]){let H=C===this.preenSide?m:0;S&&!M?vi(k,F,C,ac(this.fold),this.flap,1.2,0):vi(k,F,C,1-M,1.7,P,0),M>0&&(k.scale.x*=1+.15*M,k.scale.z*=1+.18*M,k.rotation.x-=.39*M,d&&(k.rotation.z+=C*.18*M,F.rotation.z-=C*.08*M)),k.rotation.y-=C*Vu*H*.18,k.rotation.z+=C*H*.35}}poseGround(e,t,n){let s=this.parts,r=Sp[t],{lift:o,accent:a,beak:c}=this.voice,l=1-o,u=o&&!this.extension?0:e,d=r.body+Math.sin(this.clock*1.3)*.012,h=r.neck,f=r.head,g=r.tail,_=ac(this.extension),m=this.stepT>=0,p=!_&&!m&&this.strutT<0&&this.strut===0&&!n;n?this.headYawTo=this.headTiltTo=0:this.lookAbout(u,1.5);let M=this.peck(u,p),S=this.dip*l,v=Tp[t];d+=S*v.body,h+=S*v.neck,f+=S*v.head,g-=S*v.body*.75,_||(this.hopIn-=u),this.hopIn<=0&&!o&&p&&this.peckT<0&&(this.stepT=0,this.yawTo=-this.yawTo,this.hopIn=11+this.rnd()*10);let E=0;this.stepT>=0&&(this.stepT+=e,E=Math.sin(Xu(this.stepT/1.6)*Math.PI),this.gait+=e*Math.PI*2*1.1,this.stepT>=1.6&&(this.stepT=-1)),n&&(E=1-n.flare,this.gait+=e*Math.PI*2*mx*(.35+.65*E),this.yaw=this.yawTo=n.dir*Yt(Ep,rc,n.flare)),this.yaw=wi(this.yaw,this.yawTo,2.4,e),s.fan&&!_&&(this.strutT<0&&(this.strutIn-=u,this.strutIn<=0&&!o&&p&&this.peckT<0&&this.stepT<0&&(this.strutT=0)),this.strutT>=0&&(this.strutT+=e,this.strutT>=7.5&&!o&&(this.strutT=-1,this.strutIn=Pu(this.rnd()))),this.strut=Xu(this.strut+(this.strutT>=0?1:-1)*e/1.25));let T=ac(this.strut),b=o*a+l*M;M=c??M*l,h+=o*(.12+a*.1),f-=o*(.3+a*.15),d-=o*.05,this.headYaw=wi(this.headYaw,this.headYawTo,14,u),this.headTilt=wi(this.headTilt,this.headTiltTo,14,u);let w=Du(this.gait);if(this.root.position.y=-r.leg*w.sink*E,s.legL&&s.legR&&(s.legL.rotation.x=w.legL*E,s.legR.rotation.x=w.legR*E,s.legL.scale.y=1-.16*w.liftL*E,s.legR.scale.y=1-.16*w.liftR*E),h+=w.nod*.14*E,f-=w.nod*.14*E,this.root.rotation.set(0,this.yaw*(1-_),0),s.body.rotation.set(d,0,Math.cos(this.gait)*r.waddle*E),s.body.scale.setScalar(1+b*.02),s.neck&&(s.neck.rotation.x=h),s.head.rotation.set(f,this.headYaw*l,this.headTilt*l,"YXZ"),s.beakLower.rotation.x=M*si,s.beakUpper.rotation.x=-M*si*.3,s.tail.rotation.x=g,s.fan&&s.neck&&ku(s,s.neck,s.fan,T),this.duckWings.length){let N=mf(_);for(let A of this.duckWings)A[0]=N.spread;s.wingL1.rotation.set(N.pitch,0,N.lift),s.wingR1.rotation.set(N.pitch,0,-N.lift);return}for(let[N,A]of[[s.wingL1,1],[s.wingR1,-1]]){let P=N.rotation;s.fan||P.set(0,0,0),P.set(Yt(P.x,.5,_),Yt(P.y,-A*1.42,_),Yt(P.z,-A*.4,_)),N.scale.set(1,1+.55*_,1+(t==="turkey"?.96:1.35)*_)}}poseFlier(e,t){let n=this.parts,{lift:s,accent:r,beak:o}=this.voice,a=this.clock,c=Jf(e.fly.style,a,.7),l=ac(this.extension),u=t?t.flare:1-l,d=t?Math.sin(t.raw*Math.PI):0,h=Math.sin(a*.35)*.22*u-(t?.dir??0)*.3*d,f=Math.sin(a*.5)*.05*u+(t?t.climb*.35*(1-u):0),g=t?Yt(t.dir*Math.PI/2,this.yaw,u):this.yaw*u;c.arm=Yt(.12,c.arm,u),c.hand=Yt(.04,c.hand,u),c.gliding=Yt(1,c.gliding,u),this.root.rotation.set(-f,g+Math.sin(a*.21)*.2*u,h,"YXZ"),this.root.position.y=Math.sin(a*.9)*this.radius*.03*(1-l),n.head.rotation.set(-s*(.15+r*.1),-h*.4,0),n.beakLower.rotation.x=(o??0)*si,n.beakUpper.rotation.x=-(o??0)*si*.3,n.tail.scale.set(1+Xu(Math.abs(h)*1.6+.5*c.gliding)*.45,1,1),n.wingL1.rotation.z=c.arm,n.wingL2.rotation.z=c.hand,n.wingR1.rotation.z=-c.arm,n.wingR2.rotation.z=-c.hand}};var gx=.12,bx=1.08,_x=2,yx=.6,Ip=1.3,Si={w:184,h:148},Np=i=>Math.min(1,Math.max(0,i)),Lp=i=>{let e=Np(i);return e*e*(3-2*e)},lc=(i,e,t)=>i+(e-i)*t,Yu=new Map,xx=Ji.prototype.loadAsync;Ji.prototype.loadAsync=function(i,...e){return Yu.has(i)||Yu.set(i,xx.call(this,i,...e)),Yu.get(i)};var Mx={setClearColor(){},render(){}};function cT(i,e,t){let n=new $i({canvas:i,antialias:!0,alpha:!0});n.setClearColor(0,0);let s=new mi,r=new Pn(0,1,0,-1,1,6e3);r.position.z=3e3,s.add(new yi("#ffffff","#9fb4cc",1.55));let o=new kn("#fff4e0",1.8);o.position.set(3,6,5),s.add(o);let a=new Map,c=new Set,l=[],u=0,d=0,h=1;function f(){let A=i.getBoundingClientRect();if(!A.width||!A.height)return;let P=Math.min(devicePixelRatio||1,2);(A.width!==u||A.height!==d||P!==n.getPixelRatio())&&(u=A.width,d=A.height,n.setDrawingBufferSize(u,d,P),r.right=u,r.bottom=-d,r.updateProjectionMatrix()),l=e.map(k=>{let F=k.getBoundingClientRect();return{x:F.left-A.left+F.width/2,y:F.bottom-A.top,h:F.height}}),h=l[0].h/bx;for(let k of c)g(k);_()}function g(A){let P=l[A.slot];A.holder.position.set(P.x,-P.y,A.leaving?400:A.slot*10),A.holder.scale.setScalar(h)}let _=()=>n.render(s,r);function m(A){let P=document.createElement("canvas");P.width=Si.w*2,P.height=Si.h*2;let k=P.width/i.width,F=[...c].map(q=>q.holder);F.forEach(q=>{q.visible=!1}),A.holder.visible=!0,A.holder.scale.setScalar(1),A.holder.position.set(0,0,0),A.stage.land(),A.holder.updateWorldMatrix(!0,!0);let C=new wt().setFromObject(A.holder),H=C.getCenter(new O),W=C.getSize(new O),G=Math.max(W.y/2,W.x/2*Si.h/Si.w)*1.04,ee=new Pn(-G*Si.w/Si.h,G*Si.w/Si.h,G,-G,.1,100);ee.position.set(H.x,H.y,50);let X=Math.min(1,1/k,i.height/P.height),j=Math.floor(P.width*X),Q=Math.floor(P.height*X),be=n.getViewport(new Je),Ce=n.getPixelRatio();return n.setViewport(0,0,j/Ce,Q/Ce),n.render(s,ee),P.getContext("2d").drawImage(i,0,i.height-Q,j,Q,0,0,P.width,P.height),n.setViewport(be),A.holder.visible=!1,F.forEach(q=>{q.visible=!0}),_(),P.toDataURL()}async function p(A){let P=new cc(document.createElement("canvas"),A,Mx);await P.load();let k=new Nt;return k.rotation.x=gx,k.visible=!1,k.add(P.spin),s.add(k),{sci:A,stage:P,holder:k,slot:0,flight:null,leaving:null}}async function M(A){let P={state:"loading",birds:[],portrait:""};a.set(A,P);try{let k=await p(A);for(P.portrait=m(k),P.birds.push(k),P.state="ready";P.birds.length<_x;)P.birds.push(await p(A))}catch(k){P.birds.length||(P.state="failed"),console.warn("No 3D bird for "+A,k)}}let S=A=>1-(1-Np(A))**.62;function v(A,P,k){let F=a.get(A).birds.find(j=>!c.has(j));c.add(F),F.slot=P,F.leaving=null,g(F),F.holder.visible=!0;let{stage:C}=F;if(t)return C.land(),F.flight=null,F;let H=l[P],W=P<e.length/2,G=W?1:-1,ee=-G*((W?H.x:u-H.x)/h+1),X=H.y/h*(.35+Math.random()*.4);return C.arrive(W?"left":"right"),C.entrance={t:0,plan:{kind:"perch",side:W?"left":"right",dir:G,from:{x:ee,y:X},ctrl:{x:ee*.4,y:X*.3}}},F.flight={t:0,seconds:k},F}function E(A,P){let{stage:k}=A;if(t){A.leaving={t:0,wait:.3};return}let F=k.entrance!==null,C=k.root.position,H=F?k.entrance.plan.dir:k.yaw<0?-1:1;A.flight=null,k.entrance=null,k.preenT=-1,P&&!F&&(k.peckT=0,k.pecks=1);let W=l[A.slot];A.leaving={t:0,wait:P&&!F?yx:0,dir:H,midair:F,fold:F?0:1,from:{x:C.x,y:C.y},by:{x:((H>0?u-W.x:W.x)/h+2)*H,y:W.y/h*.8}}}function T(A,P){let k=A.leaving,{stage:F}=A,C=F.parts,H=k.t/Ip,W=Ce=>({x:k.from.x+k.by.x*Ce**1.7,y:k.from.y+k.by.y*Ce**1.25}),G=W(H),ee=W(H+.02),X=ee.x-G.x,j=ee.y-G.y,Q=k.midair?1:Lp(H/.14),be={body:C.body.rotation.x,head:C.head.rotation.x,yaw:F.root.rotation.y,tail:C.tail.rotation.x};k.t===0&&(k.rest=be),F.clock+=P,F.pose(P,{dir:k.dir,climb:j/Math.hypot(X,j),raw:H,flare:k.midair?0:1-Lp(H/.4),glide:0,done:!1}),Q<1&&(C.body.rotation.x=lc(k.rest.body,C.body.rotation.x,Q),C.head.rotation.x=lc(k.rest.head,C.head.rotation.x,Q),C.tail.rotation.x=lc(k.rest.tail,C.tail.rotation.x,Q),F.root.rotation.y=lc(k.rest.yaw,F.root.rotation.y,Q),vi(C.wingL1,C.wingL2,1,1-Q,F.flap,1.2,0),vi(C.wingR1,C.wingR2,-1,1-Q,F.flap,1.2,0)),F.root.position.set(G.x,G.y,0)}function b(A){c.delete(A),A.holder.visible=!1,A.leaving=A.flight=null,A.stage.land()}function w(A){for(let P of c){let{stage:k,flight:F,leaving:C}=P;if(C){if(C.wait>0){C.wait-=A,t||k.step(A);continue}if(t||C.t>=Ip){b(P);continue}C.t===0&&g(P),T(P,A),C.t+=A}else F?(F.t+=A,k.entrance.t=S(F.t/F.seconds)-A,k.step(A),k.entrance||(P.flight=null)):t||(P.fretting&&k.hopIn>.8&&(k.hopIn=.8),k.step(A))}_()}f();let N=new ResizeObserver(f);return N.observe(i),N.observe(i.parentElement.querySelector(".scene")),{load:M,arrive:v,leave:E,step:w,state(A){let P=a.get(A);return P?P.state==="ready"&&P.birds.every(k=>c.has(k))?"busy":P.state:"loading"},portrait:A=>a.get(A)?.portrait||"",fret(A,P){A.fretting=P},clear(){for(let A of[...c])b(A);_()},get leaving(){return[...c].some(A=>A.leaving)}}}export{cT as createFlock};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
