(()=>{var lu=0,ac=1,cu=2;var Pi=1,hu=2,Is=3,pi=0,Ge=1,an=2,Li=0,Ps=1,oc=2,lc=3,cc=4,uu=5;var Di=100,du=101,fu=102,pu=103,mu=104,gu=200,_u=201,xu=202,yu=203,hc=204,uc=205,vu=206,Mu=207,Su=208,bu=209,Eu=210,Au=211,Tu=212,wu=213,Ru=214,Ba=0,Oa=1,za=2,rs=3,Ga=4,Ha=5,Va=6,ka=7,dc=0,Cu=1,Iu=2,Gn=0,fc=1,pc=2,mc=3,gc=4,_c=5,xc=6,Fr=7;var yc=300,ni=301,mi=302,Ur=303,Br=304,as=1e3,Ln=1001,Wa=1002,we=1003,yo=1004;var vc=1005;var $e=1006,Pu=1007;var Ni=1008;var je=1009,Mc=1010,Sc=1011,Ls=1012,vo=1013,An=1014,Ke=1015,Tn=1016,Mo=1017,So=1018,Fi=1020,bc=35902,Ec=35899,Ac=1021,Tc=1022,wn=1023,Fn=1026,Hn=1027,bo=1028,Eo=1029,gi=1030,Ao=1031;var To=1033,Or=33776,zr=33777,Gr=33778,Hr=33779,wo=35840,Ro=35841,Co=35842,Io=35843,Po=36196,Lo=37492,Do=37496,No=37488,Fo=37489,Vr=37490,Uo=37491,Bo=37808,Oo=37809,zo=37810,Go=37811,Ho=37812,Vo=37813,ko=37814,Wo=37815,Xo=37816,qo=37817,Yo=37818,Zo=37819,Jo=37820,$o=37821,Ko=36492,Qo=36494,jo=36495,tl=36283,el=36284,kr=36285,nl=36286;var tr=2300,Xa=2301,Na=2302,Zl=2303,Jl=2400,$l=2401,Kl=2402;var Lu=3200;var il=0,Du=1,ii="",ze="srgb",er="srgb-linear",nr="linear",pe="srgb";var Fa=7680;var Nu=519,Fu=512,Uu=513,Bu=514,wc=515,Ou=516,zu=517,Rc=518,Cc=519,Gu=35044;var Ic="300 es",ln=2e3,os=2001;function xf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var yf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(yf.Float16Array=Float16Array);function vf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hu(){let i=ls("canvas");return i.style.display="block",i}var vh={},cs=null;function Pc(...i){let t="THREE."+i.shift();cs?cs("log",t,...i):console.log(t,...i)}function Vu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=Vu(i);let t="THREE."+i.shift();if(cs)cs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Vt(...i){i=Vu(i);let t="THREE."+i.shift();if(cs)cs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){let t=i.join(" ");t in vh||(vh[t]=!0,zt(...i))}function ku(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Wu={[Ba]:Ba,[za]:Va,[Ga]:Ga,[rs]:Ha,[Oa]:Oa,[Va]:za,[ka]:ka,[Ha]:rs},Un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mh=1234567,$s=Math.PI/180,hs=180/Math.PI;function Ui(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function Lc(i,t){return(i%t+t)%t}function Mf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Sf(i,t,e){return i!==t?(e-i)/(t-i):0}function Ks(i,t,e){return(1-e)*i+e*t}function bf(i,t,e,n){return Ks(i,t,1-Math.exp(-e*n))}function Ef(i,t=1){return t-Math.abs(Lc(i,t*2)-t)}function Af(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Tf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function wf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Rf(i,t){return i+Math.random()*(t-i)}function Cf(i){return i*(.5-Math.random())}function If(i){i!==void 0&&(Mh=i);let t=Mh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pf(i){return i*$s}function Lf(i){return i*hs}function Df(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Nf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Wr(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ff(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),p=r((t-n)/2),d=a((t-n)/2),u=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*p,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*u,o*h,o*c);break;default:zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Dc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function qu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Dc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dn={DEG2RAD:$s,RAD2DEG:hs,generateUUID:Ui,clamp:te,euclideanModulo:Lc,mapLinear:Mf,inverseLerp:Sf,lerp:Ks,damp:bf,pingpong:Ef,smoothstep:Af,smootherstep:Tf,randInt:wf,randFloat:Rf,randFloatSpread:Cf,seededRandom:If,degToRad:Pf,radToDeg:Lf,isPowerOfTwo:Df,ceilPowerOfTwo:Nf,floorPowerOfTwo:Wr,setQuaternionFromProperEuler:Ff,normalize:qu,denormalize:Xu},rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],d=r[a+0],u=r[a+1],g=r[a+2],v=r[a+3];if(p!==v||l!==d||c!==u||h!==g){let m=l*d+c*u+h*g+p*v;m<0&&(d=-d,u=-u,g=-g,v=-v,m=-m);let f=1-o;if(m<.9995){let x=Math.acos(m),S=Math.sin(x);f=Math.sin(f*x)/S,o=Math.sin(o*x)/S,l=l*f+d*o,c=c*f+u*o,h=h*f+g*o,p=p*f+v*o}else{l=l*f+d*o,c=c*f+u*o,h=h*f+g*o,p=p*f+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=x,c*=x,h*=x,p*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*p+l*u-c*d,t[e+1]=l*g+h*d+c*p-o*u,t[e+2]=c*g+h*u+o*d-l*p,t[e+3]=h*g-o*p-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*p+c*u*g,this._y=c*u*p-d*h*g,this._z=c*h*g+d*u*p,this._w=c*h*p-d*u*g;break;case"YXZ":this._x=d*h*p+c*u*g,this._y=c*u*p-d*h*g,this._z=c*h*g-d*u*p,this._w=c*h*p+d*u*g;break;case"ZXY":this._x=d*h*p-c*u*g,this._y=c*u*p+d*h*g,this._z=c*h*g+d*u*p,this._w=c*h*p-d*u*g;break;case"ZYX":this._x=d*h*p-c*u*g,this._y=c*u*p+d*h*g,this._z=c*h*g-d*u*p,this._w=c*h*p+d*u*g;break;case"YZX":this._x=d*h*p+c*u*g,this._y=c*u*p+d*h*g,this._z=c*h*g-d*u*p,this._w=c*h*p-d*u*g;break;case"XZY":this._x=d*h*p-c*u*g,this._y=c*u*p-d*h*g,this._z=c*h*g+d*u*p,this._w=c*h*p+d*u*g;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],d=n+o+p;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>p){let u=2*Math.sqrt(1+n-o-p);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>p){let u=2*Math.sqrt(1+o-n-p);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+p-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sl.copy(this).projectOnVector(t),this.sub(Sl)}reflect(t){return this.sub(Sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new L,Sh=new cn,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],u=n[5],g=n[8],v=s[0],m=s[3],f=s[6],x=s[1],S=s[4],y=s[7],T=s[2],M=s[5],_=s[8];return r[0]=a*v+o*x+l*T,r[3]=a*m+o*S+l*M,r[6]=a*f+o*y+l*_,r[1]=c*v+h*x+p*T,r[4]=c*m+h*S+p*M,r[7]=c*f+h*y+p*_,r[2]=d*v+u*x+g*T,r[5]=d*m+u*S+g*M,r[8]=d*f+u*y+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,d=o*l-h*r,u=c*r-a*l,g=e*p+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=p*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bl.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bl.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bl=new Yt,bh=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uf(){let i={enabled:!0,workingColorSpace:er,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pe&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pe&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[er]:{primaries:t,whitePoint:n,transfer:nr,toXYZ:bh,fromXYZ:Eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:bh,fromXYZ:Eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var oe=Uf();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ki,qa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ki===void 0&&(ki=ls("canvas")),ki.width=t.width,ki.height=t.height;let s=ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ls("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bf=0,us=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(El(s[a].image)):r.push(El(s[a]))}else r=El(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function El(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Of=0,Al=new L,qe=class i extends Un{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ln,s=Ln,r=$e,a=Ni,o=wn,l=je,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Ui(),this.name="",this.source=new us(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Al).x}get height(){return this.source.getSize(Al).y}get depth(){return this.source.getSize(Al).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=yc;qe.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],d=l[1],u=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(u+1)/2,T=(f+1)/2,M=(h+d)/4,_=(p+v)/4,b=(g+m)/4;return S>y&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=M/n,r=_/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(p-v)*(p-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(p-v)/x,this.z=(d-h)/x,this.w=Math.acos((c+u+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ya=class extends Un{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new us(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ir=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,p,d,u,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,p,d,u,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,p,d,u,g,v,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=d,f[3]=u,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*p,g=o*h,v=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=u+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*p,g=c*h,v=c*p;e[0]=d+v*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*p,g=c*h,v=c*p;e[0]=d-v*o,e[4]=-a*p,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*p,g=o*h,v=o*p;e[0]=l*h,e[4]=g*c-u,e[8]=d*c+v,e[1]=l*p,e[5]=v*c+d,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*p,e[8]=g*p+u,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*p+g,e[10]=d-v*p}else if(t.order==="XZY"){let d=a*l,u=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=d*p+v,e[5]=a*h,e[9]=u*p-g,e[2]=g*p-u,e[6]=o*h,e[10]=v*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zf,t,Gf)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ri.crossVectors(n,tn),ri.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ri.crossVectors(n,tn)),ri.normalize(),na.crossVectors(tn,ri),s[0]=ri.x,s[4]=na.x,s[8]=tn.x,s[1]=ri.y,s[5]=na.y,s[9]=tn.y,s[2]=ri.z,s[6]=na.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],u=n[13],g=n[2],v=n[6],m=n[10],f=n[14],x=n[3],S=n[7],y=n[11],T=n[15],M=s[0],_=s[4],b=s[8],I=s[12],C=s[1],N=s[5],B=s[9],U=s[13],O=s[2],V=s[6],Y=s[10],z=s[14],$=s[3],X=s[7],tt=s[11],dt=s[15];return r[0]=a*M+o*C+l*O+c*$,r[4]=a*_+o*N+l*V+c*X,r[8]=a*b+o*B+l*Y+c*tt,r[12]=a*I+o*U+l*z+c*dt,r[1]=h*M+p*C+d*O+u*$,r[5]=h*_+p*N+d*V+u*X,r[9]=h*b+p*B+d*Y+u*tt,r[13]=h*I+p*U+d*z+u*dt,r[2]=g*M+v*C+m*O+f*$,r[6]=g*_+v*N+m*V+f*X,r[10]=g*b+v*B+m*Y+f*tt,r[14]=g*I+v*U+m*z+f*dt,r[3]=x*M+S*C+y*O+T*$,r[7]=x*_+S*N+y*V+T*X,r[11]=x*b+S*B+y*Y+T*tt,r[15]=x*I+S*U+y*z+T*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],d=t[10],u=t[14],g=t[3],v=t[7],m=t[11],f=t[15],x=l*u-c*d,S=o*u-c*p,y=o*d-l*p,T=a*u-c*h,M=a*d-l*h,_=a*p-o*h;return e*(v*x-m*S+f*y)-n*(g*x-m*T+f*M)+s*(g*S-v*T+f*_)-r*(g*y-v*M+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],d=t[10],u=t[11],g=t[12],v=t[13],m=t[14],f=t[15],x=e*o-n*a,S=e*l-s*a,y=e*c-r*a,T=n*l-s*o,M=n*c-r*o,_=s*c-r*l,b=h*v-p*g,I=h*m-d*g,C=h*f-u*g,N=p*m-d*v,B=p*f-u*v,U=d*f-u*m,O=x*U-S*B+y*N+T*C-M*I+_*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(o*U-l*B+c*N)*V,t[1]=(s*B-n*U-r*N)*V,t[2]=(v*_-m*M+f*T)*V,t[3]=(d*M-p*_-u*T)*V,t[4]=(l*C-a*U-c*I)*V,t[5]=(e*U-s*C+r*I)*V,t[6]=(m*y-g*_-f*S)*V,t[7]=(h*_-d*y+u*S)*V,t[8]=(a*B-o*C+c*b)*V,t[9]=(n*C-e*B-r*b)*V,t[10]=(g*M-v*y+f*x)*V,t[11]=(p*y-h*M-u*x)*V,t[12]=(o*I-a*N-l*b)*V,t[13]=(e*N-n*I+s*b)*V,t[14]=(v*S-g*T-m*x)*V,t[15]=(h*T-p*S+d*x)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,d=r*c,u=r*h,g=r*p,v=a*h,m=a*p,f=o*p,x=l*c,S=l*h,y=l*p,T=n.x,M=n.y,_=n.z;return s[0]=(1-(v+f))*T,s[1]=(u+y)*T,s[2]=(g-S)*T,s[3]=0,s[4]=(u-y)*M,s[5]=(1-(d+f))*M,s[6]=(m+x)*M,s[7]=0,s[8]=(g+S)*_,s[9]=(m-x)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Wi.set(s[0],s[1],s[2]).length(),o=Wi.set(s[4],s[5],s[6]).length(),l=Wi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_n.copy(this);let c=1/a,h=1/o,p=1/l;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=p,_n.elements[9]*=p,_n.elements[10]*=p,e.setFromRotationMatrix(_n),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ln,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),g,v;if(l)g=r/(a-r),v=a*r/(a-r);else if(o===ln)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===os)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ln,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),g,v;if(l)g=1/(a-r),v=a/(a-r);else if(o===ln)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===os)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Wi=new L,_n=new ce,zf=new L(0,0,0),Gf=new L(1,1,1),ri=new L,na=new L,tn=new L,Ah=new ce,Th=new cn,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ah,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Th.setFromEuler(this),this.setFromQuaternion(Th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hf=0,wh=new L,Xi=new cn,Yn=new ce,ia=new L,Vs=new L,Vf=new L,kf=new cn,Rh=new L(1,0,0),Ch=new L(0,1,0),Ih=new L(0,0,1),Ph={type:"added"},Wf={type:"removed"},qi={type:"childadded",child:null},Tl={type:"childremoved",child:null},wl=!0,Rl=!0,De=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Sn,n=new cn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Yt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=wl,this.matrixWorldAutoUpdate=Rl,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(Rh,t)}rotateY(t){return this.rotateOnAxis(Ch,t)}rotateZ(t){return this.rotateOnAxis(Ih,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rh,t)}translateY(t){return this.translateOnAxis(Ch,t)}translateZ(t){return this.translateOnAxis(Ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ia.copy(t):ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Vs,ia,this.up):Yn.lookAt(ia,Vs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Yn),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ph),qi.child=t,this.dispatchEvent(qi),qi.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wf),Tl.child=t,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ph),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,Vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,kf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),d=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rl=t}};De.DEFAULT_UP=new L(0,1,0);var ve=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xf={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},Mi={h:0,s:0,l:0};function Cl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Lc(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Cl(a,r,t+1/3),this.g=Cl(a,r,t),this.b=Cl(a,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=Yu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return oe.workingToColorSpace(We.copy(this),t),Math.round(te(We.r*255,0,255))*65536+Math.round(te(We.g*255,0,255))*256+Math.round(te(We.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(We.copy(this),e);let n=We.r,s=We.g,r=We.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=ze){oe.workingToColorSpace(We.copy(this),t);let e=We.r,n=We.g,s=We.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xn),this.setHSL(xn.h+t,xn.s+e,xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xn),t.getHSL(Mi),xn.s===0&&(xn.h=Mi.h),Mi.s===0&&(Mi.h=xn.h);let n=Ks(xn.h,Mi.h,e),s=Ks(xn.s,Mi.s,e),r=Ks(xn.l,Mi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Zt;Zt.NAMES=Yu;var rr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ar=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yn=new L,Zn=new L,Il=new L,Jn=new L,Yi=new L,Zi=new L,Lh=new L,Pl=new L,Ll=new L,Dl=new L,Nl=new xe,Fl=new xe,Ul=new xe,or=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yn.subVectors(s,e),Zn.subVectors(n,e),Il.subVectors(t,e);let a=yn.dot(yn),o=yn.dot(Zn),l=yn.dot(Il),c=Zn.dot(Zn),h=Zn.dot(Il),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,u=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Nl.setScalar(0),Fl.setScalar(0),Ul.setScalar(0),Nl.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ul.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Nl,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(Ul,r.z),a}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),Zn.subVectors(t,e),yn.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),yn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Yi.subVectors(s,n),Zi.subVectors(r,n),Pl.subVectors(t,n);let l=Yi.dot(Pl),c=Zi.dot(Pl);if(l<=0&&c<=0)return e.copy(n);Ll.subVectors(t,s);let h=Yi.dot(Ll),p=Zi.dot(Ll);if(h>=0&&p<=h)return e.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Yi,a);Dl.subVectors(t,r);let u=Yi.dot(Dl),g=Zi.dot(Dl);if(g>=0&&u<=g)return e.copy(r);let v=u*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Zi,o);let m=h*g-u*p;if(m<=0&&p-h>=0&&u-g>=0)return Lh.subVectors(r,s),o=(p-h)/(p-h+(u-g)),e.copy(s).addScaledVector(Lh,o);let f=1/(m+v+d);return a=v*f,o=d*f,e.copy(n).addScaledVector(Yi,a).addScaledVector(Zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),ra.subVectors(this.max,ks),Ji.subVectors(t.a,ks),$i.subVectors(t.b,ks),Ki.subVectors(t.c,ks),!Bl(qf,Ji,$i,Ki,ra)))return!1;ai.subVectors($i,Ji),oi.subVectors(Ki,$i),Si.subVectors(Ji,Ki);let e=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Si.z,Si.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Si.z,0,-Si.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Si.y,Si.x,0];return Bl(e,Ji,$i,Ki,ra)?(aa.crossVectors(ai,oi),e=[aa.x,aa.y,aa.z],Bl(e,Ji,$i,Ki,ra)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new L,new L,new L,new L,new L,new L,new L,new L],vn=new L,sa=new Bn,Ji=new L,$i=new L,Ki=new L,ai=new L,oi=new L,Si=new L,ks=new L,ra=new L,aa=new L,bi=new L,qf=[1,0,0,0,1,0,0,0,1];function Bl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){bi.fromArray(i,r);let o=s.x*Math.abs(bi.x)+s.y*Math.abs(bi.y)+s.z*Math.abs(bi.z),l=t.dot(bi),c=e.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pe=new L,oa=new rt,Yf=0,Oe=class extends Un{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gu,this.updateRanges=[],this.gpuType=Ke,this.version=0,this._normalizationScale=t!==void 0?Dc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qu(t,this.array)}};var fs=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ps=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Jt=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zf=new Bn,Ws=new L,Ol=new L,On=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);let e=Ws.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ol.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(Ol)),this.expandByPoint(Ws.copy(t.center).sub(Ol))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jf=0,on=new ce,zl=new De,Qi=new L,en=new Bn,Xs=new Bn,In=new L,la=new L,ca=new L,be=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xf(t)?ps:fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return zl.lookAt(t),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(la.addVectors(this.boundingBox.min,en.min),ca.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(la),this.boundingBox.expandByPoint(ca)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(la.addVectors(en.min,Xs.min),ca.addVectors(en.max,Xs.max),en.expandByPoint(la),en.expandByPoint(ca)):(en.expandByPoint(Xs.min),en.expandByPoint(Xs.max))}en.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)In.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(In));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)In.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(t,c),In.add(Qi)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Oe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new L,l[I]=new L;let h=new L,p=new L,d=new L,u=new rt,g=new rt,v=new rt,m=new L,f=new L;function x(I,C,N){c[I]=c[C]=c[N]=1,h.fromBufferAttribute(n,I),p.fromBufferAttribute(n,C),d.fromBufferAttribute(n,N),u.fromBufferAttribute(r,I),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,N),p.sub(h),d.sub(h),g.sub(u),v.sub(u);let B=1/(g.x*v.y-v.x*g.y);isFinite(B)&&(m.copy(p).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(B),f.copy(d).multiplyScalar(g.x).addScaledVector(p,-v.x).multiplyScalar(B),o[I].add(m),o[C].add(m),o[N].add(m),l[I].add(f),l[C].add(f),l[N].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,C=S.length;I<C;++I){let N=S[I],B=N.start,U=N.count;for(let O=B,V=Math.min(t.count,B+U);O<V;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let y=new L,T=new L,M=new L,_=new L;function b(I){M.fromBufferAttribute(s,I),_.copy(M);let C=o[I];y.copy(C),y.sub(M.multiplyScalar(M.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),T.crossVectors(_,C);let B=T.dot(l[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,B)}for(let I=0,C=n.count;I<C;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,p=new L;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)In.fromBufferAttribute(t,e),In.normalize(),t.setXYZ(e,In.x,In.y,In.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[u++]}return new Oe(d,h,p)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let u=c[p];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,u=p.length;d<u;d++)h.push(p[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gl=new L,$f=new L,Kf=new Yt,Mn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Gl.subVectors(n,e).cross($f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Gl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kf.getNormalMatrix(t),s=this.coplanarPoint(Gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qf=0,zn=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=Ps,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fa,this.stencilZFail=Fa,this.stencilZPass=Fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Kn=new L,Hl=new L,ha=new L,ua=new L,ms=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Hl.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),ua.copy(this.origin).sub(Hl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ha),o=ua.dot(this.direction),l=-ua.dot(ha),c=ua.lengthSq(),h=Math.abs(1-a*a),p,d,u,g;if(h>0)if(p=a*l-o,d=a*o-l,g=r*h,p>=0)if(d>=-g)if(d<=g){let v=1/h;p*=v,d*=v,u=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;else d<=-g?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+d*(d+2*l)+c):d<=g?(p=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),u=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Hl).addScaledVector(ha,d),u}intersectSphere(t,e){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(o=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,d=t.y-a.y,u=t.z-a.z,g=e.x-a.x,v=e.y-a.y,m=e.z-a.z,f=n.x-a.x,x=n.y-a.y,S=n.z-a.z,y=Math.abs(l),T=Math.abs(c),M=Math.abs(h),_,b,I,C,N,B,U,O,V,Y,z,$;if(y>=T&&y>=M?(I=l,B=p,V=g,$=f,l>=0?(_=c,b=h,C=d,N=u,U=v,O=m,Y=x,z=S):(_=h,b=c,C=u,N=d,U=m,O=v,Y=S,z=x)):T>=M?(I=c,B=d,V=v,$=x,c>=0?(_=h,b=l,C=u,N=p,U=m,O=g,Y=S,z=f):(_=l,b=h,C=p,N=u,U=g,O=m,Y=f,z=S)):(I=h,B=u,V=m,$=S,h>=0?(_=l,b=c,C=p,N=d,U=g,O=v,Y=f,z=x):(_=c,b=l,C=d,N=p,U=v,O=g,Y=x,z=f)),I===0)return null;let X=_/I,tt=b/I,dt=1/I,vt=C-X*B,kt=N-tt*B,J=U-X*V,pt=O-tt*V,wt=Y-X*$,Ft=z-tt*$,mt=wt*pt-Ft*J,Ut=vt*Ft-kt*wt,Rt=J*kt-pt*vt;if(s){if(mt<0||Ut<0||Rt<0)return null}else if((mt<0||Ut<0||Rt<0)&&(mt>0||Ut>0||Rt>0))return null;let at=mt+Ut+Rt;if(at===0)return null;let bt=dt*(mt*B+Ut*V+Rt*$);return(at>0?bt<0:bt>0)?null:this.at(bt/at,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Dh=new ce,Ei=new ms,da=new On,Nh=new L,fa=new L,pa=new L,ma=new L,Fh=new L,Uh=new L,Bh=new L,ga=new rt,_a=new rt,xa=new rt,Vl=new xe,ya=new xe,Oh=new L,va=new L,Ee=class extends De{constructor(t=new be,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ya.setScalar(0);for(let c=0,h=a.length;c<h;c++){let p=l[c];p!==0&&(Vl.fromBufferAttribute(a[c],e),o?ya.addScaledVector(Vl,p):ya.addScaledVector(Vl.sub(n),p))}n.add(ya)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),Ei.copy(t.ray).recast(t.near),!(da.containsPoint(Ei.origin)===!1&&(Ei.intersectSphere(da,Nh)===null||Ei.origin.distanceToSquared(Nh)>(t.far-t.near)**2))&&(Dh.copy(r).invert(),Ei.copy(t.ray).applyMatrix4(Dh),!(n.boundingBox!==null&&Ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],x=Math.max(m.start,u.start),S=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let y=x,T=S;y<T;y+=3){let M=o.getX(y),_=o.getX(y+1),b=o.getX(y+2);s=Ma(this,f,t,n,c,h,p,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let m=g,f=v;m<f;m+=3){let x=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);s=Ma(this,a,t,n,c,h,p,x,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],x=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=x,T=S;y<T;y+=3){let M=y,_=y+1,b=y+2;s=Ma(this,f,t,n,c,h,p,M,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let m=g,f=v;m<f;m+=3){let x=m,S=m+1,y=m+2;s=Ma(this,a,t,n,c,h,p,x,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function jf(i,t,e,n,s,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===pi,o),l===null)return null;va.copy(o),va.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:i}}function Ma(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,fa),i.getVertexAttribute("position",l,pa),i.getVertexAttribute("position",c,ma);let h=jf(i,t,e,n,fa,pa,ma,Oh);if(h){let p=new L;or.getBarycoord(Oh,fa,pa,ma,p),s&&(i.getVertexAttribute("uv",o,ga),i.getVertexAttribute("uv",l,_a),i.getVertexAttribute("uv",c,xa),h.uv=new rt().addScaledVector(ga,p.x).addScaledVector(_a,p.y).addScaledVector(xa,p.z)),r&&(i.getVertexAttribute("uv1",o,ga),i.getVertexAttribute("uv1",l,_a),i.getVertexAttribute("uv1",c,xa),h.uv1=new rt().addScaledVector(ga,p.x).addScaledVector(_a,p.y).addScaledVector(xa,p.z)),a&&(i.getVertexAttribute("normal",o,Fh),i.getVertexAttribute("normal",l,Uh),i.getVertexAttribute("normal",c,Bh),h.normal=new L().addScaledVector(Fh,p.x).addScaledVector(Uh,p.y).addScaledVector(Bh,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};or.getNormal(fa,pa,ma,d.normal),h.face=d,h.barycoord=p}return h}var lr=class extends qe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=we,h=we,p,d){super(null,a,o,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gs=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ji=new ce,zh=new ce,Sa=[],Gh=new Bn,tp=new ce,qs=new Ee,Ys=new On,cr=class extends Ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,tp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),Gh.copy(t.boundingBox).applyMatrix4(ji),this.boundingBox.union(Gh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),Ys.copy(t.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),zh.multiplyMatrices(n,ji),qs.matrixWorld=zh,qs.raycast(t,Sa);for(let a=0,o=Sa.length;a<o;a++){let l=Sa[a];l.instanceId=r,l.object=this,e.push(l)}Sa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,bo,Ke));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ai=new On,ep=new rt(.5,.5),ba=new L,ci=class{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,r=new Mn,a=new Mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],u=r[7],g=r[8],v=r[9],m=r[10],f=r[11],x=r[12],S=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,f-g,T-x).normalize(),s[1].setComponents(c+a,u+h,f+g,T+x).normalize(),s[2].setComponents(c+o,u+p,f+v,T+S).normalize(),s[3].setComponents(c-o,u-p,f-v,T-S).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,u-d,f-m,T-y).normalize();else if(s[4].setComponents(c-l,u-d,f-m,T-y).normalize(),e===ln)s[5].setComponents(c+l,u+d,f+m,T+y).normalize();else if(e===os)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);let e=ep.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ba.x=s.normal.x>0?t.max.x:t.min.x,ba.y=s.normal.y>0?t.max.y:t.min.y,ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hh=new ce,Ja=class i{constructor(){this.coordinateSystem=ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ci),n[s].setFromProjectionMatrix(Hh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ci),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _s=class extends zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$a=new L,Ka=new L,Vh=new ce,Zs=new ms,Ea=new On,kl=new L,kh=new L,Qa=class extends De{constructor(t=new be,e=new _s){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)$a.fromBufferAttribute(e,s-1),Ka.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=$a.distanceTo(Ka);t.setAttribute("lineDistance",new Jt(n,1))}else zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,t.ray.intersectsSphere(Ea)===!1)return;Vh.copy(s).invert(),Zs.copy(t.ray).applyMatrix4(Vh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=u,m=g-1;v<m;v+=c){let f=h.getX(v),x=h.getX(v+1),S=Aa(this,t,Zs,l,f,x,v);S&&e.push(S)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(u),f=Aa(this,t,Zs,l,v,m,g-1);f&&e.push(f)}}else{let u=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=u,m=g-1;v<m;v+=c){let f=Aa(this,t,Zs,l,v,v+1,v);f&&e.push(f)}if(this.isLineLoop){let v=Aa(this,t,Zs,l,g-1,u,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Aa(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if($a.fromBufferAttribute(o,s),Ka.fromBufferAttribute(o,r),e.distanceSqToSegment($a,Ka,kl,kh)>n)return;kl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(kl);if(!(c<t.near||c>t.far))return{distance:c,point:kh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Wh=new L,Xh=new L,hr=class extends Qa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Wh.fromBufferAttribute(e,s),Xh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wh.distanceTo(Xh);t.setAttribute("lineDistance",new Jt(n,1))}else zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xs=class extends zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qh=new ce,Ql=new ms,Ta=new On,wa=new L,ur=class extends De{constructor(t=new be,e=new xs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;qh.copy(s).invert(),Ql.copy(t.ray).applyMatrix4(qh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let g=d,v=u;g<v;g++){let m=c.getX(g);wa.fromBufferAttribute(p,m),Yh(wa,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(p.count,a.start+a.count);for(let g=d,v=u;g<v;g++)wa.fromBufferAttribute(p,g),Yh(wa,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yh(i,t,e,n,s,r,a){let o=Ql.distanceSqToPoint(i);if(o<e){let l=new L;Ql.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var dr=class extends qe{constructor(t=[],e=ni,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fr=class extends qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends qe{constructor(t,e,n=An,s,r,a,o=we,l=we,c,h=Fn,p=1){if(h!==Fn&&h!==Hn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new us(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pr=class extends jn{constructor(t,e=An,n=ni,s,r,a=we,o=we,l,c=Fn){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mr=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},En=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],d=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(p,2));function g(v,m,f,x,S,y,T,M,_,b,I){let C=y/_,N=T/b,B=y/2,U=T/2,O=M/2,V=_+1,Y=b+1,z=0,$=0,X=new L;for(let tt=0;tt<Y;tt++){let dt=tt*N-U;for(let vt=0;vt<V;vt++){let kt=vt*C-B;X[v]=kt*x,X[m]=dt*S,X[f]=O,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[f]=M>0?1:-1,h.push(X.x,X.y,X.z),p.push(vt/_),p.push(1-tt/b),z+=1}}for(let tt=0;tt<b;tt++)for(let dt=0;dt<_;dt++){let vt=d+dt+V*tt,kt=d+dt+V*(tt+1),J=d+(dt+1)+V*(tt+1),pt=d+(dt+1)+V*tt;l.push(vt,kt,pt),l.push(kt,J,pt),$+=6}o.addGroup(u,$,I),u+=$,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ys=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],u=[],g=0,v=[],m=n/2,f=0;x(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(u,2));function x(){let y=new L,T=new L,M=0,_=(e-t)/n;for(let b=0;b<=r;b++){let I=[],C=b/r,N=C*(e-t)+t;for(let B=0;B<=s;B++){let U=B/s,O=U*l+o,V=Math.sin(O),Y=Math.cos(O);T.x=N*V,T.y=-C*n+m,T.z=N*Y,p.push(T.x,T.y,T.z),y.set(V,_,Y).normalize(),d.push(y.x,y.y,y.z),u.push(U,1-C),I.push(g++)}v.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let C=v[I][b],N=v[I+1][b],B=v[I+1][b+1],U=v[I][b+1];(t>0||I!==0)&&(h.push(C,N,U),M+=3),(e>0||I!==r-1)&&(h.push(N,B,U),M+=3)}c.addGroup(f,M,0),f+=M}function S(y){let T=g,M=new rt,_=new L,b=0,I=y===!0?t:e,C=y===!0?1:-1;for(let B=1;B<=s;B++)p.push(0,m*C,0),d.push(0,C,0),u.push(.5,.5),g++;let N=g;for(let B=0;B<=s;B++){let O=B/s*l+o,V=Math.cos(O),Y=Math.sin(O);_.x=I*Y,_.y=m*C,_.z=I*V,p.push(_.x,_.y,_.z),d.push(0,C,0),M.x=V*.5+.5,M.y=Y*.5*C+.5,u.push(M.x,M.y),g++}for(let B=0;B<s;B++){let U=T+B,O=N+B;y===!0?h.push(O,O+1,U):h.push(O+1,O,U),b+=3}c.addGroup(f,b,y===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gr=class i extends ys{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vs=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new L,y=new L,T=new L;for(let M=0;M<e.length;M+=3)u(e[M+0],S),u(e[M+1],y),u(e[M+2],T),l(S,y,T,x)}function l(x,S,y,T){let M=T+1,_=[];for(let b=0;b<=M;b++){_[b]=[];let I=x.clone().lerp(y,b/M),C=S.clone().lerp(y,b/M),N=M-b;for(let B=0;B<=N;B++)B===0&&b===M?_[b][B]=I:_[b][B]=I.clone().lerp(C,B/N)}for(let b=0;b<M;b++)for(let I=0;I<2*(M-b)-1;I++){let C=Math.floor(I/2);I%2===0?(d(_[b][C+1]),d(_[b+1][C]),d(_[b][C])):(d(_[b][C+1]),d(_[b+1][C+1]),d(_[b+1][C]))}}function c(x){let S=new L;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let x=new L;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=m(x)/2/Math.PI+.5,T=f(x)/Math.PI+.5;a.push(y,1-T)}g(),p()}function p(){for(let x=0;x<a.length;x+=6){let S=a[x+0],y=a[x+2],T=a[x+4],M=Math.max(S,y,T),_=Math.min(S,y,T);M>.9&&_<.1&&(S<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,S){let y=x*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function g(){let x=new L,S=new L,y=new L,T=new L,M=new rt,_=new rt,b=new rt;for(let I=0,C=0;I<r.length;I+=9,C+=6){x.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),y.set(r[I+6],r[I+7],r[I+8]),M.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),T.copy(x).add(S).add(y).divideScalar(3);let N=m(T);v(M,C+0,x,N),v(_,C+2,S,N),v(b,C+4,y,N)}}function v(x,S,y,T){T<0&&x.x===1&&(a[S]=x.x-1),y.x===0&&y.z===0&&(a[S]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new ce;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(te(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(te(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ms=class extends sn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*p+this.aX,c=d*p+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ja=class extends Ms{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Nc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Zh=new L,Jh=new L,Wl=new Nc,Xl=new Nc,ql=new Nc,Ss=class extends sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Jh.subVectors(s[0],s[1]).add(s[0]),c=Jh);let p=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Zh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(p),u),v=Math.pow(p.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Wl.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,g,v,m),Xl.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,g,v,m),ql.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Wl.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),Xl.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),ql.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return n.set(Wl.calc(l),Xl.calc(l),ql.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $h(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function np(i,t){let e=1-i;return e*e*t}function ip(i,t){return 2*(1-i)*i*t}function sp(i,t){return i*i*t}function Qs(i,t,e,n){return np(i,t)+ip(i,e)+sp(i,n)}function rp(i,t){let e=1-i;return e*e*e*t}function ap(i,t){let e=1-i;return 3*e*e*i*t}function op(i,t){return 3*(1-i)*i*i*t}function lp(i,t){return i*i*i*t}function js(i,t,e,n,s){return rp(i,t)+ap(i,e)+op(i,n)+lp(i,s)}var _r=class extends sn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(t,s.x,r.x,a.x,o.x),js(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends sn{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(js(t,s.x,r.x,a.x,o.x),js(t,s.y,r.y,a.y,o.y),js(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xr=class extends sn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends sn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yr=class extends sn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ti=class extends sn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Qs(t,s.x,r.x,a.x),Qs(t,s.y,r.y,a.y),Qs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vr=class extends sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set($h(o,l.x,c.x,h.x,p.x),$h(o,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},no=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:Ss,CubicBezierCurve:_r,CubicBezierCurve3:to,EllipseCurve:Ms,LineCurve:xr,LineCurve3:eo,QuadraticBezierCurve:yr,QuadraticBezierCurve3:Ti,SplineCurve:vr}),io=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new no[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new no[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Mr=class extends io{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xr(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new yr(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new _r(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new vr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ms(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ti=class extends Mr{constructor(t){super(t),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Mr().fromJSON(s))}return this}};function cp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Zu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=pp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,p=l;for(let d=e;d<s;d+=e){let u=i[d],g=i[d+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>p&&(p=g)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return Sr(r,a,e,o,l,c,0),a}function Zu(i,t,e,n,s){let r;if(s===Ap(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Kh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Kh(a/n|0,i[a],i[a+1],r);return r&&bs(r,r.next)&&(Er(r),r=r.next),r}function wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(bs(e,e.next)||Te(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&yp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?up(i,n,s,r):hp(i)){t.push(l.i,i.i,c.i),Er(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=dp(wi(i),t),Sr(i,t,e,n,s,r,2)):a===2&&fp(i,t,e,n,s,r):Sr(wi(i),t,e,n,s,r,1);break}}}function hp(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),p=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=p&&g.y<=u&&Js(s,o,r,l,a,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function up(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Te(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,p=r.y,d=a.y,u=Math.min(o,l,c),g=Math.min(h,p,d),v=Math.max(o,l,c),m=Math.max(h,p,d),f=jl(u,g,t,e,n),x=jl(v,m,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=f&&y&&y.z<=x;){if(S.x>=u&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Js(o,h,l,p,c,d,S.x,S.y)&&Te(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=u&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Js(o,h,l,p,c,d,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=f;){if(S.x>=u&&S.x<=v&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&Js(o,h,l,p,c,d,S.x,S.y)&&Te(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=u&&y.x<=v&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Js(o,h,l,p,c,d,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!bs(n,s)&&$u(n,e,e.next,s)&&br(n,s)&&br(s,n)&&(t.push(n.i,e.i,s.i),Er(e),Er(e.next),e=i=s),e=e.next}while(e!==i);return wi(e)}function fp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sp(a,o)){let l=Ku(a,o);a=wi(a,a.next),l=wi(l,l.next),Sr(a,t,e,n,s,r,0),Sr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function pp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Zu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Mp(c))}s.sort(mp);for(let r=0;r<s.length;r++)e=gp(s[r],e);return e}function mp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gp(i,t){let e=_p(i,t);if(!e)return t;let n=Ku(e,i);return wi(n,n.next),wi(e,e.next)}function _p(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(bs(i,e))return e;do{if(bs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ju(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);br(e,i)&&(p<h||p===h&&(e.x>a.x||e.x===a.x&&xp(a,e)))&&(a=e,h=p)}e=e.next}while(e!==o);return a}function xp(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function yp(i,t,e,n){let s=i;do s.z===0&&(s.z=jl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vp(s)}function vp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function jl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Mp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ju(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Js(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ju(i,t,e,n,s,r,a,o)}function Sp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bp(i,t)&&(br(i,t)&&br(t,i)&&Ep(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||bs(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function bs(i,t){return i.x===t.x&&i.y===t.y}function $u(i,t,e,n){let s=Ca(Te(i,t,e)),r=Ca(Te(i,t,n)),a=Ca(Te(e,n,i)),o=Ca(Te(e,n,t));return!!(s!==r&&a!==o||s===0&&Ra(i,e,t)||r===0&&Ra(i,n,t)||a===0&&Ra(e,i,n)||o===0&&Ra(e,t,n))}function Ra(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ca(i){return i>0?1:i<0?-1:0}function bp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$u(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function br(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function Ep(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ku(i,t){let e=tc(i.i,i.x,i.y),n=tc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kh(i,t,e,n){let s=tc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function tc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ap(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ec=class{static triangulate(t,e,n=2){return cp(t,e,n)}},Nn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Qh(t),jh(n,t);let a=t.length;e.forEach(Qh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,jh(n,e[l]);let o=ec.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Qh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function jh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ri=class i extends be{constructor(t=new ti([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Tp,S,y=!1,T,M,_,b;if(f){S=f.getSpacedPoints(h),y=!0,d=!1;let W=f.isCatmullRomCurve3?f.closed:!1;T=f.computeFrenetFrames(h,W),M=new L,_=new L,b=new L}d||(m=0,u=0,g=0,v=0);let I=o.extractPoints(c),C=I.shape,N=I.holes;!Nn.isClockWise(C)&&(C=C.reverse());for(let W=0,ot=N.length;W<ot;W++){let st=N[W];Nn.isClockWise(st)&&(N[W]=st.reverse())}function U(W){let st=10000000000000001e-36,At=W[0];for(let ct=1;ct<=W.length;ct++){let Gt=ct%W.length,Lt=W[Gt],$t=Lt.x-At.x,ne=Lt.y-At.y,se=$t*$t+ne*ne,D=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(At.x),Math.abs(At.y)),re=st*D*D;if(se<=re){W.splice(Gt,1),ct--;continue}At=Lt}}U(C),N.forEach(U);let O=N.length,V=C;for(let W=0;W<O;W++){let ot=N[W];C=C.concat(ot)}function Y(W,ot,st){return ot||Vt("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(ot,st)}let z=C.length;function $(W,ot,st){let At,ct,Gt,Lt=W.x-ot.x,$t=W.y-ot.y,ne=st.x-W.x,se=st.y-W.y,D=Lt*Lt+$t*$t,re=Lt*se-$t*ne;if(Math.abs(re)>Number.EPSILON){let Qt=Math.sqrt(D),ge=Math.sqrt(ne*ne+se*se),ht=ot.x-$t/Qt,Re=ot.y+Lt/Qt,Ht=st.x-se/ge,qt=st.y+ne/ge,w=((Ht-ht)*se-(qt-Re)*ne)/(Lt*se-$t*ne);At=ht+Lt*w-W.x,ct=Re+$t*w-W.y;let E=At*At+ct*ct;if(E<=2)return new rt(At,ct);Gt=Math.sqrt(E/2)}else{let Qt=!1;Lt>Number.EPSILON?ne>Number.EPSILON&&(Qt=!0):Lt<-Number.EPSILON?ne<-Number.EPSILON&&(Qt=!0):Math.sign($t)===Math.sign(se)&&(Qt=!0),Qt?(At=-$t,ct=Lt,Gt=Math.sqrt(D)):(At=Lt,ct=$t,Gt=Math.sqrt(D/2))}return new rt(At/Gt,ct/Gt)}let X=[];for(let W=0,ot=V.length,st=ot-1,At=W+1;W<ot;W++,st++,At++)st===ot&&(st=0),At===ot&&(At=0),X[W]=$(V[W],V[st],V[At]);let tt=[],dt,vt=X.concat();for(let W=0,ot=O;W<ot;W++){let st=N[W];dt=[];for(let At=0,ct=st.length,Gt=ct-1,Lt=At+1;At<ct;At++,Gt++,Lt++)Gt===ct&&(Gt=0),Lt===ct&&(Lt=0),dt[At]=$(st[At],st[Gt],st[Lt]);tt.push(dt),vt=vt.concat(dt)}let kt;if(m===0)kt=Nn.triangulateShape(V,N);else{let W=[],ot=[];for(let st=0;st<m;st++){let At=st/m,ct=u*Math.cos(At*Math.PI/2),Gt=g*Math.sin(At*Math.PI/2)+v;for(let Lt=0,$t=V.length;Lt<$t;Lt++){let ne=Y(V[Lt],X[Lt],Gt);Ut(ne.x,ne.y,-ct),At===0&&W.push(ne)}for(let Lt=0,$t=O;Lt<$t;Lt++){let ne=N[Lt];dt=tt[Lt];let se=[];for(let D=0,re=ne.length;D<re;D++){let Qt=Y(ne[D],dt[D],Gt);Ut(Qt.x,Qt.y,-ct),At===0&&se.push(Qt)}At===0&&ot.push(se)}}kt=Nn.triangulateShape(W,ot)}let J=kt.length,pt=g+v;for(let W=0;W<z;W++){let ot=d?Y(C[W],vt[W],pt):C[W];y?(_.copy(T.normals[0]).multiplyScalar(ot.x),M.copy(T.binormals[0]).multiplyScalar(ot.y),b.copy(S[0]).add(_).add(M),Ut(b.x,b.y,b.z)):Ut(ot.x,ot.y,0)}for(let W=1;W<=h;W++)for(let ot=0;ot<z;ot++){let st=d?Y(C[ot],vt[ot],pt):C[ot];y?(_.copy(T.normals[W]).multiplyScalar(st.x),M.copy(T.binormals[W]).multiplyScalar(st.y),b.copy(S[W]).add(_).add(M),Ut(b.x,b.y,b.z)):Ut(st.x,st.y,p/h*W)}for(let W=m-1;W>=0;W--){let ot=W/m,st=u*Math.cos(ot*Math.PI/2),At=g*Math.sin(ot*Math.PI/2)+v;for(let ct=0,Gt=V.length;ct<Gt;ct++){let Lt=Y(V[ct],X[ct],At);Ut(Lt.x,Lt.y,p+st)}for(let ct=0,Gt=N.length;ct<Gt;ct++){let Lt=N[ct];dt=tt[ct];for(let $t=0,ne=Lt.length;$t<ne;$t++){let se=Y(Lt[$t],dt[$t],At);y?Ut(se.x,se.y+S[h-1].y,S[h-1].x+st):Ut(se.x,se.y,p+st)}}}wt(),Ft();function wt(){let W=s.length/3;if(d){let ot=0,st=z*ot;for(let At=0;At<J;At++){let ct=kt[At];Rt(ct[2]+st,ct[1]+st,ct[0]+st)}ot=h+m*2,st=z*ot;for(let At=0;At<J;At++){let ct=kt[At];Rt(ct[0]+st,ct[1]+st,ct[2]+st)}}else{for(let ot=0;ot<J;ot++){let st=kt[ot];Rt(st[2],st[1],st[0])}for(let ot=0;ot<J;ot++){let st=kt[ot];Rt(st[0]+z*h,st[1]+z*h,st[2]+z*h)}}n.addGroup(W,s.length/3-W,0)}function Ft(){let W=s.length/3,ot=0;mt(V,ot),ot+=V.length;for(let st=0,At=N.length;st<At;st++){let ct=N[st];mt(ct,ot),ot+=ct.length}n.addGroup(W,s.length/3-W,1)}function mt(W,ot){let st=W.length;for(;--st>=0;){let At=st,ct=st-1;ct<0&&(ct=W.length-1);for(let Gt=0,Lt=h+m*2;Gt<Lt;Gt++){let $t=z*Gt,ne=z*(Gt+1),se=ot+At+$t,D=ot+ct+$t,re=ot+ct+ne,Qt=ot+At+ne;at(se,D,re,Qt)}}}function Ut(W,ot,st){l.push(W),l.push(ot),l.push(st)}function Rt(W,ot,st){bt(W),bt(ot),bt(st);let At=s.length/3,ct=x.generateTopUV(n,s,At-3,At-2,At-1);Bt(ct[0]),Bt(ct[1]),Bt(ct[2])}function at(W,ot,st,At){bt(W),bt(ot),bt(At),bt(ot),bt(st),bt(At);let ct=s.length/3,Gt=x.generateSideWallUV(n,s,ct-6,ct-3,ct-2,ct-1);Bt(Gt[0]),Bt(Gt[1]),Bt(Gt[3]),Bt(Gt[1]),Bt(Gt[2]),Bt(Gt[3])}function bt(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function Bt(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return wp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new no[s.type]().fromJSON(s)),new i(n,t.options)}},Tp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],d=t[s*3],u=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-p),new rt(d,1-g),new rt(v,1-f)]:[new rt(o,1-l),new rt(h,1-p),new rt(u,1-g),new rt(m,1-f)]}};function wp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ar=class i extends vs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Es=class i extends be{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,p=new L,d=new rt,u=new L,g=new L,v=new L,m=0,f=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,u.x=f*1,u.y=-m,u.z=f*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,f=t[x+1].y-t[x].y,u.x=f*1,u.y=-m,u.z=f*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(g)}for(let x=0;x<=e;x++){let S=n+x*h*s,y=Math.sin(S),T=Math.cos(S);for(let M=0;M<=t.length-1;M++){p.x=t[M].x*y,p.y=t[M].y,p.z=t[M].x*T,a.push(p.x,p.y,p.z),d.x=x/e,d.y=M/(t.length-1),o.push(d.x,d.y);let _=l[3*M+0]*y,b=l[3*M+1],I=l[3*M+0]*T;c.push(_,b,I)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){let y=S+x*t.length,T=y,M=y+t.length,_=y+t.length+1,b=y+1;r.push(T,M,b),r.push(_,b,M)}this.setIndex(r),this.setAttribute("position",new Jt(a,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ci=class i extends vs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ei=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=t/o,d=e/l,u=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let x=f*d-a;for(let S=0;S<c;S++){let y=S*p-r;g.push(y,-x,0),v.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<o;x++){let S=x+c*f,y=x+c*(f+1),T=x+1+c*(f+1),M=x+1+c*f;u.push(S,y,M),u.push(y,T,M)}this.setIndex(u),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var As=class i extends be{constructor(t=new ti([new rt(0,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(a,2));function c(h){let p=s.length/3,d=h.extractPoints(e),u=d.shape,g=d.holes;Nn.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,f=g.length;m<f;m++){let x=g[m];Nn.isClockWise(x)===!0&&(g[m]=x.reverse())}let v=Nn.triangulateShape(u,g);for(let m=0,f=g.length;m<f;m++){let x=g[m];u=u.concat(x)}for(let m=0,f=u.length;m<f;m++){let x=u[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,f=v.length;m<f;m++){let x=v[m],S=x[0]+p,y=x[1]+p,T=x[2]+p;n.push(S,y,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Rp(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Rp(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ii=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new L,d=new L,u=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){let x=[],S=f/n,y=a+S*o,T=t*Math.cos(y),M=Math.sqrt(t*t-T*T),_=0;f===0&&a===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let I=b/e,C=s+I*r;p.x=-M*Math.cos(C),p.y=T,p.z=M*Math.sin(C),g.push(p.x,p.y,p.z),d.copy(p).normalize(),v.push(d.x,d.y,d.z),m.push(I+_,1-S),x.push(c++)}h.push(x)}for(let f=0;f<n;f++)for(let x=0;x<e;x++){let S=h[f][x+1],y=h[f][x],T=h[f+1][x],M=h[f+1][x+1];(f!==0||a>0)&&u.push(S,y,M),(f!==n-1||l<Math.PI)&&u.push(y,T,M)}this.setIndex(u),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Tr=class i extends vs{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},hi=class i extends be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new L,u=new L,g=new L;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let f=0;f<=s;f++){let x=f/s*r;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),p.push(f/s),p.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let f=(s+1)*v+m-1,x=(s+1)*(v-1)+m-1,S=(s+1)*(v-1)+m,y=(s+1)*v+m;l.push(f,x,y),l.push(x,S,y)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var wr=class i extends be{constructor(t=new Ti(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new rt,h=new L,p=[],d=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(u,2));function v(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),x(),f()}function m(S){h=t.getPointAt(S/e,h);let y=a.normals[S],T=a.binormals[S];for(let M=0;M<=s;M++){let _=M/s*Math.PI*2,b=Math.sin(_),I=-Math.cos(_);l.x=I*y.x+b*T.x,l.y=I*y.y+b*T.y,l.z=I*y.z+b*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}function f(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let T=(s+1)*(S-1)+(y-1),M=(s+1)*S+(y-1),_=(s+1)*S+y,b=(s+1)*(S-1)+y;g.push(T,M,b),g.push(M,_,b)}}function x(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)c.x=S/e,c.y=y/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new no[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Bi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(tu(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Bi(i[e]);for(let s in n)t[s]=n[s]}return t}function tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Cp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Qu={clone:Bi,merge:Ye},Ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ip,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bi(t.uniforms),this.uniformsGroups=Cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},so=class extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},un=class extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=il,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ro=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ao=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ui=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends ui{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jl,endingEnd:Jl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $l:r=t,o=2*e-n;break;case Kl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $l:a=t,l=2*n-e;break;case Kl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-u)*m+(1.5+u)*v+.5*g,y=u*m-u*v;for(let T=0;T!==o;++T)r[T]=f*a[h+T]+x*a[c+T]+S*a[l+T]+y*a[p+T];return r}},lo=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),p=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*h;return r}},co=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ho=class extends ui{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let g=(n-e)/(s-e),v=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*g;return r}let d=o*2,u=t-1;for(let g=0;g!==o;++g){let v=a[c+g],m=a[l+g],f=u*d+g*2,x=p[f],S=p[f+1],y=t*d+g*2,T=h[y],M=h[y+1],_=Dp(n,e,x,T,s);r[g]=ju(_,v,S,M,m)}return r}};function ju(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Lp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Dp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=ju(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Lp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ts(e,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ts(t.times,Array),values:ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ia(t.settings)&&(n.settings={inTangents:ts(t.settings.inTangents,Array),outTangents:ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case tr:e=this.InterpolantFactoryMethodDiscrete;break;case Xa:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break;case Zl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return Xa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ia(this.settings)&&(eu(this.settings.inTangents,t),eu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ia(this.settings)&&(nu(this.settings.inTangents,t),nu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&vf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,d=p-n,u=p+n;for(let g=0;g!==n;++g){let v=e[p+g];if(v!==e[d+g]||v!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[p+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function eu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Xa;var di=class extends rn{constructor(t,e,n){super(t,e,n)}};di.prototype.ValueTypeName="bool";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=tr;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};uo.prototype.ValueTypeName="color";var fo=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};fo.prototype.ValueTypeName="number";var po=class extends ui{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rr=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends rn{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=tr;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends rn{constructor(t,e,n,s){super(t,e,n,s)}};mo.prototype.ValueTypeName="vector";var Ua={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(iu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!iu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function iu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var go=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let u=c[p],g=c[p+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},td=new go,Ts=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var es=new WeakMap,_o=class extends Ts{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ua.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=es.get(a);p===void 0&&(p=[],es.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=ls("img");function l(){h(),e&&e(this);let p=es.get(this)||[];for(let d=0;d<p.length;d++){let u=p[d];u.onLoad&&u.onLoad(this)}es.delete(this),r.manager.itemEnd(t)}function c(p){h(),s&&s(p),Ua.remove(`image:${t}`);let d=es.get(this)||[];for(let u=0;u<d.length;u++){let g=d[u];g.onError&&g.onError(p)}es.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ua.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Cr=class extends Ts{constructor(t){super(t)}load(t,e,n,s){let r=new qe,a=new _o(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ws=class extends De{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ir=class extends ws{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Yl=new ce,su=new L,ru=new L,Pr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=je,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ci,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;su.setFromMatrixPosition(t.matrixWorld),e.position.copy(su),ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ru),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Yl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===os||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pa=new L,La=new cn,Pn=new L,Lr=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pa,La,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,La,Pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Pa,La,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,La,Pn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},li=new L,au=new rt,ou=new rt,Xe=class extends Lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hs*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(li.x,li.y).multiplyScalar(-t/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(li.x,li.y).multiplyScalar(-t/li.z)}getViewSize(t,e){return this.getViewBounds(t,au,ou),e.subVectors(ou,au)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($s*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var nc=class extends Pr{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0}},Rs=class extends ws{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Dr=class extends Lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ic=class extends Pr{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends ws{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new ic}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ns=-90,is=1,Cs=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(ns,is,t,e);s.layers=this.layers,this.add(s);let r=new Xe(ns,is,t,e);r.layers=this.layers,this.add(r);let a=new Xe(ns,is,t,e);a.layers=this.layers,this.add(a);let o=new Xe(ns,is,t,e);o.layers=this.layers,this.add(o);let l=new Xe(ns,is,t,e);l.layers=this.layers,this.add(l);let c=new Xe(ns,is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,d,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xo=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uc="\\[\\]\\.:\\/",Np=new RegExp("["+Uc+"]","g"),Bc="[^"+Uc+"]",Fp="[^"+Uc.replace("\\.","")+"]",Up=/((?:WC+[\/:])*)/.source.replace("WC",Bc),Bp=/(WCOD+)?/.source.replace("WCOD",Fp),Op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),zp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),Gp=new RegExp("^"+Up+Bp+Op+zp+"$"),Hp=["material","materials","bones","map"],Da=["__proto__","constructor","prototype"],sc=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Np,"")}static parseTrackName(t){let e=Gp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Da.includes(n)||Da.includes(e.objectIndex)||Da.includes(s)||Da.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=sc;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hy=new Float32Array(1);var rc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Oc(i,t,e,n){let s=Vp(n);switch(e){case Ac:return i*t;case bo:return i*t/s.components*s.byteLength;case Eo:return i*t/s.components*s.byteLength;case gi:return i*t*2/s.components*s.byteLength;case Ao:return i*t*2/s.components*s.byteLength;case Tc:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case To:return i*t*4/s.components*s.byteLength;case Or:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:case Io:return Math.max(i,16)*Math.max(t,8)/4;case wo:case Co:return Math.max(i,8)*Math.max(t,8)/2;case Po:case Lo:case No:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case Vr:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ko:case Qo:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kr:case nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vp(i){switch(i){case je:case Mc:return{byteLength:1,components:1};case Ls:case Sc:case Tn:return{byteLength:2,components:1};case Mo:case So:return{byteLength:2,components:4};case An:case vo:case Ke:return{byteLength:4,components:1};case bc:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Jp(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,p),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let p=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,p);else{d.sort(s);let u=0;for(let g=1;g<d.length;g++){let v=d[u],m=d[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++u,d[u]=m)}d.length=u+1;for(let g=0,v=d.length;g<v;g++){let m=d[g];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var $p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,hm=`#ifdef USE_BUMPMAP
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Hm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,Ym=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Zm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Km=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rg=`#if defined( USE_POINTS_UV )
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
#endif`,ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cg=`#if defined( USE_MORPHCOLORS )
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
#endif`,hg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ug=`#ifdef USE_MORPHTARGETS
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
#endif`,dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ag=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#ifdef USE_TRANSMISSION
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$g=`uniform sampler2D t2D;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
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
}`,n0=`#if DEPTH_PACKING == 3200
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
}`,i0=`#define DISTANCE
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
}`,s0=`#define DISTANCE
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`uniform float scale;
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#define LAMBERT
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
}`,d0=`#define LAMBERT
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
}`,f0=`#define MATCAP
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
}`,p0=`#define MATCAP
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
}`,m0=`#define NORMAL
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
}`,g0=`#define NORMAL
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
}`,_0=`#define PHONG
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
}`,x0=`#define PHONG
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
}`,y0=`#define STANDARD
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
}`,v0=`#define STANDARD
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
}`,M0=`#define TOON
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
}`,S0=`#define TOON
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
}`,b0=`uniform float size;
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
}`,E0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,T0=`uniform vec3 color;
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
}`,w0=`uniform float rotation;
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
}`,R0=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:$p,alphahash_pars_fragment:Kp,alphamap_fragment:Qp,alphamap_pars_fragment:jp,alphatest_fragment:tm,alphatest_pars_fragment:em,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:sm,batching_vertex:rm,begin_vertex:am,beginnormal_vertex:om,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:hm,clipping_planes_fragment:um,clipping_planes_pars_fragment:dm,clipping_planes_pars_vertex:fm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:_m,color_vertex:xm,common:ym,defaultnormal_vertex:vm,displacementmap_pars_vertex:Mm,displacementmap_vertex:Sm,emissivemap_fragment:bm,emissivemap_pars_fragment:Em,colorspace_fragment:Am,colorspace_pars_fragment:Tm,envmap_fragment:wm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Cm,envmap_pars_vertex:Im,envmap_physical_pars_fragment:Hm,envmap_vertex:Pm,fog_vertex:Lm,fog_pars_vertex:Dm,fog_fragment:Nm,fog_pars_fragment:Fm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Bm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:zm,lights_pars_begin:Gm,lights_toon_fragment:Vm,lights_toon_pars_fragment:km,lights_phong_fragment:Wm,lights_phong_pars_fragment:Xm,lights_physical_fragment:qm,lights_physical_pars_fragment:Ym,lights_fragment_begin:Zm,lights_fragment_maps:Jm,lights_fragment_end:$m,lightprobes_pars_fragment:Km,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:jm,logdepthbuf_pars_vertex:tg,logdepthbuf_vertex:eg,map_fragment:ng,map_pars_fragment:ig,map_particle_fragment:sg,map_particle_pars_fragment:rg,metalnessmap_fragment:ag,metalnessmap_pars_fragment:og,morphinstance_vertex:lg,morphcolor_vertex:cg,morphnormal_vertex:hg,morphtarget_pars_vertex:ug,morphtarget_vertex:dg,normal_fragment_begin:fg,normal_fragment_maps:pg,normal_pars_fragment:mg,normal_pars_vertex:gg,normal_vertex:_g,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:yg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:Mg,iridescence_pars_fragment:Sg,opaque_fragment:bg,packing:Eg,premultiplied_alpha_fragment:Ag,project_vertex:Tg,dithering_fragment:wg,dithering_pars_fragment:Rg,roughnessmap_fragment:Cg,roughnessmap_pars_fragment:Ig,shadowmap_pars_fragment:Pg,shadowmap_pars_vertex:Lg,shadowmap_vertex:Dg,shadowmask_pars_fragment:Ng,skinbase_vertex:Fg,skinning_pars_vertex:Ug,skinning_vertex:Bg,skinnormal_vertex:Og,specularmap_fragment:zg,specularmap_pars_fragment:Gg,tonemapping_fragment:Hg,tonemapping_pars_fragment:Vg,transmission_fragment:kg,transmission_pars_fragment:Wg,uv_pars_fragment:Xg,uv_pars_vertex:qg,uv_vertex:Yg,worldpos_vertex:Zg,background_vert:Jg,background_frag:$g,backgroundCube_vert:Kg,backgroundCube_frag:Qg,cube_vert:jg,cube_frag:t0,depth_vert:e0,depth_frag:n0,distance_vert:i0,distance_frag:s0,equirect_vert:r0,equirect_frag:a0,linedashed_vert:o0,linedashed_frag:l0,meshbasic_vert:c0,meshbasic_frag:h0,meshlambert_vert:u0,meshlambert_frag:d0,meshmatcap_vert:f0,meshmatcap_frag:p0,meshnormal_vert:m0,meshnormal_frag:g0,meshphong_vert:_0,meshphong_frag:x0,meshphysical_vert:y0,meshphysical_frag:v0,meshtoon_vert:M0,meshtoon_frag:S0,points_vert:b0,points_frag:E0,shadow_vert:A0,shadow_frag:T0,sprite_vert:w0,sprite_frag:R0},Yr=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new dr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new hn({name:"CubemapFromEquirect",uniforms:Bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Li});r.uniforms.tEquirect.value=e;let a=new Ee(s,r),o=e.minFilter;return e.minFilter===Ni&&(e.minFilter=$e),new Cs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},al=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new Ee(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ni||t.mapping===mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ol(i,t,e){return new Yr(i,{minFilter:Ni,generateMipmaps:t,type:Tn,colorSpace:er,depthBuffer:e})}function Ns(i,t,e){return new hn({name:i,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:Ge,blending:Li,depthTest:!1,depthWrite:!1})}function ed(i){return Ns(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nd(i){return Ns(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var C0=256,id=256,I0=512,Hc=class{constructor(t){this._cubeMapGenerator=new al(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Wr(6/r),16),C0),o=Math.min(2*a,id),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ol(a,!1,!1),n.texture.minFilter=$e);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=P0());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ni||t.mapping===mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Wr(s),id),I0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function P0(){return Ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Et={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},kn={basic:{uniforms:Ye([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Ye([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Ye([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Ye([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Ye([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Ye([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Ye([Et.points,Et.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Ye([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Ye([Et.common,Et.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Ye([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Ye([Et.sprite,Et.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Ye([Et.common,Et.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Ye([Et.lights,Et.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};kn.physical={uniforms:Ye([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var sl={r:0,b:0,g:0},L0=new ce,bd=new Yt;bd.set(-1,0,0,0,1,0,0,0,1);function D0(i,t,e,n,s,r){let a=new Zt(0),o=s===!0?0:1,l,c,h=null,p=0,d=null,u=new WeakMap,g=null;function v(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let _=M.mapping;(_===ni||_===mi||_===Ur||_===Br)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=t.get(M)}return M}function m(T){let M=T.background,_=u.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},u.set(T,_));let b=T.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==b){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Hc(i)),_.renderTarget=g.fromTexture(M,b,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function f(T){let M=!1,_=v(T);_===null?S(a,o):_&&_.isColor&&(S(_,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,M){let _=v(M);_&&_.isCubeTexture?(c===void 0&&(c=new Ee(new En(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:Bi(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bd),c.material.toneMapped=oe.getTransfer(_.colorSpace)!==pe,(h!==_||p!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,p=_.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ee(new ei(2,2),new hn({name:"BackgroundMaterial",uniforms:Bi(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=oe.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||p!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,p=_.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,M){T.getRGB(sl,Fc(i)),e.buffers.color.setClear(sl.r,sl.g,sl.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:f,addToRenderList:x,dispose:y}}function N0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,B,U,O,V){let Y=!1,z=p(N,O,U,B);r!==z&&(r=z,c(r.object)),Y=u(N,O,U,V),Y&&g(N,O,U,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(N,B,U,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function p(N,B,U,O){let V=O.wireframe===!0,Y=n[B.id];Y===void 0&&(Y={},n[B.id]=Y);let z=N.isInstancedMesh===!0?N.id:0,$=Y[z];$===void 0&&($={},Y[z]=$);let X=$[U.id];X===void 0&&(X={},$[U.id]=X);let tt=X[V];return tt===void 0&&(tt=d(l()),X[V]=tt),tt}function d(N){let B=[],U=[],O=[];for(let V=0;V<e;V++)B[V]=0,U[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:O,object:N,attributes:{},index:null}}function u(N,B,U,O){let V=r.attributes,Y=B.attributes,z=0,$=U.getAttributes();for(let X in $)if($[X].location>=0){let dt=V[X],vt=Y[X];if(vt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(vt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(vt=N.instanceColor)),dt===void 0||dt.attribute!==vt||vt&&dt.data!==vt.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function g(N,B,U,O){let V={},Y=B.attributes,z=0,$=U.getAttributes();for(let X in $)if($[X].location>=0){let dt=Y[X];dt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(dt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(dt=N.instanceColor));let vt={};vt.attribute=dt,dt&&dt.data&&(vt.data=dt.data),V[X]=vt,z++}r.attributes=V,r.attributesNum=z,r.index=O}function v(){let N=r.newAttributes;for(let B=0,U=N.length;B<U;B++)N[B]=0}function m(N){f(N,0)}function f(N,B){let U=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;U[N]=1,O[N]===0&&(i.enableVertexAttribArray(N),O[N]=1),V[N]!==B&&(i.vertexAttribDivisor(N,B),V[N]=B)}function x(){let N=r.newAttributes,B=r.enabledAttributes;for(let U=0,O=B.length;U<O;U++)B[U]!==N[U]&&(i.disableVertexAttribArray(U),B[U]=0)}function S(N,B,U,O,V,Y,z){z===!0?i.vertexAttribIPointer(N,B,U,V,Y):i.vertexAttribPointer(N,B,U,O,V,Y)}function y(N,B,U,O){v();let V=O.attributes,Y=U.getAttributes(),z=B.defaultAttributeValues;for(let $ in Y){let X=Y[$];if(X.location>=0){let tt=V[$];if(tt===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(tt=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(tt=N.instanceColor)),tt!==void 0){let dt=tt.normalized,vt=tt.itemSize,kt=t.get(tt);if(kt===void 0)continue;let J=kt.buffer,pt=kt.type,wt=kt.bytesPerElement,Ft=pt===i.INT||pt===i.UNSIGNED_INT||tt.gpuType===vo;if(tt.isInterleavedBufferAttribute){let mt=tt.data,Ut=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Rt=tt.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let at=0;at<X.locationSize;at++)f(X.location+at,mt.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let at=0;at<X.locationSize;at++)m(X.location+at);i.bindBuffer(i.ARRAY_BUFFER,J);for(let at=0;at<X.locationSize;at++)S(X.location+at,vt/X.locationSize,pt,dt,Ut*wt,(Rt+vt/X.locationSize*at)*wt,Ft)}else{if(tt.isInstancedBufferAttribute){for(let mt=0;mt<X.locationSize;mt++)f(X.location+mt,tt.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let mt=0;mt<X.locationSize;mt++)m(X.location+mt);i.bindBuffer(i.ARRAY_BUFFER,J);for(let mt=0;mt<X.locationSize;mt++)S(X.location+mt,vt/X.locationSize,pt,dt,vt*wt,vt/X.locationSize*mt*wt,Ft)}}else if(z!==void 0){let dt=z[$];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(X.location,dt);break;case 3:i.vertexAttrib3fv(X.location,dt);break;case 4:i.vertexAttrib4fv(X.location,dt);break;default:i.vertexAttrib1fv(X.location,dt)}}}}x()}function T(){I();for(let N in n){let B=n[N];for(let U in B){let O=B[U];for(let V in O){let Y=O[V];for(let z in Y)h(Y[z].object),delete Y[z];delete O[V]}}delete n[N]}}function M(N){if(n[N.id]===void 0)return;let B=n[N.id];for(let U in B){let O=B[U];for(let V in O){let Y=O[V];for(let z in Y)h(Y[z].object),delete Y[z];delete O[V]}}delete n[N.id]}function _(N){for(let B in n){let U=n[B];for(let O in U){let V=U[O];if(V[N.id]===void 0)continue;let Y=V[N.id];for(let z in Y)h(Y[z].object),delete Y[z];delete V[N.id]}}}function b(N){for(let B in n){let U=n[B],O=N.isInstancedMesh===!0?N.id:0,V=U[O];if(V!==void 0){for(let Y in V){let z=V[Y];for(let $ in z)h(z[$].object),delete z[$];delete V[Y]}delete U[O],Object.keys(U).length===0&&delete n[B]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function F0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function U0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==wn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==je&&_!==Ke&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:M}}function B0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Mn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let u=p.length!==0||d||n!==0||s;return s=d,n=p.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,u){let g=p.clippingPlanes,v=p.clipIntersection,m=p.clipShadows,f=i.get(p);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,S=x*4,y=f.clippingState||null;l.value=y,y=h(g,d,S,u);for(let T=0;T!==S;++T)y[T]=e[T];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,d,u,g){let v=p!==null?p.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=u+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,y=u;S!==v;++S,y+=4)a.copy(p[S]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var sd=256,O0=3,z0=20,Ed=256,Ad=16,G0=3,H0=new L,V0=new Zt,ll=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new al(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=H0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(V0));let m=new Cs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sd,Wr(t))}_fromTexture(t,e){t.mapping===ni||t.mapping===mi?this._setSize(t.image.length===0?sd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ol(t,!1,!1),n=Math.log2(t)-O0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ol(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k0(),this._integrationMaterial=W0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ad);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-G0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ed*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=X0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function k0(){return Ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ed}u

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
	`)}function W0(){return Ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ad}},`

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
	`)}function X0(){return Ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z0}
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
	`)}function q0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Ur||u===Br)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let v=new Yr(g.height);return v.fromEquirectangularTexture(i,d),t.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===Ur||u===Br,v=u===ni||u===mi;if(g||v){let m=e.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return n===null&&(n=new ll(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return g&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new ll(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,u){return u===Ur?d.mapping=ni:u===Br&&(d.mapping=mi),d}function l(d){let u=0,g=6;for(let v=0;v<g;v++)d[v]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Y0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function Z0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function p(g){let v=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let x=v!==null?v.count:m.count-1,S=m.count>=65535?ps:fs,y=new S(Math.ceil(x/3)*6,1),T=y.array;if(v!==null){let _=v.array;f=v.version;for(let b=0,I=0;b<x;b+=3){let C=_[b+0],N=_[b+1],B=_[b+2];T[I++]=C,T[I++]=N,T[I++]=N,T[I++]=B,T[I++]=B,T[I++]=C}}else{f=m.version;for(let _=0,b=0;_<x;_+=3){let I=_+0,C=_+1,N=_+2;T[b++]=I,T[b++]=C,T[b++]=C,T[b++]=N,T[b++]=N,T[b++]=I}}y.version=f;let M=r.get(g);M&&t.remove(M),r.set(g,y)}function d(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&p(g)}else p(g);return r.get(g)}function u(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function J0(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),e.update(d,n,1)}function c(p,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,p*a,u),e.update(d,n,u))}function h(p,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,u);let v=0;for(let m=0;m<u;m++)v+=d[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Vt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function K0(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==p){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;u===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let y=o.attributes.position.count*S,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*T*4*p),_=new ir(M,y,T,p);_.type=Ke,_.needsUpdate=!0;let b=S*4;for(let C=0;C<p;C++){let N=m[C],B=f[C],U=x[C],O=y*T*4*C;for(let V=0;V<N.count;V++){let Y=V*b;u===!0&&(s.fromBufferAttribute(N,V),M[O+Y+0]=s.x,M[O+Y+1]=s.y,M[O+Y+2]=s.z,M[O+Y+3]=0),g===!0&&(s.fromBufferAttribute(B,V),M[O+Y+4]=s.x,M[O+Y+5]=s.y,M[O+Y+6]=s.z,M[O+Y+7]=0),v===!0&&(s.fromBufferAttribute(U,V),M[O+Y+8]=s.x,M[O+Y+9]=s.y,M[O+Y+10]=s.z,M[O+Y+11]=U.itemSize===4?s.w:1)}}d={count:p,texture:_,size:new rt(y,T)},n.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Q0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var j0={[fc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[gc]:"ACES_FILMIC_TONE_MAPPING",[xc]:"AGX_TONE_MAPPING",[Fr]:"NEUTRAL_TONE_MAPPING",[_c]:"CUSTOM_TONE_MAPPING"};function t_(i,t,e,n,s,r){let a=new nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new be;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let p=new so({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ee(h,p),u=new Dr(-1,1,1,-1,0,1),g=null,v=null,m=!1,f,x=null,S=[],y=!1,T=performance.now();this.setSize=function(M,_){a.setSize(M,_),o!==null&&o.setSize(M,_),l!==null&&l.setSize(M,_);for(let b=0;b<S.length;b++){let I=S[b];I.setSize&&I.setSize(M,_)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let _=a.width,b=a.height;S.length>0&&o===null&&(o=new nn(_,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new nn(_,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&S.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new jn(_,b),r===!0&&(c.format=Hn,c.type=Fi)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<S.length;C++){let N=S[C];N.setSize&&N.setSize(_,b),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===Gn&&S.length===0)return!1;if(x=_,_!==null){let b=_.width,I=_.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return y===!1&&M.setRenderTarget(a),f=M.toneMapping,M.toneMapping=Gn,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=f,m=!0;let _=performance.now(),b=(_-T)/1e3;T=_;let I=a,C=o;for(let N=0;N<S.length;N++){let B=S[N];B.enabled!==!1&&(B.render(M,C,I,b),B.needsSwap!==!1&&(I=C,C=C===o?l:o))}if(g!==M.outputColorSpace||v!==M.toneMapping){g=M.outputColorSpace,v=M.toneMapping,p.defines={},oe.getTransfer(g)===pe&&(p.defines.SRGB_TRANSFER="");let N=j0[v];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(x),M.render(d,u),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var Td=new qe,wd=new jn(1,1),Rd=new pr(1),Cd=new ir,Id=new Za,Pd=new dr,rd=[],ad=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hl(i,t){let e=ad[t];e===void 0&&(e=new Int32Array(t),ad[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function e_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function n_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function i_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function s_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function r_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),Fe(e,n)}}function a_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),Fe(e,n)}}function o_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ne(e,n))return;od.set(n),i.uniformMatrix4fv(this.addr,!1,od),Fe(e,n)}}function l_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function d_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function ul(i){return i.version===0&&(i.compareFunction=Cc,i.needsUpdate=!0),i}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ul(wd):r=Td,e.setTexture2D(t||r,s)}function __(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Id,s)}function x_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ul(Rd):r=Pd,e.setTextureCube(t||r,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cd,s)}function v_(i){switch(i){case 5126:return e_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return a_;case 35676:return o_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return y_}}function M_(i,t){i.uniform1fv(this.addr,t)}function S_(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function b_(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function E_(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function A_(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function T_(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w_(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function R_(i,t){i.uniform1iv(this.addr,t)}function C_(i,t){i.uniform2iv(this.addr,t)}function I_(i,t){i.uniform3iv(this.addr,t)}function P_(i,t){i.uniform4iv(this.addr,t)}function L_(i,t){i.uniform1uiv(this.addr,t)}function D_(i,t){i.uniform2uiv(this.addr,t)}function N_(i,t){i.uniform3uiv(this.addr,t)}function F_(i,t){i.uniform4uiv(this.addr,t)}function U_(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ul(wd):a=Td;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function B_(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Id,r[a])}function O_(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ul(Rd):a=Pd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function z_(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cd,r[a])}function G_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return b_;case 35666:return E_;case 35674:return A_;case 35675:return T_;case 35676:return w_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return I_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return D_;case 36295:return N_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return z_}}var Vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v_(e.type)}},kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G_(e.type)}},Wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function hd(i,t){i.seq.push(t),i.map[t.id]=t}function H_(i,t,e){let n=i.name,s=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),a=zc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){hd(e,c===void 0?new Vc(o,i,t):new kc(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Wc(o),hd(e,p)),e=p}}}var Ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);H_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ud(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var V_=37297,k_=0;function W_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var dd=new Yt;function X_(i){oe._getMatrix(dd,oe.workingColorSpace,i);let t=`mat3( ${dd.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case nr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+W_(i.getShaderSource(t),o)}else return r}function q_(i,t){let e=X_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Y_={[fc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[gc]:"ACESFilmic",[xc]:"AgX",[Fr]:"Neutral",[_c]:"Custom"};function Z_(i,t){let e=Y_[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rl=new L;function J_(){oe.getLuminanceCoefficients(rl);let i=rl.x.toFixed(4),t=rl.y.toFixed(4),e=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function K_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Q_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function qr(i){return i!==""}function pd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function md(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(j_,tx)}function tx(i,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xc(e)}var ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(i){return i.replace(ex,nx)}function nx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _d(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ix={[Pi]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function sx(i){return ix[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rx={[mi]:"ENVMAP_MODE_REFRACTION"};function ax(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ox={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Cu]:"ENVMAP_BLENDING_MIX",[Iu]:"ENVMAP_BLENDING_ADD"};function lx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ox[i.combine]||"ENVMAP_BLENDING_NONE"}function cx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=sx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ax(e),p=lx(e),d=$_(e),u=K_(r),g=s.createProgram(),v,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(qr).join(`
`),m.length>0&&(m+=`
`)):(v=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),m=[_d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?ee.tonemapping_pars_fragment:"",e.toneMapping!==Gn?Z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,q_("linearToOutputTexel",e.outputColorSpace),J_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qr).join(`
`)),a=Xc(a),a=pd(a,e),a=md(a,e),o=Xc(o),o=pd(o,e),o=md(o,e),a=gd(a),o=gd(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=f+v+a,S=f+m+o,y=ud(s,s.VERTEX_SHADER,x),T=ud(s,s.FRAGMENT_SHADER,S);s.attachShader(g,y),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(T)||"",O=N.trim(),V=B.trim(),Y=U.trim(),z=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,y,T);else{let X=fd(s,y,"vertex"),tt=fd(s,T,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+X+`
`+tt)}else O!==""?zt("WebGLProgram: Program Info Log:",O):(V===""||Y==="")&&($=!1);$&&(C.diagnostics={runnable:z,programLog:O,vertexShader:{log:V,prefix:v},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(y),s.deleteShader(T),_=new Ds(s,g),b=Q_(s,g)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,V_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=T,this}var hx=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yc(t),e.set(t,n)),n}},Yc=class{constructor(t){this.id=hx++,this.code=t,this.usedTimes=0}};function ux(i){return i===gi||i===Vr||i===kr}function dx(i,t,e,n,s,r){let a=new sr,o=new qc,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,I,C,N,B){let U=C.fog,O=N.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,z=t.get(_.envMap||V,Y),$=d[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&zt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,dt=tt!==void 0?tt.length:0,vt=0;O.morphAttributes.position!==void 0&&(vt=1),O.morphAttributes.normal!==void 0&&(vt=2),O.morphAttributes.color!==void 0&&(vt=3);let kt,J,pt,wt;if($){let St=kn[$];kt=St.vertexShader,J=St.fragmentShader}else{kt=_.vertexShader,J=_.fragmentShader;let St=o.getVertexShaderStage(_),jt=o.getFragmentShaderStage(_);o.update(_,St,jt),pt=St.id,wt=jt.id}let Ft=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Ut=N.isInstancedMesh===!0,Rt=N.isBatchedMesh===!0,at=!!_.map,bt=!!_.matcap,Bt=!!z,W=Bt&&z.isPMREMTexture===!0,ot=!!_.aoMap,st=!!_.lightMap,At=!!_.bumpMap&&_.wireframe===!1,ct=!!_.normalMap,Gt=!!_.displacementMap,Lt=!!_.emissiveMap,$t=!!_.metalnessMap,ne=!!_.roughnessMap,se=_.anisotropy>0,D=_.clearcoat>0,re=_.diffuseRoughness>0,Qt=_.dispersion>0,ge=_.retroreflectivity>0,ht=_.iridescence>0,Re=_.sheen>0,Ht=_.transmission>0,qt=se&&!!_.anisotropyMap,w=D&&!!_.clearcoatMap,E=D&&!!_.clearcoatNormalMap,G=D&&!!_.clearcoatRoughnessMap,et=re&&!!_.diffuseRoughnessMap,j=ht&&!!_.iridescenceMap,ut=ht&&!!_.iridescenceThicknessMap,gt=Re&&!!_.sheenColorMap,K=Re&&!!_.sheenRoughnessMap,Q=!!_.specularMap,ft=!!_.specularColorMap,Ct=!!_.specularIntensityMap,P=Ht&&!!_.transmissionMap,Z=Ht&&!!_.thicknessMap,nt=!!_.gradientMap,lt=!!_.alphaMap,yt=_.alphaTest>0,Mt=!!_.alphaHash,Wt=!!_.extensions,it=Gn;_.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(it=i.toneMapping);let Kt=W?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Nt={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:kt,fragmentShader:J,defines:_.defines,customVertexShaderID:pt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Rt,batchingColor:Rt&&N._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&N.instanceColor!==null,instancingMorph:Ut&&N.morphTexture!==null,outputColorSpace:Ft===null?i.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:oe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:at,matcap:bt,envMap:Bt,envMapMode:Bt&&z.mapping,envMapPMREM:W,envMapMaxLod:W?Kt.length-1:null,envMapSize:W?Kt[0].width:null,aoMap:ot,lightMap:st,bumpMap:At,normalMap:ct,displacementMap:Gt,emissiveMap:Lt,normalMapObjectSpace:ct&&_.normalMapType===Du,normalMapTangentSpace:ct&&_.normalMapType===il,packedNormalMap:ct&&_.normalMapType===il&&ux(_.normalMap.format),metalnessMap:$t,roughnessMap:ne,anisotropy:se,anisotropyMap:qt,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:re,diffuseRoughnessMap:et,dispersion:Qt,retroreflection:ge,iridescence:ht,iridescenceMap:j,iridescenceThicknessMap:ut,sheen:Re,sheenColorMap:gt,sheenRoughnessMap:K,specularMap:Q,specularColorMap:ft,specularIntensityMap:Ct,transmission:Ht,transmissionMap:P,thicknessMap:Z,gradientMap:nt,opaque:_.transparent===!1&&_.blending===Ps&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:yt,alphaHash:Mt,combine:_.combine,mapUv:at&&u(_.map.channel),aoMapUv:ot&&u(_.aoMap.channel),lightMapUv:st&&u(_.lightMap.channel),bumpMapUv:At&&u(_.bumpMap.channel),normalMapUv:ct&&u(_.normalMap.channel),displacementMapUv:Gt&&u(_.displacementMap.channel),emissiveMapUv:Lt&&u(_.emissiveMap.channel),metalnessMapUv:$t&&u(_.metalnessMap.channel),roughnessMapUv:ne&&u(_.roughnessMap.channel),anisotropyMapUv:qt&&u(_.anisotropyMap.channel),clearcoatMapUv:w&&u(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&u(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&u(_.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(_.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&u(_.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&u(_.sheenColorMap.channel),sheenRoughnessMapUv:K&&u(_.sheenRoughnessMap.channel),specularMapUv:Q&&u(_.specularMap.channel),specularColorMapUv:ft&&u(_.specularColorMap.channel),specularIntensityMapUv:Ct&&u(_.specularIntensityMap.channel),transmissionMapUv:P&&u(_.transmissionMap.channel),thicknessMapUv:Z&&u(_.thicknessMap.channel),alphaMapUv:lt&&u(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ct||se),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(at||lt),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&ct===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:vt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:at&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===pe,decodeVideoTextureEmissive:Lt&&_.emissiveMap.isVideoTexture===!0&&oe.getTransfer(_.emissiveMap.colorSpace)===pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===an,flipSided:_.side===Ge,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Wt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&_.extensions.multiDraw===!0||Rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function v(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)b.push(I),b.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(b,_),f(b,_)),b.push(_.customProgramCacheKey),b.join()}function m(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function f(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let b=d[_.type],I;if(b){let C=kn[b];I=Qu.clone(C.uniforms)}else I=_.uniforms;return I}function S(_,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new cx(i,b,_,s),c.push(I),h.set(b,I)),I}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:M}}function fx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function px(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function xd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,g,v,m,f){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:u,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:f},i[t]=x):(x.id=d.id,x.object=d,x.geometry=u,x.material=g,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=m,x.group=f),t++,x}function l(d,u,g,v,m,f,x){x.reversedDepth===!0&&(m=-m);let S=o(d,u,g,v,m,f);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(d,u,g,v,m,f){let x=o(d,u,g,v,m,f);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,u){e.length>1&&e.sort(d||px),n.length>1&&n.sort(u||xd),s.length>1&&s.sort(u||xd)}function p(){for(let d=t,u=i.length;d<u;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function mx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new yd,i.set(n,[a])):s>=r.length?(a=new yd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function gx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new Zt};break;case"SpotLight":e={position:new L,direction:new L,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function _x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var xx=0;function yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function vx(i){let t=new gx,e=_x(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ce,a=new ce;function o(c){let h=0,p=0,d=0,u=0,g=0,v=0,m=0,f=0,x=0,S=0,y=0,T=0,M=0,_=0,b=0,I=0;c.sort(yx);for(let N=0,B=c.length;N<B;N++){let U=c[N],O=U.color,V=U.intensity,Y=U.distance,z=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===gi?z=U.shadow.map.texture:z=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=O.r*V,p+=O.g*V,d+=O.b*V;else if(U.isSunLight){let $=t.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,tt=e.get(U);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=tt,n.sunShadowMap[g]=z;let dt=X.getViewportCount();for(let vt=0;vt<dt;vt++)n.sunShadowMatrix[v+vt]=X.getMatrix(vt),n.sunShadowCascade[v+vt]=X._cascadeData[vt];v+=dt,g++}n.sun[u]=$,u++}else if(U.isDirectionalLight){let $=t.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,tt=e.get(U);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=z,n.directionalShadowMatrix[m]=U.shadow.matrix,T++}n.directional[m]=$,m++}else if(U.isSpotLight){let $=t.get(U);$.position.setFromMatrixPosition(U.matrixWorld),$.color.copy(O).multiplyScalar(V),$.distance=Y,$.coneCos=Math.cos(U.angle),$.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),$.decay=U.decay,n.spot[x]=$;let X=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,X.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[x]=X.matrix,U.castShadow){let tt=e.get(U);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[x]=tt,n.spotShadowMap[x]=z,_++}x++}else if(U.isRectAreaLight){let $=t.get(U);$.color.copy(O).multiplyScalar(V),$.halfWidth.set(U.width*.5,0,0),$.halfHeight.set(0,U.height*.5,0),n.rectArea[S]=$,S++}else if(U.isPointLight){let $=t.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity),$.distance=U.distance,$.decay=U.decay,U.castShadow){let X=U.shadow,tt=e.get(U);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[f]=tt,n.pointShadowMap[f]=z,n.pointShadowMatrix[f]=U.shadow.matrix,M++}n.point[f]=$,f++}else if(U.isHemisphereLight){let $=t.get(U);$.skyColor.copy(U.color).multiplyScalar(V),$.groundColor.copy(U.groundColor).multiplyScalar(V),n.hemi[y]=$,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let C=n.hash;(C.sunLength!==u||C.directionalLength!==m||C.pointLength!==f||C.spotLength!==x||C.rectAreaLength!==S||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==T||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=m,n.spot.length=x,n.rectArea.length=S,n.point.length=f,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,C.sunLength=u,C.directionalLength=m,C.pointLength=f,C.spotLength=x,C.rectAreaLength=S,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=T,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=b,n.version=xx++)}function l(c,h){let p=0,d=0,u=0,g=0,v=0,m=0,f=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let y=c[x];if(y.isSunLight){let T=n.sun[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),p++}else if(y.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),d++}else if(y.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),g++}else if(y.isRectAreaLight){let T=n.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),u++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function vd(i){let t=new vx(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Mx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vd(i),t.set(s,[o])):r>=a.length?(o=new vd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ex=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Ax=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Md=new ce,Xr=new L,Gc=new L;function Tx(i,t,e){let n=new ci,s=new rt,r=new rt,a=new xe,o=new ro,l=new ao,c={},h=e.maxTextureSize,p={[pi]:Ge,[Ge]:pi,[an]:an},d=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Sx,fragmentShader:bx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ee(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pi;let f=this.type;this.render=function(M,_,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===hu&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pi);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Li),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=f!==this.type;U&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=M.length;O<V;O++){let Y=M[O],z=Y.shadow;if(z===void 0){zt("WebGLShadowMap:",Y,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let $=z.getFrameExtents();s.multiply($),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||U===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Is){if(Y.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new nn(s.x,s.y,{format:gi,type:Tn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),z.map.texture.name=Y.name+".shadowMap",z.map.depthTexture=new jn(s.x,s.y,Ke),z.map.depthTexture.name=Y.name+".shadowMapDepth",z.map.depthTexture.format=Fn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=we,z.map.depthTexture.magFilter=we}else Y.isPointLight?(z.map=new Yr(s.x),z.map.depthTexture=new pr(s.x,An)):(z.map=new nn(s.x,s.y),z.map.depthTexture=new jn(s.x,s.y,An)),z.map.depthTexture.name=Y.name+".shadowMap",z.map.depthTexture.format=Fn,this.type===Pi?(z.map.depthTexture.compareFunction=X?Rc:wc,z.map.depthTexture.minFilter=$e,z.map.depthTexture.magFilter=$e):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=we,z.map.depthTexture.magFilter=we);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let tt=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();Y.isPointLight!==!0&&z.updateMatrices(Y,b);let dt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let vt=0;vt<tt;vt++){let kt=z.getCamera(vt);if(Y.isPointLight){let J=z.camera,pt=z.matrix,wt=Y.distance||J.far;wt!==J.far&&(J.far=wt,J.updateProjectionMatrix()),Xr.setFromMatrixPosition(Y.matrixWorld),J.position.copy(Xr),Gc.copy(J.position),Gc.add(Ex[vt]),J.up.copy(Ax[vt]),J.lookAt(Gc),J.updateMatrixWorld(),pt.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Md.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Md,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(z.map),i.clear());let J=z.getViewport(vt);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),B.viewport(a)}n=z.getFrustum(vt),y(_,b,kt,Y,dt,this.type)}z.isPointLightShadow!==!0&&this.type===Is&&x(z,b),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(I,C,N)};function x(M,_){let b=t.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new nn(s.x,s.y,{format:gi,type:Tn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,v,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,b,u,v,null)}function S(M,_,b,I){let C=null,N=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let B=C.uuid,U=_.uuid,O=c[B];O===void 0&&(O={},c[B]=O);let V=O[U];V===void 0&&(V=C.clone(),O[U]=V,_.addEventListener("dispose",T)),C=V}if(C.visible=_.visible,C.wireframe=_.wireframe,I===Is?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:p[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=b}return C}function y(M,_,b,I,C,N){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===Is)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let O=t.update(M),V=M.material;if(Array.isArray(V)){let Y=O.groups;for(let z=0,$=Y.length;z<$;z++){let X=Y[z],tt=V[X.materialIndex];if(tt&&tt.visible){let dt=S(M,tt,I,N);M.onBeforeShadow(i,M,_,b,O,dt,X),i.renderBufferDirect(b,null,O,dt,M,X),M.onAfterShadow(i,M,_,b,O,dt,X)}}}else if(V.visible){let Y=S(M,V,I,N);M.onBeforeShadow(i,M,_,b,O,Y,null),i.renderBufferDirect(b,null,O,Y,M,null),M.onAfterShadow(i,M,_,b,O,Y,null)}}let U=M.children;for(let O=0,V=U.length;O<V;O++)y(U[O],_,b,I,C,N)}function T(M){M.target.removeEventListener("dispose",T);for(let b in c){let I=c[b],C=M.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function wx(i,t){function e(){let P=!1,Z=new xe,nt=null,lt=new xe(0,0,0,0);return{setMask:function(yt){nt!==yt&&!P&&(i.colorMask(yt,yt,yt,yt),nt=yt)},setLocked:function(yt){P=yt},setClear:function(yt,Mt,Wt,it,Kt){Kt===!0&&(yt*=it,Mt*=it,Wt*=it),Z.set(yt,Mt,Wt,it),lt.equals(Z)===!1&&(i.clearColor(yt,Mt,Wt,it),lt.copy(Z))},reset:function(){P=!1,nt=null,lt.set(-1,0,0,0)}}}function n(){let P=!1,Z=!1,nt=null,lt=null,yt=null;return{setReversed:function(Mt){if(Z!==Mt){let Wt=t.get("EXT_clip_control");Mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),Z=Mt;let it=yt;yt=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(Mt){Mt?mt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(Mt){nt!==Mt&&!P&&(i.depthMask(Mt),nt=Mt)},setFunc:function(Mt){if(Z&&(Mt=Wu[Mt]),lt!==Mt){switch(Mt){case Ba:i.depthFunc(i.NEVER);break;case Oa:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case Ga:i.depthFunc(i.EQUAL);break;case Ha:i.depthFunc(i.GEQUAL);break;case Va:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=Mt}},setLocked:function(Mt){P=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,Z&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){P=!1,nt=null,lt=null,yt=null,Z=!1}}}function s(){let P=!1,Z=null,nt=null,lt=null,yt=null,Mt=null,Wt=null,it=null,Kt=null;return{setTest:function(Nt){P||(Nt?mt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Nt){Z!==Nt&&!P&&(i.stencilMask(Nt),Z=Nt)},setFunc:function(Nt,St,jt){(nt!==Nt||lt!==St||yt!==jt)&&(i.stencilFunc(Nt,St,jt),nt=Nt,lt=St,yt=jt)},setOp:function(Nt,St,jt){(Mt!==Nt||Wt!==St||it!==jt)&&(i.stencilOp(Nt,St,jt),Mt=Nt,Wt=St,it=jt)},setLocked:function(Nt){P=Nt},setClear:function(Nt){Kt!==Nt&&(i.clearStencil(Nt),Kt=Nt)},reset:function(){P=!1,Z=null,nt=null,lt=null,yt=null,Mt=null,Wt=null,it=null,Kt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},p={},d={},u=new WeakMap,g=[],v=null,m=!1,f=null,x=null,S=null,y=null,T=null,M=null,_=null,b=new Zt(0,0,0),I=0,C=!1,N=null,B=null,U=null,O=null,V=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=$>=2);let tt=null,dt={},vt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),J=new xe().fromArray(vt),pt=new xe().fromArray(kt);function wt(P,Z,nt,lt){let yt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(P,Mt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<nt;Wt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(Z+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Mt}let Ft={};Ft[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ft[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ft[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(rs),ct(!1),Gt(ac),mt(i.CULL_FACE),st(Li);function mt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ut(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Rt(P,Z){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[P]===Z?!1:(i.bindFramebuffer(P,Z),d[P]=Z,!0)}function at(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function bt(P,Z){let nt=g,lt=!1;if(P){nt=u.get(Z),nt===void 0&&(nt=[],u.set(Z,nt));let yt=P.textures;if(nt.length!==yt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Wt=yt.length;Mt<Wt;Mt++)nt[Mt]=i.COLOR_ATTACHMENT0+Mt;nt.length=yt.length,lt=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(nt)}function Bt(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let W={[Di]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};W[pu]=i.MIN,W[mu]=i.MAX;let ot={[gu]:i.ZERO,[_u]:i.ONE,[xu]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[Eu]:i.SRC_ALPHA_SATURATE,[Su]:i.DST_COLOR,[vu]:i.DST_ALPHA,[yu]:i.ONE_MINUS_SRC_COLOR,[uc]:i.ONE_MINUS_SRC_ALPHA,[bu]:i.ONE_MINUS_DST_COLOR,[Mu]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[Tu]:i.ONE_MINUS_CONSTANT_COLOR,[wu]:i.CONSTANT_ALPHA,[Ru]:i.ONE_MINUS_CONSTANT_ALPHA};function st(P,Z,nt,lt,yt,Mt,Wt,it,Kt,Nt){if(P===Li){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&(mt(i.BLEND),m=!0),P!==uu){if(P!==f||Nt!==C){if((x!==Di||T!==Di)&&(i.blendEquation(i.FUNC_ADD),x=Di,T=Di),Nt)switch(P){case Ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Vt("WebGLState: Invalid blending: ",P);break}else switch(P){case Ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case oc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lc:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",P);break}S=null,y=null,M=null,_=null,b.set(0,0,0),I=0,f=P,C=Nt}return}yt=yt||Z,Mt=Mt||nt,Wt=Wt||lt,(Z!==x||yt!==T)&&(i.blendEquationSeparate(W[Z],W[yt]),x=Z,T=yt),(nt!==S||lt!==y||Mt!==M||Wt!==_)&&(i.blendFuncSeparate(ot[nt],ot[lt],ot[Mt],ot[Wt]),S=nt,y=lt,M=Mt,_=Wt),(it.equals(b)===!1||Kt!==I)&&(i.blendColor(it.r,it.g,it.b,Kt),b.copy(it),I=Kt),f=P,C=!1}function At(P,Z){P.side===an?Ut(i.CULL_FACE):mt(i.CULL_FACE);let nt=P.side===Ge;Z&&(nt=!nt),ct(nt),P.blending===Ps&&P.transparent===!1?st(Li):st(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let lt=P.stencilWrite;o.setTest(lt),lt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),$t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(P){N!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),N=P)}function Gt(P){P!==lu?(mt(i.CULL_FACE),P!==B&&(P===ac?i.cullFace(i.BACK):P===cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),B=P}function Lt(P){P!==U&&(z&&i.lineWidth(P),U=P)}function $t(P,Z,nt){P?(mt(i.POLYGON_OFFSET_FILL),(O!==Z||V!==nt)&&(O=Z,V=nt,a.getReversed()&&(Z=-Z,nt=-nt),i.polygonOffset(Z,nt))):Ut(i.POLYGON_OFFSET_FILL)}function ne(P){P?mt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function se(P){P===void 0&&(P=i.TEXTURE0+Y-1),tt!==P&&(i.activeTexture(P),tt=P)}function D(P,Z,nt){nt===void 0&&(tt===null?nt=i.TEXTURE0+Y-1:nt=tt);let lt=dt[nt];lt===void 0&&(lt={type:void 0,texture:void 0},dt[nt]=lt),(lt.type!==P||lt.texture!==Z)&&(tt!==nt&&(i.activeTexture(nt),tt=nt),i.bindTexture(P,Z||Ft[P]),lt.type=P,lt.texture=Z)}function re(){let P=dt[tt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function ht(){try{i.texSubImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function Re(){try{i.texSubImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function w(){try{i.texStorage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function E(){try{i.texStorage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function G(){try{i.texImage2D(...arguments)}catch(P){Vt("WebGLState:",P)}}function et(){try{i.texImage3D(...arguments)}catch(P){Vt("WebGLState:",P)}}function j(P){return p[P]!==void 0?p[P]:i.getParameter(P)}function ut(P,Z){p[P]!==Z&&(i.pixelStorei(P,Z),p[P]=Z)}function gt(P){J.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),J.copy(P))}function K(P){pt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),pt.copy(P))}function Q(P,Z){let nt=c.get(Z);nt===void 0&&(nt=new WeakMap,c.set(Z,nt));let lt=nt.get(P);lt===void 0&&(lt=i.getUniformBlockIndex(Z,P.name),i.uniformBlockBinding(Z,lt,lt),nt.set(P,lt))}function ft(P,Z,nt){let yt=c.get(Z).get(P);l[yt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,nt),l[yt]=nt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},tt=null,dt={},d={},l={},u=new WeakMap,g=[],v=null,m=!1,f=null,x=null,S=null,y=null,T=null,M=null,_=null,b=new Zt(0,0,0),I=0,C=!1,N=null,B=null,U=null,O=null,V=null,J.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Ut,bindFramebuffer:Rt,getBoundFramebuffer:at,drawBuffers:bt,useProgram:Bt,setBlending:st,setMaterial:At,setFlipSided:ct,setCullFace:Gt,setLineWidth:Lt,setPolygonOffset:$t,setScissorTest:ne,activeTexture:se,bindTexture:D,unbindTexture:re,compressedTexImage2D:Qt,compressedTexImage3D:ge,texImage2D:G,texImage3D:et,pixelStorei:ut,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:ft,texStorage2D:w,texStorage3D:E,texSubImage2D:ht,texSubImage3D:Re,compressedTexSubImage2D:Ht,compressedTexSubImage3D:qt,scissor:gt,viewport:K,reset:Ct}}function Rx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,p=new Set,d,u=new WeakMap,g=new Set,v=new FinalizationRegistry(w=>g.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,E){return m?new OffscreenCanvas(w,E):ls("canvas")}function x(w,E,G){let et=1,j=qt(w);if((j.width>G||j.height>G)&&(et=G/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ut=Math.floor(et*j.width),gt=Math.floor(et*j.height);d===void 0&&(d=f(ut,gt));let K=E?f(ut,gt):d;return K.width=ut,K.height=gt,K.getContext("2d").drawImage(w,0,0,ut,gt),zt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ut+"x"+gt+")."),K}else return"data"in w&&zt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function S(w){return w.type===Ke&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function y(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,E,G,et,j,ut=!1){if(w!==null){if(i[w]!==void 0)return i[w];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let gt;et&&(gt=t.get("EXT_texture_norm16"),gt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&gt&&(K=gt.R16_EXT),G===i.SHORT&&gt&&(K=gt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),E===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&gt&&(K=gt.RG16_EXT),G===i.SHORT&&gt&&(K=gt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&gt&&(K=gt.RGB16_EXT),G===i.SHORT&&gt&&(K=gt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),E===i.RGBA){let Q=ut?nr:oe.getTransfer(j);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Q===pe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&gt&&(K=gt.RGBA16_EXT),G===i.SHORT&&gt&&(K=gt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(w,E){let G;return w?E===null||E===An||E===Fi?G=i.DEPTH24_STENCIL8:E===Ke?G=i.DEPTH32F_STENCIL8:E===Ls&&(G=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===An||E===Fi?G=i.DEPTH_COMPONENT24:E===Ke?G=i.DEPTH_COMPONENT32F:E===Ls&&(G=i.DEPTH_COMPONENT16),G}function b(w,E){return S(w)===!0||w.isFramebufferTexture&&w.minFilter!==we&&w.minFilter!==$e?Math.log2(Math.max(E.width,E.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?E.mipmaps.length:1}function I(w){let E=new WeakRef(w);n.get(w).__ref=E,g.add(E),v.register(w,E,E)}function C(w){let E=n.get(w).__ref;E!==void 0&&(g.delete(E),v.unregister(E))}function N(w){U(w.target)}function B(w){O(w.target)}function U(w){w.removeEventListener("dispose",N),C(w),Y(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&p.delete(w)}function O(w){w.removeEventListener("dispose",B),C(w),$(w)}function V(){for(let w of g){let E=w.deref();E!==void 0&&(E.isRenderTarget===!0?O(E):U(E))}g.clear(),p.clear()}function Y(w){let E=n.get(w);if(E.__webglInit===void 0)return;let G=w.source,et=u.get(G);if(et){let j=et[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(w),Object.keys(et).length===0&&u.delete(G)}n.remove(w)}function z(w){let E=n.get(w);i.deleteTexture(E.__webglTexture);let G=w.source,et=u.get(G);delete et[E.__cacheKey],a.memory.textures--}function $(w){let E=n.get(w);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&U(G),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let ut=0;ut<E.__webglFramebuffer[j].length;ut++)i.deleteFramebuffer(E.__webglFramebuffer[j][ut]);else i.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)i.deleteFramebuffer(E.__webglFramebuffer[j]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let et=w.textures;for(let j=0,ut=et.length;j<ut;j++){let gt=n.get(et[j]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(et[j])}n.remove(w)}let X=0;function tt(){X=0}function dt(){return X}function vt(w){X=w}function kt(){let w=X;return w>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,w}function J(w){let E=[];return E.push(w.wrapS),E.push(w.wrapT),E.push(w.wrapR||0),E.push(w.magFilter),E.push(w.minFilter),E.push(w.anisotropy),E.push(w.internalFormat),E.push(w.format),E.push(w.type),E.push(w.generateMipmaps),E.push(w.mipmapsAutoUpdate),E.push(w.premultiplyAlpha),E.push(w.flipY),E.push(w.unpackAlignment),E.push(w.colorSpace),E.join()}function pt(w,E){let G=n.get(w);if(w.isVideoTexture&&Re(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let et=w.image;if(et===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{st(G,w,E);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function wt(w,E){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){st(G,w,E);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function Ft(w,E){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){st(G,w,E);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function mt(w,E){let G=n.get(w);if(w.version>0&&G.__version!==w.version){At(G,w,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let Ut={[as]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[Wa]:i.MIRRORED_REPEAT},Rt={[we]:i.NEAREST,[yo]:i.NEAREST_MIPMAP_NEAREST,[vc]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[Pu]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},at={[Fu]:i.NEVER,[Cc]:i.ALWAYS,[Uu]:i.LESS,[wc]:i.LEQUAL,[Bu]:i.EQUAL,[Rc]:i.GEQUAL,[Ou]:i.GREATER,[zu]:i.NOTEQUAL};function bt(w,E){let G=E.magFilter,et=E.minFilter;if(E.type===Ke&&E.format!==Fn&&E.format!==Hn&&t.has("OES_texture_float_linear")===!1&&((G!==we||et!==we&&et!==yo)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=we,et=et!==we&&et!==$e&&E.mipmaps.length>0?yo:we),i.texParameteri(w,i.TEXTURE_WRAP_S,Ut[E.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ut[E.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ut[E.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Rt[G]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Rt[et]),E.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,at[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===we||E.minFilter!==vc&&E.minFilter!==Ni||E.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Bt(w,E){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,E.addEventListener("dispose",N),I(E));let et=E.source,j=u.get(et);j===void 0&&(j={},u.set(et,j));let ut=J(E);if(ut!==w.__cacheKey){j[ut]===void 0&&(j[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[ut].usedTimes++;let gt=j[w.__cacheKey];gt!==void 0&&(j[w.__cacheKey].usedTimes--,gt.usedTimes===0&&z(E)),w.__cacheKey=ut,w.__webglTexture=j[ut].texture}return G}function W(w,E,G){return Math.floor(Math.floor(w/G)/E)}function ot(w,E,G,et){let ut=w.updateRanges;if(ut.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,et,E.data);else{ut.sort((Ct,P)=>Ct.start-P.start);let gt=0;for(let Ct=1;Ct<ut.length;Ct++){let P=ut[gt],Z=ut[Ct],nt=P.start+P.count,lt=W(Z.start,E.width,4),yt=W(P.start,E.width,4);Z.start<=nt+1&&lt===yt&&W(Z.start+Z.count-1,E.width,4)===lt?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++gt,ut[gt]=Z)}ut.length=gt+1;let K=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ft=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Ct=0,P=ut.length;Ct<P;Ct++){let Z=ut[Ct],nt=Math.floor(Z.start/4),lt=Math.ceil(Z.count/4),yt=nt%E.width,Mt=Math.floor(nt/E.width),Wt=lt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,yt,Mt,Wt,it,G,et,E.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,K),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ft)}}function st(w,E,G){let et=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(et=i.TEXTURE_3D);let j=Bt(w,E),ut=E.source;e.bindTexture(et,w.__webglTexture,i.TEXTURE0+G);let gt=n.get(ut);if(ut.version!==gt.__version||j===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let it=oe.getPrimaries(oe.workingColorSpace),Kt=E.colorSpace===ii?null:oe.getPrimaries(E.colorSpace),Nt=E.colorSpace===ii||it===Kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=x(E.image,!1,s.maxTextureSize);Q=Ht(E,Q);let ft=r.convert(E.format,E.colorSpace),Ct=r.convert(E.type),P=M(E.internalFormat,ft,Ct,E.normalized,E.colorSpace,E.isVideoTexture);bt(et,E);let Z,nt=E.mipmaps,lt=E.isVideoTexture!==!0,yt=gt.__version===void 0||j===!0,Mt=ut.dataReady,Wt=b(E,Q);if(E.isDepthTexture)P=_(E.format===Hn,E.type),yt&&(lt?e.texStorage2D(i.TEXTURE_2D,1,P,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,P,Q.width,Q.height,0,ft,Ct,null));else if(E.isDataTexture)if(nt.length>0){lt&&yt&&e.texStorage2D(i.TEXTURE_2D,Wt,P,nt[0].width,nt[0].height);for(let it=0,Kt=nt.length;it<Kt;it++)Z=nt[it],lt?Mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ft,Ct,Z.data):e.texImage2D(i.TEXTURE_2D,it,P,Z.width,Z.height,0,ft,Ct,Z.data);E.generateMipmaps=!1}else lt?(yt&&e.texStorage2D(i.TEXTURE_2D,Wt,P,Q.width,Q.height),Mt&&ot(E,Q,ft,Ct)):e.texImage2D(i.TEXTURE_2D,0,P,Q.width,Q.height,0,ft,Ct,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){lt&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,P,nt[0].width,nt[0].height,Q.depth);for(let it=0,Kt=nt.length;it<Kt;it++)if(Z=nt[it],E.format!==wn)if(ft!==null)if(lt){if(Mt)if(E.layerUpdates.size>0){let Nt=Oc(Z.width,Z.height,E.format,E.type);for(let St of E.layerUpdates){let jt=Z.data.subarray(St*Nt/Z.data.BYTES_PER_ELEMENT,(St+1)*Nt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,St,Z.width,Z.height,1,ft,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,Q.depth,ft,Z.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,P,Z.width,Z.height,Q.depth,0,Z.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,Q.depth,ft,Ct,Z.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,P,Z.width,Z.height,Q.depth,0,ft,Ct,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{lt&&yt&&e.texStorage2D(i.TEXTURE_2D,Wt,P,nt[0].width,nt[0].height);for(let it=0,Kt=nt.length;it<Kt;it++)Z=nt[it],E.format!==wn?ft!==null?lt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ft,Z.data):e.compressedTexImage2D(i.TEXTURE_2D,it,P,Z.width,Z.height,0,Z.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Z.width,Z.height,ft,Ct,Z.data):e.texImage2D(i.TEXTURE_2D,it,P,Z.width,Z.height,0,ft,Ct,Z.data)}else if(E.isDataArrayTexture)if(lt){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Wt,P,Q.width,Q.height,Q.depth),Mt)if(E.layerUpdates.size>0){let it=Oc(Q.width,Q.height,E.format,E.type);for(let Kt of E.layerUpdates){let Nt=Q.data.subarray(Kt*it/Q.data.BYTES_PER_ELEMENT,(Kt+1)*it/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Kt,Q.width,Q.height,1,ft,Ct,Nt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ft,Ct,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,Q.width,Q.height,Q.depth,0,ft,Ct,Q.data);else if(E.isData3DTexture)lt?(yt&&e.texStorage3D(i.TEXTURE_3D,Wt,P,Q.width,Q.height,Q.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ft,Ct,Q.data)):e.texImage3D(i.TEXTURE_3D,0,P,Q.width,Q.height,Q.depth,0,ft,Ct,Q.data);else if(E.isFramebufferTexture){if(yt)if(lt)e.texStorage2D(i.TEXTURE_2D,Wt,P,Q.width,Q.height);else{let it=Q.width,Kt=Q.height;for(let Nt=0;Nt<Wt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,P,it,Kt,0,ft,Ct,null),it>>=1,Kt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let it=i.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==it){it.appendChild(Q),p.add(E),it.onpaint=jt=>{let Ie=jt.changedElements;for(let mn of p)Ie.includes(mn.image)&&(mn.needsUpdate=!0)},it.requestPaint();return}let Kt;try{Kt=it.getElementImageDefaultSize(Q)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;it.requestPaint();return}let Nt=Math.ceil(Kt.width),St=Math.ceil(Kt.height);if(Nt===0||St===0)return;(yt||w.__width!==Nt||w.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=Nt,w.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Nt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(nt.length>0){if(lt&&yt){let it=qt(nt[0]);e.texStorage2D(i.TEXTURE_2D,Wt,P,it.width,it.height)}for(let it=0,Kt=nt.length;it<Kt;it++)Z=nt[it],lt?Mt&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,ft,Ct,Z):e.texImage2D(i.TEXTURE_2D,it,P,ft,Ct,Z);E.generateMipmaps=!1}else if(lt){if(yt){let it=qt(Q);e.texStorage2D(i.TEXTURE_2D,Wt,P,it.width,it.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft,Ct,Q)}else e.texImage2D(i.TEXTURE_2D,0,P,ft,Ct,Q);S(E)&&E.mipmapsAutoUpdate===!0&&y(et),gt.__version=ut.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function At(w,E,G){if(E.image.length!==6)return;let et=Bt(w,E),j=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+G);let ut=n.get(j);if(j.version!==ut.__version||et===!0){e.activeTexture(i.TEXTURE0+G);let gt=oe.getPrimaries(oe.workingColorSpace),K=E.colorSpace===ii?null:oe.getPrimaries(E.colorSpace),Q=E.colorSpace===ii||gt===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ft=E.isCompressedTexture||E.image[0].isCompressedTexture,Ct=E.image[0]&&E.image[0].isDataTexture,P=[];for(let St=0;St<6;St++)!ft&&!Ct?P[St]=x(E.image[St],!0,s.maxCubemapSize):P[St]=Ct?E.image[St].image:E.image[St],P[St]=Ht(E,P[St]);let Z=P[0],nt=r.convert(E.format,E.colorSpace),lt=r.convert(E.type),yt=M(E.internalFormat,nt,lt,E.normalized,E.colorSpace),Mt=E.isVideoTexture!==!0,Wt=ut.__version===void 0||et===!0,it=j.dataReady,Kt=b(E,Z);bt(i.TEXTURE_CUBE_MAP,E);let Nt;if(E.isDepthTexture){if(yt=_(E.format===Hn,E.type),Wt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,Z.width,Z.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,Z.width,Z.height,0,nt,lt,null)}else if(ft){Mt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,yt,Z.width,Z.height);for(let St=0;St<6;St++){Nt=P[St].mipmaps;for(let jt=0;jt<Nt.length;jt++){let Ie=Nt[jt];E.format!==wn?nt!==null?Mt?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,0,0,Ie.width,Ie.height,nt,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,yt,Ie.width,Ie.height,0,Ie.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,0,0,Ie.width,Ie.height,nt,lt,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt,yt,Ie.width,Ie.height,0,nt,lt,Ie.data)}}}else{if(Nt=E.mipmaps,Mt&&Wt){Nt.length>0&&Kt++;let St=qt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,yt,St.width,St.height)}for(let St=0;St<6;St++)if(Ct){Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,P[St].width,P[St].height,nt,lt,P[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,P[St].width,P[St].height,0,nt,lt,P[St].data);for(let jt=0;jt<Nt.length;jt++){let mn=Nt[jt].image[St].image;Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,0,0,mn.width,mn.height,nt,lt,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,yt,mn.width,mn.height,0,nt,lt,mn.data)}}else{Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,nt,lt,P[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,nt,lt,P[St]);for(let jt=0;jt<Nt.length;jt++){let Ie=Nt[jt];Mt?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,0,0,nt,lt,Ie.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,jt+1,yt,nt,lt,Ie.image[St])}}}S(E)&&E.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ut.__version=j.version,E.onUpdate&&E.onUpdate(E)}w.__version=E.version}function ct(w,E,G,et,j,ut){let gt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=M(G.internalFormat,gt,K,G.normalized,G.colorSpace),ft=n.get(E),Ct=n.get(G);if(Ct.__renderTarget=E,!ft.__hasExternalTextures){let P=Math.max(1,E.width>>ut),Z=Math.max(1,E.height>>ut);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ut,Q,P,Z,E.depth,0,gt,K,null):e.texImage2D(j,ut,Q,P,Z,0,gt,K,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),ht(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,j,Ct.__webglTexture,0,ge(E)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,j,Ct.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(w,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),E.depthBuffer){let et=E.depthTexture,j=et&&et.isDepthTexture?et.type:null,ut=_(E.stencilBuffer,j),gt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(E),ut,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(E),ut,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ut,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,w)}else{let et=E.textures;for(let j=0;j<et.length;j++){let ut=et[j],gt=r.convert(ut.format,ut.colorSpace),K=r.convert(ut.type),Q=M(ut.internalFormat,gt,K,ut.normalized,ut.colorSpace);ht(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(E),Q,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(E),Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(w,E,G){let et=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(E.depthTexture);j.__renderTarget=E;let ut=et?E.depthTexture.image[0]:E.depthTexture.image;(!j.__webglTexture||ut.width!==E.width||ut.height!==E.height)&&(ut.width=E.width,ut.height=E.height,E.depthTexture.needsUpdate=!0),et?mt(E.depthTexture,0):pt(E.depthTexture,0);let gt=j.__webglTexture,K=ge(E),Q=et?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ft=E.depthTexture.format===Hn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Fn)ht(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,Q,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ft,Q,gt,0);else if(E.depthTexture.format===Hn)ht(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,Q,gt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,ft,Q,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(w){let E=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==w.depthTexture){let et=w.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),et){let j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=et}if(w.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let et=0;et<6;et++)Lt(E.__webglFramebuffer[et],w,et);else w.texture.mipmaps.length>0?Lt(E.__webglFramebuffer[0],w,0):Lt(E.__webglFramebuffer,w,0);else if(G){E.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[et]),E.__webglDepthbuffer[et]===void 0)E.__webglDepthbuffer[et]=i.createRenderbuffer(),Gt(E.__webglDepthbuffer[et],w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ut)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Gt(E.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ut)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(w,E,G){let et=n.get(w);E!==void 0&&ct(et.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&$t(w)}function se(w){let E=w.texture,G=n.get(w),et=n.get(E);w.addEventListener("dispose",B),I(w);let j=w.textures,ut=w.isWebGLCubeRenderTarget===!0,gt=j.length>1;if(gt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=E.version,a.memory.textures++),ut){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<E.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(gt)for(let K=0,Q=j.length;K<Q;K++){let ft=n.get(j[K]);ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&ht(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let Q=j[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let ft=r.convert(Q.format,Q.colorSpace),Ct=r.convert(Q.type),P=M(Q.internalFormat,ft,Ct,Q.normalized,Q.colorSpace,w.isXRRenderTarget===!0),Z=ge(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,P,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(G.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),bt(i.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ct(G.__webglFramebuffer[K][Q],w,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else ct(G.__webglFramebuffer[K],w,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);S(E)?y(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let K=0,Q=j.length;K<Q;K++){let ft=j[K],Ct=n.get(ft),P=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(P=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Ct.__webglTexture),bt(P,ft),ct(G.__webglFramebuffer,w,ft,i.COLOR_ATTACHMENT0+K,P,0),S(ft)&&y(P)}e.unbindTexture()}else{let K=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(K=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,et.__webglTexture),bt(K,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)ct(G.__webglFramebuffer[Q],w,E,i.COLOR_ATTACHMENT0,K,Q);else ct(G.__webglFramebuffer,w,E,i.COLOR_ATTACHMENT0,K,0);S(E)?y(K):E.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&$t(w)}function D(w){let E=w.textures;for(let G=0,et=E.length;G<et;G++){let j=E[G];if(S(j)&&j.mipmapsAutoUpdate===!0){let ut=T(w),gt=n.get(j).__webglTexture;e.bindTexture(ut,gt),y(ut),e.unbindTexture()}}}let re=[];function Qt(w){if(w.samples>0){if(ht(w)===!1){let E=w.textures,G=w.width,et=w.height,j=i.COLOR_BUFFER_BIT,ut=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(w),K=E.length>1;if(K)for(let ft=0;ft<E.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ft=0;ft<E.length;ft++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let Ct=n.get(E[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,G,et,0,0,G,et,j,i.NEAREST),l===!0&&(re.length=0,re.push(i.COLOR_ATTACHMENT0+ft),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&re.push(ut),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let ft=0;ft<E.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let Ct=n.get(E[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let E=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ge(w){return Math.min(s.maxSamples,w.samples)}function ht(w){let E=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Re(w){let E=a.render.frame;h.get(w)!==E&&(h.set(w,E),w.update())}function Ht(w,E){let G=w.colorSpace,et=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==er&&G!==ii&&(oe.getTransfer(G)===pe?(et!==wn||j!==je)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",G)),E}function qt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=tt,this.getTextureUnits=dt,this.setTextureUnits=vt,this.setTexture2D=pt,this.setTexture2DArray=wt,this.setTexture3D=Ft,this.setTextureCube=mt,this.rebindTextures=ne,this.setupRenderTarget=se,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=ht,this.dispose=V}function Cx(i,t){function e(n,s=ii){let r,a=oe.getTransfer(s);if(n===je)return i.UNSIGNED_BYTE;if(n===Mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===So)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mc)return i.BYTE;if(n===Sc)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===vo)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Ac)return i.ALPHA;if(n===Tc)return i.RGB;if(n===wn)return i.RGBA;if(n===Fn)return i.DEPTH_COMPONENT;if(n===Hn)return i.DEPTH_STENCIL;if(n===bo)return i.RED;if(n===Eo)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===Ao)return i.RG_INTEGER;if(n===To)return i.RGBA_INTEGER;if(n===Or||n===zr||n===Gr||n===Hr)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===Ro||n===Co||n===Io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Lo||n===Do||n===No||n===Fo||n===Vr||n===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Po||n===Lo)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Do)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===No)return r.COMPRESSED_R11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bo||n===Oo||n===zo||n===Go||n===Ho||n===Vo||n===ko||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===$o)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ho)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ko)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ko||n===Qo||n===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ko)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===el||n===kr||n===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,Zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hn({vertexShader:Ix,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Un{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,u=null,g=null,v=typeof XRWebGLBinding<"u",m=new Zc,f={},x=e.getContextAttributes(),S=null,y=null,T=[],M=[],_=new rt,b=null,I=null,C=new Xe;C.viewport=new xe;let N=new Xe;N.viewport=new xe;let B=[C,N],U=new xo,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=T[J];return pt===void 0&&(pt=new ds,T[J]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=T[J];return pt===void 0&&(pt=new ds,T[J]=pt),pt.getGripSpace()},this.getHand=function(J){let pt=T[J];return pt===void 0&&(pt=new ds,T[J]=pt),pt.getHandSpace()};function Y(J){let pt=M.indexOf(J.inputSource);if(pt===-1)return;let wt=T[pt];wt!==void 0&&(wt.update(J.inputSource,J.frame,c||a),wt.dispatchEvent({type:J.type,data:J.inputSource}))}function z(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",$);for(let J=0;J<T.length;J++){let pt=M[J];pt!==null&&(M[J]=null,T[J].disconnect(pt))}O=null,V=null,m.reset();for(let J in f)delete f[J];if(t.setRenderTarget(S),u=null,d=null,p=null,s=null,y=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),I!==null){let J=I.camera;J.fov=I.fov,J.zoom=I.zoom,J.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",z),s.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ft=null,mt=null;x.depth&&(mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=x.stencil?Hn:Fn,Ft=x.stencil?Fi:An);let Ut={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new nn(d.textureWidth,d.textureHeight,{format:wn,type:je,depthTexture:new jn(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new nn(u.framebufferWidth,u.framebufferHeight,{format:wn,type:je,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(J){for(let pt=0;pt<J.removed.length;pt++){let wt=J.removed[pt],Ft=M.indexOf(wt);Ft>=0&&(M[Ft]=null,T[Ft].disconnect(wt))}for(let pt=0;pt<J.added.length;pt++){let wt=J.added[pt],Ft=M.indexOf(wt);if(Ft===-1){for(let Ut=0;Ut<T.length;Ut++)if(Ut>=M.length){M.push(wt),Ft=Ut;break}else if(M[Ut]===null){M[Ut]=wt,Ft=Ut;break}if(Ft===-1)break}let mt=T[Ft];mt&&mt.connect(wt)}}function X(J,pt){pt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let pt=J.near,wt=J.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),U.near=N.near=C.near=pt,U.far=N.far=C.far=wt,(O!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,V=U.far),U.layers.mask=J.layers.mask|6,C.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let Ft=J.parent,mt=U.cameras;X(U,Ft);for(let Ut=0;Ut<mt.length;Ut++)X(mt[Ut],Ft);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&J.isPerspectiveCamera&&(I={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,U,Ft)};function tt(J,pt,wt){wt===null?J.matrix.copy(pt.matrixWorld):(J.matrix.copy(wt.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=hs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(J){return f[J]};let dt=null;function vt(J,pt){if(h=pt.getViewerPose(c||a),g=pt,h!==null){let wt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Ft=!1;wt.length!==U.cameras.length&&(U.cameras.length=0,Ft=!0);for(let at=0;at<wt.length;at++){let bt=wt[at],Bt=null;if(u!==null)Bt=u.getViewport(bt);else{let ot=p.getViewSubImage(d,bt);Bt=ot.viewport,at===0&&(t.setRenderTargetTextures(y,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(y))}let W=B[at];W===void 0&&(W=new Xe,W.layers.enable(at),W.viewport=new xe,B[at]=W),W.matrix.fromArray(bt.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(bt.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),at===0&&(U.matrix.copy(W.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ft===!0&&U.cameras.push(W)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let at=p.getDepthInformation(wt[0]);at&&at.isValid&&at.texture&&m.init(at,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),p=n.getBinding();for(let at=0;at<wt.length;at++){let bt=wt[at].camera;if(bt){let Bt=f[bt];Bt||(Bt=new mr,f[bt]=Bt);let W=p.getCameraImage(bt);Bt.sourceTexture=W}}}}for(let wt=0;wt<T.length;wt++){let Ft=M[wt],mt=T[wt];Ft!==null&&mt!==void 0&&mt.update(Ft,pt,c||a)}dt&&dt(J,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),g=null}let kt=new Sd;kt.setAnimationLoop(vt),this.setAnimationLoop=function(J){dt=J},this.dispose=function(){}}},Lx=new ce,Ld=new Yt;Ld.set(-1,0,0,0,1,0,0,0,1);function Dx(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Fc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,S,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),p(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&u(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,x,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ge&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ge&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=t.get(f),S=x.envMap,y=x.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Lx.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ld),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function u(m,f,x){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ge&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nx(i,t,e,n){let s={},r={};function a(x,S){let y=S.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,S){let y=s[x.id];y===void 0&&(g(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(x,T);let M=t.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function l(x){let S=i.createBuffer(),y=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],y=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let M=0,_=y.length;M<_;M++){let b=y[M];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],M,I,T);else h(b,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,y,T){if(d(x,S,y,T)===!0){let M=x.__offset,_=x.value;if(Array.isArray(_)){let b=0;for(let I=0;I<_.length;I++){let C=_[I],N=v(C,!0);p(C,x.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function p(x,S,y){typeof x=="number"||typeof x=="boolean"?S[y]=x:x.isMatrix3?(S[y]=x.elements[0],S[y+1]=x.elements[1],S[y+2]=x.elements[2],S[y+3]=0,S[y+4]=x.elements[3],S[y+5]=x.elements[4],S[y+6]=x.elements[5],S[y+7]=0,S[y+8]=x.elements[6],S[y+9]=x.elements[7],S[y+10]=x.elements[8],S[y+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-y),y):x.toArray(S,y)}function d(x,S,y,T){let M=x.value,_=S+"_"+y;if(Array.isArray(M)){T[_]===void 0&&(T[_]=[]);let b=T[_],I=!1;for(let C=0;C<M.length;C++)u(M[C],b,C)===!0&&(I=!0);return I}return u(M,T,_)}function u(x,S,y){if(S[y]===void 0)return typeof x=="number"||typeof x=="boolean"?S[y]=x:ArrayBuffer.isView(x)?S[y]=x.slice():S[y]=x.clone(),!0;{let T=S[y];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return S[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function g(x){let S=x.uniforms,y=0,T=16;for(let _=0,b=S.length;_<b;_++){let I=Array.isArray(S[_])?S[_]:[S[_]];for(let C=0,N=I.length;C<N;C++){let B=I[C],U=Array.isArray(B.value)?B.value:[B.value],O=Array.isArray(S[_])||Array.isArray(B.value),V=y;for(let z=0,$=U.length;z<$;z++){let X=U[z],tt=v(X,O),dt=y%T,vt=dt%tt.boundary,kt=dt+vt;y+=vt,kt!==0&&T-kt<tt.storage&&(y+=T-kt),z===0&&(V=y),y+=tt.storage}let Y=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Y((y-V)/Float32Array.BYTES_PER_ELEMENT),B.__offset=V}}let M=y%T;return M>0&&(y+=T-M),x.__size=y,x.__cache={},this}function v(x,S){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let S=x.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:f}}var Fx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function Ux(){return Vn===null&&(Vn=new lr(Fx,16,16,gi,Tn),Vn.name="DFG_LUT",Vn.minFilter=$e,Vn.magFilter=$e,Vn.wrapS=Ln,Vn.wrapT=Ln,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var cl=class{constructor(t={}){let{canvas:e=Hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:u=je}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let v=u,m=new Set([To,Ao,Eo]),f=new Set([je,An,Ls,Fi,Mo,So]),x=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,_=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,B=null,U=null,O=null,V=null;this._outputColorSpace=ze;let Y=0,z=0,$=null,X=-1,tt=null,dt=new xe,vt=new xe,kt=null,J=new Zt(0),pt=0,wt=e.width,Ft=e.height,mt=1,Ut=null,Rt=null,at=new xe(0,0,wt,Ft),bt=new xe(0,0,wt,Ft),Bt=!1,W=new ci,ot=new Ja,st=!1,At=!1,ct=new ce,Gt=new L,Lt=new xe,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function se(){return $===null?mt:1}let D=n;function re(A,F){return e.getContext(A,F)}let Qt,ge,ht,Re,Ht,qt,w,E,G,et,j,ut,gt,K,Q,ft,Ct,P,Z,nt,lt,yt,Mt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Kt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",St,!1),D===null){let F="webgl2";if(D=re(F,A),D===null)throw re(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wt()}catch(A){throw e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Vt("WebGLRenderer: "+A.message),A}function Wt(){Qt=new Y0(D),Qt.init(),lt=new Cx(D,Qt),ge=new U0(D,Qt,t,lt),ht=new wx(D,Qt),ge.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),U=D.createFramebuffer(),O=D.createFramebuffer(),V=D.createFramebuffer(),Re=new $0(D),Ht=new fx,qt=new Rx(D,Qt,ht,Ht,ge,lt,Re),w=new q0(C),E=new Jp(D),yt=new N0(D,E),G=new Z0(D,E,Re,yt),et=new Q0(D,G,E,yt,Re),P=new K0(D,ge,qt),Q=new B0(Ht),j=new dx(C,w,Qt,ge,yt,Q),ut=new Dx(C,Ht),gt=new mx,K=new Mx(Qt),Ct=new D0(C,w,ht,et,g,l),ft=new Tx(C,et,ge),Mt=new Nx(D,Re,ge,ht),Z=new F0(D,Qt,Re),nt=new J0(D,Qt,Re),Re.programs=j.programs,C.capabilities=ge,C.extensions=Qt,C.properties=Ht,C.renderLists=gt,C.shadowMap=ft,C.state=ht,C.info=Re}v!==je&&(I=new t_(v,e.width,e.height,o,s,r));let it=new Jc(C,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=Qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(A){A===void 0||A===mt||(mt=A,this.setSize(wt,Ft,!1))},this.getSize=function(A){return A.set(wt,Ft)},this.setSize=function(A,F,q=!0){if(it.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,Ft=F,e.width=Math.floor(A*mt),e.height=Math.floor(F*mt),q===!0&&(e.style.width=A+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(wt*mt,Ft*mt).floor()},this.setDrawingBufferSize=function(A,F,q){wt=A,Ft=F,mt=q,e.width=Math.floor(A*q),e.height=Math.floor(F*q),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(v===je){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(dt)},this.getViewport=function(A){return A.copy(at)},this.setViewport=function(A,F,q,H){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,F,q,H),ht.viewport(dt.copy(at).multiplyScalar(se()).round())},this.getScissor=function(A){return A.copy(bt)},this.setScissor=function(A,F,q,H){A.isVector4?bt.set(A.x,A.y,A.z,A.w):bt.set(A,F,q,H),ht.scissor(vt.copy(bt).multiplyScalar(se()).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(A){ht.setScissorTest(Bt=A)},this.setOpaqueSort=function(A){Ut=A},this.setTransparentSort=function(A){Rt=A},this.getClearColor=function(A){return A.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,q=!0){let H=0;if(A){let k=!1;if($!==null){let _t=$.texture.format;k=m.has(_t)}if(k){let _t=$.texture.type,It=f.has(_t),xt=Ct.getClearColor(),Tt=Ct.getClearAlpha(),Ot=xt.r,Xt=xt.g,ae=xt.b;It?(x[0]=Ot,x[1]=Xt,x[2]=ae,x[3]=Tt,D.clearBufferuiv(D.COLOR,0,x)):(S[0]=Ot,S[1]=Xt,S[2]=ae,S[3]=Tt,D.clearBufferiv(D.COLOR,0,S))}else H|=D.COLOR_BUFFER_BIT}F&&(H|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Kt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),I!==null&&I.dispose(),Ct.dispose(),gt.dispose(),K.dispose(),qt.dispose(),Ht.dispose(),w.dispose(),et.dispose(),G.dispose(),yt.dispose(),Mt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",hh),it.removeEventListener("sessionend",uh),xi.stop()};function Kt(A){A.preventDefault(),Pc("WebGLRenderer: Context Lost."),N=!0}function Nt(){Pc("WebGLRenderer: Context Restored."),N=!1;let A=Re.autoReset,F=ft.enabled,q=ft.autoUpdate,H=ft.needsUpdate,k=ft.type;Wt(),Re.autoReset=A,ft.enabled=F,ft.autoUpdate=q,ft.needsUpdate=H,ft.type=k}function St(A){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function jt(A){let F=A.target;F.removeEventListener("dispose",jt),Ie(F)}function Ie(A){mn(A),Ht.remove(A)}function mn(A){let F=Ht.get(A).programs;F!==void 0&&(F.forEach(function(q){j.releaseProgram(q)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,q,H,k,_t){F===null&&(F=$t);let It=k.isMesh&&k.matrixWorld.determinantAffine()<0,xt=mf(A,F,q,H,k);ht.setMaterial(H,It);let Tt=q.index,Ot=1;if(H.wireframe===!0){if(Tt=G.getWireframeAttribute(q),Tt===void 0)return;Ot=2}let Xt=q.drawRange,ae=q.attributes.position,Dt=Xt.start*Ot,ie=(Xt.start+Xt.count)*Ot;_t!==null&&(Dt=Math.max(Dt,_t.start*Ot),ie=Math.min(ie,(_t.start+_t.count)*Ot)),Tt!==null?(Dt=Math.max(Dt,0),ie=Math.min(ie,Tt.count)):ae!=null&&(Dt=Math.max(Dt,0),ie=Math.min(ie,ae.count));let Ce=ie-Dt;if(Ce<0||Ce===1/0)return;yt.setup(k,H,xt,q,Tt);let ye,_e=Z;if(Tt!==null&&(ye=E.get(Tt),_e=nt,_e.setIndex(ye)),k.isMesh)H.wireframe===!0?(ht.setLineWidth(H.wireframeLinewidth*se()),_e.setMode(D.LINES)):_e.setMode(D.TRIANGLES);else if(k.isLine){let He=H.linewidth;He===void 0&&(He=1),ht.setLineWidth(He*se()),k.isLineSegments?_e.setMode(D.LINES):k.isLineLoop?_e.setMode(D.LINE_LOOP):_e.setMode(D.LINE_STRIP)}else k.isPoints?_e.setMode(D.POINTS):k.isSprite&&_e.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))_e.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let He=k._multiDrawStarts,Pt=k._multiDrawCounts,Je=k._multiDrawCount,de=Tt?E.get(Tt).bytesPerElement:1,yi=Ht.get(H).currentProgram.getUniforms();for(let Ve=0;Ve<Je;Ve++)yi.setValue(D,"_gl_DrawID",Ve),_e.render(He[Ve]/de,Pt[Ve])}else if(k.isInstancedMesh)_e.renderInstances(Dt,Ce,k.count);else if(q.isInstancedBufferGeometry){let He=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pt=Math.min(q.instanceCount,He);_e.renderInstances(Dt,Ce,Pt)}else _e.render(Dt,Ce)};function ch(A,F,q,H){B!==null&&A.isNodeMaterial&&B.setObject(H,A),st===!0&&Q.setState(A,q,!1),A.transparent===!0&&A.side===an&&A.forceSinglePass===!1?(A.side=Ge,A.needsUpdate=!0,Hs(A,F,H),A.side=pi,A.needsUpdate=!0,Hs(A,F,H),A.side=an):Hs(A,F,H)}this.compile=function(A,F,q=null){q===null&&(q=A),B!==null&&B.renderStart(A,F,q),M=K.get(q),M.init(F),b.push(M),q.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(M.pushLight(k),k.castShadow&&M.pushShadow(k))}),A!==q&&A.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(M.pushLight(k),k.castShadow&&M.pushShadow(k))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),At=this.localClippingEnabled,st=Q.init(this.clippingPlanes,At),st===!0&&Q.setGlobalState(this.clippingPlanes,F),B!==null&&ft.render(M.state.shadowsArray,q,F);let H=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let _t=k.material;if(_t)if(Array.isArray(_t))for(let It=0;It<_t.length;It++){let xt=_t[It];ch(xt,q,F,k),H.add(xt)}else ch(_t,q,F,k),H.add(_t)}),M=b.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(A,F,q=null){let H=this.compile(A,F,q);return new Promise(k=>{function _t(){if(H.forEach(function(It){let Tt=Ht.get(It).currentProgram;(Tt===void 0||Tt.isReady())&&H.delete(It)}),H.size===0){k(A);return}setTimeout(_t,10)}Qt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let vl=null;function ff(A){vl&&vl(A)}function hh(){xi.stop()}function uh(){xi.start()}let xi=new Sd;xi.setAnimationLoop(ff),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(A){vl=A,it.setAnimationLoop(A),A===null?xi.stop():xi.start()},it.addEventListener("sessionstart",hh),it.addEventListener("sessionend",uh),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(A,F);let q=it.enabled===!0&&it.isPresenting===!0,H=I!==null&&($===null||q)&&I.begin(C,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,F,$),M=K.get(A,b.length),M.init(F),M.state.textureUnits=qt.getTextureUnits(),b.push(M),ct.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ot.setFromArrayCamera(F):W.setFromProjectionMatrix(ct,ln,F.reversedDepth),At=this.localClippingEnabled,st=Q.init(this.clippingPlanes,At),T=gt.get(A,_.length),T.init(),_.push(T),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let It=C.xr.getDepthSensingMesh();It!==null&&Ml(It,F,-1/0,C.sortObjects)}Ml(A,F,0,C.sortObjects),T.finish(),B!==null&&B.updateLights(M.state.lightsArray),C.sortObjects===!0&&T.sort(Ut,Rt),ne=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,ne&&Ct.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),st===!0&&Q.beginShadows();let k=M.state.shadowsArray;if(ft.render(k,A,F),st===!0&&Q.endShadows(),(H&&I.hasRenderPass())===!1){let It=T.opaque,xt=T.transmissive;if(M.setupLights(),F.isArrayCamera){let Tt=F.cameras;if(xt.length>0)for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++){let ae=Tt[Ot];fh(It,xt,A,ae)}ne&&Ct.render(A);for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++){let ae=Tt[Ot];dh(T,A,ae,ae.viewport)}}else xt.length>0&&fh(It,xt,A,F),ne&&Ct.render(A),dh(T,A,F)}$!==null&&z===0&&(qt.updateMultisampleRenderTarget($),qt.updateRenderTargetMipmap($)),H&&I.end(C),A.isScene===!0&&A.onAfterRender(C,A,F),yt.resetDefaultState(),X=-1,tt=null,b.pop(),b.length>0?(M=b[b.length-1],qt.setTextureUnits(M.state.textureUnits),st===!0&&Q.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,B!==null&&B.renderEnd()};function Ml(A,F,q,H){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let It=F.isArrayCamera?ot:W;if(!A.frustumCulled||A.intersectsFrustum(It)){H&&Lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ct);let xt=et.update(A),Tt=A.material;Tt.visible&&T.push(A,xt,Tt,q,Lt.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let It=F.isArrayCamera?ot:W;if(!A.frustumCulled||A.intersectsFrustum(It)){let xt=et.update(A),Tt=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Lt.copy(A.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Lt.copy(xt.boundingSphere.center)),Lt.applyMatrix4(A.matrixWorld).applyMatrix4(ct)),Array.isArray(Tt)){let Ot=xt.groups;for(let Xt=0,ae=Ot.length;Xt<ae;Xt++){let Dt=Ot[Xt],ie=Tt[Dt.materialIndex];ie&&ie.visible&&T.push(A,xt,ie,q,Lt.z,Dt,F)}}else Tt.visible&&T.push(A,xt,Tt,q,Lt.z,null,F)}}}let _t=A.children;for(let It=0,xt=_t.length;It<xt;It++)Ml(_t[It],F,q,H)}function dh(A,F,q,H){let{opaque:k,transmissive:_t,transparent:It}=A;M.setupLightsView(q),st===!0&&Q.setGlobalState(C.clippingPlanes,q),H&&ht.viewport(dt.copy(H)),k.length>0&&ta(k,F,q),_t.length>0&&ta(_t,F,q),It.length>0&&ta(It,F,q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function fh(A,F,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Dt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new nn(1,1,{generateMipmaps:!0,type:Dt?Tn:je,minFilter:Ni,samples:Math.max(4,ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:oe.workingColorSpace})}let _t=M.state.transmissionRenderTarget[H.id],It=H.viewport||dt;_t.setSize(It.z*C.transmissionResolutionScale,It.w*C.transmissionResolutionScale);let xt=C.getRenderTarget(),Tt=C.getActiveCubeFace(),Ot=C.getActiveMipmapLevel();C.setRenderTarget(_t),C.getClearColor(J),pt=C.getClearAlpha(),pt<1&&C.setClearColor(16777215,.5),C.clear(),ne&&Ct.render(q);let Xt=C.toneMapping;C.toneMapping=Gn;let ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),st===!0&&Q.setGlobalState(C.clippingPlanes,H),ta(A,q,H),qt.updateMultisampleRenderTarget(_t),qt.updateRenderTargetMipmap(_t),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ie=0,Ce=F.length;ie<Ce;ie++){let ye=F[ie],{object:_e,geometry:He,material:Pt,group:Je}=ye;if(Pt.side===an&&_e.layers.test(H.layers)){let de=Pt.side;Pt.side=Ge,Pt.needsUpdate=!0,ph(_e,q,H,He,Pt,Je),Pt.side=de,Pt.needsUpdate=!0,Dt=!0}}Dt===!0&&(qt.updateMultisampleRenderTarget(_t),qt.updateRenderTargetMipmap(_t))}C.setRenderTarget(xt,Tt,Ot),C.setClearColor(J,pt),ae!==void 0&&(H.viewport=ae),C.toneMapping=Xt}function ta(A,F,q){let H=F.isScene===!0?F.overrideMaterial:null;for(let k=0,_t=A.length;k<_t;k++){let It=A[k],{object:xt,geometry:Tt,group:Ot}=It,Xt=It.material;Xt.allowOverride===!0&&H!==null&&(Xt=H),xt.layers.test(q.layers)&&ph(xt,F,q,Tt,Xt,Ot)}}function ph(A,F,q,H,k,_t){B!==null&&k.isNodeMaterial&&B.setObject(A,k),A.onBeforeRender(C,F,q,H,k,_t),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(C,F,q,H,A,_t),k.transparent===!0&&k.side===an&&k.forceSinglePass===!1?(k.side=Ge,k.needsUpdate=!0,C.renderBufferDirect(q,F,H,k,A,_t),k.side=pi,k.needsUpdate=!0,C.renderBufferDirect(q,F,H,k,A,_t),k.side=an):C.renderBufferDirect(q,F,H,k,A,_t),A.onAfterRender(C,F,q,H,k,_t)}function mh(A){let F=0;for(let q of A)q.texture!==null&&F++;return F}function Hs(A,F,q){F.isScene!==!0&&(F=$t);let H=Ht.get(A),k=M.state.lights,_t=M.state.shadowsArray,It=k.state.version,xt=j.getParameters(A,k.state,_t,F,q,M.state.lightProbeGridArray),Tt=j.getProgramCacheKey(xt),Ot=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let Xt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=w.get(A.envMap||H.environment,Xt),H.envMapRotation=H.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",jt),Ot=new Map,H.programs=Ot,H.programVariants=new Map);let ae=Ot.get(Tt);if(ae!==void 0){if(H.currentProgram===ae&&H.lightsStateVersion===It)return _h(A,xt),ae}else xt.uniforms=j.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,q,xt),A.onBeforeCompile(xt,C),ae=j.acquireProgram(xt,Tt),Ot.set(Tt,ae),H.uniforms=xt.uniforms;let Dt=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Dt.clippingPlanes=Q.uniform),_h(A,xt),H.needsLights=_f(A),H.lightsStateVersion=It,H.needsLights&&(Dt.ambientLightColor.value=k.state.ambient,Dt.sunLights.value=k.state.sun,Dt.sunLightShadows.value=k.state.sunShadow,Dt.directionalLights.value=k.state.directional,Dt.directionalLightShadows.value=k.state.directionalShadow,Dt.spotLights.value=k.state.spot,Dt.spotLightShadows.value=k.state.spotShadow,Dt.rectAreaLights.value=k.state.rectArea,Dt.ltc_1.value=k.state.rectAreaLTC1,Dt.ltc_2.value=k.state.rectAreaLTC2,Dt.pointLights.value=k.state.point,Dt.pointLightShadows.value=k.state.pointShadow,Dt.hemisphereLights.value=k.state.hemi,Dt.sunShadowMatrix.value=k.state.sunShadowMatrix,Dt.sunShadowCascade.value=k.state.sunShadowCascade,Dt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Dt.spotLightMatrix.value=k.state.spotLightMatrix,Dt.spotLightMap.value=k.state.spotLightMap,Dt.pointShadowMatrix.value=k.state.pointShadowMatrix),H.numLightProbeGrids=mh(M.state.lightProbeGridArray),H.currentProgram=ae,H.uniformsList=null,ae}function pf(A,F,q,H,k){let _t=Ht.get(A),It=_t.currentProgram.id+","+H+","+k,xt=_t.programVariants.get(It);return xt===void 0?(xt=Hs(A,F,q),_t.programVariants.set(It,xt)):(_t.currentProgram=xt,_t.uniformsList=null,_t.outputColorSpace=H,_t.toneMapping=k),xt}function gh(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Ds.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function _h(A,F){let q=Ht.get(A);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function mf(A,F,q,H,k){F.isScene!==!0&&(F=$t),qt.resetTextureUnits();let _t=F.fog,It=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,xt=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:oe.workingColorSpace,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ot=w.get(H.envMap||It,Tt),Xt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ae=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Dt=!!q.morphAttributes.position,ie=!!q.morphAttributes.normal,Ce=!!q.morphAttributes.color,ye=Gn;H.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ye=C.toneMapping);let _e=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,He=_e!==void 0?_e.length:0,Pt=Ht.get(H),Je=M.state.lights;if(st===!0&&(At===!0||A!==tt)){let Me=A===tt&&H.id===X;Q.setState(H,A,Me)}let de=!1,yi=!1;H.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Je.state.version||k.isBatchedMesh&&Pt.batching===!1||!k.isBatchedMesh&&Pt.batching===!0||k.isBatchedMesh&&Pt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Pt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Pt.instancing===!1||!k.isInstancedMesh&&Pt.instancing===!0||k.isSkinnedMesh&&Pt.skinning===!1||!k.isSkinnedMesh&&Pt.skinning===!0||k.isInstancedMesh&&Pt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Pt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Pt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Pt.instancingMorph===!1&&k.morphTexture!==null||Pt.envMap!==Ot||H.fog===!0&&Pt.fog!==_t||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==Q.numPlanes||Pt.numIntersection!==Q.numIntersection)||Pt.vertexAlphas!==Xt||Pt.vertexTangents!==ae||Pt.morphTargets!==Dt||Pt.morphNormals!==ie||Pt.morphColors!==Ce||Pt.morphTargetsCount!==He||Pt.numLightProbeGrids!==mh(M.state.lightProbeGridArray)?de=!0:(Pt.outputColorSpace!==xt||Pt.toneMapping!==ye)&&(yi=!0):(de=!0,Pt.__version=H.version);let Ve=Pt.currentProgram;(de===!0||yi===!0)&&(Ve=yi===!0?pf(H,F,k,xt,ye):Hs(H,F,k),B&&H.isNodeMaterial&&B.onUpdateProgram(H,Ve,Pt));let ea=!1,si=!1,vi=!1,ue=Ve.getUniforms(),Be=Pt.uniforms;if(ht.useProgram(Ve.program)&&(ea=!0,si=!0,vi=!0),H.id!==X&&(X=H.id,si=!0),ea||tt!==A){ht.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ue.setValue(D,"projectionMatrix",A.projectionMatrix),ue.setValue(D,"viewMatrix",A.matrixWorldInverse);let Le=ue.map.cameraPosition;Le!==void 0&&Le.setValue(D,Gt.setFromMatrixPosition(A.matrixWorld)),ge.logarithmicDepthBuffer&&ue.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ue.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,si=!0,vi=!0)}if(Pt.needsLights&&(Je.state.sunShadowMap.length>0&&ue.setValue(D,"sunShadowMap",Je.state.sunShadowMap,qt),Je.state.directionalShadowMap.length>0&&ue.setValue(D,"directionalShadowMap",Je.state.directionalShadowMap,qt),Je.state.spotShadowMap.length>0&&ue.setValue(D,"spotShadowMap",Je.state.spotShadowMap,qt),Je.state.pointShadowMap.length>0&&ue.setValue(D,"pointShadowMap",Je.state.pointShadowMap,qt)),k.isSkinnedMesh){ue.setOptional(D,k,"bindMatrix"),ue.setOptional(D,k,"bindMatrixInverse");let Me=k.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),ue.setValue(D,"boneTexture",Me.boneTexture,qt))}k.isBatchedMesh&&(ue.setOptional(D,k,"batchingTexture"),ue.setValue(D,"batchingTexture",k._matricesTexture,qt),ue.setOptional(D,k,"batchingIdTexture"),ue.setValue(D,"batchingIdTexture",k._indirectTexture,qt),ue.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&ue.setValue(D,"batchingColorTexture",k._colorsTexture,qt));let gn=q.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&P.update(k,q,Ve),(si||Pt.receiveShadow!==k.receiveShadow)&&(Pt.receiveShadow=k.receiveShadow,ue.setValue(D,"receiveShadow",k.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Be.envMapIntensity.value=F.environmentIntensity),Be.dfgLUT!==void 0&&(Be.dfgLUT.value=Ux()),si){if(ue.setValue(D,"toneMappingExposure",C.toneMappingExposure),Pt.needsLights&&gf(Be,vi),_t&&H.fog===!0&&ut.refreshFogUniforms(Be,_t),ut.refreshMaterialUniforms(Be,H,mt,Ft,M.state.transmissionRenderTarget[A.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let Me=y,Le=0;for(let Cn of M.state.lightProbeGridArray)Cn.texture!==null&&(Me.textures[Le]=Cn.texture,Me.min[Le]=Cn.boundingBox.min,Me.max[Le]=Cn.boundingBox.max,Me.resolution[Le]=Cn.resolution,Me.intensity[Le]=Cn.intensity,Le++);for(let Cn in Me)Me[Cn].length=Le;Be.probesSH.value=Me.textures,Be.probesMin.value=Me.min,Be.probesMax.value=Me.max,Be.probesResolution.value=Me.resolution,Be.probesIntensity.value=Me.intensity}Ds.upload(D,gh(Pt),Be,qt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ds.upload(D,gh(Pt),Be,qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ue.setValue(D,"center",k.center),ue.setValue(D,"modelViewMatrix",k.modelViewMatrix),ue.setValue(D,"normalMatrix",k.normalMatrix),ue.setValue(D,"modelMatrix",k.matrixWorld),H.uniformsGroups!==void 0){let Me=H.uniformsGroups;for(let Le=0,Cn=Me.length;Le<Cn;Le++){let yh=Me[Le];Mt.update(yh,Ve),Mt.bind(yh,Ve)}}return Ve}function gf(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function _f(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,F,q){let H=Ht.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ht.get(A.texture).__webglTexture=F,Ht.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let q=Ht.get(A);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,q=0){$=A,Y=F,z=q;let H=null,k=!1,_t=!1;if(A){let xt=Ht.get(A);if(xt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(D.FRAMEBUFFER,xt.__webglFramebuffer),dt.copy(A.viewport),vt.copy(A.scissor),kt=A.scissorTest,ht.viewport(dt),ht.scissor(vt),ht.setScissorTest(kt),X=-1;return}else if(xt.__webglFramebuffer===void 0)qt.setupRenderTarget(A);else if(xt.__hasExternalTextures)qt.rebindTextures(A,Ht.get(A.texture).__webglTexture,Ht.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xt=A.depthTexture;if(xt.__boundDepthTexture!==Xt){if(Xt!==null&&Ht.has(Xt)&&(A.width!==Xt.image.width||A.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(A)}}let Tt=A.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(_t=!0);let Ot=Ht.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[F])?H=Ot[F][q]:H=Ot[F],k=!0):A.samples>0&&qt.useMultisampledRTT(A)===!1?H=Ht.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?H=Ot[q]:H=Ot,dt.copy(A.viewport),vt.copy(A.scissor),kt=A.scissorTest}else dt.copy(at).multiplyScalar(mt).round(),vt.copy(bt).multiplyScalar(mt).round(),kt=Bt;if(q!==0&&(H=U),ht.bindFramebuffer(D.FRAMEBUFFER,H)&&ht.drawBuffers(A,H),ht.viewport(dt),ht.scissor(vt),ht.setScissorTest(kt),k){let xt=Ht.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,xt.__webglTexture,q)}else if(_t){let xt=F;for(let Tt=0;Tt<A.textures.length;Tt++){let Ot=Ht.get(A.textures[Tt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Tt,Ot.__webglTexture,q,xt)}}else if(A!==null&&q!==0){let xt=Ht.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xt.__webglTexture,q)}X=-1};function xh(A){let F=Ht.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=ge.textureFormatReadable(A.format),F.__typeReadable=ge.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,q,H,k,_t,It,xt=0){if(!(A&&A.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Ot=ht.getBoundFramebuffer(D.READ_FRAMEBUFFER);ht.bindFramebuffer(D.READ_FRAMEBUFFER,Tt);try{let Xt=A.textures[xt],ae=Xt.format,Dt=Xt.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+xt);let ie=xh(Xt);if(ie.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ie.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-H&&q>=0&&q<=A.height-k&&D.readPixels(F,q,H,k,lt.convert(ae),lt.convert(Dt),_t)}finally{ht.bindFramebuffer(D.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,F,q,H,k,_t,It,xt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ht.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&It!==void 0&&(Tt=Tt[It]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(F>=0&&F<=A.width-H&&q>=0&&q<=A.height-k){let Ot=ht.getBoundFramebuffer(D.READ_FRAMEBUFFER);ht.bindFramebuffer(D.READ_FRAMEBUFFER,Tt);let Xt=A.textures[xt],ae=Xt.format,Dt=Xt.type;A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+xt);let ie=xh(Xt);if(ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ce=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ce),D.bufferData(D.PIXEL_PACK_BUFFER,_t.byteLength,D.STREAM_READ),D.readPixels(F,q,H,k,lt.convert(ae),lt.convert(Dt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(D.READ_FRAMEBUFFER,Ot);let ye=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await ku(D,ye,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ce),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_t),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ce),D.deleteSync(ye),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,q=0){let H=Math.pow(2,-q),k=Math.floor(A.image.width*H),_t=Math.floor(A.image.height*H),It=F!==null?F.x:0,xt=F!==null?F.y:0;qt.setTexture2D(A,0),ht.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,It,xt,k,_t),ht.unbindTexture()},this.copyTextureToTexture=function(A,F,q=null,H=null,k=0,_t=0){let It,xt,Tt,Ot,Xt,ae,Dt,ie,Ce,ye=A.isCompressedTexture?A.mipmaps[_t]:A.image;if(q!==null)It=q.max.x-q.min.x,xt=q.max.y-q.min.y,Tt=q.isBox3?q.max.z-q.min.z:1,Ot=q.min.x,Xt=q.min.y,ae=q.isBox3?q.min.z:0;else{let ue=Math.pow(2,-k);It=Math.floor(A.width*ue),xt=Math.floor(A.height*ue),A.isDataArrayTexture?Tt=ye.depth:A.isData3DTexture?Tt=Math.floor(ye.depth*ue):Tt=1,Ot=0,Xt=0,ae=0}H!==null?(Dt=H.x,ie=H.y,Ce=H.z):(Dt=0,ie=0,Ce=0);let _e=lt.convert(F.format),He=lt.convert(F.type),Pt;F.isData3DTexture?(qt.setTexture3D(F,0),Pt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(qt.setTexture2DArray(F,0),Pt=D.TEXTURE_2D_ARRAY):(qt.setTexture2D(F,0),Pt=D.TEXTURE_2D),ht.activeTexture(D.TEXTURE0),ht.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),ht.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ht.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let Je=ht.getParameter(D.UNPACK_ROW_LENGTH),de=ht.getParameter(D.UNPACK_IMAGE_HEIGHT),yi=ht.getParameter(D.UNPACK_SKIP_PIXELS),Ve=ht.getParameter(D.UNPACK_SKIP_ROWS),ea=ht.getParameter(D.UNPACK_SKIP_IMAGES);ht.pixelStorei(D.UNPACK_ROW_LENGTH,ye.width),ht.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ye.height),ht.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),ht.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),ht.pixelStorei(D.UNPACK_SKIP_IMAGES,ae);let si=A.isDataArrayTexture||A.isData3DTexture,vi=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let ue=Ht.get(A),Be=Ht.get(F),gn=Ht.get(ue.__renderTarget),Me=Ht.get(Be.__renderTarget);ht.bindFramebuffer(D.READ_FRAMEBUFFER,gn.__webglFramebuffer),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Le=0;Le<Tt;Le++)si&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.get(A).__webglTexture,k,ae+Le),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.get(F).__webglTexture,_t,Ce+Le)),D.blitFramebuffer(Ot,Xt,Ot+It,Xt+xt,Dt,ie,Dt+It,ie+xt,D.DEPTH_BUFFER_BIT,D.NEAREST);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(k!==0||A.isRenderTargetTexture||Ht.has(A)){let ue=Ht.get(A),Be=Ht.get(F);ht.bindFramebuffer(D.READ_FRAMEBUFFER,O),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let gn=0;gn<Tt;gn++)si?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ue.__webglTexture,k,ae+gn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ue.__webglTexture,k),vi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Be.__webglTexture,_t,Ce+gn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Be.__webglTexture,_t),k!==0?D.blitFramebuffer(Ot,Xt,Ot+It,Xt+xt,Dt,ie,Dt+It,ie+xt,D.COLOR_BUFFER_BIT,D.NEAREST):vi?D.copyTexSubImage3D(Pt,_t,Dt,ie,Ce+gn,Ot,Xt,It,xt):D.copyTexSubImage2D(Pt,_t,Dt,ie,Ot,Xt,It,xt);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else vi?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Pt,_t,Dt,ie,Ce,It,xt,Tt,_e,He,ye.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Pt,_t,Dt,ie,Ce,ye.width,ye.height,Tt,_e,ye.data):D.texSubImage3D(Pt,_t,Dt,ie,Ce,It,xt,Tt,_e,He,ye):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,_t,Dt,ie,It,xt,_e,He,ye.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,_t,Dt,ie,ye.width,ye.height,_e,ye.data):D.texSubImage2D(D.TEXTURE_2D,_t,Dt,ie,It,xt,_e,He,ye);ht.pixelStorei(D.UNPACK_ROW_LENGTH,Je),ht.pixelStorei(D.UNPACK_IMAGE_HEIGHT,de),ht.pixelStorei(D.UNPACK_SKIP_PIXELS,yi),ht.pixelStorei(D.UNPACK_SKIP_ROWS,Ve),ht.pixelStorei(D.UNPACK_SKIP_IMAGES,ea),_t===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&D.generateMipmap(Pt),ht.unbindTexture()},this.initRenderTarget=function(A){Ht.get(A).__webglFramebuffer===void 0&&qt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?qt.setTextureCube(A,0):A.isData3DTexture?qt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?qt.setTexture2DArray(A,0):qt.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){Y=0,z=0,$=null,ht.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Zr=new L;function fn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Zr.copy(t),Zr[n]=0,Zr.normalize();let c=.5*a/(a+o),h=1-Zr.angleTo(i)/l;return Math.sign(Zr[e])===1?h*c:o/(a+o)+c+c*(1-h)}var fl=class i extends En{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=p.length/6,v=new L,m=.5/a;for(let f=0,x=0;f<p.length;f+=3,x+=2)switch(l.fromArray(p,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),p[f+0]=h.x*Math.sign(l.x)+c.x*r,p[f+1]=h.y*Math.sign(l.y)+c.y*r,p[f+2]=h.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/g)){case 0:v.set(1,0,0),u[x+0]=fn(v,c,"z","y",r,n),u[x+1]=1-fn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),u[x+0]=1-fn(v,c,"z","y",r,n),u[x+1]=1-fn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),u[x+0]=1-fn(v,c,"x","z",r,t),u[x+1]=fn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),u[x+0]=1-fn(v,c,"x","z",r,t),u[x+1]=1-fn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),u[x+0]=1-fn(v,c,"x","y",r,t),u[x+1]=1-fn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),u[x+0]=fn(v,c,"x","y",r,t),u[x+1]=1-fn(v,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Nd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let p=i[h],d=0,u=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in p.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(p.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in p.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(p.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,p=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let g=0;g<u.count;++g)p.push(u.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(p)}for(let h in r){let p=Dd(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<p;++d){let u=[];for(let v=0;v<a[h].length;++v)u.push(a[h][v][d]);let g=Dd(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Dd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=h.isInterleavedBufferAttribute?Ke:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Oe(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let p=l/e;for(let d=0,u=h.count;d<u;d++)for(let g=0;g<e;g++){let v=h.getComponent(d,g);o.setComponent(d+p,g,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Bx=new Float64Array(1),aS=new Int32Array(Bx.buffer);var $c=11,le=()=>($c=$c*16807%2147483647,$c/2147483647),Fd=new un({vertexColors:!0,roughness:.86,metalness:0}),Us=new bn({vertexColors:!0,toneMapped:!1}),R={box:(i,t,e,n=.06)=>new fl(i,t,e,2,Math.min(n,i/2.01,t/2.01,e/2.01)),cyl:(i,t,e,n=24)=>new ys(i,t,e,n),ball:(i,t=20)=>new Ii(i,t,Math.ceil(t*.7)),ico:(i,t=1)=>new Ar(i,t),cone:(i,t,e=9)=>new gr(i,t,e),torus:(i,t,e=Math.PI*2)=>new hi(i,t,10,32,e),slab:(i,t,e=.04)=>{let n=new Ri(i,{depth:t-e*2,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:1,curveSegments:18});return n.rotateX(-Math.PI/2),n}},Ox=new ce,zx=new cn,Gx=new Sn,pl=new Zt,Kc=class{parts=[];add(t,e,[n,s,r]=[0,0,0],[a,o,l]=[0,0,0],c=1){let h=t.index?t.toNonIndexed():t.clone();for(let x of Object.keys(h.attributes))x!=="position"&&x!=="normal"&&h.deleteAttribute(x);let p=Array.isArray(c)?new L(...c):new L(c,c,c);h.applyMatrix4(Ox.compose(new L(n,s,r),zx.setFromEuler(Gx.set(a,o,l)),p)),h.computeBoundingBox();let d=h.attributes.position,{min:u,max:g}=h.boundingBox,v=Math.max(g.y-u.y,.001),m=new Float32Array(d.count*3),f=.97+le()*.06;pl.set(e);for(let x=0;x<d.count;x++){let S=f*(.8+.2*(d.getY(x)-u.y)/v);m[x*3]=pl.r*S,m[x*3+1]=pl.g*S,m[x*3+2]=pl.b*S}return h.setAttribute("color",new Oe(m,3)),this.parts.push(h),this}mesh(t=Fd){let e=new Ee(Nd(this.parts),t);return e.castShadow=e.receiveShadow=t===Fd,this.parts.length=0,e}};function he(i,t){let e=new Kc;return i(e),e.mesh(t)}function Jr(i,t=1,e=0){let n=[];for(let s=0;s<44;s++){let r=s/44*Math.PI*2,a=i*(1+t*(.1*Math.sin(2*r+1+e)+.06*Math.sin(5*r+e*2)+.03*Math.sin(9*r)));n.push(new rt(Math.cos(r)*a,Math.sin(r)*a))}return new ti(n)}function Oi(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new fr(n);return s.colorSpace=ze,s.anisotropy=8,s}var Ud="data:image/webp;base64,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";var Bd="data:image/webp;base64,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";var Od="data:image/webp;base64,UklGRhBKAABXRUJQVlA4IARKAACQggGdASocAsADPm02lkikIqoiIfTKGUANiWdu+D9n/tv9joDbKDu+QSnzBOPLpOP/V/22+r3cG8c1nhX8Z5OL8X/a9VP6/9gPx5PWP+83qI/cb1gfSB/evUL/yvpZf+T2UP8Z/1f//7l37eesn6tv+O6QD//+3P0u/WL/Gfk98F/Cj8F/av219Bfxr6B/B/lt/g/a+/tvG/1b/2fQ/+Qfb/8Z/gP8j/w/8J7of7Twf+Of9r/cfYI/Kv5j/k/7h/gv+96H+zx1j/hf9r1CPYz6P/sv8X+9P+09Fj+1/zXqd9hf+L7gH8v/p3+5/wHnW+DR+C/2H7HfAH/P/8N/8f897sn9p/6f9T/s/3f9wH55/rP/X/q/gL/m39r/7H+T7XfpRixRL2jSSWtVAKQUOIqpDvv+pZP7RGYQuRDBE/2dmBqm/GZ+5yQSsSdECDo0iGaaY7cB/1rbNco2akFoMZ2ZtJNR4HPkgh+WcqQ6Wy2kWWFrUISXe8LYl0OuKPVkT8bV8s8cWQPNv7Mpw7BSi5RICNIfLNpalzMwTgerJqP7GIzYVFx51VRepv73jqdBwb+NnQrswHxpc8KN7StNPBg5BccueSjRM7VwgFYIQ0tuWBPBjdhgX8zdyxaGhDpUxB/dvliPKH5exgldeLlR1IAE4ndNTj8p3WxNAIfgOTmd3xbaCMkEz+Ec+wzZcM0Os96E0rf1Nw+0AHT7iIDAhImT1RPISPZ6JH3+pej0xPdW94WhuE5578acF0SSe1MsGAxmR8KPgXUqJJizTNdV5N665eXyMLedTC1Svy5dhNcJQHBRYpRbOUzPFwRYT28YbqtqbR8X6EYLvxvWDwuXKSbQBVe/n8IFWobsDATUMz75tmuNZeD4sSGlTDhWccdAGGBRb5X9FQ3m2ZYgvxzlLo8BGabezcDb1D8XZPJicVMQOFyzhtoKESJWvMyq6hHbCU/YhJpf7V6aRCf0m+NKGDUK5/v1ZFbGLfO5EcoitNWthZ2wyJKls8KQnR1/XVn+oZGyyJvQQbtKlab8iHOFT8bZf7GnymGkuCZAsdnJlI1ph0+JJa+nDV1qtCv+yyvM9uq3SMJeUtxj/r2psF2WHHcRbQeVI1JFrN9OCAfECZlPrJTT36XM+pvb9dzPOR8YXR+GMmOdUqXlgOAnw8czcLXhP1Hf2bMX6RmzxuhHjTKCEdWPIwglrSlkof0NTTfbdTTyCPgXCNMoVy+li0SUEdOsr5Qj2iZgoYojInEXUEliVqVG9s8kgomX7sli4TidXY4+yHbqIa7UnnGT7ogvjhKZquqjd7UDgon9xhDoqZ7xOPVbfB+MPc5BCvLXogT1Blb4161rr9RwWpPNYIDTRLqHxS/z7PdOE88aCPgWUVdpYVlfiKf79sglcMhIqQlh0lKS0hONWuwsbIyJKls8KRWx1/YWNk5sHQzHxaw5lnicBP/QGd2RWx1/YWNk5sfJSkusrY6/sLGyc2PkpSXWVsderB4QkIkV2/kXY2DyrWRQIQrmiFQySclW06+ErhlA0JSs8kgsi1liu3zA0COgFkWs30469+eyxXmUdR/cAJEw6ogtTBZSFcDEDtHorgyLWb5RcYiIbZpKCPgHaW3HpbXqdg3zR866H3Ap1CwLIdq+vBGTW2hSWsnoIg7UM2tBahmtZqo2awTifkiPMpijww77/WeSQT5iFqO7EoDTTveDXFlRk+b/BLE09i3wrgkxccwSYkgIzKY02KuA8zO5FrN8ZM95lO7Ci63FoE4XcJjnXuwzoO4usrY6/YbGycSUAcrK2Ov7wSNpLrK2Ov7CxsBuh4wRlylTjmsle9/3yO3F5bNa2ljFnn3yQnKo7gUlf9XcThfEIQVTGXR6pJNlQBAe/6KPu1OfqxsbnX4RaQb/r2b8hIqQlgpcpLcAoZPNw08ETV1JymT1EgsjFf9PyRTVlRCbnPJH2zjpcYg6454RTcjZ1jSqnlQsYqvxdRUtKA/NluQ1gFaqPb2zAo0mbif6eNDk3HQehtW2TOLugTZUhRBgb50NvCDczeQxXKmAr5mZYvxM/H8W2sScZgx+KAet5gtE9S60Afxx88ADnVfkUpmydkWddsI9VJgs1SiczIJC3F6DGIt7ON9dHtg5X2yzEBmBBFB4W5mcvx66PA1DtaKNJGGqCPA0BlItZdlcUnVtM7svMz4cUR/GvPi+B/zBuOFIaq8aV0xkxapFwhBUo10y+/WGY+44wSZG1OfqUeO1zc1rO4r6XpBHl/mH9ARExud4lxzGNs7SLLcEqDKMMPufm+Vt/3enPZtS49h4CgkOT1u/jNU1ycTjymm7UUsZzWVlbHXlVBOOu/KSMM1ePvzq8zq42n+KbKCQS6xcd9VsFVcPyJc06ZDs3XV6woImI54G/dXPuhpxy/yWWTcvP10KFKLMZU8+SAuE+WzSUEjr9qHWeQclOyOAhXymtVzPqWUlmCDtG9bHN/fb1mpxrFSho5uZgZSqzAfXwbCHM4vgaj58caRRdmtlVHSsYx9CMeoNmwPv3cp6dl2QXTQsDYt0isyqnOU5yGAtC1xkbtsu/sz/DRCqViEmbbxRShZjscx2Y9pbfWeYYlY1/bzst9zuhOIJooDjK3/SxiW/N32t7r8X7jheDV0Vk+TZxbJLmaXU5cvBLXDD2TYi92xr+YR3I+QNT9kDDJh/YnPvsjwpHqce8Sm4M1H5EPYsm98dKlBecllbDmx8SzcgIgAI9gfxtlGQKm7y/wsbJwPRzbrWyXQaI09n67CKkJYdGi3YTnfPFdVbpGbF+j5T/JzYW39Pxlb9mS61UAA1V8KIaHW6OSoWYx7z6avVZm3MypaYKbcPKrrn5yjIxTKHyrsokQkCi6llxEWHKVLr3xi8ATqgvJpgiCPYoWU49Cfd53R8izdj2Klb+SQcOGIdEkos2YLbMH/JSE4imjxJm8OY8GTll1JizHJDkR+D5QS5SlPDWUCgA5b6booS4RcVYQyVetssr+2s8StWBSgEWb3+DEX6NoWgpGaiJuDImhQu70QIi4ccBpzuQHD2VFaUTLrsUpH2GfMcKCcH1RbIT/lQR1sSaRV7dUEoTvQMz52XnE9hzcASswqhKW3sNcbraKM62aKExOTUAm9y45oxg/PWFMlBH1Egf9BCdDOUy9wsrJR+i+SKy3JbtfKjeES7FBdlPu+ouxmc26q4Oqdn7wYElBHwV8A8orgwxE75wbieQDIJr88HabqhOtpMit4WcsasAC/glbuKjRUHWjqDu08tYfOE4n5KbidyLWWbbuGiEG5pmU5BDS1ZWqU+QrJdQ1jsR8pJSTdlrURY2jpG0l1lbHX9hXac+IWXh/ttofaSfdBH/zh9iblED4JaHpguh8B3p3HjYK4JsCrL36sdqc/VjtTXNRlG6Icq4sjSkdk/h9UKe0A54N6ZNF1eL1qypl0MhWUvGjt1ynOZgxHzimzIaSEONeoe1ioLwJRxYgvOTHEFm6gCWbMegFE0jAkki40Zc8d5quA2nSLSfoHLoEAF0PWHpKrUxwTFYfu0RFFOdV0Pvpnp05wj+14aKbJbTF2O86lrXtoMSPs+rm9X1czVj1ncNvEKK8YUTI5vmQFznf1b3pasIRJMczXSk8NZWx1/YM9k4c3j7IStsVYpDS8yiVwIOcKSf5ibk/qm8VmHJdsvlEZDqU/OaIVDJKNtCGmNklRzifkjG4wjAuE+SAuE4n5JBwua7tx2iSgj4OLFcGu6kFkWs3064j9QLhOJ5jBHXJBZNT8GRazfTkYH6mrifkkc8HkkhP5JBZFrN/DASLYuE4pKh0SYYh0SUEfAuWuzqzySCyan4MjFSnItZvpx9EiijnE/JI54PJJCfySCyLWb+GAkWxcJxSVDokwxDokoI+BctdnVnkkFk1PwZGKlORazfTj6JFFHOJ+SRzweSSE/kkFkWs38MBIti4TikqHRJhiHRJQR8C5a7OrPJILJqfgyMVKci1m+nH0SKKOcT8kjng8kkJ/JILItZv4YCRbFwnFJUOiTDEOiSgj4Fy12dWeSQWTU/BkYqU5FrN9OPokUUc4n5JHPB5JIT+SQWRazfwwEi2LhOKSodEmGIdElBHwLlrs6s8kgsmp+DIxUpyLWb6cfRIoo5xPySOeCgAD+2FAa3LzUtSaZH8b3wKztd9h8aYr8DR5imLXvKLXOGwcv7SYGnyGmOOWQd/QM5K3i7QYEkzsSAUKzb4EHjK8IpAjZ2yB1rDizWh+l/2yi7G0SA7pk+KUTiTuEWD9Pe+W/hzX5a9mZpd7eBPCfqyScchyAPBAUetP+vQizX3I5GXNazAcptl5HnM/29wmqsbO0wbFthQmj1Ay01R/YiHaUgX3aBeCNSwHGDAaFaY7t/jmDB6BCx8uReekyz4L6blZve6rLGJ0lvviaUW+5Wi/mibAsGlaotyLQv4tmIaKfLlRyoZlgov68srMGSt5Oh6DGsP5b3eQWsRt+Li681iWJepvksnD3f57D5DQIcPBZ1LBSzg375JCFIPHmNLWB3kY7jZyQLiFaVbpmhDHzqE8WZzyY7XatoohBuimfr0XJZB5Oc6XppHsVL1kMJ3zuTJljWlyg0bMzjr28/uJBpNmNtdoE4g1XUNfRyNv7mt8eUJi5Q79S1gcluqziysEbBoA57EeMPCqr9hizok9q2B6arpOy5DM6R5jw0FloiGSg6YtnjnwLelUtBkdPBYffcn3HMH15wcCLa4iAonoQwrHNcdQb1HF21l7SJMdwRksrNVop9ewcDJJdbBfp58RrEyCtLE3wZoHir1oONlzX5bSnSrZvYPrwMW7ycus0tmRBbkLv08f7nhen1lDumNduxFYgILs8KRp5WbNPPWdngRnrTiqIFG9/hgeqr+gVN9bTG4jHRT6jwgFDYW+N89iXUuUAbfstHtx8Ha1ZwKE3UFpdxFgsS/xuvJgUny4azFxwPSHmcYJJJ6W09srVVNrOeO4ME3kcyJrkyz/zSvwV+yNJkyeTW4h1uqwMDWxqoAuyxuomljWSG0JYL5chMbIB0SeIL8avafF6dx0Uq4jgCfygW436e8MSAsGUv08ovB7DOy5wv0JRnHDfCXUFhxB4uhMr7jxpit3ARTBTCrEg0v1WFkP0IdVb/aHKDX3fHBOswmICecBYfUcrfTggPakg+3JEqjR3pT0sqYAgMn7cJF+kHnDmmrvfiI2Uxan2wtzHB2yy6xxAPEgzJXVbs4CmdvGGy5ZwXebX/HYzDVunzGfl7jwdrmvfr/8QY3ufscc6GJW1S9hW9vQ5w6fjx3SDet1hd/l7wWTERXjx2bjzLW0MOyW3QgXi5F08ASTJ0pLsrhkkxWV1NWPzz4LHoqr9bGfRhevomEnUOHbMrgLB+/aI3gSRnHyR5+xSyr5fODWlLgOry++og1xuXZyaU09rG8uRWmYU12xMJms0G5RK5K/JTTmPMPsMh0sGo425BmpivE7v/huHV+L0Sq8L+vsx/igPAvVD4s+QBtNf/zXLR5NjX/+6BoEDvL78Fw/FtNakV7Llb7NcKyMt53Y2K3vzHhv+pUsVDKFlt5tekLgltSOLoWehTw5tdm56J6Bog9bArdsXcfA06ZPeu0HgQWwBzgnyihIiorE5J1f6TbClDtpEtcnW9WxJiRW7TvCR3C1BUI7JEEyz2M9YKoRvEcqhXBg+i35zBwzRO6YnImnB0/L5wuAoWLhfB9O3g9h+Y0W0XfIhIQg0mfzJhHAnog8GdiLJD//uduKmWm+9OWuSUU61Fbd+NyqAD5jVewKTgGl0FROlqAbb735h4EWa4JQWYz0bG6kikBesG8jFIJittsj++PIj8a5xHJKQAhNzeP38mKt8yqsr4p+eB2uq3WgE+NMIfzURh5ESXkjfeNk9h56pgnfiZVVC1JgzmjnZdecrDDkf4GRZ4G8m9jXPe//xL9aZHRtPPVz4dxzqHUATeWJ/ExAH4O9KdIlYTlif7/WuX9f+XWLb443VsRYt/wIU//SyeFWwqLAG2ARB3E88VXxhTe1Yew4ljsGVxozinGDgrEMv0/kCzpC2lFJiIj0MuXtCannXnPyg/jOB/Wf1Mw/UOQ/joKLeqtfrmumLS65478WpD51Vw9ZNK0zsOnkxJ2kZW4mwvjKx2rfLs6J98EsqZC+oWi7R9N4DmXAcAnvNFZxgFaAMyAr0uC1s5xSRUR/AjbYMrqOK+2ZhKiWILtVttwKQOduZtVS5gMYfra12TaoeKBiOtavy+RCN5XuKLixkulCHcfkpK9a/uszOeCDw/27epw4z64lQJiJEE7KCyOGUOWv6tnwlOALDQ1z6sMB2NNsPOauKbGJdHbTKhP5AvrXX9AHQU34+QL1KL8Q9Ng1kt6BdNi2ZZM5nxR+aOyReZfCZyCTSg0jT2r2ySD2x38tmpK6nNN2Hy5FaGEOcqL3LgHSTrBk475qQlLUT5YCuqR+2khNDsYMGVNz/D86wMeTukRe64uwpMepLHVoLvH79ZVLBLbtx/2gNqRdHHCv5zlrKaThTBgD5fNRBUYG84rA6ndyVd+UofOcwM0Kg9Os+ULEnvGGCGpRkJikaQ9hi/nf2A+S8T//hZUK1RRvlN2FOJuGaDnKXMTBRRdd4MAJUus+cLL/+u8FLHQorZW1LD/fYSApoQBeUavL/iEuuZwoJONa8aqN42dqUUSk2laMDK372gciCstA/FbozjzmrzXK+5V67CDRx8m+DUsmr4WzShl3g8Zwvh+ycOXF1k0pGZ74j6jgUYYcLOcu1/5CrVOYz+xo5BAZVnmBbsQ4otZw571RF731keSXQ92rd07/rw/gjiVmKzEQCYHx8+KaXEEjgbEI9dBZhE6mXcYXBnwK0SqE3ToaQvm3HRWErZEb3x3A3wrFuYEyPefF2oEFo9bZ1t5J3KDojWnxM/BCwjfmJtaYDalWXEZjN3nWOHHkXpb+wfcdLkg3SZtqWDvwoYF0MLjJSOQIwC59ssnfjaYkJTa0b9cJ7sm4fE4oGmVV+onb94JfCwvQ+Yn4YCtu6+1cXc/r+bHS9CEQdgTbKpbn1ErfO4tSyGvBJsS0lazi+DRKCFHFZz/1tqgE1msf2FU33o5m+/Pr0TNay/pqUK6clDnfSx1A3myYXOkcroqlF5oRMArK2YME/inASxcA6DFu/A1NIlFIak80v+WjYOereny/c91eAixgwsP5i3kHjv16rs8xu9wcKtFHm0rpfUMUyeShyX6fK//4atEW+mpdwWFlFqhzx8dQlfFqI0mE02eILjAg3rYaXNst/UzGVvwtX+V/KKFKUPVLq0CjTbhHH7tK/CRVJaA+GWei74yUWyzPR7OBWBeMyops+/vNOtfewDG2PocgEwd5BUb6j6vTsHofav74ZpCjkCWb3FSkk2NCCEfePgvzJoSfNCGIP2eR81nAjzwP4i2z/ILCZSFUVveg15fZDcse4o/C5LAgJhhkP/4L8ouwRMbkzB8oJNSJWk0s30dBqT9y07OjTnbhjm9x2W6exVYhmw+YmyI79MW+pCkWGlDbACmc54Uf9O89MTBWnBqqWb0OWj/h1j5YugqvSfQiLFuBnI/uN0fZeXe+xzRTfTJrkruxLLX/Gb/jgVW9JaUgubZvL1wdHLUKBEWpgefqcobrD8uzL/NRzhmhZEUZFDI6UHEWJbfx8hYdQbF78D96iSXJV8P02x01oPRCk+6LuQgkmjsjA8lNowUCqOZJRG0mA1MqJwVmm5cR81kCEbFj4TyAcJtaCsl8X0VHX5EPPXBewIRe0txDr4ItTGL2g79dR8FyQ2PMaGhs+qYpUPnhuk8rCENg9FDwylHbJXACy69qHpMh5HYU39l+EXHqEdcW2QsKOoO8MVUWWFplE1hElDNvR9LpFImIa/eZYjAIKgOJoCUW8sD6AAY1DyJSE7IgeZKEnF+HNgkUI7/Sk0psM8tFj2NUsuIhcqmhHwJ03Hcs8QXGmhaeKcLVGAKhI6mM6imDraSHujIvl/mF296VIhgXDR06eJw197xQ81ABnReb3/fGDWmRZIeJAXBPG6C0v2uhFu93zRX4Bnf/a9b8bmXrfmxgtiDl4GuS0meW2JZl2iXXd6/8RCmK3+84jGGmD28dVjk4kOJVbFcZS602qNfY6uDvw5bw+sAAJushKLFiSV8JbazwRVpyRv5b+u6NV8S8qK1aAmKE+9pW9LTFzv9R2MtYsa1SCJVUpYd8zn0SK49yJg+/7nN9VFZSlGKuqi1hDE6a9vaPx+N1d+kwhZiva9ECfUcBfLlc6hZ7GzaArFGGHseYh0wSbqEEDsEFPBdwWGZ6D39v4EjGFhN7/GYO4BC8Isf+8NBrgEG7HLWgCP4UWkGIDnaP8ElRoNUYPOdNmW1flY1a8+om6PBVx4AAhJcNqM0YwQljllGg19bO0MOXlJYVAI3k8XMo39gYiwnPEtnFMEMxnjpu9KiwqSra+IS1C1VcBe1EoABDaT1sybsro/kyO+rZb/BIENJ5WS/+/youHtk5nh2ENLdKgDomAkSRlRj/QdoktBfyKff5y13Lt85GxM31X//Y7tGBesL7gagS+W/Bvr1f04p+6WHdQ5W8J4+3jPglrtlOMDERSlzs/hB7vuWy24R/sTm0RtheNd37270Msnd4dAs6n0yaU66TNbqmenyKkg7O59Z/NZ8KqSiQu7QuFRff4g4GdESRc1xUR1wclDAjHL2jAjHLwIAVOM7Wpf60CzPwxyBe4Zt6h0c8mS6hJcUt1udIrsxiSzDUQjqzKQ8NIt5jUd54UpJdKG731HEb7zyllg6EYM8vPhT+CS6edpC1O4HoibfeoUiZKWtfEUirYZy+Jh4uu1RDM+acH1WonsNSEA6/2iR0TPVHs0w+3rxyXAywZZTt7FZ3uRPjlv8OLjMdsUDEgDeuoiTq/P3U/ACBup/ZwYMb0oORdmjs0tzLKdee4Pu6HzbuBbdB5J00IA8AEEmo/pUYxSa0bYADV6wt69Szz/ZOXkYp0iGj/oQWZoz6bs8TNMOPiAWHGoGO7ah9YdUVplY8lCxT0TXfmbqhqe72ldytUIKsPa02HWz1NSX5Gdy7q4bmzL0RuiXkqBaR8+EDHgLoM0qc6EdTEzikaUXPf1x27Vo+WH4JcKDWbEvRkHhPTuwhR6Dl4D0evPwmiXs74w+UEqnugauNOcEohLdlXMr33dGeEi5f1STn/5ZJuqgn1yiByrKOdP/YeH8SudsPNjrPz8941wATO4+VVWD8Wia9hU8V2d9rZLnLJiuuxYl994PkpIx1l4niv6FY0rhCbi0Uubi1X91N2opUYNMKK0+28BeRwks1bF5c0WNneIxsBLzNU8EP59C68QIVXQM4np/tPqjzoWYEJrczaa5mmjJYQWICkuBUFM1OQk/W36CXUwikosYYpQWxyDpL9j0sUbcn4gNKSDXfAJkUoQu+vScHS4AugjjSt7GvuVwazcPN1b4TJunumSR1OqXp2FueSXnSd/KAthxx4pRIK+Su5jBcurFHNEz7b+6b9fdTytY+8dh3s1B+3lMkVgFFyBPA5arRc3MSBsud2I3Oo6hTOSWhY0QnzkOnNYNJf9VehPXIgpAGlVGaVJGfTIK4fhnjwn7SeLx+lMpsY8kodfcb0YzR9RVBjEnOyvGymDztDUz96jmS3yxyzBXB7QIhDl2bmulVTkw7ax6gBI1/BaNkRhj5ApHULZTVNmJ5E2nDo3IH+OarNtW6Imt9SCvEKJchZfqmQ3ozvb40NzM3kO5H45Yc0nee+8ja+fZ6P0SC7uG1tHN4b8quRsYyph4RKehqt59ivF2gKFYmN2xupQZyVPuJafsat7JJ6ysr2ctCgDowX3HNTl3T3dDJNJ/eHzdRHCLxJM19MCeVKfE2ux6/sa+fDdi8C7czyIMfa2iMyH+LxQxvORulyqUUEJ8BRg1DMdCP8weI3590bR0ik8FoHNNbglFCA/MkUOzpQfPwEWEQxXY1hryipqQcylyjXWKMCaJu+UEKVvSBznfXtULz1gflHZubDC0JWpkJnQny9JeNnsM3E+l9FOuyCa297q/yxsowOzbuo8xPuojh8qKyOOyTN5mFivDr0va4BVAlTrCCNfNZewUpc2Phuy8MWmY5x9jZu2YVnvOxZ0mIg7MYiz5IXAlaT2lnwpQteTHlMTlaH1bR59QMylVJQhr7GQ4h0ZtKCY2lrHV8oFJafA8dZr1sypA5Gza5cB35cIrK5hGWqi957pmxGo3Dma1oLQcDnSIZWz3gTJTEEjh75p2Nf4jHCHiMnY4YdJG0V79BWwsgzyJFRqQE9sweBg6ORHt8Y9lrMN3EGrqvtFIip3pSAqqBRYh/aaEGk7hR4l9u2jzaBIjTGwTnnOkRv/ttwUtQ2inodEW0dRkFsDmHpAadEgZXgaNH4e7Z8EokeAZBIszoPHXdNjO7jbf0/QjL3sfjAY9wIDn8H6EnYassVHjRqRf6gYekA8YaHTkTQzlqPLIMRGmn1rMPIsswnIyLJ0W55oZI4A1dkvltWuY6v4yy9He+PEJtzVVm1xAZNa8hZf9ZbTKC2DHUxAtOwVPea1/leskwMZFnQC+InRixYfy0qvpTuAU/CI209ihxNqJkkF+1e54vRKEGWtleyFmHQNxNOV8hAxUe5owqx93Bjztw55XO8Cay1BXKgqGEScxaDOP+oQffXwlN6TexTYpMHvZPUM3qHNvnCymS2983elKJlsXjw0JwG99QIkcSBb8eDFvhWlYq1b2XpoHZv6MdZslb4W4gnRMdCfvg3z5H8q9kf2xUkD8w3zeh9mnnAHBA2Pe9LiADvE5CDYbY7oDD+GQpwW4nB8zD7P3QGRcll/OUQ9LFJS9rzk9OZA0a1xFvsszsNV8FN+2P5F9mHkHFbdTBNOOySS9et91RML8LISrH1reUSAAWFzz2/qjenAnCC5IUr5uS0wFwDZ+2JY1UEULv13mDiyMQxb8FwWZgkRFoT7Q1Ftr3i5vsA1G6Gu2gDwu8BIn7mt8NVDtj+2/Ok3dO6XkUfZcZo+s37lDJ8rx0q+Sxjprrq58z5MFLJVTR8/QyQUuZ8yifZOpOu6xP9VTgNsjCNPTDX0gABowcmd3AML6+tdY6m97da6igAg/RfxM2M9X8qb+p0C5cuiPElke3qfbB1Zx6yCh3Jf7ya6QkpTfM70VVSWt0NJ7L/MlfMtkULZ0QB8ZkAkblJtvx1+fRlo6jEooO+8KHGW5IXXbi8xtZYyiXPeZbM6TJQBxaRlttGYTdfGk6QJodBV7uYRaB8aZ3SJf/YMl1ygoMRRZzBTT3xcSyOK45xXkobEHYllBAWb0VixMRjpx5fL9ovPnwIZP90jMdmI9KwOWf3Gk9ssyLZTkjezWCPvmKz8oEKC96OABW2OLFAdMJ6bGejKgDcFHiV3zDsnzhG8U28/tO54agLkgzA5Wl2OyabAUk9JXLzMYQHRXAy/uyQ5iIKmB+vLWIScF51hvt7G6jYy+tOtIcK1Hn5vpj2lYrpHYMl+kW6naLNYj1nwizopFByVQOgbP7UPDTr/Pc+T92nH0XVjabPB9j6MkinAeN3CwZLSVfH4XE1YEiGwRwNDcqnasnaOiFnmWFMO36ENQDq7nhKvGGqIdK5Vgk/30oewHsleUAXdLSlpLmaAAAAAAAO5t/WDVwnLeWHOMd0AoYqgKJhsmChn/XpONwXg2QRTnLVxHWap8q6H3AkhpKsdIZLFRqJZFEEp2b65z25ggk96OrVGhURON1VC+I9zg63uvtBEmB/QZRlb1O6OHRDFJEnBTjBUKrOAn+BtCc2DRoTmwaNCc2D9rQnNg/a0JzYNGhOcm8UKmISF0DRKNF7LkuI0l3Bo/JAstMhIYnjRzepBO5z2gqpDhs7TgtDP4n7NUMSjXEY34S7OFUWD6EC7OFOixpvl11j2GEWZxRLsLY3vbVTd4MRxz+mHPojkiGwaPvA9TLMvuvUlo5NqomiimAOB7FRMREnBRidrDd3ofDd+DGqbAEgXDjxeUo29aiguKhZpkHkJHb84LSl3L8YCb+wuE39hcJv7C4Tf2Fwm/sLhN/YXCX4zqynH+CDzCwyljt6JNSBoIdYbtIILbsQA5wZlUBcgXEYMhSl0Y61aSfTCPJoPosncRc0Mj825siMT4dLmt6SM/hy9XDdD1bfQiQ0KbN4v1CnFrj2hIVACPP7C2vcQXWWEJCpdoeaffawCXOeKB60BQ0C5DsLyvVw22jv8g+7wJg1D8ePYvN4+wZIYoOiYZ/sD3jyPB8Rzvpav02MFjlr32SRbsfXp2ktOBJi/LDiNlb3J/YZmZaNVl9q/1anqjImEPlFZ+0gDCRUFnxioCFqQqAADwWjZYjGK9S+8IjIelw5sR9/qFjrNa8DWKHPllIXw6MoB46JZsyGG65K8PV77CuhGpmcN3DX+jkQO9nCqQxxAzFTzgg3PCp+A+vddGy9819iJn408L3z0dAEOItLZspuLfdKqhYKPw+Cv7vuZ259WfZlyv6hGOHQGoLjDoiNGrnYl5Y2bLHmyp0Dzq5Hy0LbosAZKO4Kpq1llGILRRLv64McKyoPdkuzSqxVX+N1+s1UpPY9aPLpHTOV+Q909xnaSk2/YuW6oL6vYucG/Uzx7Lsspp9fSqheodzVhMcUDNtqupJf/zTnnuSLflLByvzydjhdQxAfqAu/ZMeOZ4aL9iJs5uvteIF2R1Ysc4virFXJa7yPKLFt8PvnKlD9IyLJntpSBuf7qdUwGOFOCSr2J3MfwCRYPTdsjek1uDhQGIFohqXZACLZPE6LwPjm5s4KB0XgMcYjyImwpbawrSE/D/UqpADT6Undwoo6VTOzbyLg6at3FXijsO/2iG99XOL6AFUw5Phlny3FS2lRGWmEQ+EebGxFgQoRDVxcPn1/Xj2MFngg3LZb1WiBO5rPv0y098029DgAGlodVjx07Js+0pYnCT4yN/3UfDAzfoH0sHZEPdP3ySc1hTEjXKXKZihZnvLiZ6uiqwu/w4kVqmuvCcm++EnQV5wNzFxinf6mwa3cWU94a5v5pRGB93RndQfApWHxDBcEnG8YxSTSsNXcNIwAiI+Jb2mQNbLH1labIPATsqdGE+CCLRnxuiUFYijIGXhea7mpPrryBt1YjQXILZigGTGKoY72Id7CweN3fuPa5Ma/AGY2uMOT4SySGz1xuyF7emHV9EBo+NXl8kGtVTlsc55ROu0xzYvTa1td+uy0MuwSGfj88nna0iQbKY6qNKf9S8fclPYI0ywcv+P90ehDDc06xe0vqwKMRlVA46W7jDcs6NUU7wBjwRxs2ra/ZQCiX8CYYPVHmvhzxsrykw662FVgYFK1bJZC+u6p6GqtJDKH0Qfqfmfh9HM1LtVNc/P41RTTvj7spuBs0FtS98gZ7frx8eKZdOlRYduRvSCiQixQckiTp/pWqDIuRbZAPKqd+oHbTvvLfArIZXFl2VSTkCTSoLEfwiL/z8ZZEN6rSiHnmb2aDxsc4kD1Bzulpzsr6C7BKXDg2ld6sRyDowEN0WYeoYQRpGGc2/Pm6XaeafZJw53ViLkZKa4Y1/5HV6dop+pDT5eker/eDavSJw0RH/UIWNrtwEDxZxG5Ra6HzaFE4NetvoRFVMn34cA/ywgqLc7VXoM3a9iLtkDmcxZZ/B2ocVn9rtSdqm86oahtqdjuXM359z0r2JiE8F14Ny1kAEuNwv5jZg0zvfbSnEIlwHcUfkqDyh5Kg8oeSl6OsJGFccYFmCMhoLzgGLvWzg+OE/YvWB+/QMFWjGZn34MDXOM8rRjMz8eqaz4sLPTwaeu4dNpSJlkMkF3Y2DC90+fB92JuAQsnqobsUntTL2zneZGM/S2L00vUazHp3zcfKCaXu5iTHgdnIHw+juMbBq08BSkRlZPIr3D2QeQm1hvAgfUMZ5F+xf4sLU9st0h6Be+oo9pHefIhn3cJlsxhldmQgJS39hz0RvlxqcLUEAnf1245wD+et04JL3yMOBdXcrwAxQrwj7kOlK/JlzQviFzIVGv4CA21ikd2oL5KGoaZRAt5ZXMwcqiSD2+TMEGBYZsqf+4dE2RCsxrBQg+NBj0WFNM6jSvG9bnl9kvmrhqhydhqYND7FGHARoTvxZOxqu/HSR6QWYk5eXN399LrhTKzWhvc8I1fNM+cymOlcEfDrlNmlJycFv2RyBjphu16mmL5bueDGkD98fSH1rta+9/eWzJ+Domwc7uusHRE72YOAjVPkL+AsxFSMyJMyoWcvlleG7NmMAdlPykMDvUALWrS04ONtNkr/dhar2+ImbJWn+uAJgdQC6VzpF6sWWAFJYvoSZA00nTD87GZFjPwYuuh3mrEddF5mwE7ldIAs2xxjapOWMJBf5ovEvseGzDtuYSWMAgEO9IswLVytOG2g9mW/uTmVI/z8P0yWBDB7ATkyDkxK7c+Oqov/R/zzdb+9yFlJSw56gsq+hUTvX5jvQ0GjUmZGpxaJYDCHah++mgLkkdvrPUJWTccnCOoj65ohH5yqRnFxJ4ibwv1/rYFBHeQETkMVvstjjXzh3YMr3N2T+y7uoU20EgDwwRTFXdYGL2V2EHg9P/2yBC7q0sx0HW4e3KX0KxXjUQWSxEOw7haBt9s1uPD76ccgJZnWmGJKmWn/D7UgTfjOJQPyIBabe0hCJRDx7TAaNBeBhAvLbX0avRRRBwwvM54d0InHFqdQ9QuJixouCc5d6KLeD5Z66Fbvd1SyMIk3Ha0j0Mel7VTAtbUX6fJScVeWRVfmDfqu9/wIxO1tU1INK7rgJoIfoscVw3Q+DhQjaZLDTV9GHtKZpNa3FEtr2HiK4o8Bvn7lQS7pnJkVKfOHyUZF/4j6mmM0n46QgZXfgJoIiUdORMNNVzAoY1vuiEHyitwCTi/PswvRR8f1Y0g2bSyfFZm5vfvYXq3Y8Ld/H5O9wuXBgQMUPUPaL1wqD9Zg2p0BwZvIeDwA/pJnnrheaNI03VcD8MIZ4dGlqKHz7MC0qjUFhYgnR+inbAIfTgbIBLl3/VtWMi1AUjeLcbvujQNjiO/0YnSVeUQZxbyAU721euLPby/F8It+mWekwKiWJ3cJT7IRmBGyHKad7qpxttu6+n0k2BzWkblfnOQIxUJq4jBevSfO9Nj81M8g47d6qsRZp2j+nZYsXbXy1sGaXp3KO0Jp5ZeNti8P1NuTYdT3p7Rx2wa6bnjdfifdIWWM22eglsY5vD82qNRIUfPWhq0zOU8M4Rh3MS26eKQciYKRa0gb0tQ+bih/dYjaMnwMejcdAYyqcYaBFCP1ApQAbNUOhR8Av6axbSmsc9Sm4olZ5uF/VdPkJQweUWQFp33MpOXSu7QOupKynYyTwGOhutl5Vog4cA6r/uhnKGxqj6spobHrvgLQRNeg80JLapvtJ0n2NFrxzyTXAIqwfBsL+oR7ud1uge4ndkUp/qqBlqLkpXUMFY1sJ7T7hF0cHpXnVoSo9XtHr4fIIZkjs8IQMxA3JRfYkeUUuECfU89nk5mPQJXLSkvmn/SYaKve0L/M9m5oYX96PuqRhwpgQCpT92X4rkbDHrTTJrkL5yTpYHSHvYbt7tua+rF/C99t+P/MJkQUMEpjleLYCVw6pTxP+GIu+8uW09frJoaSxfGWIfHf551Vq1a/Bu1Q8rEvumPVvqDFeQ+B6S9nKGAodwN6OvUZB2MHLfLZ0A6Mq+Fygz3IzHj2pWaiSzsOntuBE/py9ZpVdWWZsv0D26ziE4p+KOF9zusEwaIt9wmVLrcCW2hBv4thT8KgX/cZ87QlfZMcQjwpcYtXeN9E2nbWsUduJJY6L3A6F1dj2EsStM3eI5TziFWONNVuIz5R4vpgRWVSZdRsfkgR/lErcRZkaIMaP4BqFnDNRXEhJ4wdsJ0DBZODyDzoZ2nfBvrmUOcOr8iTK71pTbT9lehRO0BnxJguf2CjQYiC7rUoXOdioQbusB+VvecPh0mYP9VvfmSu4RH8lNIqSfT9ONfQGR95sB4i+GPB5zqMB+paQbjyOvIh8hAFmTDBYZ2jQvEQmBrBGtSqwCxLDuTxcmtgrhoE0t20utEM0vKk/J6vwkLFtR4+d582tP8AEZ8LRm+1lAozxv5DYdF9u9X0fdE+NcT4US3LEyQPX6ummD75ucsWbZcO/eVvUc/Q0pZQ5lqQSgpdyIvfdRVOH6bSfiGHfGkoL9GEIVwafYzhK0eQoT1TOFrACgODz0SgvPt4el2AJaDJ6JAh0I6V2K1Ig0rVmI3InDJjcIbCMi1VkIFBT4C3Rwx33TK774MU9InKheQPGudm2WSnyggvGgxPmLzOGfbiuMH+L2ptvd4auFxdAXbk8gWRKvY8W5P8SHxMQs+LD3VTMNaNSVDgHqXQ0OBtjVEzMPu9WFKBwdAW6+1jIvbQV31vMh7IR/aRmcZCFCOcrwEYmmIw9QBoZucrgAAU7AB5LgtBfXAa1Z/77+BGH+mwDpm/kTI3lW1cxpi5MGEGRy5i1Xz20g3eefHAFbg6bmYmxLQOjqcBYWiaHLIPD8/WfemNDteO56p3oWNFDMxnxMhEmWTvSNgxAmw1nAzJdBpVn1u1aj7NVXt+nrHL76vAv15Sn6ZFURQHGUSGGfGeS5P0ilsCmDcp/z8C/C7L80L1bnZUaHG4Ba7FndQOw9luTxHbPbO5LeHIa7p5FGfDxXYWfyCa7YMus6TGa2XSpzIFmksNRQWRr0s1f1uBmxGX5ETyq+Dl9C4xMUb+sBcCcAeKOOoajpzReAPjCFSr0PsR+fHSr7NhX4qqRmsW0LTkLvUhoK+i1x+com9qwIDPv5SOJqy/YOKwUWeAGD7/mXbq3kCE9eIhyPOkg5+x2RMxOD5fr+hTdQEAAjP65KNFNeCqRlDgmPJYI67k9jrwZhG3JMz1IOnddYMRuhb5G4v7Z6vOo3dzqQJ/6wbvOgsBo5fnS0duJhu+SigUxyOiG9eIdYV9AGJWfFQ4Ya8RVNe9jWY1dw9vyOSDfDpMQVv2QiqGWkQx8YhBoA4ELVyYoLV8haORIBNfRL3zHmf6UvSZ6AI6aRe/a7EEZkCRXlvPKL27o00eue4rw3k1SuPZPNHMkIEGYGO/EGNDl5R0f9S/5CTngO5eOAhTmwQBqZ+ht1pu5AogeM6pwUng5Hlh/rmp1dQOqUo0EIA/nwEjIxPc5KuKA7eL1EKMxlT0vuOnLXHWcpFJqbh5gv0IRMMhitMMmn7wCiABRkREm+FaIAPWp/+ko2Vhf3G8h9G9LHfZ/brBQ+FNsSoY6IwY8ColldRSQsVZL8cEFBzUM4EJeTx1tTGLjXSc348Bu+u8p3FNdhuOOMxfmdnxHxfVVYKNhVvdflXWk6Qrm0dZ6FdM/8eLw30Smp6uIGBN/bJSvL5BmIEbyjrUypaLtlMiN7HkgwWc7rc22SG/IlTROoQjIz6gtSA41TNZ0jiJ/7Vc+7vEna8ZfKEnZqmp3QFrc6rQVF1SI6SVTcxaAcRMdrd1vE3HtFHtJ4idwGwCuaOoaDqai3aYan5TQr/SOdiy0go+WMhzJV1KcZUiWOmF8+CTONt1ksGuQXoApixPmtXakGGDYiXU+m5SHAD6ebsN8bDNLS+9x3Xep9VOqYLIfpaKio4zH5YHpcBqnXOsyT5Ab+pt9cGnwCEafavW9PGycnvRDCR36w35I+p6U0OAWix256ubIC4Td7w50kveHxoBETXdTZyB8QXYIrlADItuch8PxQ7jN5+QQ/8eupf6/QZ5elx7WjGJDQVm94uV1mQsLPBGCfP1znCHD2erZ5jhqpj3WxoyALoEu/MRfpUsJhQGCNxrRuVQrt5KEwIfm/swTYHh7rNQ7FDj2U2AObOIIXidv69w3oi2hHt/Ah7B4ZzkFhOKmCwJvwyjzmVq4kiNFVlpj7gaSg3kn+R+7gBE2couDxgRUE5KCPvKky/IynGaVvLli0b4mQWl1YV9kIZRoRoexvk8c5+YiRsGHLV30P+WMt7lEkYdZJUAQl7tHD+mKPCJTN/oP/7CMG7kqBRwYG5JT8b/EODUkkGj0rbujWFo7b9n+LT3oHVt6yoNXjlI3N9chPsFs6mn5xa76iAMmpDubQ00zMo+m7zxKi2ZUgENd+vWv1wBkIyRq3gs+Ztl/BpKfWFSkCmCPolPO6ZkIaJOIlL3yNAkFjmI50dkHDt4wTiP35IXRa2l0VFvLNKQirDwm6U+rqvB2iKjKztFNEQfnOIVxX5D9g1RSYzgv70yzVWcSQv+6GlXLc5fijly1NdKqgoI36vntBU4JmAt0tazFYSZXwtoJuAqXCLL9tjW3Pk/eNZiz9U9/dK9bc9VGiysjmcBouMSPHi5VlhJG6v1CRbvSrKC1BkJMyz7SkZ5Wd5baPjhtv5Odb5z8YcQLUZOD6SDQ062L9qvvnVT6J/6ADxt77nEelAq081EOcqE8wUsC11TR4WBbReocdPcFoc9URZE73IsXPl3A+HuLg7VYkAGDG8BLQsJ//PEhg1/ajN1319Ycq5g0NZLdIXWA+QK7f8njRmOhInRgAJ5AL25NOaEpD9PjVCfdnNfWDQ51uxxbTuj+u2YJsXH5ZACdqq9+lwz1ZNY7dFAtUDGVGgoPQ4ptcA61TieK+UhNvtEvcb7auYEJXMzlCa90NTmN4MWvz7rtPNLOiWgKLlquL2/XshfGds9VRnzf0f4mZKDNP4upDlXh/14u00fKutGkjpZH/ApPPxL1oa+L58jX3SxiEWo0c8O3c0fPK1Da+Oyv3i9ry7we4hEELlScH1LNwhEPNZ8O7Nv6YXIDBxLhAUg/E4t6sziAITIveiFJ3YcA4Q8suvrQgejW0GgsPoG+kl0NzREpOPxlhbbmiqeajplhtYrgbfW80IWoXyu6aCsNTmgbq3y0pNACQHHO7NentJRqobSgwZ2VIR5Mdqz7tKibL+86QrU0VPceV+lGib3k9PKBYz0Y17aRrMtDC1OWY1fN5vLW30eVNTGumY3a4t3El6tFRJGBO70O+JFqZkEahxXK678bl9e51NEt64TUDb/Q5bCU9oSq7/hAK6S+/G+GhGt3n1LP9twhHPRhbDKIoPETD1reQrYQ5AhQBZBFoE6Eduyy6hepCq0EmweZFB42sXU7TrA/43pNHiDQStKMzXCeFH70Z9khiw57WI45g1MYQKVVrX5Tf1GH1amkojkR7f0UXSMCBanqsIvaTldCQugUX1zUgZvu4RHXMLdzOAy/RL7wm63fmoT0OCCy1fAApVVZbmXy1pH+FoABaVzCJZ3yq3dALe2NAurekEMyiLm9NJnAh3A4Awv66Q3rqks8DSiCkiWAEH+WLDSULa4p0qvAUMoudhdqAf5EUXtuhndHpEOL5F1kXbJw26hx2ycuKT7MvuiBLUNY/LFVvVYb2uZ7KcHbmnZjSISXa7c5qyogTtZBxhU6lvjdCbFFcMY8v2NiHSiSAMlSUwAjjM/16sVosg9jZOJX+HvlJ31gFx3kPDX3hjEhJ4MkFcM4eVT/VFOv9qnFSztZHAj6My1X6H6BWkkDHscGpp7L2iOXdUB/cTW8Zfe/XK5ZqdQ4yhEQmdPZep6QznOeMOSLhjDwy9yji6T3zU9xSNC796GdtbnnCtehuh98Tph4PJuMCLKxyb+w5M04scaQiwXgA1mU5KzG11ZPx+EiAZ74DCmGfQboWY64CoW3NqfQ1kt+pVvkMNK1qc7l8tnNi6nJcWqUqwdd798O8SXqQgjO9mJKpUk4BVOFEnhGOZJsHRhj6JQcO+6jIgTAWrkCeQOb/SyXT3D4T6GGukDGyCo/vavN+L8DWNZ7ukaeFLVU6uhdD8k6FRTRwxHgiY2MJ1Dg/jvQKBAuvrAryVjKcaT9FecCk0dEmEIYvQZkMetHEhhp7ty9ofcmOMYuTukNHBMJchu0bTz9XSKCLOTWU8AAAIPPppfeHeDMDpDDbTC2u0YPZIAAhCXMxvebgaDaWKe77f/jVfVPutQAQZHAN+jEm2AQtFeWHrwPX5Uw8AYHgZm4XtMJUpoVrD/CzVXald3uzNrbDIg2RhmYxQY33lvpw3cYVnRCQUU+LLiNOj51BrvhsjoQfN5XN+UCXK6/nnbL9G8Ug9tGi6SzZMzK4FdYAf0dOSgHoWzzmkGFJlah5N4vUbXJf/YYQzKcjqYYB5Ak8vNL+j2624yPFTwjhtAOcG2QxclRt9kxjS59d6FsVDmx0yhd4HF/guw/F95dlta9b5CLhYU26yrrsv5zix2ht4A4y/bYxb8I6evckRtEZGtiHL2q8MLguQzdHgkn7h50CleXK4kTzV3FYNSec6ZaUkBcgzrsG6CrGtO/rT0QWvrtqgY9barnwgO3/s0vZJSxnt+HSjXpX0Nvv7s3n1pz1gljztYHnnShxUSDCe91RkHVO92yrv/JgwSWYYNbW/bY41+o7ifp/cCUIELO8upVBDNMjZTj1tculh0oweBzRq1ckO15Y1INfV8M2jFtFig//k3/UfsqOu8zABIkmG8WKdLhUpdabAh0gCT94NVO1vfgcASKW52g1ja9s2RrPzNrNtieN/Z+iYjx8wxf/b/qHT584UD6s1uE4SHNZ1BlB5vSK1RpG6Y7Oq7+QQ6OaSCiJEhCuOHHL9BnSQcFVs4Ckga5GjovRjMj18S0HoZecVwuVXP5ffwdoWokTLYrG3sRettTgYdSM9KaR4/h5QYx8TpFUJWV9lv/5PzGwpsdtJtXQ/n6PoZLHSajdlPHblQfdUqMFJ/OvOMmU7ZmuaVAd85vCIAsZ4MNB4sIuwLnyrpGU2vqfZAiFTecm+BmyVopqFBDLO7q2rHF3zR0OiYmQp+IiD2Xa6Gbekdh1xBdqDOgl+bMimRPByjXmbgu2vdClWcc7VX/+gTOJ9d+q1f6VeaVllP0Jwr4Zh1WINTA9xD4nlvZW7W53CVAoCWUzmTYfrJUrS/tzkVH4J5pe7B+yQUXBD6AP5q3TdYBuHFuz/De6mKIM+TAS9b05Upe6AKmQEqUV0H4WdDL7V5xfHX31TuobrVugrOT5tIUIL76cXmGEPlQYTSEc1u16/j08v8HvxtK5NNdxLaBqC4jmP9GKrl/lkl9cEXcPnaBM+ytV0N+GRa4xJuRRdiBwK9m4oNs9VSi3DVVPQBoLpYfqg0QN0/Hznw+7RxIbExfsM1JYpImpKMg7Fdzqfy/EY3T7Vuil8dzX2Umv/Wj1EzRUTDOxbyMlsaiVQge9mloEWI5y2/eGIZFkV88J3jEQ720nhVrWCnbltZq2GecTsbPv8ofomGqwVRXbUbpnZJcq780+zKALFeFZzzfJWrXitaWlpzKR9Z71CvV+jujpcuhL0wT+PebmKd3NgeJM7PCCCYfbcANOj4c6+6zIJxE2jM3NoEwPngpQQCkb6W0xctBIHtjztnMr6RkL9ET92bdTMKYF02IV0gsBNRrwH0GkcOw7zDTXvzZrCIsxQX8ZOBg80SeyeWue3l1EmmhjiWGcnN0ww2oi/O6esq4gAHlP1WhsxXES6Lg0sfudLd7H8thJsDvkFr1PCnANGmYk6Igl+ITHkVOXjUYja0oO/FSEETTrfGE8TsA+iA4v2pSs9iEFVdWQ+n6JY+FFanIT1MokHyFx3QsrKTTAy01JLjrzoIThXLoP87ugYq+Eh9+ErvUvnX+KU4hiXqtEF6VPPlJqlSAploagS2R3QgY3ZNWmV/S97B3t6j6cwUfCZIjOtnSayMeGgtSLEx7t5hpr7FmUa4k7B8Ye+w1zgs5AnrGmmz67TM55cd9aMyu4pSrBYODs72GdPyoFu5B0WxoCGZzGQJh7AyKOuYd4/Yjvslihkvwzi63z+Gp3OCvBYnNJmR7rguWAqloLmXIPYdAg3ywcIW6+C50HyI6nPycz1wg6QpCewAlH0Y7QmtsyW+yYetpJx+3AuybR33gCRCyTkjLP3oKUvjlL5gx4+2uBAexIczL3bFBoTKElig+uGq+j4D6rbIWl3cx4Hjt/CtK7MyQxmIqrgTUePUkkHhoo6Lvx+wvkaatEOeVNyrb3LVE7V4rqg/AiQd6HukQlAf+ij4FHZyuF4a4meCXz7SEBkd6y8xNiFAlRhKVUmNIqI7CvZ8cc8Zqg5zVWObwLfpsASkmROx6BYbfpQogEOefBI4j6bkEDUVPa9ODRBQvIqt8QMQm3U/OTRNCHdygQUfOV28/4gFEbBmWMLEYltfLwkfOmi4iXI8A68kPn2Svzvxv8yGutzbJuyv8b3S2RVcCDxSvkLQscACxf1LCWGR0NDDz+k4Ouxkf/dM6zJkpQl4cN9hZqLbnAjgHr7BDiCHTqjpRm3be9yBPzXc9TtH3xywR7LkB7V7AjAkOYBQkf9LJg+nLpEPHFmkBMCqLTuRVHsyaqpX0mUsGRiiY65f0BIkhyjFtugo28qA3MbXTfkp0vVHqmvMRnWReMJ1Kx3ibXhdS/LI97iAEnBdWlnO/2+HysK2CzjVVg20WSq73u9iBNdlx2wEXl7lVQFEposQJIonKGUhbCi0ondPIgXuh6Ns+GcOT4W/e2WRLrRF6Zmb00h98/pm+YRegZW9Z8taD+ms8fXVSU7oRI3I2cez2JltE/4kHFsJvhqs2f3k5lmRESqfEiwMmADhuZqeM6M+F5ICJJHv7kUtvxywyPCAvi+nzoOksaOFVfZpM+G/Fg+Yte0HAV/jxBL+VaGOfAx1P415MU3bGlvXGnloetmkh1oqbYcm+enDyCGDVnA/tT9M58yyBLJ8u9VYjI6axcfKNQ9ji1VkV808mGGbEs5MvTufylcZrrONF/TdEGEeT/HxXJ0rsCanSKcIJgCOjI91wKA4Y6qFTAchvCSYaRgbkVVSuUBOU5sqTMHSExtUtqV+33ePZc+LflF4ewz/k4cib+VWxx20HF0VatPTxsWTZOXcQ2v2KwfzvNm7i13r0hTxS73qgb6c5SW64webYRmr2Q91BKKpmJxWE16CDY94eWMSrABrn4GqLymfgpr/wpwN8+bQWkYcOnW28U2na8dOgn3eqRVy/0GpPFoLmi2JcWcw9NyeXbeqOGomZHzTwCytZqgd2bDNpudfNUJJhfBHl3lFTUm7PnVxiV9gDbPkxzakHY0VWnoF5iQk6vVRgHbxlUAvnoNHNQStDCYplWOuC237+ISY4vCEq5zunIF2XUTHjS4MI87+P1ihql8/Do6bsZsfmzKnfWL7nIuDafs6gdGBc1aVfDmLQ2eJzkCWILxejqRHNIpZo4s956pwL+GIzViA0vHQ42AiEbBaLtv6luF/NuRyn7jIDfYUmN1f8IkikyEu9P8snLL6F1obCYQRDyH98rDAkbWnfws2IBFBvQeeWwswcps+v6vzTSJ9J1ALaRT1eqL3dM8yPPQw/pZcc8qTaP5mm3CcjoBb3Bo0P1AL7X0P2ZjKYA15gxj8x3IpqPW+6NL/FBylazN5/0kifScEmN/z810CPLM3pnk/z1YXlrk5tujM/xgKtsdXj1yOY4gSVdSX3EEIY6qKpoWLyeb8zqFjKugABbMWWxUgUeK+5Hw5BHd3ca+o6UwwQhkXsK1Nc2hz8fsVb/35hSBAAB6BN1NKXV5UKO0PgGe6BpRjhFqE6XDezsZ8gb+i24bGU9nlWsq4AYCr6v1CnjYt/Ies7Ss7qa9zXVJqwh+vl2E95uMdZX2FVJTF23t/ecOsP92WFpMWzX1pnKlW2z1RPODPIjAfSIvkRe7PLg6zLp/tT3F8MygFF8olTHL/qpybJgOI63DsIAitFNo7qeRTfIjwyKMXetghh/s3DLEBWO8O0BQNDLuJZv3ftzDju0Oh77GirFBBk4BvL/WFnY3DQ/RQ8ZPdqJdIcTBVFBVmG2eEpA7gtyk1YVjmkv8Bxu2+neBP4VfNB/31g7XiuBn9jI73iRBWX3hRmS58690nGeMivWQ/lUlq7KYgeQoLzxbgEEOEuS9wwYleVwyccQuMKzFmjtfUXSv2j4UrUOlAHtCUAL+9yqjyWFPQYKVFuXoFclBl7JDtMP677NTkv4JC84XZMzmi8td2M0nlmrHmKtIYXy4UswjDLzuewCDAY4fpLvgs4RM8Si7H4vIUK+SHeqeZfhxGvGuDwpPUT5OE1xHk38AwSxSGb8gzHUG+zvTh7X88uzLNMxxytbrBTjH0abhOT9t9VbwwRpXug6B+7KU+6s3eR2LdFJBYe0HcQYfyMuqeNOufjUfkbbHE2FPH68hA69/CZtP79q8psB9LdfXQyhyUVyTkV+aEiDoiEOlzxpwEE3PpCHpZrGChQIbbQmhqqdEja8oSDPzTYh//pxqSe35U3BrLyEN0BwCk3SbU1tCc4R2UURkYN3wjsHjP2I2bjJPPxIb0b/slN93KIRuyvdaz59Dazni9RSBvaPvFg5QK6zL8SbuZ8MXRyJcYM91oJDVFAsXDTos4jZncaEF3qSvYpLPaS0lQd4/B/bQB9ZtVW5rbvFXyuTyafUiWJsJc6hz+pj7t7AVZ5voaxX5Fu6femDesF5j5Li7sJ2JPa2qJQ4O1KHHoWcDqjep5giFLjDLSscow5BFwYOI4vlPzHtG7R7yd8zIgx3ypStGJayBUGJmPWuy7Mtfzy0uKAiL3ZKijbCboBXWxKpS6TmJCyl8M5rRpkAFRnQ5v8gPfO9ZbKymn2rd5u8gAdAck2oQ22N6gOudnqey+PzzZ/sM5d2TxQUaEyaxhAPE0BNn8FfqZp6J2zb1iywSn7gGy4HC9oEg9CrKZUgtoS1tmYA8VKmNQTm5BcQ3BDn881M+hzVvsZHtV7kAz8DGAuTiO0UGTgRKI6QXoEc1EPCAgfalv7r1t81Gut7CLKPvsbujYIFGtpLqZXsiMAUiWasLiA4K4bSYIQXMhFkegl+2K+AMnzqZgTB4PeaAFqLjQLOAB8x5ibHb7ZK1/XI2s5m/KWt5Vfq964ngQ2aibIJq/nGrLUhOLjOLBVBR/FTBB6KNiM3lNhTj6Wj7tU3TVIehGSZe94bJU6txIhBiTa3ZnGoV5x5Psi5wn5asg7nYd7j1IO53VRzeaY0LIvk0/iKBXClRmDlpffegZ/3K6E8laAOwwPAwpgLSzbyE3Hpg56RzkqpSICaVwmt4vR0f5ejV7t2xKt2Dc+fT/l3zuE1+lKpZwaCPR4AAASxdSjLTQkVAACMc7RAgACNALaUJ4cqJsAAD8UmAYugAMaygAAADcRqDQtAAGNZQDowAB04lAAAAnAJgh84AA/OrAlFgATgEwAAAGNZQF77gAKOGcGEoACwhnAAAA6cSg0LQABjWUA6MAAdOJQAAAJwCYIfOAAPzqwJRYAE4BMAAAAA=";var Ae=dn.smoothstep,$r=dn.lerp,Os=i=>i<=0||i>=1?0:Math.sin(i*Math.PI);function Hd(i,t=0){["#D9A675","#B67F50","#E6BC8C","#B67F50","#D9A675"].forEach((e,n)=>i.add(R.box(13-(n?.08:0),.17,8.4-(n?.08:0),.05),e,[0,t-.085-n*.17,0]));for(let e of[-5.6,5.6])for(let n of[-3.4,3.4])i.add(R.cyl(.3,.16,2.6,14),"#925D45",[e,t-2.1,n]);i.add(R.box(5,.9,6.6),"#C08A5A",[2.6,t-1.3,0]).add(R.box(4.6,.6,.12),"#D9A675",[2.6,t-1.3,3.36]).add(R.ball(.13),"#C94B36",[2.6,t-1.3,3.5])}var Vd=[[0,2.6,.8],[.95,3.7,.62],[1.75,2,.8],[2.6,3.1,.7],[3.4,1.6,.85],[-1,1.7,.9]];function kd(i,t,e){Vd.forEach(([n,s,r],a)=>{i.add(R.box(r,s,.5,.05),["#C9B28E","#EACDA5","#B9977A"][a%3],[t+n,s/2,e-a%2*.35]),a===1&&i.add(R.cyl(.02,.06,1,8),"#B9977A",[t+n,s+.5,e-.35])})}function Wx(i,t,e){Vd.forEach(([n,s,r],a)=>{for(let o=.35;o<s-.2;o+=.36)for(let l of[-.22,0,.22])le()>.35&&i.add(R.box(.1,.16,.02,.005),"#FFC56A",[t+n+l*r/.7,o,e-a%2*.35+.255])})}function Wd(i,t,e,n="#E5A13C"){let s=new ve;s.position.set(...t),s.rotation.set(...e),s.updateMatrix();let r=(a,o,l)=>{a.rotateZ(Math.PI/2),a.translate(l,0,0),a.applyMatrix4(s.matrix),i.add(a,o)};r(R.cyl(.13,.13,2.6,6),n,0),r(R.cyl(.13,.13,.25,12),"#D98C86",-1.42),r(R.cyl(.13,.03,.36,6),"#F0D2A8",1.48),r(R.cyl(.03,.001,.1,6),"#2B2B2B",1.71)}function Xd(i,t,e){i.add(R.cyl(.62,.7,.16,32),"#C94B36",[t,.08,e]).add(R.cyl(.06,.06,2.5,10),"#6D4938",[t+.35,1.3,e],[0,0,-.3]).add(R.ball(.13),"#E5A13C",[t+.72,2.5,e]).add(R.cyl(.06,.06,1.9,10),"#6D4938",[t+.02,2.98,e],[0,0,.98]).add(R.cyl(.18,.72,.8,32),"#C94B36",[t-.92,3.3,e],[0,0,-.35])}function qd(i){i.add(R.box(3.4,1.35,2,.16),"#FFF0D2",[0,.75,0]).add(R.box(3.1,.22,1.6,.08),"#C94B36",[0,1.5,-.1]).add(R.box(2.3,.24,.2,.04),"#3A2B28",[0,.42,.95]).add(R.cyl(.13,.13,.1,20),"#C94B36",[1.25,1.02,1],[Math.PI/2,0,0]).add(R.cyl(.09,.09,.1,20),"#E5A13C",[.92,1.02,1],[Math.PI/2,0,0]);for(let t of[-1.3,1.3])i.add(R.box(.2,.16,1.6,.04),"#6D4938",[t,.06,0])}function Yd(){let i=new ve;i.add(he(n=>{Hd(n),kd(n,-4.6,-3.1),Xd(n,5,-1.6),n.add(R.cyl(.55,.5,1.1,24),"#237B79",[3.3,.55,-2.7]),[[3.2,-2.8,.12,"#E5A13C"],[3.45,-2.6,-.15,"#C94B36"],[3.3,-2.5,.05,"#386CA3"]].forEach(([s,r,a,o])=>n.add(R.cyl(.08,.08,1.7,6),o,[s,1.35,r],[a,0,a*1.4]).add(R.cone(.08,.2,6),"#F0D2A8",[s-a*1.2,2.28,r+a*.9],[a,0,a*1.4])),Wd(n,[3.4,.14,1.9],[0,.5,0]),n.add(R.box(1.5,.16,2,.04),"#386CA3",[-4.4,.09,1.5],[0,.3,0]).add(R.box(1.4,.1,1.9,.02),"#FFF0D2",[-4.4,.2,1.5],[0,.3,0]).add(R.box(1.5,.05,2,.02),"#386CA3",[-4.4,.27,1.5],[0,.3,0])}));let t=he(qd);t.position.z=-1.1,i.add(t);let e=he(n=>{n.add(R.cyl(.62,.62,2,32),"#F5E5C4",[0,0,0],[0,0,Math.PI/2]).add(R.cyl(.2,.2,2.5,16),"#925D45",[0,0,0],[0,0,Math.PI/2]).add(R.box(2.02,.08,.3,.02),"#D9BF92",[0,.6,0])});return e.position.set(0,2.1,-1.4),i.add(e),{group:i,update(n,s,r){e.rotation.x=r*.004+s*.15,t.position.y=Math.abs(Math.sin(r*.02))*.025}}}function Zd(){let i=new ve;i.add(he(r=>{Hd(r),kd(r,-4.9,-3.1),Xd(r,4.2,-.6),r.add(R.box(1.9,.3,2.4,.05),"#C94B36",[-4.4,.15,1.2],[0,-.25,0]).add(R.box(.08,.32,2.42,.02),"#FFC56A",[-3.8,.16,1.05],[0,-.25,0]),Wd(r,[2.6,.14,2.5],[0,2.6,0]);for(let a=0;a<9;a++)r.add(R.torus(.09,.025,4),"#E6BC8C",[1.2+le()*1.3,.04,2.9+le()*.7],[Math.PI/2,0,le()*6])}));let t=he(qd);t.position.set(-1.4,0,-2.4),t.scale.setScalar(.8),i.add(t);let e=he(r=>Wx(r,-4.9,-3.1),Us);i.add(e);let n=he(r=>r.add(R.ball(.36),"#FFD18A"),Us);n.position.set(3.16,3.02,-.6),i.add(n);let s=new Rs("#FFC57A",0,17,1.6);return s.position.set(2.7,2.6,.3),{group:i,lamp:s,update(r,a,o,l){let c=Ae(l,.55,.8);s.intensity=c*60,n.visible=c>.02,n.scale.setScalar(.6+.4*c),e.visible=l>.1}}}var Jd="\u0645\u062F\u0631\u0633\u0629\u0643\u062A\u0627\u0628\u0642\u0646\u0647\u0648\u064A".split(""),Xx;function qx(){return Xx??=Oi(1024,1024,(i,t)=>{i.textAlign="center",i.textBaseline="middle",i.font='700 122px "El Messiri"',Jd.forEach((e,n)=>["#4A2F1B","#FFF6E2"].forEach((s,r)=>{i.fillStyle=s;let a=n+r*14,o=(a%6+.5)*t/6,l=(Math.floor(a/6)+.5)*t/6,c=i.measureText(e);i.fillText(e,o,l+(c.actualBoundingBoxAscent-c.actualBoundingBoxDescent)/2)}))})}function Yx(i,t,e){e*=1.32;let n=Jd.indexOf(i)+(t?14:0),s=new ei(e,e),r=s.attributes.uv;for(let a=0;a<4;a++)r.setXY(a,(n%6+r.getX(a))/6,1-(Math.floor(n/6)+1-r.getY(a))/6);return s.rotateX(-Math.PI/2)}function $d(){let i=new ve,t=1.32,e=-2.2,n=new un({map:qx(),transparent:!0,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2}),s=(u,g,v,m,f=[0,0,0])=>{let x=new Ee(Yx(u,g,v),n);return x.position.set(...m),x.rotation.set(...f),x.receiveShadow=!0,x},r=(u,g)=>[e+(2-g)*t,.2,-2.6+u*t];i.add(he(u=>{u.add(R.box(13.4,.5,11.6,.1),"#237B79",[0,-.27,0]).add(R.box(12,.6,10.2,.1),"#1B605F",[0,-.8,0]).add(R.box(9.6,.7,8,.1),"#925D45",[0,-1.42,0]).add(R.box(6.6,.8,5.4,.1),"#7A4B36",[0,-2.12,0]).add(R.box(3.4,.9,2.8,.1),"#63392A",[0,-2.9,0]),u.add(R.box(7.3,.16,6.3,.06),"#C98F57",[e,.06,-.62]).add(R.box(6.9,.1,5.9,.04),"#8B5A3A",[e,.11,-.62]);let g=[["#57A05A","#8B7661","#8B7661","#8B7661","#57A05A"],["#E5A13C","#E5A13C","#8B7661","#57A05A","#57A05A"]];for(let v=0;v<4;v++)for(let m=0;m<5;m++){let[f,,x]=r(v,m);v<2?u.add(R.box(1.18,.34,1.18,.1),g[v][m],[f,.3,x]):u.add(R.box(1.14,.06,1.14,.02),"#6F452C",[f,.15,x])}u.add(R.box(5,.3,.7),"#925D45",[-2.6,.15,4.35]).add(R.box(5,.7,.16),"#925D45",[-2.6,.4,4.08],[-.25,0,0]),[[1.15,4.3,.2,3],[5.3,4.5,-.3,1],[4.6,-3.9,.5,4]].forEach(([v,m,f,x])=>{for(let S=0;S<x;S++)u.add(R.box(1.05,.32,1.05,.1),S%2?"#F1DDB4":"#FAEBCB",[v+le()*.1,.16+S*.33,m],[0,f+le()*.3,0])});for(let v=0;v<5;v++)u.add(R.cyl(.12,.12,.5,14),"#E5A13C",[1.85,.4,-3.1+v*.7]).add(R.ball(.17),"#E5A13C",[1.85,.7,-3.1+v*.7]);u.add(R.box(2.6,.3,1.6,.08),"#925D45",[-4.7,.15,-4.6])})),[["\u0645","\u062F","\u0631","\u0633","\u0629"],["\u0643","\u062A","\u0627","\u0628","\u0629"]].forEach((u,g)=>u.forEach((v,m)=>{let[f,,x]=r(g,m);i.add(s(v,!0,1.1,[f,.49,x]))})),["\u0646","\u0642","\u0648","\u064A"].forEach((u,g)=>{let v=[-4.2+g*1.12,.72,4.35],m=he(f=>f.add(R.box(.98,.28,.98,.09),"#FAEBCB"));m.position.set(...v),m.rotation.x=1,m.add(s(u,!1,.92,[0,.15,0])),i.add(m)}),i.add(s("\u0643",!1,.98,[1.2,1,4.3],[0,.35,0]),s("\u0647",!1,.98,[4.65,1.33,-3.9],[0,.65,0]));let a=["\u0645","\u0643","\u062A","\u0628","\u0629"].map((u,g)=>{let[v,m,f]=r(2,g),x=new ve;return x.position.set(v,.32,f),x.add(he(S=>S.add(R.box(1.18,.17,1.18,.07),"#FAEBCB",[0,.085,0]).add(R.box(1.18,.17,1.18,.07),"#57A05A",[0,-.085,0])),s(u,!0,1.1,[0,-.18,0],[Math.PI,0,0])),i.add(x),x}),o=new Cr,l=[Bd,Ud,Od].map(u=>{let g=o.load(u);return g.colorSpace=ze,g.anisotropy=8,g}),c=new ve,h=new Ee(new ei(2.36,4.2),new bn({map:l[0],toneMapped:!1}));h.position.z=.125,c.add(he(u=>u.add(R.box(2.6,4.5,.22,.1),"#3A2B28")),h),c.position.set(-4.7,2.4,-4.5),c.rotation.set(-.22,.12,0),i.add(c);let p=he(u=>u.add(R.cyl(.2,.34,1.1,20),"#C94B36",[0,1.2,0]).add(R.ball(.36),"#C94B36",[0,1.85,0]).add(R.box(1.5,.5,1.5,.1),"#925D45",[0,.42,0]).add(R.box(1.36,.18,1.36,.03),"#3A2B28",[0,.1,0]));i.add(p);let d=0;return{group:i,stamp:p,textures:l,update(u){a.forEach((f,x)=>{let S=Ae(u,.12+x*.09,.27+x*.09);f.rotation.x=S*Math.PI,f.position.y=.32+Os(S)*.75});let g=u<.33?0:u<.7?1:2;g!==d&&(h.material.map=l[d=g]);let v=Ae(u,.66,.78),m=Ae(u,.82,.95);p.position.set(3.3,2.6-v*2.52+m*1.9,.4),p.rotation.z=(1-v)*-.2+m*.12}}}function Zx(i,t,e,n,s,r=0){i.add(R.cyl(.1,.2,1.7,8),"#6B4630",[t,e+.8*s,n],[0,0,r],s);let a=5;for(let o=0;o<a;o++)i.add(R.cone(1.25-o*.22,1.35,8),["#254D40","#2F5E48","#3A6B4B"][o%3],[t-r*(1.4+o*.72)*s,e+(1.55+o*.72)*s,n],[0,o*.5+t,r],s)}function Jx(){let i=new ve,t="#2D4A4C",e="#1B2E31",n="#8A8378",s="#80A653",r=(g,v)=>{let m=he(v);return m.position.set(...g),m},a=r([0,.92,0],g=>g.add(R.box(.52,.62,.36,.14),t,[0,.3,0]).add(R.box(.36,.3,.06,.05),e,[0,.36,.18]).add(R.box(.3,.4,.16,.06),"#B9B199",[0,.32,-.23]).add(R.ball(.15),e,[0,-.02,0],[0,0,0],[1.4,.8,1]).add(R.cyl(.085,.1,.16,14),n,[0,.68,0]).add(R.box(.1,.05,.02,.01),"#D46A35",[.13,.5,.22]).add(R.ico(.15,1),s,[-.24,.6,0],[0,0,0],[1.2,.5,1.2]).add(R.ico(.1,1),s,[.2,.61,-.1],[0,0,0],[1.2,.5,1.2]).add(R.ico(.08,1),"#96BA62",[-.16,.1,.17],[0,0,0],[1,1,.4])),o=r([0,.8,0],g=>g.add(R.box(.44,.34,.38,.13),t,[0,.15,0]).add(R.box(.36,.16,.06,.03),"#0E1517",[0,.16,.18]).add(R.cyl(.015,.02,.3,6),n,[.15,.43,-.05],[0,0,-.18]).add(R.cyl(.012,.015,.18,6),n,[.26,.6,-.05],[0,0,-.9]).add(R.ico(.13,1),s,[-.09,.33,-.03],[0,0,0],[1.3,.45,1.2]));o.add(he(g=>g.add(R.ball(.032,12),"#FFB347",[-.085,.165,.212]).add(R.ball(.032,12),"#FFB347",[.085,.165,.212]),Us)),a.add(o);let l=(g,v)=>r([g*.33,.5,0],m=>m.add(R.ball(.1),n).add(R.box(.13,.32,.14,.05),t,[0,-.2,0]).add(R.ball(.065),n,[0,-.38,0]).add(R.box(.12,.3,.13,.05),v,[0,-.55,.02]).add(R.box(.1,.12,.1,.04),e,[0,-.75,.03])),c=g=>r([g*.13,.88,0],v=>v.add(R.ball(.09),n).add(R.box(.15,.36,.17,.06),t,[0,-.22,0]).add(R.ball(.07),n,[0,-.42,0]).add(R.box(.15,.36,.17,.06),e,[0,-.62,0]).add(R.box(.18,.12,.32,.05),t,[0,-.82,.05])),h=l(-1,t),p=l(1,"#8F9696"),d=c(-1),u=c(1);return a.add(h,p),i.add(a,d,u),{group:i,body:a,head:o,aL:h,aR:p,lL:d,lR:u}}function Kd(){let i=new ve;i.add(he(l=>{["#80A653","#6B9148","#A07B52","#8C6845","#A07B52","#7A5A3D","#8C6845","#6A4C35","#7A5A3D","#5C412E"].forEach((h,p)=>l.add(R.slab(Jr(7.6-(p?.15:0)-Math.pow(p/9,1.5)*5.6,1,p*.16),.42),h,[-p*.16,-.42-p*.42,-p*.12])),["#6B9148","#80A653","#6B9148","#8FB45E"].forEach((h,p)=>l.add(R.slab(Jr(3.7-p*.75,1,2+p*.3),.42),h,[-3.1-p*.15,p*.42,-3-p*.1])),[[-5.6,0,1.2,1.1],[-4.7,.42,-.6,1.35],[-3.4,1.68,-3.5,1.5],[-5.2,.84,-3.2,1.2],[-2.1,.84,-4.6,1.3],[-.9,0,-5.4,1.15],[3.6,0,-4.7,1.45],[5.2,0,-2.6,1.25],[5.9,0,.2,1],[4.4,0,-.9,.8],[-1.6,.42,-1.5,.85],[4.9,0,3,.7]].forEach(([h,p,d,u],g)=>Zx(l,h,p,d,u,(g%3-1)*.03)),[[-3.4,.3,2.6,.9],[4,.2,1.5,.65],[-2.4,.2,4.3,.5],[3.1,.15,-2.6,.55],[-6.2,.2,2.8,.5]].forEach(([h,p,d,u])=>l.add(R.ico(1,1),"#8E8B7C",[h,p,d],[h,d,0],[u,u*.75,u*.9]).add(R.ico(1,1),"#96BA62",[h-.05,p+u*.42,d],[d,h,0],[u*.72,u*.36,u*.68])),l.add(R.cyl(.32,.36,2.9,10),"#6B4630",[3.4,.3,4.2],[0,.7,Math.PI/2]).add(R.cyl(.25,.25,2.94,10),"#D9B384",[3.4,.3,4.2],[0,.7,Math.PI/2]).add(R.ico(.5,1),"#80A653",[3.2,.6,4.1],[0,.7,0],[1.5,.3,.6]);for(let h=0;h<46;h++){let p=le()*6.28,d=2+le()*4.6,u=Math.cos(p)*d,g=Math.sin(p)*d;Math.abs(u-1.3)>1.3&&!(u<0&&g<-.6)&&l.add(R.cone(.06+le()*.05,.35+le()*.35,4),le()>.5?"#A9C46C":"#5E8547",[u,.15,g],[le()*.4-.2,le()*3,le()*.4-.2])}for(let h=0;h<12;h++){let p=-3+le()*2.6,d=1.4+le()*3.6;l.add(R.cyl(.012,.012,.3,4),"#5E8547",[p,.15,d]).add(R.ico(.07,0),h%3?"#FAEBCB":"#E5A13C",[p,.32,d])}for(let h=0;h<7;h++)for(let p=0;p<11;p++){let d=p/11*6.28+h%2*.28;h>4&&Math.sin(d+1)>.1*(7-h)||h<3&&Math.abs(d-1.4)<.35||l.add(R.box(.62,.48,.4,.07),["#A39C88","#8E8775","#B3AB95"][(p*7+h*3)%3],[1.2+Math.cos(d)*1.05,.25+h*.49,-5+Math.sin(d)*1.05],[0,-d+Math.PI/2,0])}l.add(R.ico(.5,1),"#80A653",[.5,3.2,-4.5],[0,0,0],[1,.4,.8])}));let t=new Ee(new As(Jr(.95,1.6,1),20).rotateX(-Math.PI/2),new un({color:"#8FC3C6",roughness:.12,metalness:.3}));t.position.set(-1.7,.015,3.4),t.receiveShadow=!0,i.add(t);let e=Jx();e.group.scale.setScalar(1.25),i.add(e.group);let n=70,s=new Float32Array(n*3),r=Array.from({length:n},()=>[le()*13-6.5,.4+le()*4.5,le()*12-5,le()*6]),a=new be;a.setAttribute("position",new Oe(s,3));let o=new ur(a,new xs({color:"#FFF6D2",size:.06,transparent:!0,opacity:.8,depthWrite:!1}));return o.frustumCulled=!1,i.add(o),{group:i,update(l,c){let h=Ae(l,.15,.35),p=Ae(l,.42,.72),d=Math.sin(p*Math.PI),u=Ae(l,.82,.98);e.group.position.set(-.55+p*1,.02,1.7+p*.25),e.group.rotation.y=.5+h*.55-u*.5,e.head.rotation.set(h*.42-u*.4,.25-h*.1-u*.2+Math.sin(c*.6)*.06,d*.1),e.lR.rotation.x=-d*.75,e.lL.rotation.x=d*.3,e.aL.rotation.x=-d*.45+Math.sin(c*.9)*.03,e.aR.rotation.x=d*.5-Math.sin(c*.9)*.03,e.aL.rotation.z=-.08-d*.15,e.aR.rotation.z=.08+d*.15,e.body.position.y=.92+Math.sin(c*1.4)*.006-d*.03,e.body.rotation.x=d*.1;for(let g=0;g<n;g++){let v=r[g];s[g*3]=v[0]+Math.sin(c*.3+v[3])*.5,s[g*3+1]=v[1]+Math.sin(c*.5+v[3]*2)*.3,s[g*3+2]=v[2]+Math.cos(c*.25+v[3])*.5}a.attributes.position.needsUpdate=!0}}}function Qd(){let i=new ve;i.add(he(f=>{f.add(R.cyl(7.4,7.4,.3,64),"#8FC9BF",[0,-.15,0]).add(R.cyl(6.6,6.2,.5,64),"#386CA3",[0,-1.35,0]).add(R.cyl(5.6,1.2,2.2,32),"#D94B39",[0,-2.7,0]).add(R.ball(.9),"#F4BB42",[0,-4,0]);for(let x=0;x<32;x++){let S=x/32*6.283;f.add(R.box(1.42,.85,.3,.06),x%2?"#D94B39":"#FFF0D2",[Math.cos(S)*7.1,-.7,Math.sin(S)*7.1],[0,-S+Math.PI/2,0]).add(R.ball(.13,10),"#F4BB42",[Math.cos(S)*7.28,-.18,Math.sin(S)*7.28])}f.add(R.box(2.8,5.6,2,.1),"#E9A0A6",[-3.9,2.8,-3.9]).add(R.box(3.1,.3,2.3,.08),"#D94B39",[-3.9,5.7,-3.9]);for(let x=0;x<4;x++)for(let S of[-.7,.7])f.add(R.box(.86,.9,.12,.05),"#FFF0D2",[-3.9+S,.95+x*1.3,-2.88]).add(R.box(.64,.68,.08,.03),"#5B9BC4",[-3.9+S,.95+x*1.3,-2.82]).add(R.box(1,.12,.4,.03),"#D94B39",[-3.9+S,.45+x*1.3,-2.75]);f.add(R.box(4.2,.5,1.5,.1),"#4A5560",[4.1,.25,-3.6]).add(R.box(.4,4.3,.5,.08),"#F4BB42",[2.6,2.15,-4.1]).add(R.box(.4,4.3,.5,.08),"#F4BB42",[5.6,2.15,-4.1]).add(R.box(3.7,.8,1.4,.1),"#F4BB42",[4.1,4.4,-3.8]);for(let x=0;x<6;x++)f.add(R.box(.3,.5,.06,.02),"#3A2B28",[2.6+x*.6,4.4,-3.08],[0,0,-.5]);for(let x=0;x<6;x++)f.add(R.cyl(.18,.18,.1,14),"#F4BB42",[2.35+x*.7,.25,-2.82],[Math.PI/2,0,0]);f.add(R.box(2.6,1.1,1,.1),"#237B79",[-4.7,.55,1.6],[0,.5,0]).add(R.box(2.8,.16,1.2,.05),"#FFF0D2",[-4.7,1.17,1.6],[0,.5,0]);for(let[x,S]of[[-5.7,1.7],[-4.2,.75]])f.add(R.cyl(.07,.07,2.6,8),"#FFF0D2",[x,1.9,S]);for(let x=0;x<7;x++)f.add(R.box(.42,.12,1.5,.04),x%2?"#D94B39":"#FFF0D2",[-5.95+x*.37,3.2,1.72-x*.2],[.25,.5,0]);[[-1.9,4.9,"#D94B39"],[-2.9,4.2,"#5B9BC4"],[5.7,1.2,"#7D5BA6"]].forEach(([x,S,y])=>f.add(new Ci(.42),y,[x,.42,S],[0,x,0],[.8,1.3,.8]).add(new Ci(.26),y,[x+.5,.24,S+.1],[.2,S,.3],[.8,1.3,.8]))}));let t=(f,x,S,y=1)=>{let T=he(S),M=new ve;return M.position.set(...f),M.rotation.y=x,M.scale.setScalar(y),M.add(T),i.add(M),M},e=(f,x,S,y,T=.09,M="#1E1A1A")=>{for(let _ of[-1,1])f.add(R.ball(T,12),M,[_*x,S,y]).add(R.ball(T*.35,8),"#FFFFFF",[_*x+T*.3,S+T*.4,y+T*.8])},n=t([-1.9,0,3.1],.25,f=>{let x="#63B99A",S="#2F8C76";f.add(R.ball(.75),x,[0,.85,0],[0,0,0],[1,1.1,.9]);for(let y=0;y<5;y++)f.add(R.torus(.66-Math.abs(y-2)*.06,.15,Math.PI),S,[0,.42+y*.22,-.16],[Math.PI/2+.1,0,0],[1.12,1.12,1]);f.add(R.ball(.24),x,[-.35,.15,.2],[0,0,0],[1,.7,1.4]).add(R.ball(.24),x,[.35,.15,.2],[0,0,0],[1,.7,1.4]).add(R.ball(.55),x,[0,1.95,.1]).add(R.ball(.3),"#F3E6CF",[0,1.78,.5],[0,0,0],[1.1,.85,1]),f.add(R.box(.16,.5,.1,.04),x,[-.42,2.4,-.05],[0,0,.4]).add(R.box(.16,.5,.1,.04),x,[.42,2.4,-.05],[0,0,-.4]).add(R.ball(.55,24),"#F4A62A",[0,2.12,.05],[0,0,0],[1.04,.75,1.06]).add(R.cyl(.68,.68,.07,28),"#F4A62A",[0,2.13,.12]).add(R.cyl(.13,.13,.12,14),"#FFF0D2",[0,2.33,.58],[Math.PI/2.6,0,0]),e(f,.24,1.98,.55),f.add(new Ci(.36),"#D92F45",[0,1.02,.85],[0,.4,0],[.85,1.2,.7]).add(R.ball(.15),x,[-.36,1,.72]).add(R.ball(.15),x,[.36,1,.72])},.95),s=t([3.7,0,3.5],-.45,f=>{f.add(R.cyl(.62,.7,.4,24),"#A9744A",[0,.2,0]).add(R.ball(.5),"#26303B",[0,1.02,0],[0,0,0],[1,1.25,.95]).add(R.ball(.42),"#FFF8EA",[0,.96,.16],[0,0,0],[.95,1.2,.9]).add(R.ball(.38),"#26303B",[0,1.75,0]).add(R.ball(.3),"#FFF8EA",[0,1.72,.14]).add(R.cone(.17,.42,12),"#EE7A35",[0,1.68,.55],[Math.PI/2,0,0],[.6,1,1]).add(R.ball(.36),"#D94B39",[.06,2,-.02],[0,0,.2],[1.15,.4,1.1]).add(R.box(.5,.13,.3,.05),"#EE7A35",[0,.45,.25]).add(R.box(.12,.6,.4,.05),"#26303B",[-.5,1.05,0],[0,0,-.3]).add(R.box(.12,.6,.4,.05),"#26303B",[.5,1.05,0],[0,0,.3]),e(f,.14,1.82,.4,.055)},.9),r=he(f=>{for(let x=0;x<9;x++)f.add(R.cyl(.36,.36,.115,20),x%2?"#B8672E":"#F4BB42",[0,.055+x*.111,0])}),a=he(f=>{f.add(R.box(.7,.62,.8,.22),"#F4BB42",[0,.3,.1]).add(R.box(.56,.4,.5,.18),"#FFE3A3",[0,.18,.55]);for(let x of[-1,1])f.add(R.cyl(.04,.04,.3,8),"#B8672E",[x*.16,.75,0]).add(R.ball(.09),"#7A4228",[x*.16,.92,0]).add(R.box(.3,.14,.1,.05),"#F4BB42",[x*.48,.46,-.05],[0,0,x*.4]);e(f,.3,.42,.46,.08)}),o=t([-1.7,0,-3.3],.1,f=>{f.add(R.box(1.1,.9,1.5,.3),"#F4BB42",[0,1.05,-.3]);for(let[x,S]of[[-.35,.25],[.35,.25],[-.35,-.85],[.35,-.85]])f.add(R.cyl(.13,.12,.8,12),"#F4BB42",[x,.42,S]).add(R.cyl(.15,.15,.14,12),"#7A4228",[x,.08,S]);for(let[x,S,y]of[[-.53,1.15,0],[.53,1,-.2],[.53,1.25,-.7],[-.53,.95,-.7]])f.add(R.ball(.2),"#B8672E",[x,S,y],[0,0,0],[.3,1,1])});r.position.set(0,1.3,.2),o.add(r,a);let l=t([-4.45,1.22,1.3],.5,f=>{f.add(R.ball(.55),"#8FA3B8",[0,.5,0],[0,0,0],[1,1.1,.95]).add(R.ball(.42),"#8FA3B8",[0,1.15,.08]).add(R.ball(.38),"#C7D3DF",[0,.48,.22],[0,0,0],[.9,1.05,.9]).add(R.ball(.17),"#DCE5EC",[-.1,1.05,.4]).add(R.ball(.17),"#DCE5EC",[.1,1.05,.4]).add(R.ball(.07),"#1E1A1A",[0,1.15,.53]).add(R.box(.5,.12,.24,.05),"#8FA3B8",[-.6,.3,.1],[0,0,.5]).add(R.box(.5,.12,.24,.05),"#8FA3B8",[.6,.3,.1],[0,0,-.5]).add(R.cyl(.5,.5,.12,24),"#BD402E",[0,-.02,0]),e(f,.17,1.26,.4,.07)},.92),c=t([3,0,1.2],-.5,f=>{f.add(R.cyl(.3,.42,.5,24),"#7D5BA6",[0,.25,0]).add(R.cyl(.16,.2,.4,16),"#E8B48C",[0,.65,0]).add(R.ball(.42),"#E8B48C",[0,1.15,0],[0,0,0],[.95,1.1,1]),e(f,.15,1.18,.38,.05),f.add(R.torus(.12,.025,Math.PI),"#7A3B2A",[0,1.02,.38],[0,0,Math.PI])},.95),h=he(f=>{for(let x=0;x<15;x++){let S=x/15*6.28;f.add(R.ball(.2,10),x%2?"#EE6A2C":"#F58A3C",[Math.cos(S)*.36,.05+(Math.sin(S)>.3?.16:-.08),Math.sin(S)*.36])}f.add(R.ball(.4,14),"#EE6A2C",[0,.2,-.03]).add(R.ball(.22,12),"#F58A3C",[0,.58,0])});c.add(h);let p=t([-3.7,0,4.3],.3,f=>{f.add(R.box(1.3,.16,1.3,.06),"#E8B870",[0,.1,0]).add(R.box(1.16,.04,1.16,.02),"#FFF0D2",[0,.19,0]).add(R.cyl(.3,.3,.1,20),"#D94B39",[-.28,.26,-.25]).add(R.box(.5,.08,.5,.02),"#F4BB42",[.3,.25,-.25]).add(R.cyl(.27,.27,.1,20),"#7DB65A",[-.26,.26,.3]).add(R.torus(.17,.06),"#C98BC2",[.3,.27,.3],[Math.PI/2,0,0])},1),d=[0,1,2,3].map(f=>{let x=new ve,S=he(T=>T.add(R.box(1.24,.1,.62,.04),"#E8B870",[0,0,.32]).add(R.box(1.1,.03,.5,.01),"#FFF0D2",[0,.055,.32]));x.rotation.order="YXZ",x.rotation.y=f*Math.PI/2;let y=new ve;return y.position.set(0,.2,.66),y.add(S),x.add(y),p.add(x),y}),u=he(f=>f.add(R.cyl(.34,.34,2.4,20),"#C9CFD4",[0,1.4,0]).add(R.cyl(1.05,1.05,.45,32),"#4A5560",[0,.22,0]).add(R.cyl(1.07,1.07,.16,32),"#F4BB42",[0,.22,0]));i.add(u);let g=he(f=>{f.add(R.box(1.7,.5,.9,.14),"#D94B39",[0,.45,0]).add(R.box(.95,.45,.8,.14),"#D94B39",[-.08,.86,0]).add(R.box(.8,.28,.84,.05),"#BFE0EC",[-.08,.88,0]);for(let x of[-.52,.52])for(let S of[-.42,.42])f.add(R.cyl(.24,.24,.18,18),"#2B2B30",[x,.24,S],[Math.PI/2,0,0]).add(R.cyl(.11,.11,.2,12),"#F4BB42",[x,.24,S],[Math.PI/2,0,0]);for(let x of[-.28,.28])f.add(R.ball(.09),"#FFF0D2",[.84,.48,x])});i.add(g);let v=[n,s,o,l,c,p,null],m=v.map(f=>f?.position.y??0);return{group:i,update(f,x){let S=f*7,y=C=>Os(dn.clamp(S-C,0,1));v.forEach((C,N)=>{if(!C)return;let B=N===2||N===5?0:y(N);C.position.y=m[N]+(N===4?0:Math.abs(Math.sin(B*Math.PI))*.5*(B>0?1:0))});let T=1.5+Ae(S,1.7,3)*3.1;r.scale.set(1,T,1),a.position.set(0,1.3+T*.99,.2),a.rotation.y=Math.sin(x*.5)*.15,l.position.y=m[3]+y(3)*.55,l.rotation.z=y(3)*.12;let M=y(4);h.position.set(0,1.4+M*1.4,M*.3),h.rotation.x=M*1.2,d.forEach((C,N)=>{C.rotation.x=-Ae(S,5+N*.18,5.35+N*.18)*2.95});let _=Ae(S,6.05,6.45),b=Ae(S,6.55,6.95);u.position.set(4.1,$r(2.7,.9,_)+b*1.8,-3.6);let I=_>.98?1:Ae(_,.72,1);g.position.set(4.1,.5,-3.6),g.scale.set($r(1,.5,I),$r(1,.42,I)*1,$r(1,.5,I))}}}function $x(i,t,e,n){return i.add(R.cyl(e,e,.1,28),"#15191B",[0,0,t],[Math.PI/2,0,0]).add(R.cyl(e*.62,e*.7,.1,28),"#2A3034",[0,0,t+.05],[Math.PI/2,0,0]),he(s=>s.add(new hi(e*.8,.014,8,32),n,[0,0,t+.06]).add(new hi(e*.38,.02,8,24),n,[0,0,t+.11]).add(R.ball(.02,8),"#FFF6DC",[e*.16,e*.2,t+.12]),Us)}function zd(i){let t=i==="yobu",e=new ve,n=t?"#3A4348":"#2F958C",s="#1D2326",r=(m,f)=>{let x=he(f);return x.position.set(...m),x},a=r([0,.98,0],m=>{if(m.add(R.box(.56,.62,.36,.1),n,[0,.32,0]).add(R.box(.34,.2,.3,.07),s,[0,-.04,0]).add(R.cyl(.1,.12,.2,14),s,[0,.7,0]),t){let f=x=>new Es(x.map(([S,y])=>new rt(S,y)),26);m.add(f([[.5,-.42],[.47,-.1],[.42,.3],[.36,.6],[.2,.7]]),"#B9762B",[0,0,0],[0,0,0],[1,1,.8]).add(f([[.62,.22],[.6,.34],[.5,.55],[.3,.7],[.17,.76]]),"#D08B35",[0,0,0],[0,0,0],[1,1,.84]).add(R.cyl(.2,.24,.16,18),"#B9762B",[0,.76,0]).add(R.box(.06,.66,.03,.01),"#4A2F1B",[.04,.02,.4],[-.06,0,0]).add(R.box(.2,.1,.04,.02),"#4A2F1B",[.26,.36,.44],[-.3,.35,0]).add(R.box(.1,.19,.07,.02),s,[-.27,.38,.44],[-.3,-.35,0]).add(R.cyl(.008,.01,.24,6),s,[-.3,.55,.4])}else m.add(R.box(.42,.3,.05,.03),"#1F6A66",[0,.38,.17]).add(R.box(.2,.07,.03,.01),s,[-.08,.46,.2]).add(R.box(.3,.12,.03,.01),s,[.02,.27,.2]).add(R.torus(.19,.085),"#B98B55",[0,.7,.01],[Math.PI/2+.12,0,0]).add(R.box(.16,.36,.05,.02),"#B98B55",[-.1,.5,.24],[-.08,0,.1]).add(R.box(.16,.05,.055,.01),"#8E6536",[-.115,.37,.255],[-.08,0,.1])}),o=new ve;o.position.set(0,t?.86:.82,0);let l;o.add(he(m=>{m.add(R.box(.52,.4,.46,t?.05:.1),t?"#22282B":n,[0,.22,0]),t?m.add(R.box(.66,.05,.68,.02),"#59656B",[0,.46,.06],[.06,0,0]).add(R.cyl(.13,.13,.08,20),"#59656B",[.29,.22,0],[0,0,Math.PI/2]).add(R.cyl(.13,.13,.08,20),"#59656B",[-.29,.22,0],[0,0,Math.PI/2]):m.add(R.box(.54,.06,.3,.02),"#D7DDD2",[0,.425,-.02]).add(R.box(.42,.32,.05,.03),s,[0,.22,.22]).add(R.cyl(.11,.11,.08,20),s,[.29,.22,0],[0,0,Math.PI/2])}));let c=new ve;c.position.set(0,.22,0),c.add(he(m=>{l=$x(m,.25,.155,t?"#FFB04A":"#8FE6D2")})),c.add(l),o.add(c),a.add(o);let h=m=>r([m*(t?.4:.36),.55,0],f=>f.add(R.ball(.11),n).add(R.box(.14,.32,.15,.05),n,[0,-.2,0]).add(R.ball(.07),s,[0,-.39,0]).add(R.box(.13,.3,.14,.05),n,[0,-.56,.02]).add(R.box(.11,.13,.11,.04),s,[0,-.77,.03])),p=m=>r([m*.15,.94,0],f=>f.add(R.ball(.1),s).add(R.box(.17,.38,.19,.06),n,[0,-.23,0]).add(R.ball(.08),s,[0,-.44,0]).add(R.box(.17,.38,.19,.06),n,[0,-.65,0]).add(R.box(.2,.12,.34,.05),s,[0,-.88,.06])),d=h(1),u=h(-1),g=p(1),v=p(-1);return a.add(d,u),e.add(a,g,v),e.scale.setScalar(1.3),{group:e,body:a,head:o,eye:l,aL:d,aR:u,lL:g,lR:v}}function Bs(i,t,e,n,s,r="#B4603A",a=9){i.add(R.cyl(.17,.12,.26,14),r,[t,e+.13*s,n],[0,0,0],s);for(let o=0;o<a;o++){let l=o/a*6.28+t*3,c=.35+o%3*.28;i.add(R.cone(.055,.62,4),["#3F7B45","#2F6238","#5C9A4F"][o%3],[t+Math.cos(l)*.2*c*1.6*s,e+(.48-c*.12)*s,n+Math.sin(l)*.2*c*1.6*s],[Math.sin(l)*c,0,-Math.cos(l)*c],[s,s,s*.6])}}function Gd(i,t,e,n){let s=new Ee(new ei(t,e),new bn({map:i}));return s.position.set(...n),s}function jd(){let i=new ve,t="#23483C",e=new En(.5,.12,.36);i.add(he(y=>{y.add(R.box(14.2,.5,9.4,.08),"#3A444B",[0,-.29,0]).add(R.box(13.6,.8,8.8,.06),"#6E4636",[0,-.9,0]).add(R.box(11.4,.9,7,.06),"#5B392D",[-.4,-1.7,-.2]).add(R.box(7.4,.9,4.8,.06),"#4A2F27",[.3,-2.55,-.3]).add(R.box(3.4,.8,2.6,.06),"#3B2621",[-.2,-3.3,-.2]);for(let[M,_,b]of[[-4.8,1.6,"#7C8A8C"],[-4.35,1.1,"#A86B3C"],[4.6,1.9,"#7C8A8C"]])y.add(R.cyl(.13,.13,_,12),b,[M,-1.3-_/2,3.3]).add(R.cyl(.17,.17,.16,12),b,[M,-1.4,3.3]);for(let M=0;M<14;M++)for(let _=0;_<26;_++){let b=-6.75+_*.54+M%2*.27,I=-.5+M*.385;b<6.9&&y.add(e,["#56626A","#4A565E","#626E74","#515C66"][Math.floor(le()*4)],[b,-.045+le()*.012,I])}y.add(R.box(14,.2,.95,.05),"#7B8482",[0,.08,-1]),y.add(R.box(5.2,6.4,2.9,.05),"#7A4A3A",[-4.3,3.2,-2.95]).add(R.box(5.5,.3,3.2,.05),"#4F5B5C",[-4.3,6.5,-2.95]).add(R.box(.8,1.1,.8,.05),"#6B4234",[-5.6,7.1,-3.2]).add(R.cyl(.16,.2,.4,12),"#B4603A",[-5.6,7.8,-3.2]);for(let M=0;M<60;M++)y.add(new En(.4,.14,.05),le()>.5?"#8A5644":"#6B4032",[-6.6+le()*4.6,.4+Math.floor(le()*30)*.2,-1.5]);y.add(R.box(1.5,2.7,.16,.04),"#8A5A34",[-3.4,1.5,-1.47]).add(R.box(1.2,2.4,.12,.04),t,[-3.4,1.38,-1.4]).add(R.box(.42,.8,.06,.03),"#2E5C4D",[-3.68,1.95,-1.33]).add(R.box(.42,.8,.06,.03),"#2E5C4D",[-3.12,1.95,-1.33]).add(R.box(.98,.72,.06,.03),"#2E5C4D",[-3.4,.85,-1.33]).add(R.ball(.07),"#E5A13C",[-2.95,1.4,-1.28]),y.add(R.box(.5,.75,.3,.06),"#6F7B7B",[-5.2,1.75,-1.4]).add(R.cyl(.09,.09,.06,14),"#23292B",[-5.31,1.95,-1.22],[Math.PI/2,0,0]).add(R.cyl(.09,.09,.06,14),"#23292B",[-5.09,1.95,-1.22],[Math.PI/2,0,0]).add(R.cyl(.05,.05,.5,10),"#23292B",[-4.88,1.7,-1.25]);for(let[M,_]of[[-5.6,4.6],[-4.3,4.6],[-3,4.6]])y.add(R.box(.95,1.3,.14,.03),"#8A5A34",[M,_,-1.5]).add(R.box(1.1,.1,.3,.03),"#4F5B5C",[M,_-.7,-1.42]);Bs(y,-5.6,3.98,-1.35,.7),Bs(y,-3,3.98,-1.35,.7,"#6F7B7B"),y.add(R.box(7.6,.5,3,.05),t,[2.3,.3,-3]).add(R.box(7.6,3.4,.2,.04),"#C9A979",[2.3,2,-4.3]).add(R.box(.3,3.6,3,.05),t,[-1.35,2,-3]).add(R.box(.3,3.6,3,.05),t,[5.95,2,-3]).add(R.box(7.9,.85,3.2,.05),t,[2.3,4,-3]).add(R.box(8.1,.16,3.5,.04),"#B98B55",[2.3,4.5,-3]),y.add(R.box(7.5,2.2,2.6,.05),"#8A7A63",[2.3,5.6,-3.2]).add(R.box(7.8,.26,2.9,.05),"#4F5B5C",[2.3,6.8,-3.2]);for(let M of[.1,1.6,3.1,4.6])y.add(R.box(.85,1.15,.12,.03),"#5A3D28",[M,5.65,-1.88]);for(let M of[-1.2,1.25,3.55,5.8])y.add(R.box(.16,3,.16,.03),"#2E5C4D",[M,2.05,-1.5]);y.add(R.box(7.2,.14,.16,.03),"#2E5C4D",[2.3,2.9,-1.5]);for(let M of[1.25,2.1])y.add(R.box(7,.08,.6,.02),"#8A5A34",[2.3,M,-3.8]);for(let M=0;M<9;M++)Bs(y,-.6+M*.72,1.29,-3.75,.82,M%4===1?"#D9C7A0":"#B4603A",7),Bs(y,-.75+M*.75,2.14,-3.75,.8,M%3?"#B4603A":"#7C8A8C",7);for(let[M,_,b]of[[-.6,-2.2,1.7],[.6,-2.5,1.3],[2,-2.3,1.5],[4.6,-2.3,1.8],[5.5,-2.5,1.3]])Bs(y,M,.55,_,b,"#B4603A",11);for(let[M,_,b]of[[-.9,-1.05,1.9],[-.2,-.9,1.3],[4.7,-1,2],[5.6,-.95,1.5],[6.3,-1.05,1.9]])Bs(y,M,.17,_,b,"#A85633",12);let T=new Es([[0,0],[.3,0],[.45,.72],[.52,.72],[.52,.86],[.44,.86],[.38,.7],[.26,.08],[0,.08]].map(([M,_])=>new rt(M,_)),26,.5,5.1);y.add(T,"#2E56D8",[3.15,.42,.3],[.55,-.35,1.35]).add(R.ico(.3,1),"#4A3427",[2.15,.06,.5],[0,.4,0],[1.5,.35,1]);for(let M=0;M<13;M++)y.add(new Tr(.07+le()*.1),M%3?"#2E56D8":"#B4603A",[1.9+le()*2.2,.07,-.15+le()*.95],[le()*3,le()*3,0],[1.3,.35,1]);y.add(R.cyl(.2,.26,.3,14),"#23292B",[-6.3,.15,3.3]).add(R.cyl(.07,.1,4.8,12),"#23292B",[-6.3,2.5,3.3]).add(R.cyl(.05,.05,1.1,10),"#23292B",[-5.8,4.85,3.3],[0,0,Math.PI/2]).add(R.cyl(.12,.42,.26,20),"#23483C",[-5.3,4.72,3.3]);for(let[M,_]of[[6.2,.7],[5.9,.95]])y.add(new wr(new Ti(new L(-6.3,4.85,3.3),new L(-3,M-_*2,1),new L(1,M,-1.6)),20,.018,5),"#23292B")}));let n=he(y=>{for(let T of[-5.6,-3])y.add(R.box(.75,1.1,.05,.02),"#F2A65A",[T,4.6,-1.42]);for(let T of[1.6,4.6])y.add(R.box(.65,.95,.05,.02),"#E8A05C",[T,5.65,-1.8]);y.add(R.ball(.16),"#FFE2AE",[-5.3,4.58,3.3]).add(R.ball(.13),"#FFE2AE",[1.2,3.3,-2.2]).add(R.ball(.13),"#FFE2AE",[3.8,3.3,-2.2])},Us);i.add(n);let s=Gd(Oi(512,160,(y,T,M)=>{y.fillStyle="#F6EFDD",y.fillRect(0,0,T,M),y.fillStyle="#2B3336",y.font="600 104px Plex, sans-serif",y.textAlign="center",y.textBaseline="middle",y.letterSpacing="14px",y.fillText("FLORA",T/2+7,M/2+6)}),2.2,.69,[2.3,4,-1.38]);i.add(s);let r=new un({color:"#8FB0B4",roughness:.08,metalness:.55,transparent:!0,opacity:.55,polygonOffset:!0,polygonOffsetFactor:-1});for(let[y,T,M,_]of[[-4.6,3.4,.9,1],[3.8,3.5,1.1,2],[-.2,3.6,.6,3],[5.6,.5,.6,4]]){let b=new Ee(new As(Jr(M,1.8,_),18).rotateX(-Math.PI/2),r);b.position.set(y,.035,T),b.scale.z=.5,i.add(b)}let a=zd("yobu"),o=zd("kiku");o.group.position.set(-3.1,.02,.45),i.add(a.group,o.group);let l=new ve,c=Oi(256,320,y=>{y.fillStyle="#EAD9B0",y.fillRect(0,0,256,320),y.strokeStyle="#3A3028",y.lineWidth=6,y.lineCap="round";for(let T=0;T<7;T++)for(let M=0;M<6-T*5%3;M++){let _=40+M*34,b=42+T*39,I=(T*7+M*3)%4;y.beginPath(),I===0?y.arc(_,b,9,0,6.3):I===1?y.arc(_,b,9,.5,4.6):I===2?(y.moveTo(_-9,b-9),y.quadraticCurveTo(_+12,b-9,_,b),y.quadraticCurveTo(_-12,b+9,_+9,b+9)):(y.arc(_,b-4,7,3.1,6.6),y.lineTo(_+9,b+10)),y.stroke()}}),h=y=>{let T=new ve;T.add(he(_=>_.add(R.box(.3,.4,.03,.01),"#A93222",[y*.15,0,-.02])));let M=Gd(c,.27,.36,[y*.15,0,0]);return T.add(M),T},p=h(-1),d=h(1);l.add(p,d),l.position.set(.05,.36,.72),a.body.add(l);let u=he(y=>y.add(R.box(1.1,.16,.55,.03),"#23292B",[0,.08,0]).add(R.box(1.16,.22,.6,.06),"#8A5A34",[0,.26,0]).add(R.cyl(.1,.16,.55,16),"#A93222",[0,.62,0]).add(R.ball(.2),"#A93222",[0,.98,0]));i.add(u);let g=320,v=Array.from({length:g},()=>[le()*14-7,le()*9,le()*9-3.6,8+le()*4]),m=new Float32Array(g*6),f=new be;f.setAttribute("position",new Oe(m,3));let x=new hr(f,new _s({color:"#CFE3E6",transparent:!0,opacity:.38,depthWrite:!1}));x.frustumCulled=!1,i.add(x);let S=new Rs("#FFB870",0,15,1.5);return S.position.set(2.3,2.7,-.9),{group:i,light:S,stamp:u,update(y,T,M,_){let b=Ae(_,.35,.75)*(1-.35*Os(Ae(y,.02,.07))-.25*Os(Ae(y,.08,.11)));S.intensity=46*b,n.visible=s.visible=!0;let I=Ae(y,.14,.46),C=Math.sin(I*Math.PI*5)*Os(I)*.55,N=Ae(y,.46,.56)-Ae(y,.6,.7),B=Ae(y,.68,.82);a.group.position.set(-1.7+I*2.9,.02-N*.16,.35),a.group.rotation.y=$r(.35,1.35,Os(Math.min(I,.5)))*(1-Ae(I,.85,1))+.32*Ae(I,.85,1)+N*.7,a.lL.rotation.x=C-N*.5,a.lR.rotation.x=-C+N*.3,a.aL.rotation.x=-C*.6-N*.9-B*1.05,a.aR.rotation.x=C*.6-N*.4-B*1.05,a.aL.rotation.z=-B*.35,a.aR.rotation.z=B*.35,a.body.rotation.x=N*.5,a.head.rotation.x=N*.35+B*.42,a.head.rotation.y=Math.sin(T*.5)*.08*(1-B),l.scale.setScalar(Math.max(B,.001)),l.rotation.x=-.75,p.rotation.y=(1-B)*1.4+.15,d.rotation.y=-(1-B)*1.4-.15,o.group.rotation.y=.3+I*.5,o.head.rotation.y=I*.35+Math.sin(T*.4+1)*.06,o.head.rotation.z=B*.14,o.aL.rotation.x=-.12-B*.5,o.body.position.y=.98+Math.sin(T*1.3)*.005;let U=Ae(y,.8,.87),O=Ae(y,.9,.98);u.position.set(4,3-U*2.93+O*2.4,1.68),u.rotation.set(0,.02,(1-U)*.2-O*.15),u.scale.setScalar(Math.max(Ae(y,.74,.8)*(1-Ae(y,.94,1)),.001));for(let V=0;V<g;V++){let Y=v[V],z=((Y[1]-T*Y[3])%9+9)%9,$=V*6;m[$]=Y[0]-z*.06,m[$+1]=z,m[$+2]=m[$+5]=Y[2],m[$+3]=m[$]-.02,m[$+4]=z+.34}f.attributes.position.needsUpdate=!0}}}var me=[[0,0,0],[9,-1.5,-32],[-9,-3.2,-66],[10,-1.4,-101],[-7,-3.2,-135],[8,-1,-166]].map(i=>new L(...i)),Kx=[0,3.3,1.3,.7,0],Qx=[4.2,5.8,6.3,7.2,4.5];var ml=.74,pn=1500,jx=1.5,jc=[],fe=(i,t,e,n)=>jc.push(new L(me[i].x+t,me[i].y+e,me[i].z+n));fe(0,0,.3,-.1);fe(0,0,.07,.6);fe(0,.1,.05,1.6);fe(0,1.6,.05,2.75);fe(0,4.2,.05,2.9);fe(0,6.5,.05,2.2);fe(0,9.2,-.9,-1.2);fe(0,11.4,-2.6,-10);for(let i=1;i<4;i++){let t=Kx[i],e=Qx[i];fe(i,t+.5,.05,e),fe(i,t,.05,e*.5),fe(i,t,.05,0),fe(i,t,.05,-e*.5),fe(i,t-.3,.05,-e);let n=me[i],s=me[i+1];jc.push(new L(n.x+t-1,Math.min(n.y,s.y)-1.7,n.z-e-5),new L((n.x+s.x)/2,Math.min(n.y,s.y)-2.4,(n.z+s.z)/2))}fe(4,-9,-1.2,5.6);fe(4,-7,.05,4.05);fe(4,-3,.05,1.75);fe(4,0,.05,1.75);fe(4,3,.05,1.75);fe(4,7,.05,1.4);fe(4,11,-1,-3);fe(5,15,-1.4,6);fe(5,13,-.9,-1.5);fe(5,6.5,.05,-2.3);fe(5,3,.05,-1.9);fe(5,.4,.05,-.6);fe(5,-.9,.05,1.4);fe(5,-1.1,.05,3.2);fe(5,-1.1,.05,4.1);fe(5,-1.1,-.35,4.5);fe(5,-1.1,-1.6,4.52);fe(5,-1.1,-3.5,4.4);var th=new Ss(jc,!1,"centripetal");th.arcLengthDivisions=2400;var zi=th.getSpacedPoints(pn),Qc=th.getLength(),tf=[[6.5,4.2],[6.7,5.8],[7,6.2],[7,7.1],[7,4.5],[6.5,4.2]];zi.forEach(i=>me.forEach((t,e)=>{let n=Math.abs(i.x-t.x),s=Math.abs(i.z-t.z);n<tf[e][0]&&s<tf[e][1]&&i.y-t.y<.05&&(i.y=t.y+.05)}));var gl=[],Kr=[];{let i=new L(1,0,0),t=new L;for(let e=0;e<=pn;e++){t.subVectors(zi[Math.min(e+1,pn)],zi[Math.max(e-1,0)]).normalize();let n=Math.hypot(t.x,t.z);n>.25&&i.set(-t.z/n,0,t.x/n).normalize(),gl.push(i.clone()),Kr.push(new L().crossVectors(i,t).normalize())}}function ef(i,t,e,n,s){let r=t-i,a=[],o=[],l=[],c=[];for(let p=0;p<=r;p++)for(let d of[-1,1]){let u=i+p,g=zi[u],v=gl[u],m=Kr[u];a.push(g.x+v.x*e*d+m.x*n,g.y+m.y*n,g.z+v.z*e*d+m.z*n),o.push(m.x,m.y,m.z),l.push(...s(d,p,r,u))}for(let p=0;p<r;p++){let d=p*2;c.push(d,d+1,d+2,d+1,d+3,d+2)}let h=new be;return h.setAttribute("position",new Jt(a,3)),h.setAttribute("normal",new Jt(o,3)),h.setAttribute("uv",new Jt(l,2)),h.setIndex(c),h}var Wn=(i,t)=>{let e=0,n=1e9;return zi.forEach((s,r)=>{let a=(s.x-i)**2+(s.z-t)**2;a<n&&(n=a,e=r)}),e},eh=(i,t)=>{let e=dn.clamp(i,0,1)*pn,n=Math.min(Math.floor(e),pn-1);return t.copy(zi[n]).lerp(zi[n+1],e-n)},ty="#BD402E",ey=[i=>{i.font='700 150px "El Messiri"';let t=i.measureText("\u0643");i.fillText("\u0643",128,128+(t.actualBoundingBoxAscent-t.actualBoundingBoxDescent)/2),i.lineWidth=9,i.strokeRect(26,26,204,204)},i=>{i.fillStyle="#5E4A33";for(let[t,e,n]of[[92,100,.06],[164,160,-.06]]){i.save(),i.translate(t,e),i.rotate(n),i.beginPath(),i.roundRect(-24,-52,48,72,14),i.roundRect(-22,28,44,30,10),i.fill(),i.globalCompositeOperation="destination-out";for(let s=-40;s<12;s+=15)i.fillRect(-24,s,48,5);i.restore()}},i=>{i.lineWidth=9,i.lineJoin="round",i.beginPath(),i.arc(128,128,104,0,7),i.stroke(),i.beginPath();for(let[t,e]of[[88,78],[168,78],[200,114],[128,196],[56,114]])i.lineTo(t,e);i.closePath(),i.fill(),i.globalCompositeOperation="destination-out",i.lineWidth=6,i.beginPath();for(let[t,e]of[[56,114],[200,114]])i.lineTo(t,e);for(let[t,e]of[[88,78],[104,114],[128,196],[152,114],[168,78]])t===88?i.moveTo(t,e):i.lineTo(t,e);i.stroke()},i=>{i.save(),i.translate(128,128),i.rotate(-.07),i.font="800 66px Bricolage, sans-serif",i.fillText("FOUND",0,5),i.lineWidth=8,i.strokeRect(-119,-45,238,90),i.restore()}];function nf(i){let t=Oi(128,256,(m,f,x)=>{m.fillStyle="#F7E9CB",m.fillRect(0,0,f,x),m.fillStyle="#EBD6AE",m.fillRect(0,x*.5-1,f,2),m.fillStyle="#EAD9B6",m.fillRect(17,0,1.5,x),m.fillRect(f-19,0,1.5,x),m.fillStyle="#A98A63";for(let S=0;S<6;S++)for(let y of[8.5,f-8.5])m.beginPath(),m.arc(y,(S+.5)*x/6,4.2,0,7),m.fill()});t.wrapT=as;let e=ef(0,pn,ml,0,(m,f)=>[(m+1)/2,f/pn*Qc/jx]),n=new Ee(e,new un({map:t,side:an,roughness:.95}));n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,i.add(n);let s=he(m=>m.add(R.cyl(1,1,ml*2,36),"#F0DDB6",[0,0,0],[0,0,Math.PI/2]).add(R.cyl(.62,.62,ml*2+.02,28),"#E2C795",[0,0,0],[0,0,Math.PI/2]).add(R.cyl(.3,.3,ml*2+.06,20),"#925D45",[0,0,0],[0,0,Math.PI/2]));i.add(s);let r=pn/Qc,a=Math.round(1.16*r/2),o=(m,f,x=0)=>{let S=Oi(256,256,T=>{T.fillStyle=T.strokeStyle=ty,T.textAlign="center",T.textBaseline="middle",ey[m](T)}),y=new Ee(ef(f-a,f+a,.58,.014,(T,M,_)=>x?[(1-T)/2,1-M/_]:[(1+T)/2,M/_]),new un({map:S,transparent:!0,side:an,roughness:1,depthWrite:!1,opacity:0}));return y.receiveShadow=!0,y.frustumCulled=!1,y.visible=!1,i.add(y),y},c=[Wn(me[1].x+3.3,me[1].z+.4),Wn(me[2].x+1.3,me[2].z+2.1),Wn(me[3].x+.7,me[3].z+2.6),Wn(me[4].x+4,me[4].z+1.68)].map((m,f)=>o(f,m)),h=pn-Math.round(.95*r),p=[3,2,1,0].map((m,f)=>o(m,h-Math.round(f*1.45*r),1)).reverse(),d=new L,u=new ce,g=new L,v=(m,f)=>{m.visible=f>.01,m.material.opacity=f*.92};return{count:pn,setFront(m){let f=Math.floor(dn.clamp(m,0,1)*pn);e.setDrawRange(0,f*6);let x=.16+.62*Math.pow(1-m,.6),S=Math.min(f,pn);eh(m,d),s.visible=m<.985,s.scale.set(1,x,x),s.position.copy(d).addScaledVector(Kr[S],x),g.crossVectors(gl[S],Kr[S]),u.makeBasis(gl[S],Kr[S],g),s.quaternion.setFromRotationMatrix(u),s.rotateX(m*Qc/.5)},stamp(m,f){v(c[m],f)},finish(m){p.forEach((f,x)=>v(f,dn.clamp(m*4-x,0,1)))}}}var{smoothstep:qn,clamp:sh,lerp:Xn}=dn,_l=document.documentElement,xl=i=>[...document.querySelectorAll(i)],Vi=xl(".stop"),ny=Vi.map(i=>i.querySelector(".panel")),yl=matchMedia("(prefers-reduced-motion: reduce), (max-height: 500px)"),iy=yl.matches,uf;function sy(){yl.matches!==iy&&(history.scrollRestoration="manual",sessionStorage.setItem("stop",uf),location.reload())}yl.addEventListener("change",()=>{let i=scrollY+innerHeight/2;uf=(Vi[ah]??Vi.findLast(t=>t.offsetTop<=i)??Vi[0]).id,sy()});var Rn,Ze,Hi,oh,_i;function sf(){Rn=innerWidth,Ze=innerHeight,_i=Rn/Ze<.9,rh=_i?1.3:1.7,Hi=Vi.map(i=>i.offsetTop),oh=Vi.map(i=>i.offsetHeight)}var rh=1.7;function jr(i){let t=0;for(;t<Hi.length-1&&i>=Hi[t+1];)t++;let e=i-Hi[t],n=t===Hi.length-1,s=Math.max(oh[t]-Ze*(n?1:rh),1);return{i:t,a:sh(e/s,0,1),e:n?0:sh((e-s)/(Ze*rh),0,1)}}var nh=xl(".games a"),df=xl("#roblox .shot img"),rf=document.querySelector("#roblox .shot"),ry=xl("nav a"),af=-1,ah=-1,of=(i,t)=>i.forEach((e,n)=>e.classList.toggle("on",n===t)),ay=document.querySelector(".shade");function oy(i){let t=1-qn(i.e,.05,.28)+qn(i.e,.72,.95);ay.style.opacity=t.toFixed(3),ny.forEach((s,r)=>{let a=0;r===i.i?a=1-qn(i.e,.02,.2):r===i.i+1&&(a=qn(i.e,.82,.98)),s.dataset.o!==String(a)&&(a<.5&&a<+s.dataset.o&&s.contains(document.activeElement)&&document.activeElement.blur(),s.dataset.o=a,s.style.opacity=a,s.style.transform=a<1?`translateY(${(r===i.i?-1:1)*(1-a)*24}px)`:"none",s.style.pointerEvents=a>.5?"":"none")});let e=i.i===3?Math.min(6,Math.floor(i.a*7)):i.i<3?0:6;e!==af&&(of(nh,e),of(df,e),rf.href=nh[e].href,rf.setAttribute("aria-label","Play "+nh[e].firstElementChild.textContent),af=e);let n=i.e>.5?i.i+1:i.i;n!==ah&&(ry.forEach(s=>{+s.dataset.stop===n?s.setAttribute("aria-current","location"):s.removeAttribute("aria-current")}),_l.dataset.stop=n,ah=n)}Vi.forEach((i,t)=>i.addEventListener("focusin",()=>{Hi&&(jr(scrollY).i!==t||jr(scrollY).e>.1)&&scrollTo({top:i.offsetTop,behavior:"instant"})}));var Gs=0,Gi=0,lh=()=>{Gs=0};addEventListener("keydown",i=>{i.code!=="Space"||!Qe||i.ctrlKey||i.metaKey||i.altKey||(i.preventDefault(),Gs=i.shiftKey?-1:1,Gi||=Gs*Ze*.2)});addEventListener("keyup",i=>{i.code==="Space"&&lh()});addEventListener("blur",lh);document.addEventListener("visibilitychange",lh);var Qr=0;function ly(i){let t=Gs*Ze*(jr(scrollY).e>0?1.9:.8);if(Gi+=(t-Gi)*(1-Math.exp(-i*6)),!Gs&&Math.abs(Gi)<4){Gi=0;return}Math.abs(Qr-scrollY)>2&&(Qr=scrollY),Qr=sh(Qr+Gi*i,0,_l.scrollHeight-Ze),scrollTo({top:Qr,behavior:"instant"})}var zs=i=>new Zt(i),lf=[["#92BBD1","#FFD9AD","#F5D8BC","#FFDBA4",2.7,1.5],["#74B9D2","#F9E6BD","#E5E7D4","#FFE5B5",2.9,1.5],["#83B9BD","#DDE8CA","#C6DAC0","#FFF1CC",2.9,1.5],["#78ADCE","#FFD599","#F1CCAD","#FFCE88",3,1.5],["#1F333D","#6A8788","#4F6B70","#A9C6D2",1.5,1.35],["#101D35","#395478","#2B405D","#8FA9DC",1.1,1.15]].map(([i,t,e,n,s,r])=>({z:zs(i),h:zs(t),f:zs(e),k:zs(n),i:s,m:r})),cf=[0,0,0,0,.8,1],Ue=(i,t,e)=>new L(i,t,e),ih=[{p:Ue(10,7.4,21),l:Ue(0,.9,0),s:1},{p:Ue(-7.6,21.4,23),l:Ue(.9,-.2,-.8),s:-1},{p:Ue(8.2,5.4,17),l:Ue(-.4,1.7,.4),s:1},{p:Ue(-8,10,25),l:Ue(.3,1.3,0),s:-1},{p:Ue(4.5,6.4,24),l:Ue(-.2,2.6,-.6),s:1},{p:Ue(-6,6,19),l:Ue(.2,.6,.4),s:-1}],Qe;if(!yl.matches)try{Qe=new cl({canvas:document.getElementById("world"),antialias:!0,powerPreference:"high-performance"})}catch{}_l.classList.toggle("flat",!Qe);var hf=sessionStorage.getItem("stop");hf&&(sessionStorage.removeItem("stop"),document.getElementById(hf)?.scrollIntoView({behavior:"instant"}),addEventListener("pagehide",()=>{sessionStorage.getItem("stop")||(history.scrollRestoration="auto")}));Qe?Promise.all([document.fonts.load('700 100px "El Messiri"',"\u0643\u0645"),document.fonts.load("800 66px Bricolage"),document.fonts.load("600 104px Plex")]).catch(()=>{}).then(cy):df[0].classList.add("on");function cy(){sf();let i=new ar,t=new Xe(32,1,.5,260);Qe.toneMapping=Fr,Qe.toneMappingExposure=1,Qe.shadowMap.enabled=!0,Qe.shadowMap.type=Pi,i.fog=new rr("#F5D8BC",30,92);let e=new Ir("#fff","#C9A27C",1),n=new Nr("#fff",3);n.castShadow=!0,n.shadow.mapSize.set(1536,1536),n.shadow.radius=5,n.shadow.bias=-6e-4,n.shadow.normalBias=.035,Object.assign(n.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:70}),i.add(e,n,n.target);let s={z:{value:zs("#000")},h:{value:zs("#000")},night:{value:0},sun:{value:Ue(-.5,.16,-.85).normalize()}},r=new Ee(new Ii(200,32,20),new hn({side:Ge,depthWrite:!1,fog:!1,uniforms:s,vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 z,h,sun; uniform float night;
      float hash(vec3 p){ return fract(sin(dot(p, vec3(12.9,78.2,37.7)))*43758.5); }
      void main(){ vec3 v = normalize(d); vec3 c = mix(h, z, smoothstep(-.08,.5,v.y));
        c = mix(c, mix(h, z, .42), 1.-smoothstep(-.75,-.12,v.y)); float s = dot(v, sun); c = mix(c, vec3(1.,.95,.84), (1.-night)*(smoothstep(.9962,.9968,s)*.9 + pow(max(s,0.),30.)*.22));
        vec3 g = v*70., i = floor(g); float r = hash(i); float st = step(.982,r)*(1.-smoothstep(.05,.2,length(fract(g)-.5)));
        c += night*st*smoothstep(.0,.3,v.y)*vec3(1.,.93,.78);
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
      }`}));r.frustumCulled=!1,i.add(r);let a=new ti;a.moveTo(-2.1,0),a.absarc(-1.4,0,.7,Math.PI,.9,!0),a.absarc(-.1,.3,1.05,2.7,.3,!0),a.absarc(1.35,0,.75,1.9,0,!0),a.lineTo(-2.1,0);let o=new Ri(a,{depth:.14,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1}),l=new bn({color:"#FFF8EA"}),c=52,h=new cr(o,l,c),p=new De,d=Array.from({length:c},(Rt,at)=>{let bt=st=>{let At=Math.sin(at*91.7+st*47.3)*9999;return At-Math.floor(At)},Bt=at>>1,W=st=>{let At=Math.sin(Bt*91.7+st*47.3)*9999;return At-Math.floor(At)};return{x:(W(1)>.5?1:-1)*(15+W(2)*17)+at%2*1.5,y:-13+W(3)*20-at%2*.7,z:4-Bt*7.6+at%2*.7,s:(1.2+W(4)*1.3)*(at%2?.7:1),v:.1+bt(5)*.1}});h.frustumCulled=!1,i.add(h);let u=[Yd(),$d(),Kd(),Qd(),jd(),Zd()];u.forEach((Rt,at)=>{Rt.group.position.copy(me[at]),i.add(Rt.group)});let g=u[5].lamp;g.position.add(me[5]),u[4].light.position.add(me[4]),i.add(g,u[4].light);let v=nf(i),m=v.count,f=[Wn(me[0].x+5.6,me[0].z+2.6)/m,(Wn(me[1].x+3,me[1].z-5)+2)/m,Wn(me[2].x+1,me[2].z-3)/m,Wn(me[3].x+.5,me[3].z-6)/m,Wn(me[4].x+5.8,me[4].z+1.5)/m,1],x=.012,S=Math.min(devicePixelRatio||1,2),y=matchMedia("(pointer: coarse)").matches,T=[[S,1536],[Math.min(S,1.5),1536],[Math.min(S,1.25),1024],[1,1024],[1,0]],M=y?1:0,_=performance.now()+3500,b=0,I=[],C=T.map(()=>0);function N(){let[Rt,at]=T[M];Qe.setPixelRatio(Rt),Qe.setSize(Rn,Ze,!1),n.castShadow=at>0,at&&n.shadow.mapSize.x!==at&&(n.shadow.mapSize.set(at,at),n.shadow.map?.dispose(),n.shadow.map=null)}function B(Rt){if(performance.now()<_||(I.push(Math.min(Rt,250)),b+=Rt,b<2e3))return;let at=I.sort((bt,Bt)=>bt-Bt)[I.length>>1];I.length=0,b=0,at>24&&M<T.length-1?(C[M]++,M++,N(),_=performance.now()+900):at<18.5&&M>(y?1:0)&&C[M-1]<2&&(M--,N(),_=performance.now()+900)}let U=Ue(0,0,0),O=Ue(0,0,0),V=Ue(0,0,0),Y=Ue(0,0,0),z=Ue(0,0,0),$=Ue(0,0,0),X={x:0,y:0,sx:0,sy:0};function tt(Rt,at,bt,Bt){let W=ih[Rt],ot=_i?Rt===1?1.72:1.45:Math.max(1,1.5/(Rn/Ze)),st=(at-.5)*.16*-W.s;Bt.copy(W.l).add(me[Rt]),_i&&Rt===1&&(Bt.x-=1.1),bt.copy(W.p).sub(W.l).applyAxisAngle(De.DEFAULT_UP,st).multiplyScalar(ot*(1.03-at*.06)).add(Bt)}let dt=Rt=>Rt*Rt*Rt*(Rt*(6*Rt-15)+10),vt=scrollY;function kt(Rt){let at=jr(vt),bt=at.i,Bt=Math.min(bt+1,5),W=dt(at.e);oy(jr(scrollY)),tt(bt,at.a,U,V),tt(Bt,0,O,Y);let ot=bt===0&&at.e===0?Xn(x,f[0],qn(at.a,0,1)):Xn(f[bt],f[Bt],Math.min(1,W*1.12)),st=Math.sin(W*Math.PI);eh(ot,z),t.position.lerpVectors(U,O,W),$.lerpVectors(V,Y,W),z.y+=2,$.lerp(z,st*(_i?.8:.5)),t.position.x=Xn(t.position.x,z.x,st*(_i?.6:.3)),t.position.y+=st*1.5,t.position.x+=X.sx*.5,t.position.y-=X.sy*.3,t.lookAt($);let At=Xn(ih[bt].s,ih[Bt].s,W)*(1-Math.sin(W*Math.PI)*.6);_i?t.setViewOffset(Rn,Ze,0,Ze*.235*(1-Math.sin(W*Math.PI)*.75),Rn,Ze):t.setViewOffset(Rn,Ze,-At*Rn*.205,0,Rn,Ze);let ct=lf[bt],Gt=lf[Bt];s.z.value.lerpColors(ct.z,Gt.z,W),s.h.value.lerpColors(ct.h,Gt.h,W),i.fog.color.lerpColors(ct.f,Gt.f,W),n.color.lerpColors(ct.k,Gt.k,W),n.intensity=Xn(ct.i,Gt.i,W),e.intensity=Xn(ct.m,Gt.m,W),e.color.copy(s.z.value).lerp(n.color,.45),e.groundColor.copy(i.fog.color).multiplyScalar(.8);let Lt=bt===4?W:bt===5?1:0;s.night.value=Lt,i.fog.near=Xn(30,24,Lt),l.color.set("#FFF8EA").lerp(s.h.value,.25+Xn(cf[bt],cf[Bt],W)*.6);let $t=(bt+W)/5,ne=Xn(-1,.95,$t);n.target.position.copy($),n.position.set(Math.sin(ne)*15,Xn(13,11,Math.abs($t-.4)*2)+7,Math.cos(ne)*11+3).add($),r.position.copy(t.position),bt<4&&(g.intensity=0),(bt<3||bt>4)&&(u[4].light.intensity=0),u.forEach((D,re)=>{let Qt=re===bt?1-W:re===Bt?W:0;D.group.visible=re===bt||re===Bt||re===Bt+1&&W>.3||re===bt-1&&W<.2,D.group.visible&&D.update(re===bt?at.a:re<bt?1:0,Rt,vt,re===5&&bt===5?1:Qt)}),v.setFront(bt===5?1:ot);let se=D=>bt>D?1:bt<D?0:null;v.stamp(0,se(1)??qn(at.a,.8,.83)),v.stamp(1,se(2)??qn(at.a,.84,.92)),v.stamp(2,se(3)??qn(at.a,.52,.56)),v.stamp(3,se(4)??qn(at.a,.9,.96)),v.finish(bt===5?qn(at.a,.05,.7)+.01:W>.9?.01:0);for(let D=0;D<c;D++){let re=d[D];p.position.set(re.x+Math.sin(Rt*re.v+D)*.6,re.y,re.z),p.rotation.set(0,re.x>0?-.25:.25,0),p.scale.setScalar(re.s),p.updateMatrix(),h.setMatrixAt(D,p.matrix)}h.instanceMatrix.needsUpdate=!0,Qe.render(i,t)}function J(){sf(),t.aspect=Rn/Ze,t.fov=_i?38:32,t.updateProjectionMatrix(),N(),_=performance.now()+1e3,wt=0}let pt=performance.now(),wt=0,Ft=!1,mt=0;addEventListener("resize",J),addEventListener("pointermove",Rt=>{Rt.pointerType==="mouse"&&(X.x=Rt.clientX/Rn*2-1,X.y=Rt.clientY/Ze*2-1,wt=0)},{passive:!0}),J(),u.forEach(Rt=>{Rt.group.visible=!0}),Qe.compile(i,t),u[1].textures.forEach(Rt=>Rt.image?.complete?Qe.initTexture(Rt):0);function Ut(Rt){if(requestAnimationFrame(Ut),document.hidden){pt=Rt;return}let at=Rt-pt;pt=Rt,B(at);let bt=Math.min(at/1e3,.05);mt+=bt,(Gs||Gi)&&ly(bt);let Bt=scrollY-vt;vt=Math.abs(Bt)<.3?scrollY:vt+Bt*(1-Math.exp(-bt*7));let W=1-Math.exp(-bt*3);if(X.sx+=(X.x-X.sx)*W,X.sy+=(X.y-X.sy)*W,wt=Math.abs(Bt)>.3?0:wt+bt,y&&wt>1.5){I.length=b=0;return}wt>.6&&(Ft=!Ft,Ft)||kt(mt)}kt(0),_l.classList.add("ready"),requestAnimationFrame(Ut),window.__trail={jump(Rt){scrollTo({top:Rt,behavior:"instant"}),vt=Rt,kt(mt)},info:()=>({calls:Qe.info.render.calls,tris:Qe.info.render.triangles,tier:M}),tops:()=>Hi.map((Rt,at)=>[Rt,oh[at]])}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
