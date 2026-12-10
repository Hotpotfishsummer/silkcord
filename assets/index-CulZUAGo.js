(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ea="187",Br={ROTATE:0,DOLLY:1,PAN:2},Nr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},bg=0,nd=1,wg=2,fl=1,Jp=2,Co=3,gi=0,Cn=1,Vn=2,Or=0,Fo=1,id=2,sd=3,rd=4,Tg=5,Dr=100,Eg=101,Ag=102,Rg=103,Pg=104,Cg=200,Lg=201,Ig=202,Dg=203,Zp=204,jp=205,Ng=206,Fg=207,Ug=208,Bg=209,Og=210,kg=211,zg=212,Vg=213,Hg=214,oh=0,ah=1,lh=2,Go=3,ch=4,hh=5,uh=6,dh=7,Qp=0,Gg=1,Wg=2,ns=0,tm=1,em=2,nm=3,pu=4,im=5,sm=6,rm=7,El="attached",Xg="detached",om=300,Hr=301,Wo=302,ic=303,sc=304,Gr=1e3,Ii=1001,Al=1002,Qe=1003,am=1004,Lo=1005,xn=1006,pl=1007,Di=1008,Hn=1009,lm=1010,cm=1011,Xo=1012,mu=1013,Bi=1014,ni=1015,Oi=1016,gu=1017,_u=1018,Wr=1020,hm=35902,um=35899,dm=1021,fm=1022,pi=1023,Ps=1026,Es=1027,xu=1028,yu=1029,js=1030,vu=1031,Mu=1033,ml=33776,gl=33777,_l=33778,xl=33779,fh=35840,ph=35841,mh=35842,gh=35843,_h=36196,xh=37492,yh=37496,vh=37488,Mh=37489,Rl=37490,Sh=37491,bh=37808,wh=37809,Th=37810,Eh=37811,Ah=37812,Rh=37813,Ph=37814,Ch=37815,Lh=37816,Ih=37817,Dh=37818,Nh=37819,Fh=37820,Uh=37821,Bh=36492,Oh=36494,kh=36495,zh=36283,Vh=36284,Pl=36285,Hh=36286,qo=2300,$o=2301,rc=2302,od=2303,ad=2400,ld=2401,cd=2402,qg=2500,$g=0,pm=1,Gh=2,Yg=3200,Wh=0,Kg=1,Ts="",_n="srgb",$n="srgb-linear",Cl="linear",Se="srgb",oc=7680,Jg=519,Zg=512,jg=513,Qg=514,mm=515,t0=516,e0=517,gm=518,_m=519,xm=35044,ri=35048,hd="300 es",mi=2e3,Yo=2001;function n0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function i0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function s0(){const i=Ko("canvas");return i.style.display="block",i}const ud={};function Ll(...i){const t="THREE."+i.shift();console.log(t,...i)}function ym(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Kt(...i){i=ym(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=ym(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function kr(...i){const t=i.join(" ");t in ud||(ud[t]=!0,Kt(...i))}function r0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const o0={[oh]:oh,[lh]:uh,[ch]:ch,[Go]:hh,[ah]:ah,[uh]:lh,[dh]:dh,[hh]:Go};class Ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dd=1234567;const Uo=Math.PI/180,Xr=180/Math.PI;function zi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function Su(i,t){return(i%t+t)%t}function a0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function l0(i,t,e){return i!==t?(e-i)/(t-i):0}function Bo(i,t,e){return(1-e)*i+e*t}function c0(i,t,e,n){return Bo(i,t,1-Math.exp(-e*n))}function h0(i,t=1){return t-Math.abs(Su(i,t*2)-t)}function u0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function d0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function f0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function p0(i,t){return i+Math.random()*(t-i)}function m0(i){return i*(.5-Math.random())}function g0(i){i!==void 0&&(dd=i);let t=dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _0(i){return i*Uo}function x0(i){return i*Xr}function y0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function v0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function M0(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:Kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bu(i,t){if(t.constructor===Float32Array)return i;const e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function wu(i,t){if(t.constructor===Float32Array)return i;const e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Fe={DEG2RAD:Uo,RAD2DEG:Xr,generateUUID:zi,clamp:se,euclideanModulo:Su,mapLinear:a0,inverseLerp:l0,lerp:Bo,damp:c0,pingpong:h0,smoothstep:u0,smootherstep:d0,randInt:f0,randFloat:p0,randFloatSpread:m0,seededRandom:g0,degToRad:_0,radToDeg:x0,isPowerOfTwo:y0,ceilPowerOfTwo:v0,floorPowerOfTwo:vm,setQuaternionFromProperEuler:M0,normalize:wu,denormalize:bu};class Jt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-a;if(g<.9995){const y=Math.acos(g),S=Math.sin(y);m=Math.sin(m*y)/S,a=Math.sin(a*y)/S,l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+x*a}else{l=l*m+d*a,c=c*m+f*a,h=h*m+p*a,u=u*m+x*a;const y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ac=new D,fd=new jt;class ae{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],y=s[1],S=s[4],v=s[7],M=s[2],w=s[5],_=s[8];return r[0]=o*x+a*y+l*M,r[3]=o*g+a*S+l*w,r[6]=o*m+a*v+l*_,r[1]=c*x+h*y+u*M,r[4]=c*g+h*S+u*w,r[7]=c*m+h*v+u*_,r[2]=d*x+f*y+p*M,r[5]=d*g+f*S+p*w,r[8]=d*m+f*v+p*_,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return kr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(t,e)),this}rotate(t){return kr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return kr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const lc=new ae,pd=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function S0(){const i={enabled:!0,workingColorSpace:$n,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ts?Cl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$n]:{primaries:t,whitePoint:n,transfer:Cl,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}const fe=S0();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let rr;class b0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{rr===void 0&&(rr=Ko("canvas")),rr.width=t.width,rr.height=t.height;const s=rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=rr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ko("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=is(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(is(e[n]/255)*255):e[n]=is(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let w0=0;class Tu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cc(s[o].image)):r.push(cc(s[o]))}else r=cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?b0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}let T0=0;const hc=new D;class dn extends Ls{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,n=Ii,s=Ii,r=xn,o=Di,a=pi,l=Hn,c=dn.DEFAULT_ANISOTROPY,h=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=zi(),this.name="",this.source=new Tu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==om)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gr:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gr:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=om;dn.DEFAULT_ANISOTROPY=1;class Re{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,v=(f+1)/2,M=(m+1)/2,w=(h+d)/4,_=(u+x)/4,b=(p+g)/4;return S>v&&S>M?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=w/n,r=_/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=b/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=_/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class E0 extends Ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Tu(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ni extends E0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Mm extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class A0 extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Gt{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,x,g){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,f=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(R0,t,P0)}lookAt(t,e,n){const s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),ps.crossVectors(n,On),ps.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ps.crossVectors(n,On)),ps.normalize(),la.crossVectors(On,ps),s[0]=ps.x,s[4]=la.x,s[8]=On.x,s[1]=ps.y,s[5]=la.y,s[9]=On.y,s[2]=ps.z,s[6]=la.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],y=n[3],S=n[7],v=n[11],M=n[15],w=s[0],_=s[4],b=s[8],T=s[12],E=s[1],A=s[5],P=s[9],I=s[13],C=s[2],R=s[6],F=s[10],U=s[14],k=s[3],z=s[7],H=s[11],G=s[15];return r[0]=o*w+a*E+l*C+c*k,r[4]=o*_+a*A+l*R+c*z,r[8]=o*b+a*P+l*F+c*H,r[12]=o*T+a*I+l*U+c*G,r[1]=h*w+u*E+d*C+f*k,r[5]=h*_+u*A+d*R+f*z,r[9]=h*b+u*P+d*F+f*H,r[13]=h*T+u*I+d*U+f*G,r[2]=p*w+x*E+g*C+m*k,r[6]=p*_+x*A+g*R+m*z,r[10]=p*b+x*P+g*F+m*H,r[14]=p*T+x*I+g*U+m*G,r[3]=y*w+S*E+v*C+M*k,r[7]=y*_+S*A+v*R+M*z,r[11]=y*b+S*P+v*F+M*H,r[15]=y*T+S*I+v*U+M*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15],y=l*f-c*d,S=a*f-c*u,v=a*d-l*u,M=o*f-c*h,w=o*d-l*h,_=o*u-a*h;return e*(x*y-g*S+m*v)-n*(p*y-g*M+m*w)+s*(p*S-x*M+m*_)-r*(p*v-x*w+g*_)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=e*a-n*o,S=e*l-s*o,v=e*c-r*o,M=n*l-s*a,w=n*c-r*a,_=s*c-r*l,b=h*x-u*p,T=h*g-d*p,E=h*m-f*p,A=u*g-d*x,P=u*m-f*x,I=d*m-f*g,C=y*I-S*P+v*A+M*E-w*T+_*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=(a*I-l*P+c*A)*R,t[1]=(s*P-n*I-r*A)*R,t[2]=(x*_-g*w+m*M)*R,t[3]=(d*w-u*_-f*M)*R,t[4]=(l*E-o*I-c*T)*R,t[5]=(e*I-s*E+r*T)*R,t[6]=(g*v-p*_-m*S)*R,t[7]=(h*_-d*v+f*S)*R,t[8]=(o*P-a*E+c*b)*R,t[9]=(n*E-e*P-r*b)*R,t[10]=(p*w-x*v+m*y)*R,t[11]=(u*v-h*w-f*y)*R,t[12]=(a*T-o*A-l*b)*R,t[13]=(e*A-n*T+s*b)*R,t[14]=(x*S-p*M-g*y)*R,t[15]=(h*M-u*S+d*y)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,g=o*u,m=a*u,y=l*c,S=l*h,v=l*u,M=n.x,w=n.y,_=n.z;return s[0]=(1-(x+m))*M,s[1]=(f+v)*M,s[2]=(p-S)*M,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(p+S)*_,s[9]=(g-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=or.set(s[0],s[1],s[2]).length();const a=or.set(s[4],s[5],s[6]).length(),l=or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);const c=1/o,h=1/a,u=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=mi,l=!1){const c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===mi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Yo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=mi,l=!1){const c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===mi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Yo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const or=new D,li=new Gt,R0=new D(0,0,0),P0=new D(1,1,1),ps=new D,la=new D,On=new D,gd=new Gt,_d=new jt;class rs{constructor(t=0,e=0,n=0,s=rs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _d.setFromEuler(this),this.setFromQuaternion(_d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rs.DEFAULT_ORDER="XYZ";class Eu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let C0=0;const xd=new D,ar=new jt,Gi=new Gt,ca=new D,ao=new D,L0=new D,I0=new jt,yd=new D(1,0,0),vd=new D(0,1,0),Md=new D(0,0,1),Sd={type:"added"},D0={type:"removed"},lr={type:"childadded",child:null},uc={type:"childremoved",child:null};class Ie extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new D,e=new rs,n=new jt,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ae}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Eu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(yd,t)}rotateY(t){return this.rotateOnAxis(vd,t)}rotateZ(t){return this.rotateOnAxis(Md,t)}translateOnAxis(t,e){return xd.copy(t).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yd,t)}translateY(t){return this.translateOnAxis(vd,t)}translateZ(t){return this.translateOnAxis(Md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ca.copy(t):ca.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(ao,ca,this.up):Gi.lookAt(ca,ao,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Gi),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sd),lr.child=t,this.dispatchEvent(lr),lr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(D0),uc.child=t,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sd),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,L0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,I0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ie.DEFAULT_UP=new D(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ii extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const N0={type:"move"};class dc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},ha={h:0,s:0,l:0};function fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ee{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Su(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=fc(o,r,t+1/3),this.g=fc(o,r,t),this.b=fc(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){const n=Sm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return fe.workingToColorSpace(bn.copy(this),t),Math.round(se(bn.r*255,0,255))*65536+Math.round(se(bn.g*255,0,255))*256+Math.round(se(bn.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(bn.copy(this),e);const n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=_n){fe.workingToColorSpace(bn.copy(this),t);const e=bn.r,n=bn.g,s=bn.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ms),this.setHSL(ms.h+t,ms.s+e,ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ms),t.getHSL(ha);const n=Bo(ms.h,ha.h,e),s=Bo(ms.s,ha.s,e),r=Bo(ms.l,ha.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new ee;ee.NAMES=Sm;class F0 extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ci=new D,Wi=new D,pc=new D,Xi=new D,cr=new D,hr=new D,bd=new D,mc=new D,gc=new D,_c=new D,xc=new Re,yc=new Re,vc=new Re;class We{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),Wi.subVectors(n,e),pc.subVectors(t,e);const o=ci.dot(ci),a=ci.dot(Wi),l=ci.dot(pc),c=Wi.dot(Wi),h=Wi.dot(pc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return xc.setScalar(0),yc.setScalar(0),vc.setScalar(0),xc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(yc,r.y),o.addScaledVector(vc,r.z),o}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Wi.subVectors(t,e),ci.cross(Wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),ci.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return We.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return We.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return We.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return We.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return We.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;cr.subVectors(s,n),hr.subVectors(r,n),mc.subVectors(t,n);const l=cr.dot(mc),c=hr.dot(mc);if(l<=0&&c<=0)return e.copy(n);gc.subVectors(t,s);const h=cr.dot(gc),u=hr.dot(gc);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(cr,o);_c.subVectors(t,r);const f=cr.dot(_c),p=hr.dot(_c);if(p>=0&&f<=p)return e.copy(r);const x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(hr,a);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return bd.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(bd,a);const m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(cr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class on{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ua.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(t.matrixWorld),this.union(ua)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lo),da.subVectors(this.max,lo),ur.subVectors(t.a,lo),dr.subVectors(t.b,lo),fr.subVectors(t.c,lo),gs.subVectors(dr,ur),_s.subVectors(fr,dr),Os.subVectors(ur,fr);let e=[0,-gs.z,gs.y,0,-_s.z,_s.y,0,-Os.z,Os.y,gs.z,0,-gs.x,_s.z,0,-_s.x,Os.z,0,-Os.x,-gs.y,gs.x,0,-_s.y,_s.x,0,-Os.y,Os.x,0];return!Mc(e,ur,dr,fr,da)||(e=[1,0,0,0,1,0,0,0,1],!Mc(e,ur,dr,fr,da))?!1:(fa.crossVectors(gs,_s),e=[fa.x,fa.y,fa.z],Mc(e,ur,dr,fr,da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const qi=[new D,new D,new D,new D,new D,new D,new D,new D],hi=new D,ua=new on,ur=new D,dr=new D,fr=new D,gs=new D,_s=new D,Os=new D,lo=new D,da=new D,fa=new D,ks=new D;function Mc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ks.fromArray(i,r);const a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),h=n.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const $e=new D,pa=new Jt;let U0=0;class he extends Ls{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xm,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=t!==void 0?Xl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bu(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):wu(t,this.array)}}class bm extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class wm extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class yn extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}}const B0=new on,co=new D,Sc=new D;class Vi{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):B0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;co.subVectors(t,this.center);const e=co.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(co,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(co.copy(t.center).add(Sc)),this.expandByPoint(co.copy(t.center).sub(Sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let O0=0;const Jn=new Gt,bc=new Ie,pr=new D,kn=new on,ho=new on,ln=new D;class ze extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(n0(t)?wm:bm)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Jn.makeRotationFromQuaternion(t),this.applyMatrix4(Jn),this}rotateX(t){return Jn.makeRotationX(t),this.applyMatrix4(Jn),this}rotateY(t){return Jn.makeRotationY(t),this.applyMatrix4(Jn),this}rotateZ(t){return Jn.makeRotationZ(t),this.applyMatrix4(Jn),this}translate(t,e,n){return Jn.makeTranslation(t,e,n),this.applyMatrix4(Jn),this}scale(t,e,n){return Jn.makeScale(t,e,n),this.applyMatrix4(Jn),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yn(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ho.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(kn.min,ho.min),kn.expandByPoint(ln),ln.addVectors(kn.max,ho.max),kn.expandByPoint(ln)):(kn.expandByPoint(ho.min),kn.expandByPoint(ho.max))}kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ln.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(t,c),ln.add(pr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let T=0;T<n.count;T++)a[T]=new D,l[T]=new D;const h=new D,u=new D,d=new D,f=new Jt,p=new Jt,x=new Jt,g=new D,m=new D;function y(T,E,A){c[T]=c[E]=c[A]=1,h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,A),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,E),x.fromBufferAttribute(r,A),u.sub(h),d.sub(h),p.sub(f),x.sub(f);const P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(P),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(P),a[T].add(g),a[E].add(g),a[A].add(g),l[T].add(m),l[E].add(m),l[A].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let T=0,E=S.length;T<E;++T){const A=S[T],P=A.start,I=A.count;for(let C=P,R=P+I;C<R;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const v=new D,M=new D,w=new D,_=new D;function b(T){w.fromBufferAttribute(s,T),_.copy(w);const E=a[T];v.copy(E),v.sub(w.multiplyScalar(w.dot(E))).normalize(),M.crossVectors(_,E);const P=M.dot(l[T])<0?-1:1;o.setXYZW(T,v.x,v.y,v.z,P)}for(let T=0,E=n.count;T<E;++T)c[T]&&b(T);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){const p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new he(d,h,u)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class k0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xm,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=wd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=wd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function wd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const An=new D;class Au{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Xl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ll("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Au(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ll("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):bu(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):wu(t,this.data.array)}}const wc=new D,z0=new D,V0=new ae;class zn{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=wc.subVectors(n,e).cross(z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(wc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||V0.getNormalMatrix(t),s=this.coplanarPoint(wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let H0=0;class Fi extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=Fo,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zp,this.blendDst=jp,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const $i=new D,Tc=new D,ma=new D,ga=new D;class nr{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=$i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($i.copy(this.origin).addScaledVector(this.direction,e),$i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tc.copy(t).add(e).multiplyScalar(.5),ma.copy(e).sub(t).normalize(),ga.copy(this.origin).sub(Tc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ma),a=ga.dot(this.direction),l=-ga.dot(ma),c=ga.lengthSq(),h=Math.abs(1-o*o);let u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tc).addScaledVector(ma,d),f}intersectSphere(t,e){if(t.radius<0)return null;$i.subVectors(t.center,this.origin);const n=$i.dot(this.direction),s=$i.dot($i)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$i)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,d=t.y-o.y,f=t.z-o.z,p=e.x-o.x,x=e.y-o.y,g=e.z-o.z,m=n.x-o.x,y=n.y-o.y,S=n.z-o.z,v=Math.abs(l),M=Math.abs(c),w=Math.abs(h);let _,b,T,E,A,P,I,C,R,F,U,k;if(v>=M&&v>=w?(T=l,P=u,R=p,k=m,l>=0?(_=c,b=h,E=d,A=f,I=x,C=g,F=y,U=S):(_=h,b=c,E=f,A=d,I=g,C=x,F=S,U=y)):M>=w?(T=c,P=d,R=x,k=y,c>=0?(_=h,b=l,E=f,A=u,I=g,C=p,F=S,U=m):(_=l,b=h,E=u,A=f,I=p,C=g,F=m,U=S)):(T=h,P=f,R=g,k=S,h>=0?(_=l,b=c,E=u,A=d,I=p,C=x,F=m,U=y):(_=c,b=l,E=d,A=u,I=x,C=p,F=y,U=m)),T===0)return null;const z=_/T,H=b/T,G=1/T,q=E-z*P,lt=A-H*P,W=I-z*R,Q=C-H*R,ut=F-z*k,Et=U-H*k,ft=ut*Q-Et*W,ct=q*Et-lt*ut,Ft=W*lt-Q*q;if(s){if(ft<0||ct<0||Ft<0)return null}else if((ft<0||ct<0||Ft<0)&&(ft>0||ct>0||Ft>0))return null;const Rt=ft+ct+Ft;if(Rt===0)return null;const $t=G*(ft*P+ct*R+Ft*k);return(Rt>0?$t<0:$t>0)?null:this.at($t/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gn extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=Qp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Td=new Gt,zs=new nr,_a=new Vi,Ed=new D,xa=new D,ya=new D,va=new D,Ec=new D,Ma=new D,Ad=new D,Sa=new D;class Ue extends Ie{constructor(t=new ze,e=new Gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Ec.fromBufferAttribute(u,t),o?Ma.addScaledVector(Ec,h):Ma.addScaledVector(Ec.sub(e),h))}e.add(Ma)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(_a.containsPoint(zs.origin)===!1&&(zs.intersectSphere(_a,Ed)===null||zs.origin.distanceToSquared(Ed)>(t.far-t.near)**2))&&(Td.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Td),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,M=S;v<M;v+=3){const w=a.getX(v),_=a.getX(v+1),b=a.getX(v+2);s=ba(this,m,t,n,c,h,u,w,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const y=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=ba(this,o,t,n,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){const g=d[p],m=o[g.materialIndex],y=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,M=S;v<M;v+=3){const w=v,_=v+1,b=v+2;s=ba(this,m,t,n,c,h,u,w,_,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){const y=g,S=g+1,v=g+2;s=ba(this,o,t,n,c,h,u,y,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function G0(i,t,e,n,s,r,o,a){let l;if(t.side===Cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===gi,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:i}}function ba(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,xa),i.getVertexPosition(l,ya),i.getVertexPosition(c,va);const h=G0(i,t,e,n,xa,ya,va,Ad);if(h){const u=new D;We.getBarycoord(Ad,xa,ya,va,u),s&&(h.uv=We.getInterpolatedAttribute(s,a,l,c,u,new Jt)),r&&(h.uv1=We.getInterpolatedAttribute(r,a,l,c,u,new Jt)),o&&(h.normal=We.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new D,materialIndex:0};We.getNormal(xa,ya,va,d.normal),h.face=d,h.barycoord=u}return h}const uo=new Re,Rd=new Re,Pd=new Re,W0=new Re,Cd=new Gt,wa=new D,Ac=new Vi,Ld=new Gt,Rc=new nr;class X0 extends Ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=El,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,wa),this.boundingBox.expandByPoint(wa)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Vi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,wa),this.boundingSphere.expandByPoint(wa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ac.copy(this.boundingSphere),Ac.applyMatrix4(s),t.ray.intersectsSphere(Ac)!==!1&&(Ld.copy(s).invert(),Rc.copy(t.ray).applyMatrix4(Ld),!(this.boundingBox!==null&&Rc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Rc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===El?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Xg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Kt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Rd.fromBufferAttribute(s.attributes.skinIndex,t),Pd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(uo.copy(e),e.set(0,0,0,0)):(uo.set(e.x,e.y,e.z,1),e.set(0,0,0)),uo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=Pd.getComponent(r);if(o!==0){const a=Rd.getComponent(r);Cd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(W0.copy(uo).applyMatrix4(Cd),o)}}return e.isVector4&&(e.w=uo.w),e.applyMatrix4(this.bindMatrixInverse)}}class Tm extends Ie{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ru extends dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Qe,h=Qe,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Id=new Gt,q0=new Gt;class Pu{constructor(t=[],e=[]){this.uuid=zi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Kt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Gt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:q0;Id.multiplyMatrices(a,e[r]),Id.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Pu(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ru(e,t,t,pi,ni);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let o=e[r];o===void 0&&(Kt("Skeleton: No bone found with UUID:",r),o=new Tm),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}class Il extends he{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const mr=new Gt,Dd=new Gt,Ta=[],Nd=new on,$0=new Gt,fo=new Ue,po=new Vi;class Y0 extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new on),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),Nd.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(Nd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mr),po.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),t.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),Dd.multiplyMatrices(n,mr),fo.matrixWorld=Dd,fo.raycast(t,Ta);for(let o=0,a=Ta.length;o<a;o++){const l=Ta[o];l.instanceId=r,l.object=this,e.push(l)}Ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ru(new Float32Array(s*this.count),s,this.count,xu,ni));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Vs=new Vi,K0=new Jt(.5,.5),Ea=new D;class Jo{constructor(t=new zn,e=new zn,n=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],S=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-o,f-h,m-p,M-y).normalize(),s[1].setComponents(c+o,f+h,m+p,M+y).normalize(),s[2].setComponents(c+a,f+u,m+x,M+S).normalize(),s[3].setComponents(c-a,f-u,m-x,M-S).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,M-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,M-v).normalize(),e===mi)s[5].setComponents(c+l,f+d,m+g,M+v).normalize();else if(e===Yo)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);const e=K0.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Fd=new Gt;class Cu{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Jo),n[s].setFromProjectionMatrix(Fd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Jo),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Cu().copy(this)}}class Lu extends Fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Dl=new D,Nl=new D,Ud=new Gt,mo=new nr,Aa=new Vi,Pc=new D,Bd=new D;class ql extends Ie{constructor(t=new ze,e=new Lu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Dl.fromBufferAttribute(e,s-1),Nl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Dl.distanceTo(Nl);t.setAttribute("lineDistance",new yn(n,1))}else Kt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;Ud.copy(s).invert(),mo.copy(t.ray).applyMatrix4(Ud);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){const m=h.getX(x),y=h.getX(x+1),S=Ra(this,t,mo,l,m,y,x);S&&e.push(S)}if(this.isLineLoop){const x=h.getX(p-1),g=h.getX(f),m=Ra(this,t,mo,l,x,g,p-1);m&&e.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){const m=Ra(this,t,mo,l,x,x+1,x);m&&e.push(m)}if(this.isLineLoop){const x=Ra(this,t,mo,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ra(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Dl.fromBufferAttribute(a,s),Nl.fromBufferAttribute(a,r),e.distanceSqToSegment(Dl,Nl,Pc,Bd)>n)return;Pc.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Pc);if(!(c<t.near||c>t.far))return{distance:c,point:Bd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Od=new D,kd=new D;class J0 extends ql{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Od.fromBufferAttribute(e,s),kd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Od.distanceTo(kd);t.setAttribute("lineDistance",new yn(n,1))}else Kt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Z0 extends ql{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Em extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const zd=new Gt,Xh=new nr,Pa=new Vi,Ca=new D;class j0 extends Ie{constructor(t=new ze,e=new Em){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;zd.copy(s).invert(),Xh.copy(t.ray).applyMatrix4(zd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){const g=c.getX(p);Ca.fromBufferAttribute(u,g),Vd(Ca,g,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Ca.fromBufferAttribute(u,p),Vd(Ca,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vd(i,t,e,n,s,r,o){const a=Xh.distanceSqToPoint(i);if(a<e){const l=new D;Xh.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Am extends dn{constructor(t=[],e=Hr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qr extends dn{constructor(t,e,n=Bi,s,r,o,a=Qe,l=Qe,c,h=Ps,u=1){if(h!==Ps&&h!==Es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Rm extends qr{constructor(t,e=Bi,n=Hr,s,r,o=Qe,a=Qe,l,c=Ps){const h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Pm extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class na extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yn(c,3)),this.setAttribute("normal",new yn(h,3)),this.setAttribute("uv",new yn(u,2));function p(x,g,m,y,S,v,M,w,_,b,T){const E=v/_,A=M/b,P=v/2,I=M/2,C=w/2,R=_+1,F=b+1;let U=0,k=0;const z=new D;for(let H=0;H<F;H++){const G=H*A-I;for(let q=0;q<R;q++){const lt=q*E-P;z[x]=lt*y,z[g]=G*S,z[m]=C,c.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[m]=w>0?1:-1,h.push(z.x,z.y,z.z),u.push(q/_),u.push(1-H/b),U+=1}}for(let H=0;H<b;H++)for(let G=0;G<_;G++){const q=d+G+R*H,lt=d+G+R*(H+1),W=d+(G+1)+R*(H+1),Q=d+(G+1)+R*H;l.push(q,lt,Q),l.push(lt,W,Q),k+=6}a.addGroup(f,k,T),f+=k,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new na(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ia extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){const y=m*d-o;for(let S=0;S<c;S++){const v=S*u-r;p.push(v,-y,0),x.push(0,0,1),g.push(S/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){const S=y+c*m,v=y+c*(m+1),M=y+1+c*(m+1),w=y+1+c*m;f.push(S,v,w),f.push(v,M,w)}this.setIndex(f),this.setAttribute("position",new yn(p,3)),this.setAttribute("normal",new yn(x,3)),this.setAttribute("uv",new yn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.width,t.height,t.widthSegments,t.heightSegments)}}class Iu extends ze{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let u=t;const d=(e-t)/s,f=new D,p=new Jt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){const g=x*(n+1);for(let m=0;m<n;m++){const y=m+g,S=y,v=y+n+1,M=y+n+2,w=y+1;a.push(S,v,w),a.push(v,M,w)}}this.setIndex(a),this.setAttribute("position",new yn(l,3)),this.setAttribute("normal",new yn(c,3)),this.setAttribute("uv",new yn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Iu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Qs extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){const y=[],S=m/n,v=o+S*a,M=t*Math.cos(v),w=Math.sqrt(t*t-M*M);let _=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){const T=b/e,E=s+T*r;u.x=-w*Math.cos(E),u.y=M,u.z=w*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(T+_,1-S),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const S=h[m][y+1],v=h[m][y],M=h[m+1][y],w=h[m+1][y+1];(m!==0||o>0)&&f.push(S,v,w),(m!==n-1||l<Math.PI)&&f.push(v,M,w)}this.setIndex(f),this.setAttribute("position",new yn(p,3)),this.setAttribute("normal",new yn(x,3)),this.setAttribute("uv",new yn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function $r(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(Hd(s))s.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hd(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Pn(i){const t={};for(let e=0;e<i.length;e++){const n=$r(i[e]);for(const s in n)t[s]=n[s]}return t}function Hd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Q0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Cm(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const t_={clone:$r,merge:Pn};var e_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tr extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$r(t.uniforms),this.uniformsGroups=Q0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class i_ extends tr{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ki extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wh,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class xi extends ki{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){kr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class s_ extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class r_ extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Ss(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function o_(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Gd(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function a_(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}class Qr{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class l_ extends Qr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ad,endingEnd:ad}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ld:r=t,a=2*e-n;break;case cd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ld:o=t,l=2*n-e;break;case cd:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,S=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let M=0;M!==a;++M)r[M]=m*o[h+M]+y*o[c+M]+S*o[l+M]+v*o[u+M];return r}}class c_ extends Qr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}}class h_ extends Qr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class u_ extends Qr{interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-e)/(s-e),x=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*p;return r}const d=a*2,f=t-1;for(let p=0;p!==a;++p){const x=o[c+p],g=o[l+p],m=f*d+p*2,y=u[m],S=u[m+1],v=t*d+p*2,M=h[v],w=h[v+1],_=f_(n,e,y,M,s);r[p]=Lm(_,x,S,w,g)}return r}}function Lm(i,t,e,n,s){const r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function d_(i,t,e,n,s){const r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function f_(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){const a=Lm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;const l=d_(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class yi{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ss(e,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ss(t.times,Array),values:Ss(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Io(t.settings)&&(n.settings={inTangents:Ss(t.settings.inTangents,Array),outTangents:Ss(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new h_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new c_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new l_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){const e=new u_(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qo:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case rc:e=this.InterpolantFactoryMethodSmooth;break;case od:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return od}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Io(this.settings)&&(Wd(this.settings.inTangents,t),Wd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Io(this.settings)&&(Xd(this.settings.inTangents,t),Xd(this.settings.outTangents,t))}return this}trim(t,e){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&i0(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rc,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{const u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function Wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=$o;class to extends yi{constructor(t,e,n){super(t,e,n)}}to.prototype.ValueTypeName="bool";to.prototype.ValueBufferType=Array;to.prototype.DefaultInterpolation=qo;to.prototype.InterpolantFactoryMethodLinear=void 0;to.prototype.InterpolantFactoryMethodSmooth=void 0;class Im extends yi{constructor(t,e,n,s){super(t,e,n,s)}}Im.prototype.ValueTypeName="color";class Zo extends yi{constructor(t,e,n,s){super(t,e,n,s)}}Zo.prototype.ValueTypeName="number";class p_ extends Qr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e);let c=t*a;for(let h=c+a;c!==h;c+=4)jt.slerpFlat(r,0,o,c-a,o,c,l);return r}}class jo extends yi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new p_(this.times,this.values,this.getValueSize(),t)}}jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;class eo extends yi{constructor(t,e,n){super(t,e,n)}}eo.prototype.ValueTypeName="string";eo.prototype.ValueBufferType=Array;eo.prototype.DefaultInterpolation=qo;eo.prototype.InterpolantFactoryMethodLinear=void 0;eo.prototype.InterpolantFactoryMethodSmooth=void 0;class Fl extends yi{constructor(t,e,n,s){super(t,e,n,s)}}Fl.prototype.ValueTypeName="vector";class m_{constructor(t="",e=-1,n=[],s=qg){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=zi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(__(n[o]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(yi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=o_(l);l=Gd(l,1,h),c=Gd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Zo(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function g_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zo;case"vector":case"vector2":case"vector3":case"vector4":return Fl;case"color":return Im;case"quaternion":return jo;case"bool":case"boolean":return to;case"string":return eo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function __(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=g_(i.type);if(i.times===void 0){const n=[],s=[];a_(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Io(i.settings)&&(e.settings={inTangents:Ss(i.settings.inTangents,Float32Array),outTangents:Ss(i.settings.outTangents,Float32Array)}),e}const es={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(qd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!qd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function qd(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class x_{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const y_=new x_;class no{constructor(t){this.manager=t!==void 0?t:y_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}no.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yi={};class v_ extends Error{constructor(t,e){super(t),this.response=e}}class Dm extends no{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=es.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Yi[t]!==void 0){Yi[t].push({onLoad:e,onProgress:n,onError:s});return}Yi[t]=[],Yi[t].push({onLoad:e,onProgress:n,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Kt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Yi[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let x=0;const g=new ReadableStream({start(m){y();function y(){u.read().then(({done:S,value:v})=>{if(S)m.close();else{x+=v.byteLength;const M=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let w=0,_=h.length;w<_;w++){const b=h[w];b.onProgress&&b.onProgress(M)}m.enqueue(v),y()}},S=>{m.error(S)})}}});return new Response(g)}else throw new v_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{es.add(`file:${t}`,c);const h=Yi[t];delete Yi[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Yi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Yi[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const gr=new WeakMap;class M_ extends no{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=es.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=gr.get(o);u===void 0&&(u=[],gr.set(o,u)),u.push({onLoad:e,onError:s})}return o}const a=Ko("img");function l(){h(),e&&e(this);const u=gr.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}gr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),es.remove(`image:${t}`);const d=gr.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}gr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),es.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class S_ extends no{constructor(t){super(t)}load(t,e,n,s){const r=new dn,o=new M_(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class $l extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class b_ extends $l{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Cc=new Gt,$d=new D,Yd=new D;class Du{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jo,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;$d.setFromMatrixPosition(t.matrixWorld),e.position.copy($d),Yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cc,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Yo||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Cc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const La=new D,Ia=new jt,Mi=new D;class Nm extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(La,Ia,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Ia,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(La,Ia,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(La,Ia,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const xs=new D,Kd=new Jt,Jd=new Jt;class Un extends Nm{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,e){return this.getViewBounds(t,Kd,Jd),e.subVectors(Jd,Kd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Uo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class w_ extends Du{constructor(){super(new Un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Xr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class T_ extends $l{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new w_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class E_ extends Du{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}}class A_ extends $l{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new E_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Nu extends Nm{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class R_ extends Du{constructor(){super(new Nu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Fu extends $l{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new R_}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Oo{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const Lc=new WeakMap;class P_ extends no{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Kt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Kt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=es.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{Lc.has(o)===!0?(s&&s(Lc.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return es.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Lc.set(l,c),es.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});es.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const _r=-90,xr=1;class qh extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(_r,xr,t,e);s.layers=this.layers,this.add(s);const r=new Un(_r,xr,t,e);r.layers=this.layers,this.add(r);const o=new Un(_r,xr,t,e);o.layers=this.layers,this.add(o);const a=new Un(_r,xr,t,e);a.layers=this.layers,this.add(a);const l=new Un(_r,xr,t,e);l.layers=this.layers,this.add(l);const c=new Un(_r,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class C_ extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const Uu="\\[\\]\\.:\\/",L_=new RegExp("["+Uu+"]","g"),Bu="[^"+Uu+"]",I_="[^"+Uu.replace("\\.","")+"]",D_=/((?:WC+[\/:])*)/.source.replace("WC",Bu),N_=/(WCOD+)?/.source.replace("WCOD",I_),F_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),U_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),B_=new RegExp("^"+D_+N_+F_+U_+"$"),O_=["material","materials","bones","map"];class k_{constructor(t,e,n){const s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class be{constructor(t,e,n){this.path=e,this.parsedPath=n||be.parseTrackName(e),this.node=be.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new be.Composite(t,e,n):new be(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(L_,"")}static parseTrackName(t){const e=B_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);O_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=be.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[s];if(o===void 0){const c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}be.Composite=k_;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Zd=new Gt;class Ou{constructor(t,e,n=0,s=1/0){this.ray=new nr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Eu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zd),this}intersectObject(t,e=!0,n=[]){return $h(t,this,n,e),n.sort(jd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)$h(t[s],this,n,e);return n.sort(jd),n}}function jd(i,t){return i.distance-t.distance}function $h(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)$h(r[o],t,e,!0)}}class z_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Kt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}class Qd{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const tf=new D,Da=new D,yr=new D,vr=new D,Ic=new D,V_=new D,H_=new D;class os{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){tf.subVectors(t,this.start),Da.subVectors(this.end,this.start);const n=Da.dot(Da);if(n===0)return 0;let r=Da.dot(tf)/n;return e&&(r=se(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=V_,n=H_){const s=10000000000000001e-32;let r,o;const a=this.start,l=t.start,c=this.end,h=t.end;yr.subVectors(c,a),vr.subVectors(h,l),Ic.subVectors(a,l);const u=yr.dot(yr),d=vr.dot(vr),f=vr.dot(Ic);if(u<=s&&d<=s)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(u<=s)r=0,o=f/d,o=se(o,0,1);else{const p=yr.dot(Ic);if(d<=s)o=0,r=se(-p/u,0,1);else{const x=yr.dot(vr),g=u*d-x*x;g!==0?r=se((x*f-p*d)/g,0,1):r=0,o=(x*r+f)/d,o<0?(o=0,r=se(-p/u,0,1)):o>1&&(o=1,r=se((x-p)/u,0,1))}}return e.copy(a).addScaledVector(yr,r),n.copy(l).addScaledVector(vr,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class G_ extends Ls{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function ef(i,t,e,n){const s=W_(n);switch(e){case dm:return i*t;case xu:return i*t/s.components*s.byteLength;case yu:return i*t/s.components*s.byteLength;case js:return i*t*2/s.components*s.byteLength;case vu:return i*t*2/s.components*s.byteLength;case fm:return i*t*3/s.components*s.byteLength;case pi:return i*t*4/s.components*s.byteLength;case Mu:return i*t*4/s.components*s.byteLength;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _l:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ph:case gh:return Math.max(i,16)*Math.max(t,8)/4;case fh:case mh:return Math.max(i,8)*Math.max(t,8)/2;case _h:case xh:case vh:case Mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yh:case Rl:case Sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Th:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bh:case Oh:case kh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zh:case Vh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Pl:case Hh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W_(i){switch(i){case Hn:case lm:return{byteLength:1,components:1};case Xo:case cm:case Oi:return{byteLength:2,components:1};case gu:case _u:return{byteLength:2,components:4};case Bi:case mu:case ni:return{byteLength:4,components:1};case hm:case um:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ea}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ea);function Fm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function X_(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var q_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$_=`#ifdef USE_ALPHAHASH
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
#endif`,Y_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,K_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j_=`#ifdef USE_AOMAP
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
#endif`,Q_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tx=`#ifdef USE_BATCHING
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
#endif`,ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rx=`#ifdef USE_IRIDESCENCE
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
#endif`,ox=`#ifdef USE_BUMPMAP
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
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mx=`#define PI 3.141592653589793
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
} // validated`,gx=`vec3 transformedNormal = objectNormal;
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
#endif`,_x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ix=`#ifdef USE_GRADIENTMAP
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
}`,Dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ux=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hx=`PhysicalMaterial material;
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
#endif`,Gx=`uniform sampler2D dfgLUT;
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
}`,Wx=`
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
#endif`,Xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,qx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ey=`#if defined( USE_POINTS_UV )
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
#endif`,ny=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ry=`#if defined( USE_MORPHCOLORS )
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
#endif`,oy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ay=`#ifdef USE_MORPHTARGETS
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
#endif`,ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,py=`#ifdef USE_NORMALMAP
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
#endif`,my=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,My=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,by=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cy=`float getShadowMask() {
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
}`,Ly=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iy=`#ifdef USE_SKINNING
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
#endif`,Dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ny=`#ifdef USE_SKINNING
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
#endif`,Fy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,By=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Oy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ky=`#ifdef USE_TRANSMISSION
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
#endif`,zy=`#ifdef USE_TRANSMISSION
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
#endif`,Vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qy=`uniform sampler2D t2D;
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yy=`uniform float backgroundBlurriness;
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`#include <common>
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
}`,jy=`#if DEPTH_PACKING == 3200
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
}`,Qy=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`uniform float scale;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#define LAMBERT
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define MATCAP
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
}`,hv=`#define MATCAP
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
}`,uv=`#define NORMAL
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
}`,dv=`#define NORMAL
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
}`,fv=`#define PHONG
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
}`,pv=`#define PHONG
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
}`,mv=`#define STANDARD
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
}`,gv=`#define STANDARD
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
}`,_v=`#define TOON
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
}`,xv=`#define TOON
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
}`,yv=`uniform float size;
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
}`,vv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,Sv=`uniform vec3 color;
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
}`,bv=`uniform float rotation;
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
}`,wv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:q_,alphahash_pars_fragment:$_,alphamap_fragment:Y_,alphamap_pars_fragment:K_,alphatest_fragment:J_,alphatest_pars_fragment:Z_,aomap_fragment:j_,aomap_pars_fragment:Q_,batching_pars_vertex:tx,batching_vertex:ex,begin_vertex:nx,beginnormal_vertex:ix,bsdfs:sx,iridescence_fragment:rx,bumpmap_pars_fragment:ox,clipping_planes_fragment:ax,clipping_planes_pars_fragment:lx,clipping_planes_pars_vertex:cx,clipping_planes_vertex:hx,color_fragment:ux,color_pars_fragment:dx,color_pars_vertex:fx,color_vertex:px,common:mx,defaultnormal_vertex:gx,displacementmap_pars_vertex:_x,displacementmap_vertex:xx,emissivemap_fragment:yx,emissivemap_pars_fragment:vx,colorspace_fragment:Mx,colorspace_pars_fragment:Sx,envmap_fragment:bx,envmap_common_pars_fragment:wx,envmap_pars_fragment:Tx,envmap_pars_vertex:Ex,envmap_physical_pars_fragment:Bx,envmap_vertex:Ax,fog_vertex:Rx,fog_pars_vertex:Px,fog_fragment:Cx,fog_pars_fragment:Lx,gradientmap_pars_fragment:Ix,lightmap_pars_fragment:Dx,lights_lambert_fragment:Nx,lights_lambert_pars_fragment:Fx,lights_pars_begin:Ux,lights_toon_fragment:Ox,lights_toon_pars_fragment:kx,lights_phong_fragment:zx,lights_phong_pars_fragment:Vx,lights_physical_fragment:Hx,lights_physical_pars_fragment:Gx,lights_fragment_begin:Wx,lights_fragment_maps:Xx,lights_fragment_end:qx,lightprobes_pars_fragment:$x,logdepthbuf_fragment:Yx,logdepthbuf_pars_fragment:Kx,logdepthbuf_pars_vertex:Jx,logdepthbuf_vertex:Zx,map_fragment:jx,map_pars_fragment:Qx,map_particle_fragment:ty,map_particle_pars_fragment:ey,metalnessmap_fragment:ny,metalnessmap_pars_fragment:iy,morphinstance_vertex:sy,morphcolor_vertex:ry,morphnormal_vertex:oy,morphtarget_pars_vertex:ay,morphtarget_vertex:ly,normal_fragment_begin:cy,normal_fragment_maps:hy,normal_pars_fragment:uy,normal_pars_vertex:dy,normal_vertex:fy,normalmap_pars_fragment:py,clearcoat_normal_fragment_begin:my,clearcoat_normal_fragment_maps:gy,clearcoat_pars_fragment:_y,iridescence_pars_fragment:xy,opaque_fragment:yy,packing:vy,premultiplied_alpha_fragment:My,project_vertex:Sy,dithering_fragment:by,dithering_pars_fragment:wy,roughnessmap_fragment:Ty,roughnessmap_pars_fragment:Ey,shadowmap_pars_fragment:Ay,shadowmap_pars_vertex:Ry,shadowmap_vertex:Py,shadowmask_pars_fragment:Cy,skinbase_vertex:Ly,skinning_pars_vertex:Iy,skinning_vertex:Dy,skinnormal_vertex:Ny,specularmap_fragment:Fy,specularmap_pars_fragment:Uy,tonemapping_fragment:By,tonemapping_pars_fragment:Oy,transmission_fragment:ky,transmission_pars_fragment:zy,uv_pars_fragment:Vy,uv_pars_vertex:Hy,uv_vertex:Gy,worldpos_vertex:Wy,background_vert:Xy,background_frag:qy,backgroundCube_vert:$y,backgroundCube_frag:Yy,cube_vert:Ky,cube_frag:Jy,depth_vert:Zy,depth_frag:jy,distance_vert:Qy,distance_frag:tv,equirect_vert:ev,equirect_frag:nv,linedashed_vert:iv,linedashed_frag:sv,meshbasic_vert:rv,meshbasic_frag:ov,meshlambert_vert:av,meshlambert_frag:lv,meshmatcap_vert:cv,meshmatcap_frag:hv,meshnormal_vert:uv,meshnormal_frag:dv,meshphong_vert:fv,meshphong_frag:pv,meshphysical_vert:mv,meshphysical_frag:gv,meshtoon_vert:_v,meshtoon_frag:xv,points_vert:yv,points_frag:vv,shadow_vert:Mv,shadow_frag:Sv,sprite_vert:bv,sprite_frag:wv},Ut={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Li={basic:{uniforms:Pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Pn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Pn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Pn([Ut.points,Ut.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Pn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Pn([Ut.common,Ut.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Pn([Ut.sprite,Ut.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Pn([Ut.common,Ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Pn([Ut.lights,Ut.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Li.physical={uniforms:Pn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Na={r:0,b:0,g:0},Tv=new Gt,Um=new ae;Um.set(-1,0,0,0,1,0,0,0,1);function Ev(i,t,e,n,s,r){const o=new ee(0);let a=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){const v=y.backgroundBlurriness>0;S=t.get(S,v)}return S}function p(y){let S=!1;const v=f(y);v===null?g(o,a):v&&v.isColor&&(g(v,1),S=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,S){const v=f(S);v&&v.isCubeTexture?(c===void 0&&(c=new Ue(new na(1,1,1),new tr({name:"BackgroundCubeMaterial",uniforms:$r(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Tv.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Um),c.material.toneMapped=fe.getTransfer(v.colorSpace)!==Se,(h!==v||u!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ue(new ia(2,2),new tr({name:"BackgroundMaterial",uniforms:$r(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=fe.getTransfer(v.colorSpace)!==Se,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,S){y.getRGB(Na,Cm(i)),e.buffers.color.setClear(Na.r,Na.g,Na.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:p,addToRenderList:x,dispose:m}}function Av(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(A,P,I,C,R){let F=!1;const U=u(A,C,I,P);r!==U&&(r=U,c(r.object)),F=f(A,C,I,R),F&&p(A,C,I,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(A,P,I,C),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,P,I,C){const R=C.wireframe===!0;let F=n[P.id];F===void 0&&(F={},n[P.id]=F);const U=A.isInstancedMesh===!0?A.id:0;let k=F[U];k===void 0&&(k={},F[U]=k);let z=k[I.id];z===void 0&&(z={},k[I.id]=z);let H=z[R];return H===void 0&&(H=d(l()),z[R]=H),H}function d(A){const P=[],I=[],C=[];for(let R=0;R<e;R++)P[R]=0,I[R]=0,C[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:C,object:A,attributes:{},index:null}}function f(A,P,I,C){const R=r.attributes,F=P.attributes;let U=0;const k=I.getAttributes();for(const z in k)if(k[z].location>=0){const G=R[z];let q=F[z];if(q===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),G===void 0||G.attribute!==q||q&&G.data!==q.data)return!0;U++}return r.attributesNum!==U||r.index!==C}function p(A,P,I,C){const R={},F=P.attributes;let U=0;const k=I.getAttributes();for(const z in k)if(k[z].location>=0){let G=F[z];G===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(G=A.instanceColor));const q={};q.attribute=G,G&&G.data&&(q.data=G.data),R[z]=q,U++}r.attributes=R,r.attributesNum=U,r.index=C}function x(){const A=r.newAttributes;for(let P=0,I=A.length;P<I;P++)A[P]=0}function g(A){m(A,0)}function m(A,P){const I=r.newAttributes,C=r.enabledAttributes,R=r.attributeDivisors;I[A]=1,C[A]===0&&(i.enableVertexAttribArray(A),C[A]=1),R[A]!==P&&(i.vertexAttribDivisor(A,P),R[A]=P)}function y(){const A=r.newAttributes,P=r.enabledAttributes;for(let I=0,C=P.length;I<C;I++)P[I]!==A[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function S(A,P,I,C,R,F,U){U===!0?i.vertexAttribIPointer(A,P,I,R,F):i.vertexAttribPointer(A,P,I,C,R,F)}function v(A,P,I,C){x();const R=C.attributes,F=I.getAttributes(),U=P.defaultAttributeValues;for(const k in F){const z=F[k];if(z.location>=0){let H=R[k];if(H===void 0&&(k==="instanceMatrix"&&A.instanceMatrix&&(H=A.instanceMatrix),k==="instanceColor"&&A.instanceColor&&(H=A.instanceColor)),H!==void 0){const G=H.normalized,q=H.itemSize,lt=t.get(H);if(lt===void 0)continue;const W=lt.buffer,Q=lt.type,ut=lt.bytesPerElement,Et=Q===i.INT||Q===i.UNSIGNED_INT||H.gpuType===mu;if(H.isInterleavedBufferAttribute){const ft=H.data,ct=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Ft=H.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Rt=0;Rt<z.locationSize;Rt++)m(z.location+Rt,ft.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Rt=0;Rt<z.locationSize;Rt++)g(z.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Rt=0;Rt<z.locationSize;Rt++)S(z.location+Rt,q/z.locationSize,Q,G,ct*ut,(Ft+q/z.locationSize*Rt)*ut,Et)}else{if(H.isInstancedBufferAttribute){for(let ft=0;ft<z.locationSize;ft++)m(z.location+ft,H.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ft=0;ft<z.locationSize;ft++)g(z.location+ft);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ft=0;ft<z.locationSize;ft++)S(z.location+ft,q/z.locationSize,Q,G,q*ut,q/z.locationSize*ft*ut,Et)}}else if(U!==void 0){const G=U[k];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(z.location,G);break;case 3:i.vertexAttrib3fv(z.location,G);break;case 4:i.vertexAttrib4fv(z.location,G);break;default:i.vertexAttrib1fv(z.location,G)}}}}y()}function M(){T();for(const A in n){const P=n[A];for(const I in P){const C=P[I];for(const R in C){const F=C[R];for(const U in F)h(F[U].object),delete F[U];delete C[R]}}delete n[A]}}function w(A){if(n[A.id]===void 0)return;const P=n[A.id];for(const I in P){const C=P[I];for(const R in C){const F=C[R];for(const U in F)h(F[U].object),delete F[U];delete C[R]}}delete n[A.id]}function _(A){for(const P in n){const I=n[P];for(const C in I){const R=I[C];if(R[A.id]===void 0)continue;const F=R[A.id];for(const U in F)h(F[U].object),delete F[U];delete R[A.id]}}}function b(A){for(const P in n){const I=n[P],C=A.isInstancedMesh===!0?A.id:0,R=I[C];if(R!==void 0){for(const F in R){const U=R[F];for(const k in U)h(U[k].object),delete U[k];delete R[F]}delete I[C],Object.keys(I).length===0&&delete n[P]}}}function T(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:E,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Rv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Pv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==pi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const b=_===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Hn&&_!==ni&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:M,samples:w}}function Cv(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new zn,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{const y=r?0:n,S=y*4;let v=m.clippingState||null;l.value=v,v=h(p,d,S,f);for(let M=0;M!==S;++M)v[M]=e[M];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,p!==!0||g===null){const m=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,v=f;S!==x;++S,v+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}class ku extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Am(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new na(5,5,5),r=new tr({name:"CubemapFromEquirect",uniforms:$r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:Or});r.uniforms.tEquirect.value=e;const o=new Ue(s,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=xn),new qh(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const nf=256,Lv=3,Iv=20,Bm=256,Om=16,Dv=3,Nv=new D,Fv=new ee;class Ul{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qh(1,10,null),this._boxMesh=new Ue(new na(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Nv}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Fv));const g=new qh(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=of(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(nf,vm(t))}_fromTexture(t,e){t.mapping===Hr||t.mapping===Wo?this._setSize(t.image.length===0?nf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=sf(t,!1,!1),n=Math.log2(t)-Lv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Hr||t.mapping===Wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=of()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Uv(),this._integrationMaterial=Bv());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Om);for(let o=0;o<=n;o++){const a=Ul.lodToRoughness(o,n);if(o>n-Dv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(Bm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ov());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function sf(i,t,e){return new ku(i,{minFilter:Di,generateMipmaps:t,type:Oi,colorSpace:$n,depthBuffer:e})}function sa(i,t,e){return new tr({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Cn,blending:Or,depthTest:!1,depthWrite:!1})}function Uv(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bm}u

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
	`)}function Bv(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Om}},`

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
	`)}function Ov(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Iv}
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
	`)}function rf(){return sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function of(){return sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===ic||f===sc)if(t.has(d)){const p=t.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const x=new ku(p.height);return x.fromEquirectangularTexture(i,d),t.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===ic||f===sc,x=f===Hr||f===Wo;if(p||x){let g=e.get(d);const m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Ul(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new Ul(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,f){return f===ic?d.mapping=Hr:f===sc&&(d.mapping=Wo),d}function l(d){let f=0;const p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function zv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&kr("WebGLRenderer: "+n+" extension not supported."),s}}}function Vv(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);const x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(p){const x=p.attributes;for(const g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(p){const x=p.index,g=p.attributes.position;let m=0;if(g===void 0)return;const y=x!==null?x.array.length:g.array.length/3-1,S=g.count>=65535?wm:bm,v=new S(Math.ceil(y/3)*6,1),M=v.array;if(x!==null){const _=x.array;m=x.version;for(let b=0,T=0;b<y;b+=3){const E=_[b+0],A=_[b+1],P=_[b+2];M[T++]=E,M[T++]=A,M[T++]=A,M[T++]=P,M[T++]=P,M[T++]=E}}else{m=g.version;for(let _=0,b=0;_<y;_+=3){const T=_+0,E=_+1,A=_+2;M[b++]=T,M[b++]=E,M[b++]=E,M[b++]=A,M[b++]=A,M[b++]=T}}v.version=m;const w=r.get(p);w&&t.remove(w),r.set(p,v)}function d(p){const x=r.get(p);if(x){const g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(const p in s){const x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Hv(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Gv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wv(i,t,e){const n=new WeakMap,s=new Re;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let T=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;f===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const w=new Float32Array(v*M*4*u),_=new Mm(w,v,M,u);_.type=ni,_.needsUpdate=!0;const b=S*4;for(let E=0;E<u;E++){const A=g[E],P=m[E],I=y[E],C=v*M*4*E;for(let R=0;R<A.count;R++){const F=R*b;f===!0&&(s.fromBufferAttribute(A,R),w[C+F+0]=s.x,w[C+F+1]=s.y,w[C+F+2]=s.z,w[C+F+3]=0),p===!0&&(s.fromBufferAttribute(P,R),w[C+F+4]=s.x,w[C+F+5]=s.y,w[C+F+6]=s.z,w[C+F+7]=0),x===!0&&(s.fromBufferAttribute(I,R),w[C+F+8]=s.x,w[C+F+9]=s.y,w[C+F+10]=s.z,w[C+F+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new Jt(v,M)},n.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Xv(i,t,e,n,s){let r=new WeakMap;function o(c){const h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}const qv={[tm]:"LINEAR_TONE_MAPPING",[em]:"REINHARD_TONE_MAPPING",[nm]:"CINEON_TONE_MAPPING",[pu]:"ACES_FILMIC_TONE_MAPPING",[sm]:"AGX_TONE_MAPPING",[rm]:"NEUTRAL_TONE_MAPPING",[im]:"CUSTOM_TONE_MAPPING"};function $v(i,t,e,n,s,r){const o=new Ni(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const h=new ze;h.setAttribute("position",new yn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yn([0,2,0,0,2,0],2));const u=new i_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ue(h,u),f=new Nu(-1,1,1,-1,0,1);let p=null,x=null,g=!1,m,y=null,S=[],v=!1;this.setSize=function(M,w){o.setSize(M,w),a!==null&&a.setSize(M,w),l!==null&&l.setSize(M,w);for(let _=0;_<S.length;_++){const b=S[_];b.setSize&&b.setSize(M,w)}},this.setEffects=function(M){S=M,v=S.length>0&&S[0].isRenderPass===!0;const w=o.width,_=o.height;S.length>0&&a===null&&(a=new Ni(w,_,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new Ni(w,_,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&S.some(T=>T.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new qr(w,_),r===!0&&(c.format=Es,c.type=Wr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let T=0;T<S.length;T++){const E=S[T];E.setSize&&E.setSize(w,_),b&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(M,w){if(g||M.toneMapping===ns&&S.length===0)return!1;if(y=w,w!==null){const _=w.width,b=w.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return v===!1&&M.setRenderTarget(o),m=M.toneMapping,M.toneMapping=ns,!0},this.hasRenderPass=function(){return v},this.end=function(M,w){M.toneMapping=m,g=!0;let _=o,b=a;for(let T=0;T<S.length;T++){const E=S[T];E.enabled!==!1&&(E.render(M,b,_,w),E.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},fe.getTransfer(p)===Se&&(u.defines.SRGB_TRANSFER="");const T=qv[x];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,M.setRenderTarget(y),M.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const km=new dn,zm=new qr(1,1),Vm=new Rm(1),Hm=new Mm,Gm=new A0,Wm=new Am,af=[],lf=[],cf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function io(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=af[s];if(r===void 0&&(r=new Float32Array(s),af[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yl(i,t){let e=lf[t];e===void 0&&(e=new Int32Array(t),lf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Yv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function Jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function Zv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function jv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;uf.set(n),i.uniformMatrix2fv(this.addr,!1,uf),rn(e,n)}}function Qv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;hf.set(n),i.uniformMatrix3fv(this.addr,!1,hf),rn(e,n)}}function tM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;cf.set(n),i.uniformMatrix4fv(this.addr,!1,cf),rn(e,n)}}function eM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function iM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function sM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function rM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function oM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function aM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function lM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Kl(i){return i.version===0&&(i.compareFunction=_m,i.needsUpdate=!0),i}function cM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kl(zm):r=km,e.setTexture2D(t||r,s)}function hM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gm,s)}function uM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kl(Vm):r=Wm,e.setTextureCube(t||r,s)}function dM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hm,s)}function fM(i){switch(i){case 5126:return Yv;case 35664:return Kv;case 35665:return Jv;case 35666:return Zv;case 35674:return jv;case 35675:return Qv;case 35676:return tM;case 5124:case 35670:return eM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return sM;case 5125:return rM;case 36294:return oM;case 36295:return aM;case 36296:return lM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return hM;case 35680:case 36300:case 36308:case 36293:return uM;case 36289:case 36303:case 36311:case 36292:return dM}}function pM(i,t){i.uniform1fv(this.addr,t)}function mM(i,t){const e=io(t,this.size,2);i.uniform2fv(this.addr,e)}function gM(i,t){const e=io(t,this.size,3);i.uniform3fv(this.addr,e)}function _M(i,t){const e=io(t,this.size,4);i.uniform4fv(this.addr,e)}function xM(i,t){const e=io(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yM(i,t){const e=io(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vM(i,t){const e=io(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function MM(i,t){i.uniform1iv(this.addr,t)}function SM(i,t){i.uniform2iv(this.addr,t)}function bM(i,t){i.uniform3iv(this.addr,t)}function wM(i,t){i.uniform4iv(this.addr,t)}function TM(i,t){i.uniform1uiv(this.addr,t)}function EM(i,t){i.uniform2uiv(this.addr,t)}function AM(i,t){i.uniform3uiv(this.addr,t)}function RM(i,t){i.uniform4uiv(this.addr,t)}function PM(i,t,e){const n=this.cache,s=t.length,r=Yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Kl(zm):o=km;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function CM(i,t,e){const n=this.cache,s=t.length,r=Yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gm,r[o])}function LM(i,t,e){const n=this.cache,s=t.length,r=Yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Kl(Vm):o=Wm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function IM(i,t,e){const n=this.cache,s=t.length,r=Yl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hm,r[o])}function DM(i){switch(i){case 5126:return pM;case 35664:return mM;case 35665:return gM;case 35666:return _M;case 35674:return xM;case 35675:return yM;case 35676:return vM;case 5124:case 35670:return MM;case 35667:case 35671:return SM;case 35668:case 35672:return bM;case 35669:case 35673:return wM;case 5125:return TM;case 36294:return EM;case 36295:return AM;case 36296:return RM;case 35678:case 36198:case 36298:case 36306:case 35682:return PM;case 35679:case 36299:case 36307:return CM;case 35680:case 36300:case 36308:case 36293:return LM;case 36289:case 36303:case 36311:case 36292:return IM}}class NM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fM(e.type)}}class FM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=DM(e.type)}}class UM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Dc=/(\w+)(\])?(\[|\.)?/g;function df(i,t){i.seq.push(t),i.map[t.id]=t}function BM(i,t,e){const n=i.name,s=n.length;for(Dc.lastIndex=0;;){const r=Dc.exec(n),o=Dc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){df(e,c===void 0?new NM(a,i,t):new FM(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new UM(a),df(e,u)),e=u}}}class yl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);BM(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function ff(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const OM=37297;let kM=0;function zM(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const pf=new ae;function VM(i){fe._getMatrix(pf,fe.workingColorSpace,i);const t=`mat3( ${pf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Cl:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+zM(i.getShaderSource(t),a)}else return r}function HM(i,t){const e=VM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const GM={[tm]:"Linear",[em]:"Reinhard",[nm]:"Cineon",[pu]:"ACESFilmic",[sm]:"AgX",[rm]:"Neutral",[im]:"Custom"};function WM(i,t){const e=GM[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fa=new D;function XM(){fe.getLuminanceCoefficients(Fa);const i=Fa.x.toFixed(4),t=Fa.y.toFixed(4),e=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function $M(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function YM(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Do(i){return i!==""}function gf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function _f(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const KM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(i){return i.replace(KM,JM)}function JM(i,t){const e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yh(e)}const ZM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xf(i){return i.replace(ZM,jM)}function jM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const QM={[fl]:"SHADOWMAP_TYPE_PCF",[Co]:"SHADOWMAP_TYPE_VSM"};function tS(i){return QM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const eS={[Wo]:"ENVMAP_MODE_REFRACTION"};function nS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":eS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const iS={[Qp]:"ENVMAP_BLENDING_MULTIPLY",[Gg]:"ENVMAP_BLENDING_MIX",[Wg]:"ENVMAP_BLENDING_ADD"};function sS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":iS[i.combine]||"ENVMAP_BLENDING_NONE"}function rS(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=tS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nS(e),u=sS(e),d=qM(e),f=$M(r),p=s.createProgram();let x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Do).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Do).join(`
`),g.length>0&&(g+=`
`)):(x=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),g=[yf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ns?"#define TONE_MAPPING":"",e.toneMapping!==ns?ce.tonemapping_pars_fragment:"",e.toneMapping!==ns?WM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,HM("linearToOutputTexel",e.outputColorSpace),XM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Do).join(`
`)),o=Yh(o),o=gf(o,e),o=_f(o,e),a=Yh(a),a=gf(a,e),a=_f(a,e),o=xf(o),a=xf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=m+x+o,S=m+g+a,v=ff(s,s.VERTEX_SHADER,y),M=ff(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,M),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(E){if(i.debug.checkShaderErrors){const A=s.getProgramInfoLog(p)||"",P=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(M)||"",C=A.trim(),R=P.trim(),F=I.trim();let U=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,M);else{const z=mf(s,v,"vertex"),H=mf(s,M,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+C+`
`+z+`
`+H)}else C!==""?Kt("WebGLProgram: Program Info Log:",C):(R===""||F==="")&&(k=!1);k&&(E.diagnostics={runnable:U,programLog:C,vertexShader:{log:R,prefix:x},fragmentShader:{log:F,prefix:g}})}s.deleteShader(v),s.deleteShader(M),_=new yl(s,p),b=YM(s,p)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,OM)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kM++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=M,this}let oS=0;class aS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new lS(t),e.set(t,n)),n}}class lS{constructor(t){this.id=oS++,this.code=t,this.usedTimes=0}}function cS(i){return i===js||i===Rl||i===Pl}function hS(i,t,e,n,s,r){const o=new Eu,a=new aS,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,b,T,E,A,P){const I=E.fog,C=A.geometry,R=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=t.get(_.envMap||R,F),k=d[_.type];let z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&Kt("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));const H=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,G=H!==void 0?H.length:0;let q=0;C.morphAttributes.position!==void 0&&(q=1),C.morphAttributes.normal!==void 0&&(q=2),C.morphAttributes.color!==void 0&&(q=3);let lt,W,Q,ut;if(k){const Nt=Li[k];lt=Nt.vertexShader,W=Nt.fragmentShader}else{lt=_.vertexShader,W=_.fragmentShader;const Nt=a.getVertexShaderStage(_),pe=a.getFragmentShaderStage(_);a.update(_,Nt,pe),Q=Nt.id,ut=pe.id}const Et=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),ct=A.isInstancedMesh===!0,Ft=A.isBatchedMesh===!0,Rt=!!_.map,$t=!!_.matcap,Qt=!!U,Wt=Qt&&U.isPMREMTexture===!0,ne=!!_.aoMap,tt=!!_.lightMap,ot=!!_.bumpMap&&_.wireframe===!1,dt=!!_.normalMap,Mt=!!_.displacementMap,yt=!!_.emissiveMap,$=!!_.metalnessMap,pt=!!_.roughnessMap,gt=_.anisotropy>0,O=_.clearcoat>0,Lt=_.diffuseRoughness>0,Pt=_.dispersion>0,kt=_.retroreflectivity>0,ht=_.iridescence>0,Zt=_.sheen>0,wt=_.transmission>0,Ct=gt&&!!_.anisotropyMap,B=O&&!!_.clearcoatMap,L=O&&!!_.clearcoatNormalMap,Y=O&&!!_.clearcoatRoughnessMap,mt=Lt&&!!_.diffuseRoughnessMap,at=ht&&!!_.iridescenceMap,xt=ht&&!!_.iridescenceThicknessMap,vt=Zt&&!!_.sheenColorMap,et=Zt&&!!_.sheenRoughnessMap,rt=!!_.specularMap,St=!!_.specularColorMap,V=!!_.specularIntensityMap,it=wt&&!!_.transmissionMap,nt=wt&&!!_.thicknessMap,At=!!_.gradientMap,Tt=!!_.alphaMap,_t=_.alphaTest>0,Xt=!!_.alphaHash,re=!!_.extensions;let bt=ns;_.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(bt=i.toneMapping);const Yt=Wt?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,ie={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:lt,fragmentShader:W,defines:_.defines,customVertexShaderID:Q,customFragmentShaderID:ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:Ft,batchingColor:Ft&&A._colorsTexture!==null,instancing:ct,instancingColor:ct&&A.instanceColor!==null,instancingMorph:ct&&A.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Rt,matcap:$t,envMap:Qt,envMapMode:Qt&&U.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Yt.length-1:null,envMapSize:Wt?Yt[0].width:null,aoMap:ne,lightMap:tt,bumpMap:ot,normalMap:dt,displacementMap:Mt,emissiveMap:yt,normalMapObjectSpace:dt&&_.normalMapType===Kg,normalMapTangentSpace:dt&&_.normalMapType===Wh,packedNormalMap:dt&&_.normalMapType===Wh&&cS(_.normalMap.format),metalnessMap:$,roughnessMap:pt,anisotropy:gt,anisotropyMap:Ct,clearcoat:O,clearcoatMap:B,clearcoatNormalMap:L,clearcoatRoughnessMap:Y,diffuseRoughness:Lt,diffuseRoughnessMap:mt,dispersion:Pt,retroreflection:kt,iridescence:ht,iridescenceMap:at,iridescenceThicknessMap:xt,sheen:Zt,sheenColorMap:vt,sheenRoughnessMap:et,specularMap:rt,specularColorMap:St,specularIntensityMap:V,transmission:wt,transmissionMap:it,thicknessMap:nt,gradientMap:At,opaque:_.transparent===!1&&_.blending===Fo&&_.alphaToCoverage===!1,alphaMap:Tt,alphaTest:_t,alphaHash:Xt,combine:_.combine,mapUv:Rt&&f(_.map.channel),aoMapUv:ne&&f(_.aoMap.channel),lightMapUv:tt&&f(_.lightMap.channel),bumpMapUv:ot&&f(_.bumpMap.channel),normalMapUv:dt&&f(_.normalMap.channel),displacementMapUv:Mt&&f(_.displacementMap.channel),emissiveMapUv:yt&&f(_.emissiveMap.channel),metalnessMapUv:$&&f(_.metalnessMap.channel),roughnessMapUv:pt&&f(_.roughnessMap.channel),anisotropyMapUv:Ct&&f(_.anisotropyMap.channel),clearcoatMapUv:B&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:L&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:at&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(_.sheenRoughnessMap.channel),specularMapUv:rt&&f(_.specularMap.channel),specularColorMapUv:St&&f(_.specularColorMap.channel),specularIntensityMapUv:V&&f(_.specularIntensityMap.channel),transmissionMapUv:it&&f(_.transmissionMap.channel),thicknessMapUv:nt&&f(_.thicknessMap.channel),alphaMapUv:Tt&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(dt||gt),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(Rt||Tt),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&dt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:P.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:Rt&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===Se,decodeVideoTextureEmissive:yt&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===Se,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Vn,flipSided:_.side===Cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)b.push(T),b.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){const b=d[_.type];let T;if(b){const E=Li[b];T=t_.clone(E.uniforms)}else T=_.uniforms;return T}function S(_,b){let T=h.get(b);return T!==void 0?++T.usedTimes:(T=new rS(i,b,_,s),c.push(T),h.set(b,T)),T}function v(_){if(--_.usedTimes===0){const b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function M(_){a.remove(_)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:w}}function uS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function dS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function vf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,g,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=g,y.group=m),t++,y}function l(d,f,p,x,g,m,y){y.reversedDepth===!0&&(g=-g);const S=a(d,f,p,x,g,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,f,p,x,g,m){const y=a(d,f,p,x,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||dS),n.length>1&&n.sort(f||vf),s.length>1&&s.sort(f||vf)}function u(){for(let d=t,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function fS(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Mf,i.set(n,[o])):s>=r.length?(o=new Mf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function pS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new ee};break;case"SpotLight":e={position:new D,direction:new D,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function mS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let gS=0;function _S(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xS(i){const t=new pS,e=mS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new Gt,o=new Gt;function a(c){let h=0,u=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,y=0,S=0,v=0,M=0,w=0,_=0,b=0,T=0,E=0;c.sort(_S);for(let P=0,I=c.length;P<I;P++){const C=c[P],R=C.color,F=C.intensity,U=C.distance;let k=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===js?k=C.shadow.map.texture:k=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=R.r*F,u+=R.g*F,d+=R.b*F;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],F);E++}else if(C.isSunLight){const z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const H=C.shadow,G=e.get(C);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=k;const q=H.getViewportCount();for(let lt=0;lt<q;lt++)n.sunShadowMatrix[x+lt]=H.getMatrix(lt),n.sunShadowCascade[x+lt]=H._cascadeData[lt];x+=q,p++}n.sun[f]=z,f++}else if(C.isDirectionalLight){const z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const H=C.shadow,G=e.get(C);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=C.shadow.matrix,M++}n.directional[g]=z,g++}else if(C.isSpotLight){const z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(R).multiplyScalar(F),z.distance=U,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[y]=z;const H=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,H.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[y]=H.matrix,C.castShadow){const G=e.get(C);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=k,_++}y++}else if(C.isRectAreaLight){const z=t.get(C);z.color.copy(R).multiplyScalar(F),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[S]=z,S++}else if(C.isPointLight){const z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){const H=C.shadow,G=e.get(C);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=C.shadow.matrix,w++}n.point[m]=z,m++}else if(C.isHemisphereLight){const z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(F),z.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[v]=z,v++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==y||A.rectAreaLength!==S||A.hemiLength!==v||A.numSunShadows!==p||A.numDirectionalShadows!==M||A.numPointShadows!==w||A.numSpotShadows!==_||A.numSpotMaps!==b||A.numLightProbes!==E)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=S,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.directionalShadowMatrix.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,A.sunLength=f,A.directionalLength=g,A.pointLength=m,A.spotLength=y,A.rectAreaLength=S,A.hemiLength=v,A.numSunShadows=p,A.numDirectionalShadows=M,A.numPointShadows=w,A.numSpotShadows=_,A.numSpotMaps=b,A.numLightProbes=E,n.version=gS++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,g=0;const m=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){const v=c[y];if(v.isSunLight){const M=n.sun[u];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),u++}else if(v.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(v.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(v.isRectAreaLight){const M=n.rectArea[x];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Sf(i){const t=new xS(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function yS(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Sf(i),t.set(s,[a])):r>=o.length?(a=new Sf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const vS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MS=`uniform sampler2D shadow_pass;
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
}`,SS=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],bS=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],bf=new Gt,go=new D,Nc=new D;function wS(i,t,e){let n=new Jo;const s=new Jt,r=new Jt,o=new Re,a=new s_,l=new r_,c={},h=e.maxTextureSize,u={[gi]:Cn,[Cn]:gi,[Vn]:Vn},d=new tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:vS,fragmentShader:MS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new ze;p.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ue(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fl;let m=this.type;this.render=function(w,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Jp&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fl);const T=i.getRenderTarget(),E=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Or),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const I=m!==this.type;I&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(R=>R.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,R=w.length;C<R;C++){const F=w[C],U=F.shadow;if(U===void 0){Kt("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const k=U.getFrameExtents();s.multiply(k),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,U.mapSize.y=r.y));const z=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=z,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Co){if(F.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Ni(s.x,s.y,{format:js,type:Oi,minFilter:xn,magFilter:xn,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new qr(s.x,s.y,ni),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=Ps,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qe,U.map.depthTexture.magFilter=Qe}else F.isPointLight?(U.map=new ku(s.x),U.map.depthTexture=new Rm(s.x,Bi)):(U.map=new Ni(s.x,s.y),U.map.depthTexture=new qr(s.x,s.y,Bi)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=Ps,this.type===fl?(U.map.depthTexture.compareFunction=z?gm:mm,U.map.depthTexture.minFilter=xn,U.map.depthTexture.magFilter=xn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qe,U.map.depthTexture.magFilter=Qe);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);const H=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,b);const G=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let q=0;q<H;q++){const lt=U.getCamera(q);if(F.isPointLight){const W=U.camera,Q=U.matrix,ut=F.distance||W.far;ut!==W.far&&(W.far=ut,W.updateProjectionMatrix()),go.setFromMatrixPosition(F.matrixWorld),W.position.copy(go),Nc.copy(W.position),Nc.add(SS[q]),W.up.copy(bS[q]),W.lookAt(Nc),W.updateMatrixWorld(),Q.makeTranslation(-go.x,-go.y,-go.z),bf.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(bf,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,q),i.clear();else{q===0&&(i.setRenderTarget(U.map),i.clear());const W=U.getViewport(q);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),P.viewport(o)}n=U.getFrustum(q),v(_,b,lt,F,G,this.type)}U.isPointLightShadow!==!0&&this.type===Co&&y(U,b),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,E,A)};function y(w,_){const b=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ni(s.x,s.y,{format:js,type:Oi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,b,f,x,null)}function S(w,_,b,T){let E=null;const A=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)E=A;else if(E=b.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const P=E.uuid,I=_.uuid;let C=c[P];C===void 0&&(C={},c[P]=C);let R=C[I];R===void 0&&(R=E.clone(),C[I]=R,_.addEventListener("dispose",M)),E=R}if(E.visible=_.visible,E.wireframe=_.wireframe,T===Co?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const P=i.properties.get(E);P.light=b}return E}function v(w,_,b,T,E,A){if(w.visible===!1)return;if(w.layers.test(E)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Co)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);const C=t.update(w),R=w.material;if(Array.isArray(R)){const F=C.groups;for(let U=0,k=F.length;U<k;U++){const z=F[U],H=R[z.materialIndex];if(H&&H.visible){const G=S(w,H,T,A);w.onBeforeShadow(i,w,_,b,C,G,z),i.renderBufferDirect(b,null,C,G,w,z),w.onAfterShadow(i,w,_,b,C,G,z)}}}else if(R.visible){const F=S(w,R,T,A);w.onBeforeShadow(i,w,_,b,C,F,null),i.renderBufferDirect(b,null,C,F,w,null),w.onAfterShadow(i,w,_,b,C,F,null)}}const I=w.children;for(let C=0,R=I.length;C<R;C++)v(I[C],_,b,T,E,A)}function M(w){w.target.removeEventListener("dispose",M);for(const b in c){const T=c[b],E=w.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function TS(i,t){function e(){let V=!1;const it=new Re;let nt=null;const At=new Re(0,0,0,0);return{setMask:function(Tt){nt!==Tt&&!V&&(i.colorMask(Tt,Tt,Tt,Tt),nt=Tt)},setLocked:function(Tt){V=Tt},setClear:function(Tt,_t,Xt,re,bt){bt===!0&&(Tt*=re,_t*=re,Xt*=re),it.set(Tt,_t,Xt,re),At.equals(it)===!1&&(i.clearColor(Tt,_t,Xt,re),At.copy(it))},reset:function(){V=!1,nt=null,At.set(-1,0,0,0)}}}function n(){let V=!1,it=!1,nt=null,At=null,Tt=null;return{setReversed:function(_t){if(it!==_t){const Xt=t.get("EXT_clip_control");_t?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),it=_t;const re=Tt;Tt=null,this.setClear(re)}},getReversed:function(){return it},setTest:function(_t){_t?ft(i.DEPTH_TEST):ct(i.DEPTH_TEST)},setMask:function(_t){nt!==_t&&!V&&(i.depthMask(_t),nt=_t)},setFunc:function(_t){if(it&&(_t=o0[_t]),At!==_t){switch(_t){case oh:i.depthFunc(i.NEVER);break;case ah:i.depthFunc(i.ALWAYS);break;case lh:i.depthFunc(i.LESS);break;case Go:i.depthFunc(i.LEQUAL);break;case ch:i.depthFunc(i.EQUAL);break;case hh:i.depthFunc(i.GEQUAL);break;case uh:i.depthFunc(i.GREATER);break;case dh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=_t}},setLocked:function(_t){V=_t},setClear:function(_t){Tt!==_t&&(Tt=_t,it&&(_t=1-_t),i.clearDepth(_t))},reset:function(){V=!1,nt=null,At=null,Tt=null,it=!1}}}function s(){let V=!1,it=null,nt=null,At=null,Tt=null,_t=null,Xt=null,re=null,bt=null;return{setTest:function(Yt){V||(Yt?ft(i.STENCIL_TEST):ct(i.STENCIL_TEST))},setMask:function(Yt){it!==Yt&&!V&&(i.stencilMask(Yt),it=Yt)},setFunc:function(Yt,ie,Nt){(nt!==Yt||At!==ie||Tt!==Nt)&&(i.stencilFunc(Yt,ie,Nt),nt=Yt,At=ie,Tt=Nt)},setOp:function(Yt,ie,Nt){(_t!==Yt||Xt!==ie||re!==Nt)&&(i.stencilOp(Yt,ie,Nt),_t=Yt,Xt=ie,re=Nt)},setLocked:function(Yt){V=Yt},setClear:function(Yt){bt!==Yt&&(i.clearStencil(Yt),bt=Yt)},reset:function(){V=!1,it=null,nt=null,At=null,Tt=null,_t=null,Xt=null,re=null,bt=null}}}const r=new e,o=new n,a=new s;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,S=null,v=null,M=null,w=null,_=null,b=new ee(0,0,0),T=0,E=!1,A=null,P=null,I=null,C=null,R=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,k=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=k>=1):z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=k>=2);let H=null,G={};const q=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),W=new Re().fromArray(q),Q=new Re().fromArray(lt);function ut(V,it,nt,At){const Tt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(V,_t),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<nt;Xt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(it+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return _t}const Et={};Et[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ft(i.DEPTH_TEST),o.setFunc(Go),ot(!1),dt(nd),ft(i.CULL_FACE),ne(Or);function ft(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function ct(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Ft(V,it){return d[V]!==it?(i.bindFramebuffer(V,it),d[V]=it,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=it),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=it),!0):!1}function Rt(V,it){let nt=p,At=!1;if(V){nt=f.get(it),nt===void 0&&(nt=[],f.set(it,nt));const Tt=V.textures;if(nt.length!==Tt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Xt=Tt.length;_t<Xt;_t++)nt[_t]=i.COLOR_ATTACHMENT0+_t;nt.length=Tt.length,At=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,At=!0);At&&i.drawBuffers(nt)}function $t(V){return x!==V?(i.useProgram(V),x=V,!0):!1}const Qt={[Dr]:i.FUNC_ADD,[Eg]:i.FUNC_SUBTRACT,[Ag]:i.FUNC_REVERSE_SUBTRACT};Qt[Rg]=i.MIN,Qt[Pg]=i.MAX;const Wt={[Cg]:i.ZERO,[Lg]:i.ONE,[Ig]:i.SRC_COLOR,[Zp]:i.SRC_ALPHA,[Og]:i.SRC_ALPHA_SATURATE,[Ug]:i.DST_COLOR,[Ng]:i.DST_ALPHA,[Dg]:i.ONE_MINUS_SRC_COLOR,[jp]:i.ONE_MINUS_SRC_ALPHA,[Bg]:i.ONE_MINUS_DST_COLOR,[Fg]:i.ONE_MINUS_DST_ALPHA,[kg]:i.CONSTANT_COLOR,[zg]:i.ONE_MINUS_CONSTANT_COLOR,[Vg]:i.CONSTANT_ALPHA,[Hg]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(V,it,nt,At,Tt,_t,Xt,re,bt,Yt){if(V===Or){g===!0&&(ct(i.BLEND),g=!1);return}if(g===!1&&(ft(i.BLEND),g=!0),V!==Tg){if(V!==m||Yt!==E){if((y!==Dr||M!==Dr)&&(i.blendEquation(i.FUNC_ADD),y=Dr,M=Dr),Yt)switch(V){case Fo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case id:i.blendFunc(i.ONE,i.ONE);break;case sd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",V);break}else switch(V){case Fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case id:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sd:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rd:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",V);break}S=null,v=null,w=null,_=null,b.set(0,0,0),T=0,m=V,E=Yt}return}Tt=Tt||it,_t=_t||nt,Xt=Xt||At,(it!==y||Tt!==M)&&(i.blendEquationSeparate(Qt[it],Qt[Tt]),y=it,M=Tt),(nt!==S||At!==v||_t!==w||Xt!==_)&&(i.blendFuncSeparate(Wt[nt],Wt[At],Wt[_t],Wt[Xt]),S=nt,v=At,w=_t,_=Xt),(re.equals(b)===!1||bt!==T)&&(i.blendColor(re.r,re.g,re.b,bt),b.copy(re),T=bt),m=V,E=!1}function tt(V,it){V.side===Vn?ct(i.CULL_FACE):ft(i.CULL_FACE);let nt=V.side===Cn;it&&(nt=!nt),ot(nt),V.blending===Fo&&V.transparent===!1?ne(Or):ne(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);const At=V.stencilWrite;a.setTest(At),At&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),yt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ft(i.SAMPLE_ALPHA_TO_COVERAGE):ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(V){A!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),A=V)}function dt(V){V!==bg?(ft(i.CULL_FACE),V!==P&&(V===nd?i.cullFace(i.BACK):V===wg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ct(i.CULL_FACE),P=V}function Mt(V){V!==I&&(U&&i.lineWidth(V),I=V)}function yt(V,it,nt){V?(ft(i.POLYGON_OFFSET_FILL),(C!==it||R!==nt)&&(C=it,R=nt,o.getReversed()&&(it=-it,nt=-nt),i.polygonOffset(it,nt))):ct(i.POLYGON_OFFSET_FILL)}function $(V){V?ft(i.SCISSOR_TEST):ct(i.SCISSOR_TEST)}function pt(V){V===void 0&&(V=i.TEXTURE0+F-1),H!==V&&(i.activeTexture(V),H=V)}function gt(V,it,nt){nt===void 0&&(H===null?nt=i.TEXTURE0+F-1:nt=H);let At=G[nt];At===void 0&&(At={type:void 0,texture:void 0},G[nt]=At),(At.type!==V||At.texture!==it)&&(H!==nt&&(i.activeTexture(nt),H=nt),i.bindTexture(V,it||Et[V]),At.type=V,At.texture=it)}function O(){const V=G[H];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Lt(){try{i.compressedTexImage2D(...arguments)}catch(V){te("WebGLState:",V)}}function Pt(){try{i.compressedTexImage3D(...arguments)}catch(V){te("WebGLState:",V)}}function kt(){try{i.texSubImage2D(...arguments)}catch(V){te("WebGLState:",V)}}function ht(){try{i.texSubImage3D(...arguments)}catch(V){te("WebGLState:",V)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){te("WebGLState:",V)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){te("WebGLState:",V)}}function Ct(){try{i.texStorage2D(...arguments)}catch(V){te("WebGLState:",V)}}function B(){try{i.texStorage3D(...arguments)}catch(V){te("WebGLState:",V)}}function L(){try{i.texImage2D(...arguments)}catch(V){te("WebGLState:",V)}}function Y(){try{i.texImage3D(...arguments)}catch(V){te("WebGLState:",V)}}function mt(V){return u[V]!==void 0?u[V]:i.getParameter(V)}function at(V,it){u[V]!==it&&(i.pixelStorei(V,it),u[V]=it)}function xt(V){W.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),W.copy(V))}function vt(V){Q.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Q.copy(V))}function et(V,it){let nt=c.get(it);nt===void 0&&(nt=new WeakMap,c.set(it,nt));let At=nt.get(V);At===void 0&&(At=i.getUniformBlockIndex(it,V.name),i.uniformBlockBinding(it,At,At),nt.set(V,At))}function rt(V,it,nt){const Tt=c.get(it).get(V);l[Tt]!==nt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,nt),l[Tt]=nt)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},H=null,G={},d={},l={},f=new WeakMap,p=[],x=null,g=!1,m=null,y=null,S=null,v=null,M=null,w=null,_=null,b=new ee(0,0,0),T=0,E=!1,A=null,P=null,I=null,C=null,R=null,W.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ft,disable:ct,bindFramebuffer:Ft,drawBuffers:Rt,useProgram:$t,setBlending:ne,setMaterial:tt,setFlipSided:ot,setCullFace:dt,setLineWidth:Mt,setPolygonOffset:yt,setScissorTest:$,activeTexture:pt,bindTexture:gt,unbindTexture:O,compressedTexImage2D:Lt,compressedTexImage3D:Pt,texImage2D:L,texImage3D:Y,pixelStorei:at,getParameter:mt,updateUBOMapping:et,uniformBlockBinding:rt,texStorage2D:Ct,texStorage3D:B,texSubImage2D:kt,texSubImage3D:ht,compressedTexSubImage2D:Zt,compressedTexSubImage3D:wt,scissor:xt,viewport:vt,reset:St}}function ES(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,x=new FinalizationRegistry(B=>p.delete(B));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(B,L){return g?new OffscreenCanvas(B,L):Ko("canvas")}function y(B,L,Y){let mt=1;const at=Ct(B);if((at.width>Y||at.height>Y)&&(mt=Y/Math.max(at.width,at.height)),mt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const xt=Math.floor(mt*at.width),vt=Math.floor(mt*at.height);d===void 0&&(d=m(xt,vt));const et=L?m(xt,vt):d;return et.width=xt,et.height=vt,et.getContext("2d").drawImage(B,0,0,xt,vt),Kt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+xt+"x"+vt+")."),et}else return"data"in B&&Kt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),B;return B}function S(B){return B.generateMipmaps}function v(B){i.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(B,L,Y,mt,at,xt=!1){if(B!==null){if(i[B]!==void 0)return i[B];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let vt;mt&&(vt=t.get("EXT_texture_norm16"),vt||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=L;if(L===i.RED&&(Y===i.FLOAT&&(et=i.R32F),Y===i.HALF_FLOAT&&(et=i.R16F),Y===i.UNSIGNED_BYTE&&(et=i.R8),Y===i.UNSIGNED_SHORT&&vt&&(et=vt.R16_EXT),Y===i.SHORT&&vt&&(et=vt.R16_SNORM_EXT)),L===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.R8UI),Y===i.UNSIGNED_SHORT&&(et=i.R16UI),Y===i.UNSIGNED_INT&&(et=i.R32UI),Y===i.BYTE&&(et=i.R8I),Y===i.SHORT&&(et=i.R16I),Y===i.INT&&(et=i.R32I)),L===i.RG&&(Y===i.FLOAT&&(et=i.RG32F),Y===i.HALF_FLOAT&&(et=i.RG16F),Y===i.UNSIGNED_BYTE&&(et=i.RG8),Y===i.UNSIGNED_SHORT&&vt&&(et=vt.RG16_EXT),Y===i.SHORT&&vt&&(et=vt.RG16_SNORM_EXT)),L===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RG8UI),Y===i.UNSIGNED_SHORT&&(et=i.RG16UI),Y===i.UNSIGNED_INT&&(et=i.RG32UI),Y===i.BYTE&&(et=i.RG8I),Y===i.SHORT&&(et=i.RG16I),Y===i.INT&&(et=i.RG32I)),L===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Y===i.UNSIGNED_INT&&(et=i.RGB32UI),Y===i.BYTE&&(et=i.RGB8I),Y===i.SHORT&&(et=i.RGB16I),Y===i.INT&&(et=i.RGB32I)),L===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Y===i.UNSIGNED_INT&&(et=i.RGBA32UI),Y===i.BYTE&&(et=i.RGBA8I),Y===i.SHORT&&(et=i.RGBA16I),Y===i.INT&&(et=i.RGBA32I)),L===i.RGB&&(Y===i.UNSIGNED_SHORT&&vt&&(et=vt.RGB16_EXT),Y===i.SHORT&&vt&&(et=vt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),L===i.RGBA){const rt=xt?Cl:fe.getTransfer(at);Y===i.FLOAT&&(et=i.RGBA32F),Y===i.HALF_FLOAT&&(et=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(et=rt===Se?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&vt&&(et=vt.RGBA16_EXT),Y===i.SHORT&&vt&&(et=vt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function _(B,L){let Y;return B?L===null||L===Bi||L===Wr?Y=i.DEPTH24_STENCIL8:L===ni?Y=i.DEPTH32F_STENCIL8:L===Xo&&(Y=i.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Bi||L===Wr?Y=i.DEPTH_COMPONENT24:L===ni?Y=i.DEPTH_COMPONENT32F:L===Xo&&(Y=i.DEPTH_COMPONENT16),Y}function b(B,L){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==Qe&&B.minFilter!==xn?Math.log2(Math.max(L.width,L.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?L.mipmaps.length:1}function T(B){const L=new WeakRef(B);n.get(B).__ref=L,p.add(L),x.register(B,L,L)}function E(B){const L=n.get(B).__ref;L!==void 0&&(p.delete(L),x.unregister(L))}function A(B){I(B.target)}function P(B){C(B.target)}function I(B){B.removeEventListener("dispose",A),E(B),F(B),B.isVideoTexture&&h.delete(B),B.isHTMLTexture&&u.delete(B)}function C(B){B.removeEventListener("dispose",P),E(B),k(B)}function R(){for(const B of p){const L=B.deref();L!==void 0&&(L.isRenderTarget===!0?C(L):I(L))}p.clear(),u.clear()}function F(B){const L=n.get(B);if(L.__webglInit===void 0)return;const Y=B.source,mt=f.get(Y);if(mt){const at=mt[L.__cacheKey];at.usedTimes--,at.usedTimes===0&&U(B),Object.keys(mt).length===0&&f.delete(Y)}n.remove(B)}function U(B){const L=n.get(B);i.deleteTexture(L.__webglTexture);const Y=B.source,mt=f.get(Y);delete mt[L.__cacheKey],o.memory.textures--}function k(B){const L=n.get(B);L.__depthDisposeCallback&&L.__depthDisposeCallback();const Y=B.depthTexture;if(Y&&Y.renderTarget===B&&I(Y),B.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(L.__webglFramebuffer[at]))for(let xt=0;xt<L.__webglFramebuffer[at].length;xt++)i.deleteFramebuffer(L.__webglFramebuffer[at][xt]);else i.deleteFramebuffer(L.__webglFramebuffer[at]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[at])}else{if(Array.isArray(L.__webglFramebuffer))for(let at=0;at<L.__webglFramebuffer.length;at++)i.deleteFramebuffer(L.__webglFramebuffer[at]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let at=0;at<L.__webglColorRenderbuffer.length;at++)L.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[at]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}const mt=B.textures;for(let at=0,xt=mt.length;at<xt;at++){const vt=n.get(mt[at]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(mt[at])}n.remove(B)}let z=0;function H(){z=0}function G(){return z}function q(B){z=B}function lt(){const B=z;return B>=s.maxTextures&&Kt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,B}function W(B){const L=[];return L.push(B.wrapS),L.push(B.wrapT),L.push(B.wrapR||0),L.push(B.magFilter),L.push(B.minFilter),L.push(B.anisotropy),L.push(B.internalFormat),L.push(B.format),L.push(B.type),L.push(B.generateMipmaps),L.push(B.mipmapsAutoUpdate),L.push(B.premultiplyAlpha),L.push(B.flipY),L.push(B.unpackAlignment),L.push(B.colorSpace),L.join()}function Q(B,L){const Y=n.get(B);if(B.isVideoTexture&&Zt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Y.__version!==B.version){const mt=B.image;if(mt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(Y,B,L);return}}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+L)}function ut(B,L){const Y=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){tt(Y,B,L);return}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+L)}function Et(B,L){const Y=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){tt(Y,B,L);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+L)}function ft(B,L){const Y=n.get(B);if(B.version>0&&Y.__version!==B.version){ot(Y,B,L);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+L)}const ct={[Gr]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Al]:i.MIRRORED_REPEAT},Ft={[Qe]:i.NEAREST,[am]:i.NEAREST_MIPMAP_NEAREST,[Lo]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[pl]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},Rt={[Zg]:i.NEVER,[_m]:i.ALWAYS,[jg]:i.LESS,[mm]:i.LEQUAL,[Qg]:i.EQUAL,[gm]:i.GEQUAL,[t0]:i.GREATER,[e0]:i.NOTEQUAL};function $t(B,L){if(L.type===ni&&t.has("OES_texture_float_linear")===!1&&(L.magFilter===xn||L.magFilter===pl||L.magFilter===Lo||L.magFilter===Di||L.minFilter===xn||L.minFilter===pl||L.minFilter===Lo||L.minFilter===Di)&&Kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,ct[L.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,ct[L.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,ct[L.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,Ft[L.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,Ft[L.minFilter]),L.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Rt[L.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===Qe||L.minFilter!==Lo&&L.minFilter!==Di||L.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,s.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Qt(B,L){let Y=!1;B.__webglInit===void 0&&(B.__webglInit=!0,L.addEventListener("dispose",A),T(L));const mt=L.source;let at=f.get(mt);at===void 0&&(at={},f.set(mt,at));const xt=W(L);if(xt!==B.__cacheKey){at[xt]===void 0&&(at[xt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),at[xt].usedTimes++;const vt=at[B.__cacheKey];vt!==void 0&&(at[B.__cacheKey].usedTimes--,vt.usedTimes===0&&U(L)),B.__cacheKey=xt,B.__webglTexture=at[xt].texture}return Y}function Wt(B,L,Y){return Math.floor(Math.floor(B/Y)/L)}function ne(B,L,Y,mt){const xt=B.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,Y,mt,L.data);else{xt.sort((V,it)=>V.start-it.start);let vt=0;for(let V=1;V<xt.length;V++){const it=xt[vt],nt=xt[V],At=it.start+it.count,Tt=Wt(nt.start,L.width,4),_t=Wt(it.start,L.width,4);nt.start<=At+1&&Tt===_t&&Wt(nt.start+nt.count-1,L.width,4)===Tt?it.count=Math.max(it.count,nt.start+nt.count-it.start):(++vt,xt[vt]=nt)}xt.length=vt+1;const et=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let V=0,it=xt.length;V<it;V++){const nt=xt[V],At=Math.floor(nt.start/4),Tt=Math.ceil(nt.count/4),_t=At%L.width,Xt=Math.floor(At/L.width),re=Tt,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Xt,re,bt,Y,mt,L.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function tt(B,L,Y){let mt=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(mt=i.TEXTURE_3D);const at=Qt(B,L),xt=L.source;e.bindTexture(mt,B.__webglTexture,i.TEXTURE0+Y);const vt=n.get(xt);if(xt.version!==vt.__version||at===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&L.image instanceof ImageBitmap)===!1){const bt=fe.getPrimaries(fe.workingColorSpace),Yt=L.colorSpace===Ts?null:fe.getPrimaries(L.colorSpace),ie=L.colorSpace===Ts||bt===Yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment);let rt=y(L.image,!1,s.maxTextureSize);rt=wt(L,rt);const St=r.convert(L.format,L.colorSpace),V=r.convert(L.type);let it=w(L.internalFormat,St,V,L.normalized,L.colorSpace,L.isVideoTexture);$t(mt,L);let nt;const At=L.mipmaps,Tt=L.isVideoTexture!==!0,_t=vt.__version===void 0||at===!0,Xt=xt.dataReady,re=b(L,rt);if(L.isDepthTexture)it=_(L.format===Es,L.type),_t&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,it,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,it,rt.width,rt.height,0,St,V,null));else if(L.isDataTexture)if(At.length>0){Tt&&_t&&e.texStorage2D(i.TEXTURE_2D,re,it,At[0].width,At[0].height);for(let bt=0,Yt=At.length;bt<Yt;bt++)nt=At[bt],Tt?Xt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,nt.width,nt.height,St,V,nt.data):e.texImage2D(i.TEXTURE_2D,bt,it,nt.width,nt.height,0,St,V,nt.data);L.generateMipmaps=!1}else Tt?(_t&&e.texStorage2D(i.TEXTURE_2D,re,it,rt.width,rt.height),Xt&&ne(L,rt,St,V)):e.texImage2D(i.TEXTURE_2D,0,it,rt.width,rt.height,0,St,V,rt.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Tt&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,it,At[0].width,At[0].height,rt.depth);for(let bt=0,Yt=At.length;bt<Yt;bt++)if(nt=At[bt],L.format!==pi)if(St!==null)if(Tt){if(Xt)if(L.layerUpdates.size>0){const ie=ef(nt.width,nt.height,L.format,L.type);for(const Nt of L.layerUpdates){const pe=nt.data.subarray(Nt*ie/nt.data.BYTES_PER_ELEMENT,(Nt+1)*ie/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Nt,nt.width,nt.height,1,St,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,nt.width,nt.height,rt.depth,St,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,it,nt.width,nt.height,rt.depth,0,nt.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,nt.width,nt.height,rt.depth,St,V,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,it,nt.width,nt.height,rt.depth,0,St,V,nt.data);L.layerUpdates.size>0&&L.clearLayerUpdates()}else{Tt&&_t&&e.texStorage2D(i.TEXTURE_2D,re,it,At[0].width,At[0].height);for(let bt=0,Yt=At.length;bt<Yt;bt++)nt=At[bt],L.format!==pi?St!==null?Tt?Xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,nt.width,nt.height,St,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,it,nt.width,nt.height,0,nt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Xt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,nt.width,nt.height,St,V,nt.data):e.texImage2D(i.TEXTURE_2D,bt,it,nt.width,nt.height,0,St,V,nt.data)}else if(L.isDataArrayTexture)if(Tt){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,it,rt.width,rt.height,rt.depth),Xt)if(L.layerUpdates.size>0){const bt=ef(rt.width,rt.height,L.format,L.type);for(const Yt of L.layerUpdates){const ie=rt.data.subarray(Yt*bt/rt.data.BYTES_PER_ELEMENT,(Yt+1)*bt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Yt,rt.width,rt.height,1,St,V,ie)}L.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,St,V,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,it,rt.width,rt.height,rt.depth,0,St,V,rt.data);else if(L.isData3DTexture)Tt?(_t&&e.texStorage3D(i.TEXTURE_3D,re,it,rt.width,rt.height,rt.depth),Xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,St,V,rt.data)):e.texImage3D(i.TEXTURE_3D,0,it,rt.width,rt.height,rt.depth,0,St,V,rt.data);else if(L.isFramebufferTexture){if(_t)if(Tt)e.texStorage2D(i.TEXTURE_2D,re,it,rt.width,rt.height);else{let bt=rt.width,Yt=rt.height;for(let ie=0;ie<re;ie++)e.texImage2D(i.TEXTURE_2D,ie,it,bt,Yt,0,St,V,null),bt>>=1,Yt>>=1}}else if(L.isHTMLTexture){if("texElementImage2D"in i){const bt=i.canvas;if(bt.hasAttribute("layoutsubtree")||bt.setAttribute("layoutsubtree","true"),rt.parentNode!==bt){bt.appendChild(rt),u.add(L),bt.onpaint=Yt=>{const ie=Yt.changedElements;for(const Nt of u)ie.includes(Nt.image)&&(Nt.needsUpdate=!0)},bt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{const ie=i.RGBA,Nt=i.RGBA,pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ie,Nt,pe,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(At.length>0){if(Tt&&_t){const bt=Ct(At[0]);e.texStorage2D(i.TEXTURE_2D,re,it,bt.width,bt.height)}for(let bt=0,Yt=At.length;bt<Yt;bt++)nt=At[bt],Tt?Xt&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,St,V,nt):e.texImage2D(i.TEXTURE_2D,bt,it,St,V,nt);L.generateMipmaps=!1}else if(Tt){if(_t){const bt=Ct(rt);e.texStorage2D(i.TEXTURE_2D,re,it,bt.width,bt.height)}Xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,V,rt)}else e.texImage2D(i.TEXTURE_2D,0,it,St,V,rt);S(L)&&L.mipmapsAutoUpdate===!0&&v(mt),vt.__version=xt.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function ot(B,L,Y){if(L.image.length!==6)return;const mt=Qt(B,L),at=L.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+Y);const xt=n.get(at);if(at.version!==xt.__version||mt===!0){e.activeTexture(i.TEXTURE0+Y);const vt=fe.getPrimaries(fe.workingColorSpace),et=L.colorSpace===Ts?null:fe.getPrimaries(L.colorSpace),rt=L.colorSpace===Ts||vt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);const St=L.isCompressedTexture||L.image[0].isCompressedTexture,V=L.image[0]&&L.image[0].isDataTexture,it=[];for(let Nt=0;Nt<6;Nt++)!St&&!V?it[Nt]=y(L.image[Nt],!0,s.maxCubemapSize):it[Nt]=V?L.image[Nt].image:L.image[Nt],it[Nt]=wt(L,it[Nt]);const nt=it[0],At=r.convert(L.format,L.colorSpace),Tt=r.convert(L.type);let _t=w(L.internalFormat,At,Tt,L.normalized,L.colorSpace);const Xt=L.isVideoTexture!==!0,re=xt.__version===void 0||mt===!0,bt=at.dataReady;let Yt=b(L,nt);$t(i.TEXTURE_CUBE_MAP,L);let ie;if(L.isDepthTexture){if(_t=_(L.format===Es,L.type),re)if(Xt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,nt.width,nt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,_t,nt.width,nt.height,0,At,Tt,null)}else if(St){Xt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,_t,nt.width,nt.height);for(let Nt=0;Nt<6;Nt++){ie=it[Nt].mipmaps;for(let pe=0;pe<ie.length;pe++){const Pe=ie[pe];L.format!==pi?At!==null?Xt?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,0,0,Pe.width,Pe.height,At,Pe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,_t,Pe.width,Pe.height,0,Pe.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,0,0,Pe.width,Pe.height,At,Tt,Pe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe,_t,Pe.width,Pe.height,0,At,Tt,Pe.data)}}}else{if(ie=L.mipmaps,Xt&&re){ie.length>0&&Yt++;const Nt=Ct(it[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Yt,_t,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(V){Xt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,it[Nt].width,it[Nt].height,At,Tt,it[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,_t,it[Nt].width,it[Nt].height,0,At,Tt,it[Nt].data);for(let pe=0;pe<ie.length;pe++){const Dn=ie[pe].image[Nt].image;Xt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,0,0,Dn.width,Dn.height,At,Tt,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,_t,Dn.width,Dn.height,0,At,Tt,Dn.data)}}else{Xt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,At,Tt,it[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,_t,At,Tt,it[Nt]);for(let pe=0;pe<ie.length;pe++){const Pe=ie[pe];Xt?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,0,0,At,Tt,Pe.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,pe+1,_t,At,Tt,Pe.image[Nt])}}}S(L)&&L.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),xt.__version=at.version,L.onUpdate&&L.onUpdate(L)}B.__version=L.version}function dt(B,L,Y,mt,at,xt){const vt=r.convert(Y.format,Y.colorSpace),et=r.convert(Y.type),rt=w(Y.internalFormat,vt,et,Y.normalized,Y.colorSpace),St=n.get(L),V=n.get(Y);if(V.__renderTarget=L,!St.__hasExternalTextures){const it=Math.max(1,L.width>>xt),nt=Math.max(1,L.height>>xt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,xt,rt,it,nt,L.depth,0,vt,et,null):e.texImage2D(at,xt,rt,it,nt,0,vt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),ht(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,at,V.__webglTexture,0,kt(L)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,at,V.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(B,L,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,B),L.depthBuffer){const mt=L.depthTexture,at=mt&&mt.isDepthTexture?mt.type:null,xt=_(L.stencilBuffer,at),vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(L),xt,L.width,L.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(L),xt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,xt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,B)}else{const mt=L.textures;for(let at=0;at<mt.length;at++){const xt=mt[at],vt=r.convert(xt.format,xt.colorSpace),et=r.convert(xt.type),rt=w(xt.internalFormat,vt,et,xt.normalized,xt.colorSpace);ht(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt(L),rt,L.width,L.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt(L),rt,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,rt,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(B,L,Y){const mt=L.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const at=n.get(L.depthTexture);at.__renderTarget=L;const xt=mt?L.depthTexture.image[0]:L.depthTexture.image;(!at.__webglTexture||xt.width!==L.width||xt.height!==L.height)&&(xt.width=L.width,xt.height=L.height,L.depthTexture.needsUpdate=!0),mt?ft(L.depthTexture,0):Q(L.depthTexture,0);const vt=at.__webglTexture,et=kt(L),rt=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,St=L.depthTexture.format===Es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(L.depthTexture.format===Ps)ht(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,rt,vt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,St,rt,vt,0);else if(L.depthTexture.format===Es)ht(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,rt,vt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,St,rt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $(B){const L=n.get(B),Y=B.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==B.depthTexture){const mt=B.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),mt){const at=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,mt.removeEventListener("dispose",at)};mt.addEventListener("dispose",at),L.__depthDisposeCallback=at}L.__boundDepthTexture=mt}if(B.depthTexture&&!L.__autoAllocateDepthBuffer)if(Y)for(let mt=0;mt<6;mt++)yt(L.__webglFramebuffer[mt],B,mt);else B.texture.mipmaps.length>0?yt(L.__webglFramebuffer[0],B,0):yt(L.__webglFramebuffer,B,0);else if(Y){L.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[mt]),L.__webglDepthbuffer[mt]===void 0)L.__webglDepthbuffer[mt]=i.createRenderbuffer(),Mt(L.__webglDepthbuffer[mt],B,!1);else{const at=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=L.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,xt)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),Mt(L.__webglDepthbuffer,B,!1);else{const at=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(B,L,Y){const mt=n.get(B);L!==void 0&&dt(mt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&$(B)}function gt(B){const L=B.texture,Y=n.get(B),mt=n.get(L);B.addEventListener("dispose",P),T(B);const at=B.textures,xt=B.isWebGLCubeRenderTarget===!0,vt=at.length>1;if(vt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=L.version,o.memory.textures++),xt){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(L.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let rt=0;rt<L.mipmaps.length;rt++)Y.__webglFramebuffer[et][rt]=i.createFramebuffer()}else Y.__webglFramebuffer[et]=i.createFramebuffer()}else{if(L.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<L.mipmaps.length;et++)Y.__webglFramebuffer[et]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(vt)for(let et=0,rt=at.length;et<rt;et++){const St=n.get(at[et]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&ht(B)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<at.length;et++){const rt=at[et];Y.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);const St=r.convert(rt.format,rt.colorSpace),V=r.convert(rt.type),it=w(rt.internalFormat,St,V,rt.normalized,rt.colorSpace,B.isXRRenderTarget===!0),nt=kt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,it,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(Y.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),$t(i.TEXTURE_CUBE_MAP,L);for(let et=0;et<6;et++)if(L.mipmaps.length>0)for(let rt=0;rt<L.mipmaps.length;rt++)dt(Y.__webglFramebuffer[et][rt],B,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,rt);else dt(Y.__webglFramebuffer[et],B,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);S(L)?v(i.TEXTURE_CUBE_MAP):L.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let et=0,rt=at.length;et<rt;et++){const St=at[et],V=n.get(St);let it=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(it=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,V.__webglTexture),$t(it,St),dt(Y.__webglFramebuffer,B,St,i.COLOR_ATTACHMENT0+et,it,0),S(St)&&v(it)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(et=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,mt.__webglTexture),$t(et,L),L.mipmaps.length>0)for(let rt=0;rt<L.mipmaps.length;rt++)dt(Y.__webglFramebuffer[rt],B,L,i.COLOR_ATTACHMENT0,et,rt);else dt(Y.__webglFramebuffer,B,L,i.COLOR_ATTACHMENT0,et,0);S(L)?v(et):L.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,L.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&$(B)}function O(B){const L=B.textures;for(let Y=0,mt=L.length;Y<mt;Y++){const at=L[Y];if(S(at)&&at.mipmapsAutoUpdate===!0){const xt=M(B),vt=n.get(at).__webglTexture;e.bindTexture(xt,vt),v(xt),e.unbindTexture()}}}const Lt=[];function Pt(B){if(B.samples>0){if(ht(B)===!1){const L=B.textures,Y=B.width,mt=B.height;let at=i.COLOR_BUFFER_BIT;const xt=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(B),et=L.length>1;if(et)for(let St=0;St<L.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let St=0;St<L.length;St++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[St]);const V=n.get(L[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,Y,mt,0,0,Y,mt,at,i.NEAREST),l===!0&&(Lt.length=0,Lt.push(i.COLOR_ATTACHMENT0+St),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&Lt.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let St=0;St<L.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,vt.__webglColorRenderbuffer[St]);const V=n.get(L[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){const L=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function kt(B){return Math.min(s.maxSamples,B.samples)}function ht(B){const L=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Zt(B){const L=o.render.frame;h.get(B)!==L&&(h.set(B,L),B.update())}function wt(B,L){const Y=B.colorSpace,mt=B.format,at=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Y!==$n&&Y!==Ts&&(fe.getTransfer(Y)===Se?(mt!==pi||at!==Hn)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",Y)),L}function Ct(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=lt,this.resetTextureUnits=H,this.getTextureUnits=G,this.setTextureUnits=q,this.setTexture2D=Q,this.setTexture2DArray=ut,this.setTexture3D=Et,this.setTextureCube=ft,this.rebindTextures=pt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ht,this.dispose=R}function AS(i,t){function e(n,s=Ts){let r;const o=fe.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===gu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_u)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===um)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lm)return i.BYTE;if(n===cm)return i.SHORT;if(n===Xo)return i.UNSIGNED_SHORT;if(n===mu)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===Oi)return i.HALF_FLOAT;if(n===dm)return i.ALPHA;if(n===fm)return i.RGB;if(n===pi)return i.RGBA;if(n===Ps)return i.DEPTH_COMPONENT;if(n===Es)return i.DEPTH_STENCIL;if(n===xu)return i.RED;if(n===yu)return i.RED_INTEGER;if(n===js)return i.RG;if(n===vu)return i.RG_INTEGER;if(n===Mu)return i.RGBA_INTEGER;if(n===ml||n===gl||n===_l||n===xl)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ml)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_l)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fh||n===ph||n===mh||n===gh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ph)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_h||n===xh||n===yh||n===vh||n===Mh||n===Rl||n===Sh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_h||n===xh)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===vh)return r.COMPRESSED_R11_EAC;if(n===Mh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rl)return r.COMPRESSED_RG11_EAC;if(n===Sh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bh||n===wh||n===Th||n===Eh||n===Ah||n===Rh||n===Ph||n===Ch||n===Lh||n===Ih||n===Dh||n===Nh||n===Fh||n===Uh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Th)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ah)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ph)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ch)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ih)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bh||n===Oh||n===kh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bh)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zh||n===Vh||n===Pl||n===Hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const RS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PS=`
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

}`;class CS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Pm(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new tr({vertexShader:RS,fragmentShader:PS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new ia(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class LS extends Ls{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const x=typeof XRWebGLBinding<"u",g=new CS,m={},y=e.getContextAttributes();let S=null,v=null;const M=[],w=[],_=new Jt;let b=null,T=null;const E=new Un;E.viewport=new Re;const A=new Un;A.viewport=new Re;const P=[E,A],I=new C_;let C=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=M[W];return Q===void 0&&(Q=new dc,M[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=M[W];return Q===void 0&&(Q=new dc,M[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=M[W];return Q===void 0&&(Q=new dc,M[W]=Q),Q.getHandSpace()};function F(W){const Q=w.indexOf(W.inputSource);if(Q===-1)return;const ut=M[Q];ut!==void 0&&(ut.update(W.inputSource,W.frame,c||o),ut.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",k);for(let W=0;W<M.length;W++){const Q=w[W];Q!==null&&(w[W]=null,M[W].disconnect(Q))}C=null,R=null,g.reset();for(const W in m)delete m[W];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,v=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),T!==null){const W=T.camera;W.fov=T.fov,W.zoom=T.zoom,W.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Et=null,ft=null;y.depth&&(ft=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=y.stencil?Es:Ps,Et=y.stencil?Wr:Bi);const ct={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Ni(d.textureWidth,d.textureHeight,{format:pi,type:Hn,depthTexture:new qr(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ut={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ni(f.framebufferWidth,f.framebufferHeight,{format:pi,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(W){for(let Q=0;Q<W.removed.length;Q++){const ut=W.removed[Q],Et=w.indexOf(ut);Et>=0&&(w[Et]=null,M[Et].disconnect(ut))}for(let Q=0;Q<W.added.length;Q++){const ut=W.added[Q];let Et=w.indexOf(ut);if(Et===-1){for(let ct=0;ct<M.length;ct++)if(ct>=w.length){w.push(ut),Et=ct;break}else if(w[ct]===null){w[ct]=ut,Et=ct;break}if(Et===-1)break}const ft=M[Et];ft&&ft.connect(ut)}}function z(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Q=W.near,ut=W.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(ut=g.depthFar)),I.near=A.near=E.near=Q,I.far=A.far=E.far=ut,(C!==I.near||R!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),C=I.near,R=I.far),I.layers.mask=W.layers.mask|6,E.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;const Et=W.parent,ft=I.cameras;z(I,Et);for(let ct=0;ct<ft.length;ct++)z(ft[ct],Et);I.projectionMatrix.copy(E.projectionMatrix),I.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&W.isPerspectiveCamera&&(T={camera:W,fov:W.fov,zoom:W.zoom}),H(W,I,Et)};function H(W,Q,ut){ut===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(ut.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Xr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(W){return m[W]};let G=null;function q(W,Q){if(h=Q.getViewerPose(c||o),p=Q,h!==null){const ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Et=!1;ut.length!==I.cameras.length&&(I.cameras.length=0,Et=!0);for(let Rt=0;Rt<ut.length;Rt++){const $t=ut[Rt];let Qt=null;if(f!==null)Qt=f.getViewport($t);else{const ne=u.getViewSubImage(d,$t);Qt=ne.viewport,Rt===0&&(t.setRenderTargetTextures(v,ne.colorTexture,ne.depthStencilTexture),t.setRenderTarget(v))}let Wt=P[Rt];Wt===void 0&&(Wt=new Un,Wt.layers.enable(Rt),Wt.viewport=new Re,P[Rt]=Wt),Wt.matrix.fromArray($t.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray($t.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Qt.x,Qt.y,Qt.width,Qt.height),Rt===0&&(I.matrix.copy(Wt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Et===!0&&I.cameras.push(Wt)}const ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Rt=u.getDepthInformation(ut[0]);Rt&&Rt.isValid&&Rt.texture&&g.init(Rt,s.renderState)}if(ft&&ft.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Rt=0;Rt<ut.length;Rt++){const $t=ut[Rt].camera;if($t){let Qt=m[$t];Qt||(Qt=new Pm,m[$t]=Qt);const Wt=u.getCameraImage($t);Qt.sourceTexture=Wt}}}}for(let ut=0;ut<M.length;ut++){const Et=w[ut],ft=M[ut];Et!==null&&ft!==void 0&&ft.update(Et,Q,c||o)}G&&G(W,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}const lt=new Fm;lt.setAnimationLoop(q),this.setAnimationLoop=function(W){G=W},this.dispose=function(){}}}const IS=new Gt,Xm=new ae;Xm.set(-1,0,0,0,1,0,0,0,1);function DS(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Cm(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,S,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Cn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Cn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=t.get(m),S=y.envMap,v=y.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(IS.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=S*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Cn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){const y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function NS(i,t,e,n){let s={},r={};function o(y,S){const v=S.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,S){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));const M=S.program;n.updateUBOMapping(y,M);const w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){const S=i.createBuffer(),v=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,v,M),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){const S=s[y.id],v=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let w=0,_=v.length;w<_;w++){const b=v[w];if(Array.isArray(b))for(let T=0,E=b.length;T<E;T++)h(b[T],w,T,M);else h(b,w,0,M)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,v,M){if(d(y,S,v,M)===!0){const w=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let T=0;T<_.length;T++){const E=_[T],A=x(E,!0);u(E,y.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function d(y,S,v,M){const w=y.value,_=S+"_"+v;if(Array.isArray(w)){M[_]===void 0&&(M[_]=[]);const b=M[_];let T=!1;for(let E=0;E<w.length;E++)f(w[E],b,E)===!0&&(T=!0);return T}return f(w,M,_)}function f(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{const M=S[v];if(typeof y=="number"||typeof y=="boolean"){if(M!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(M.equals(y)===!1)return M.copy(y),!0}}return!1}function p(y){const S=y.uniforms;let v=0;const M=16;for(let _=0,b=S.length;_<b;_++){const T=Array.isArray(S[_])?S[_]:[S[_]];for(let E=0,A=T.length;E<A;E++){const P=T[E],I=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(S[_])||Array.isArray(P.value);let R=v;for(let U=0,k=I.length;U<k;U++){const z=I[U],H=x(z,C),G=v%M,q=G%H.boundary,lt=G+q;v+=q,lt!==0&&M-lt<H.storage&&(v+=M-lt),U===0&&(R=v),v+=H.storage}const F=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new F((v-R)/Float32Array.BYTES_PER_ELEMENT),P.__offset=R}}const w=v%M;return w>0&&(v+=M-w),y.__size=v,y.__cache={},this}function x(y,S){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){const S=y.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}const FS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Si=null;function US(){return Si===null&&(Si=new Ru(FS,16,16,js,Oi),Si.name="DFG_LUT",Si.minFilter=xn,Si.magFilter=xn,Si.wrapS=Ii,Si.wrapT=Ii,Si.generateMipmaps=!1,Si.needsUpdate=!0),Si}class BS{constructor(t={}){const{canvas:e=s0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Hn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=f,g=new Set([Mu,vu,yu]),m=new Set([Hn,Bi,Xo,Wr,gu,_u]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let M=null,w=null;const _=[],b=[];let T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let A=!1,P=null,I=null,C=null,R=null;this._outputColorSpace=_n;let F=0,U=0,k=null,z=-1,H=null;const G=new Re,q=new Re;let lt=null;const W=new ee(0);let Q=0,ut=e.width,Et=e.height,ft=1,ct=null,Ft=null;const Rt=new Re(0,0,ut,Et),$t=new Re(0,0,ut,Et);let Qt=!1;const Wt=new Jo,ne=new Cu;let tt=!1,ot=!1;const dt=new Gt,Mt=new D,yt=new Re,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pt=!1;function gt(){return k===null?ft:1}let O=n;function Lt(N,X){return e.getContext(N,X)}let Pt,kt,ht,Zt,wt,Ct,B,L,Y,mt,at,xt,vt,et,rt,St,V,it,nt,At,Tt,_t,Xt;try{const N={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ea}`),e.addEventListener("webglcontextlost",Yt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),O===null){const X="webgl2";if(O=Lt(X,N),O===null)throw Lt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(N){throw e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),te("WebGLRenderer: "+N.message),N}function re(){Pt=new zv(O),Pt.init(),Tt=new AS(O,Pt),kt=new Pv(O,Pt,t,Tt),ht=new TS(O,Pt),kt.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),I=O.createFramebuffer(),C=O.createFramebuffer(),R=O.createFramebuffer(),Zt=new Gv(O),wt=new uS,Ct=new ES(O,Pt,ht,wt,kt,Tt,Zt),B=new kv(E),L=new X_(O),_t=new Av(O,L),Y=new Vv(O,L,Zt,_t),mt=new Xv(O,Y,L,_t,Zt),it=new Wv(O,kt,Ct),rt=new Cv(wt),at=new hS(E,B,Pt,kt,_t,rt),xt=new DS(E,wt),vt=new fS,et=new yS(Pt),V=new Ev(E,B,ht,mt,p,l),St=new wS(E,mt,kt),Xt=new NS(O,Zt,kt,ht),nt=new Rv(O,Pt,Zt),At=new Hv(O,Pt,Zt),Zt.programs=at.programs,E.capabilities=kt,E.extensions=Pt,E.properties=wt,E.renderLists=vt,E.shadowMap=St,E.state=ht,E.info=Zt}x!==Hn&&(T=new $v(x,e.width,e.height,a,s,r));const bt=new LS(E,O);this.xr=bt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const N=Pt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Pt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(N){N!==void 0&&(ft=N,this.setSize(ut,Et,!1))},this.getSize=function(N){return N.set(ut,Et)},this.setSize=function(N,X,st=!0){if(bt.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=N,Et=X,e.width=Math.floor(N*ft),e.height=Math.floor(X*ft),st===!0&&(e.style.width=N+"px",e.style.height=X+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,N,X)},this.getDrawingBufferSize=function(N){return N.set(ut*ft,Et*ft).floor()},this.setDrawingBufferSize=function(N,X,st){ut=N,Et=X,ft=st,e.width=Math.floor(N*st),e.height=Math.floor(X*st),this.setViewport(0,0,N,X)},this.setEffects=function(N){if(x===Hn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let X=0;X<N.length;X++)if(N[X].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(G)},this.getViewport=function(N){return N.copy(Rt)},this.setViewport=function(N,X,st,K){N.isVector4?Rt.set(N.x,N.y,N.z,N.w):Rt.set(N,X,st,K),ht.viewport(G.copy(Rt).multiplyScalar(gt()).round())},this.getScissor=function(N){return N.copy($t)},this.setScissor=function(N,X,st,K){N.isVector4?$t.set(N.x,N.y,N.z,N.w):$t.set(N,X,st,K),ht.scissor(q.copy($t).multiplyScalar(gt()).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(N){ht.setScissorTest(Qt=N)},this.setOpaqueSort=function(N){ct=N},this.setTransparentSort=function(N){Ft=N},this.getClearColor=function(N){return N.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(N=!0,X=!0,st=!0){let K=0;if(N){let J=!1;if(k!==null){const Dt=k.texture.format;J=g.has(Dt)}if(J){const Dt=k.texture.type,zt=m.has(Dt),It=V.getClearColor(),Bt=V.getClearAlpha(),qt=It.r,oe=It.g,me=It.b;zt?(y[0]=qt,y[1]=oe,y[2]=me,y[3]=Bt,O.clearBufferuiv(O.COLOR,0,y)):(S[0]=qt,S[1]=oe,S[2]=me,S[3]=Bt,O.clearBufferiv(O.COLOR,0,S))}else K|=O.COLOR_BUFFER_BIT}X&&(K|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(K|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&O.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),P=N},this.dispose=function(){e.removeEventListener("webglcontextlost",Yt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),V.dispose(),vt.dispose(),et.dispose(),Ct.dispose(),wt.dispose(),B.dispose(),mt.dispose(),Y.dispose(),_t.dispose(),Xt.dispose(),at.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Ds),bt.removeEventListener("sessionend",so),vi.stop()};function Yt(N){N.preventDefault(),Ll("WebGLRenderer: Context Lost."),A=!0}function ie(){Ll("WebGLRenderer: Context Restored."),A=!1;const N=Zt.autoReset,X=St.enabled,st=St.autoUpdate,K=St.needsUpdate,J=St.type;re(),Zt.autoReset=N,St.enabled=X,St.autoUpdate=st,St.needsUpdate=K,St.type=J}function Nt(N){te("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function pe(N){const X=N.target;X.removeEventListener("dispose",pe),Pe(X)}function Pe(N){Dn(N),wt.remove(N)}function Dn(N){const X=wt.get(N).programs;X!==void 0&&(X.forEach(function(st){at.releaseProgram(st)}),N.isShaderMaterial&&at.releaseShaderCache(N))}this.renderBufferDirect=function(N,X,st,K,J,Dt){X===null&&(X=$);const zt=J.isMesh&&J.matrixWorld.determinantAffine()<0,It=Tn(N,X,st,K,J);ht.setMaterial(K,zt);let Bt=st.index,qt=1;if(K.wireframe===!0){if(Bt=Y.getWireframeAttribute(st),Bt===void 0)return;qt=2}const oe=st.drawRange,me=st.attributes.position;let Vt=oe.start*qt,ge=(oe.start+oe.count)*qt;Dt!==null&&(Vt=Math.max(Vt,Dt.start*qt),ge=Math.min(ge,(Dt.start+Dt.count)*qt)),Bt!==null?(Vt=Math.max(Vt,0),ge=Math.min(ge,Bt.count)):me!=null&&(Vt=Math.max(Vt,0),ge=Math.min(ge,me.count));const qe=ge-Vt;if(qe<0||qe===1/0)return;_t.setup(J,K,It,st,Bt);let Ee,Te=nt;if(Bt!==null&&(Ee=L.get(Bt),Te=At,Te.setIndex(Ee)),J.isMesh)K.wireframe===!0?(ht.setLineWidth(K.wireframeLinewidth*gt()),Te.setMode(O.LINES)):Te.setMode(O.TRIANGLES);else if(J.isLine){let vn=K.linewidth;vn===void 0&&(vn=1),ht.setLineWidth(vn*gt()),J.isLineSegments?Te.setMode(O.LINES):J.isLineLoop?Te.setMode(O.LINE_LOOP):Te.setMode(O.LINE_STRIP)}else J.isPoints?Te.setMode(O.POINTS):J.isSprite&&Te.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Te.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const vn=J._multiDrawStarts,Ht=J._multiDrawCounts,En=J._multiDrawCount,ye=Bt?L.get(Bt).bytesPerElement:1,Us=wt.get(K).currentProgram.getUniforms();for(let Mn=0;Mn<En;Mn++)Us.setValue(O,"_gl_DrawID",Mn),Te.render(vn[Mn]/ye,Ht[Mn])}else if(J.isInstancedMesh)Te.renderInstances(Vt,qe,J.count);else if(st.isInstancedBufferGeometry){const vn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Ht=Math.min(st.instanceCount,vn);Te.renderInstances(Vt,qe,Ht)}else Te.render(Vt,qe)};function us(N,X,st,K){P!==null&&N.isNodeMaterial&&P.setObject(K,N),tt===!0&&rt.setState(N,st,!1),N.transparent===!0&&N.side===Vn&&N.forceSinglePass===!1?(N.side=Cn,N.needsUpdate=!0,Ot(N,X,K),N.side=gi,N.needsUpdate=!0,Ot(N,X,K),N.side=Vn):Ot(N,X,K)}this.compile=function(N,X,st=null){st===null&&(st=N),P!==null&&P.renderStart(N,X,st),w=et.get(st),w.init(X),b.push(w),st.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),N!==st&&N.traverseVisible(function(J){J.isLight&&J.layers.test(X.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),P!==null&&P.updateLights(w.state.lightsArray),ot=this.localClippingEnabled,tt=rt.init(this.clippingPlanes,ot),tt===!0&&rt.setGlobalState(this.clippingPlanes,X),P!==null&&St.render(w.state.shadowsArray,st,X);const K=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Dt=J.material;if(Dt)if(Array.isArray(Dt))for(let zt=0;zt<Dt.length;zt++){const It=Dt[zt];us(It,st,X,J),K.add(It)}else us(Dt,st,X,J),K.add(Dt)}),w=b.pop(),P!==null&&P.renderEnd(),K},this.compileAsync=function(N,X,st=null){const K=this.compile(N,X,st);return new Promise(J=>{function Dt(){if(K.forEach(function(zt){const Bt=wt.get(zt).currentProgram;(Bt===void 0||Bt.isReady())&&K.delete(zt)}),K.size===0){J(N);return}setTimeout(Dt,10)}Pt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let ds=null;function nc(N){ds&&ds(N)}function Ds(){vi.stop()}function so(){vi.start()}const vi=new Fm;vi.setAnimationLoop(nc),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(N){ds=N,bt.setAnimationLoop(N),N===null?vi.stop():vi.start()},bt.addEventListener("sessionstart",Ds),bt.addEventListener("sessionend",so),this.render=function(N,X){if(X!==void 0&&X.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(N,X);const st=bt.enabled===!0&&bt.isPresenting===!0,K=T!==null&&(k===null||st)&&T.begin(E,k);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(X),X=bt.getCamera()),N.isScene===!0&&N.onBeforeRender(E,N,X,k),w=et.get(N,b.length),w.init(X),w.state.textureUnits=Ct.getTextureUnits(),b.push(w),dt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ne.setFromArrayCamera(X):Wt.setFromProjectionMatrix(dt,mi,X.reversedDepth),ot=this.localClippingEnabled,tt=rt.init(this.clippingPlanes,ot),M=vt.get(N,_.length),M.init(),_.push(M),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){const zt=E.xr.getDepthSensingMesh();zt!==null&&ir(zt,X,-1/0,E.sortObjects)}ir(N,X,0,E.sortObjects),M.finish(),P!==null&&P.updateLights(w.state.lightsArray),E.sortObjects===!0&&M.sort(ct,Ft),pt=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,pt&&V.addToRenderList(M,N),this.info.autoReset===!0&&this.info.reset(),tt===!0&&rt.beginShadows();const J=w.state.shadowsArray;if(St.render(J,N,X),tt===!0&&rt.endShadows(),(K&&T.hasRenderPass())===!1){const zt=M.opaque,It=M.transmissive;if(w.setupLights(),X.isArrayCamera){const Bt=X.cameras;if(It.length>0)for(let qt=0,oe=Bt.length;qt<oe;qt++){const me=Bt[qt];Ns(zt,It,N,me)}pt&&V.render(N);for(let qt=0,oe=Bt.length;qt<oe;qt++){const me=Bt[qt];ro(M,N,me,me.viewport)}}else It.length>0&&Ns(zt,It,N,X),pt&&V.render(N),ro(M,N,X)}k!==null&&U===0&&(Ct.updateMultisampleRenderTarget(k),Ct.updateRenderTargetMipmap(k)),K&&T.end(E),N.isScene===!0&&N.onAfterRender(E,N,X),_t.resetDefaultState(),z=-1,H=null,b.pop(),b.length>0?(w=b[b.length-1],Ct.setTextureUnits(w.state.textureUnits),tt===!0&&rt.setGlobalState(E.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,P!==null&&P.renderEnd()};function ir(N,X,st,K){if(N.visible===!1)return;if(N.layers.test(X.layers)){if(N.isGroup)st=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(X);else if(N.isLight)w.pushLight(N),N.castShadow&&w.pushShadow(N);else if(N.isSprite){const zt=X.isArrayCamera?ne:Wt;if(!N.frustumCulled||N.intersectsFrustum(zt)){K&&yt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(dt);const It=mt.update(N),Bt=N.material;Bt.visible&&M.push(N,It,Bt,st,yt.z,null,X)}}else if(N.isMesh||N.isLine||N.isPoints){const zt=X.isArrayCamera?ne:Wt;if(!N.frustumCulled||N.intersectsFrustum(zt)){const It=mt.update(N),Bt=N.material;if(K&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),yt.copy(N.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),yt.copy(It.boundingSphere.center)),yt.applyMatrix4(N.matrixWorld).applyMatrix4(dt)),Array.isArray(Bt)){const qt=It.groups;for(let oe=0,me=qt.length;oe<me;oe++){const Vt=qt[oe],ge=Bt[Vt.materialIndex];ge&&ge.visible&&M.push(N,It,ge,st,yt.z,Vt,X)}}else Bt.visible&&M.push(N,It,Bt,st,yt.z,null,X)}}}const Dt=N.children;for(let zt=0,It=Dt.length;zt<It;zt++)ir(Dt[zt],X,st,K)}function ro(N,X,st,K){const{opaque:J,transmissive:Dt,transparent:zt}=N;w.setupLightsView(st),tt===!0&&rt.setGlobalState(E.clippingPlanes,st),K&&ht.viewport(G.copy(K)),J.length>0&&Fs(J,X,st),Dt.length>0&&Fs(Dt,X,st),zt.length>0&&Fs(zt,X,st),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Ns(N,X,st,K){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[K.id]===void 0){const Vt=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[K.id]=new Ni(1,1,{generateMipmaps:!0,type:Vt?Oi:Hn,minFilter:Di,samples:Math.max(4,kt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}const Dt=w.state.transmissionRenderTarget[K.id],zt=K.viewport||G;Dt.setSize(zt.z*E.transmissionResolutionScale,zt.w*E.transmissionResolutionScale);const It=E.getRenderTarget(),Bt=E.getActiveCubeFace(),qt=E.getActiveMipmapLevel();E.setRenderTarget(Dt),E.getClearColor(W),Q=E.getClearAlpha(),Q<1&&E.setClearColor(16777215,.5),E.clear(),pt&&V.render(st);const oe=E.toneMapping;E.toneMapping=ns;const me=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),w.setupLightsView(K),tt===!0&&rt.setGlobalState(E.clippingPlanes,K),Fs(N,st,K),Ct.updateMultisampleRenderTarget(Dt),Ct.updateRenderTargetMipmap(Dt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ge=0,qe=X.length;ge<qe;ge++){const Ee=X[ge],{object:Te,geometry:vn,material:Ht,group:En}=Ee;if(Ht.side===Vn&&Te.layers.test(K.layers)){const ye=Ht.side;Ht.side=Cn,Ht.needsUpdate=!0,oo(Te,st,K,vn,Ht,En),Ht.side=ye,Ht.needsUpdate=!0,Vt=!0}}Vt===!0&&(Ct.updateMultisampleRenderTarget(Dt),Ct.updateRenderTargetMipmap(Dt))}E.setRenderTarget(It,Bt,qt),E.setClearColor(W,Q),me!==void 0&&(K.viewport=me),E.toneMapping=oe}function Fs(N,X,st){const K=X.isScene===!0?X.overrideMaterial:null;for(let J=0,Dt=N.length;J<Dt;J++){const zt=N[J],{object:It,geometry:Bt,group:qt}=zt;let oe=zt.material;oe.allowOverride===!0&&K!==null&&(oe=K),It.layers.test(st.layers)&&oo(It,X,st,Bt,oe,qt)}}function oo(N,X,st,K,J,Dt){P!==null&&J.isNodeMaterial&&P.setObject(N,J),N.onBeforeRender(E,X,st,K,J,Dt),N.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(E,X,st,K,N,Dt),J.transparent===!0&&J.side===Vn&&J.forceSinglePass===!1?(J.side=Cn,J.needsUpdate=!0,E.renderBufferDirect(st,X,K,J,N,Dt),J.side=gi,J.needsUpdate=!0,E.renderBufferDirect(st,X,K,J,N,Dt),J.side=Vn):E.renderBufferDirect(st,X,K,J,N,Dt),N.onAfterRender(E,X,st,K,J,Dt)}function sr(N){let X=0;for(const st of N)st.texture!==null&&X++;return X}function Ot(N,X,st){X.isScene!==!0&&(X=$);const K=wt.get(N),J=w.state.lights,Dt=w.state.shadowsArray,zt=J.state.version,It=at.getParameters(N,J.state,Dt,X,st,w.state.lightProbeGridArray),Bt=at.getProgramCacheKey(It);let qt=K.programs;K.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?X.environment:null,K.fog=X.fog;const oe=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;K.envMap=B.get(N.envMap||K.environment,oe),K.envMapRotation=K.environment!==null&&N.envMap===null?X.environmentRotation:N.envMapRotation,qt===void 0&&(N.addEventListener("dispose",pe),qt=new Map,K.programs=qt,K.programVariants=new Map);let me=qt.get(Bt);if(me!==void 0){if(K.currentProgram===me&&K.lightsStateVersion===zt)return Ve(N,It),me}else It.uniforms=at.getUniforms(N),P!==null&&N.isNodeMaterial&&P.build(N,st,It),N.onBeforeCompile(It,E),me=at.acquireProgram(It,Bt),qt.set(Bt,me),K.uniforms=It.uniforms;const Vt=K.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Vt.clippingPlanes=rt.uniform),Ve(N,It),K.needsLights=Sg(N),K.lightsStateVersion=zt,K.needsLights&&(Vt.ambientLightColor.value=J.state.ambient,Vt.lightProbe.value=J.state.probe,Vt.sunLights.value=J.state.sun,Vt.sunLightShadows.value=J.state.sunShadow,Vt.directionalLights.value=J.state.directional,Vt.directionalLightShadows.value=J.state.directionalShadow,Vt.spotLights.value=J.state.spot,Vt.spotLightShadows.value=J.state.spotShadow,Vt.rectAreaLights.value=J.state.rectArea,Vt.ltc_1.value=J.state.rectAreaLTC1,Vt.ltc_2.value=J.state.rectAreaLTC2,Vt.pointLights.value=J.state.point,Vt.pointLightShadows.value=J.state.pointShadow,Vt.hemisphereLights.value=J.state.hemi,Vt.sunShadowMatrix.value=J.state.sunShadowMatrix,Vt.sunShadowCascade.value=J.state.sunShadowCascade,Vt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Vt.spotLightMatrix.value=J.state.spotLightMatrix,Vt.spotLightMap.value=J.state.spotLightMap,Vt.pointShadowMatrix.value=J.state.pointShadowMatrix),K.numLightProbeGrids=sr(w.state.lightProbeGridArray),K.currentProgram=me,K.uniformsList=null,me}function Z(N,X,st,K,J){const Dt=wt.get(N),zt=Dt.currentProgram.id+","+K+","+J;let It=Dt.programVariants.get(zt);return It===void 0?(It=Ot(N,X,st),Dt.programVariants.set(zt,It)):(Dt.currentProgram=It,Dt.uniformsList=null,Dt.outputColorSpace=K,Dt.toneMapping=J),It}function Me(N){if(N.uniformsList===null){const X=N.currentProgram.getUniforms();N.uniformsList=yl.seqWithValue(X.seq,N.uniforms)}return N.uniformsList}function Ve(N,X){const st=wt.get(N);st.outputColorSpace=X.outputColorSpace,st.batching=X.batching,st.batchingColor=X.batchingColor,st.instancing=X.instancing,st.instancingColor=X.instancingColor,st.instancingMorph=X.instancingMorph,st.skinning=X.skinning,st.morphTargets=X.morphTargets,st.morphNormals=X.morphNormals,st.morphColors=X.morphColors,st.morphTargetsCount=X.morphTargetsCount,st.numClippingPlanes=X.numClippingPlanes,st.numIntersection=X.numClipIntersection,st.vertexAlphas=X.vertexAlphas,st.vertexTangents=X.vertexTangents,st.toneMapping=X.toneMapping}function Tn(N,X,st,K,J){X.isScene!==!0&&(X=$),Ct.resetTextureUnits();const Dt=X.fog,zt=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?X.environment:null,It=k===null?E.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:fe.workingColorSpace,Bt=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,qt=B.get(K.envMap||zt,Bt),oe=K.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,me=!!st.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Vt=!!st.morphAttributes.position,ge=!!st.morphAttributes.normal,qe=!!st.morphAttributes.color;let Ee=ns;K.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ee=E.toneMapping);const Te=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,vn=Te!==void 0?Te.length:0,Ht=wt.get(K),En=w.state.lights;if(tt===!0&&(ot===!0||N!==H)){const Ne=N===H&&K.id===z;rt.setState(K,N,Ne)}let ye=!1,Us=!1;K.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==En.state.version||J.isBatchedMesh&&Ht.batching===!1||!J.isBatchedMesh&&Ht.batching===!0||J.isBatchedMesh&&Ht.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ht.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ht.instancing===!1||!J.isInstancedMesh&&Ht.instancing===!0||J.isSkinnedMesh&&Ht.skinning===!1||!J.isSkinnedMesh&&Ht.skinning===!0||J.isInstancedMesh&&Ht.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ht.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ht.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ht.instancingMorph===!1&&J.morphTexture!==null||Ht.envMap!==qt||K.fog===!0&&Ht.fog!==Dt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==rt.numPlanes||Ht.numIntersection!==rt.numIntersection)||Ht.vertexAlphas!==oe||Ht.vertexTangents!==me||Ht.morphTargets!==Vt||Ht.morphNormals!==ge||Ht.morphColors!==qe||Ht.morphTargetsCount!==vn||Ht.numLightProbeGrids!==sr(w.state.lightProbeGridArray)?ye=!0:(Ht.outputColorSpace!==It||Ht.toneMapping!==Ee)&&(Us=!0):(ye=!0,Ht.__version=K.version);let Mn=Ht.currentProgram;(ye===!0||Us===!0)&&(Mn=Us===!0?Z(K,X,J,It,Ee):Ot(K,X,J),P&&K.isNodeMaterial&&P.onUpdateProgram(K,Mn,Ht));let aa=!1,fs=!1,Bs=!1;const xe=Mn.getUniforms(),fn=Ht.uniforms;if(ht.useProgram(Mn.program)&&(aa=!0,fs=!0,Bs=!0),K.id!==z&&(z=K.id,fs=!0),aa||H!==N){ht.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),xe.setValue(O,"projectionMatrix",N.projectionMatrix),xe.setValue(O,"viewMatrix",N.matrixWorldInverse);const an=xe.map.cameraPosition;an!==void 0&&an.setValue(O,Mt.setFromMatrixPosition(N.matrixWorld)),kt.logarithmicDepthBuffer&&xe.setValue(O,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&xe.setValue(O,"isOrthographic",N.isOrthographicCamera===!0),H!==N&&(H=N,fs=!0,Bs=!0)}if(Ht.needsLights&&(En.state.sunShadowMap.length>0&&xe.setValue(O,"sunShadowMap",En.state.sunShadowMap,Ct),En.state.directionalShadowMap.length>0&&xe.setValue(O,"directionalShadowMap",En.state.directionalShadowMap,Ct),En.state.spotShadowMap.length>0&&xe.setValue(O,"spotShadowMap",En.state.spotShadowMap,Ct),En.state.pointShadowMap.length>0&&xe.setValue(O,"pointShadowMap",En.state.pointShadowMap,Ct)),J.isSkinnedMesh){xe.setOptional(O,J,"bindMatrix"),xe.setOptional(O,J,"bindMatrixInverse");const Ne=J.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),xe.setValue(O,"boneTexture",Ne.boneTexture,Ct))}J.isBatchedMesh&&(xe.setOptional(O,J,"batchingTexture"),xe.setValue(O,"batchingTexture",J._matricesTexture,Ct),xe.setOptional(O,J,"batchingIdTexture"),xe.setValue(O,"batchingIdTexture",J._indirectTexture,Ct),xe.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&xe.setValue(O,"batchingColorTexture",J._colorsTexture,Ct));const ai=st.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&it.update(J,st,Mn),(fs||Ht.receiveShadow!==J.receiveShadow)&&(Ht.receiveShadow=J.receiveShadow,xe.setValue(O,"receiveShadow",J.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&X.environment!==null&&(fn.envMapIntensity.value=X.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=US()),fs){if(xe.setValue(O,"toneMappingExposure",E.toneMappingExposure),Ht.needsLights&&Mg(fn,Bs),Dt&&K.fog===!0&&xt.refreshFogUniforms(fn,Dt),xt.refreshMaterialUniforms(fn,K,ft,Et,w.state.transmissionRenderTarget[N.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){const Ne=v;let an=0;for(const Hi of w.state.lightProbeGridArray)Hi.texture!==null&&(Ne.textures[an]=Hi.texture,Ne.min[an]=Hi.boundingBox.min,Ne.max[an]=Hi.boundingBox.max,Ne.resolution[an]=Hi.resolution,an++);for(const Hi in Ne)Ne[Hi].length=an;fn.probesSH.value=Ne.textures,fn.probesMin.value=Ne.min,fn.probesMax.value=Ne.max,fn.probesResolution.value=Ne.resolution}yl.upload(O,Me(Ht),fn,Ct)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(yl.upload(O,Me(Ht),fn,Ct),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&xe.setValue(O,"center",J.center),xe.setValue(O,"modelViewMatrix",J.modelViewMatrix),xe.setValue(O,"normalMatrix",J.normalMatrix),xe.setValue(O,"modelMatrix",J.matrixWorld),K.uniformsGroups!==void 0){const Ne=K.uniformsGroups;for(let an=0,Hi=Ne.length;an<Hi;an++){const ed=Ne[an];Xt.update(ed,Mn),Xt.bind(ed,Mn)}}return Mn}function Mg(N,X){N.ambientLightColor.needsUpdate=X,N.lightProbe.needsUpdate=X,N.sunLights.needsUpdate=X,N.sunLightShadows.needsUpdate=X,N.directionalLights.needsUpdate=X,N.directionalLightShadows.needsUpdate=X,N.pointLights.needsUpdate=X,N.pointLightShadows.needsUpdate=X,N.spotLights.needsUpdate=X,N.spotLightShadows.needsUpdate=X,N.rectAreaLights.needsUpdate=X,N.hemisphereLights.needsUpdate=X}function Sg(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(N,X,st){const K=wt.get(N);K.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),wt.get(N.texture).__webglTexture=X,wt.get(N.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:st,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,X){const st=wt.get(N);st.__webglFramebuffer=X,st.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(N,X=0,st=0){k=N,F=X,U=st;let K=null,J=!1,Dt=!1;if(N){const It=wt.get(N);if(It.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(O.FRAMEBUFFER,It.__webglFramebuffer),G.copy(N.viewport),q.copy(N.scissor),lt=N.scissorTest,ht.viewport(G),ht.scissor(q),ht.setScissorTest(lt),z=-1;return}else if(It.__webglFramebuffer===void 0)Ct.setupRenderTarget(N);else if(It.__hasExternalTextures)Ct.rebindTextures(N,wt.get(N.texture).__webglTexture,wt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const oe=N.depthTexture;if(It.__boundDepthTexture!==oe){if(oe!==null&&wt.has(oe)&&(N.width!==oe.image.width||N.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(N)}}const Bt=N.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Dt=!0);const qt=wt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(qt[X])?K=qt[X][st]:K=qt[X],J=!0):N.samples>0&&Ct.useMultisampledRTT(N)===!1?K=wt.get(N).__webglMultisampledFramebuffer:Array.isArray(qt)?K=qt[st]:K=qt,G.copy(N.viewport),q.copy(N.scissor),lt=N.scissorTest}else G.copy(Rt).multiplyScalar(ft).floor(),q.copy($t).multiplyScalar(ft).floor(),lt=Qt;if(st!==0&&(K=I),ht.bindFramebuffer(O.FRAMEBUFFER,K)&&ht.drawBuffers(N,K),ht.viewport(G),ht.scissor(q),ht.setScissorTest(lt),J){const It=wt.get(N.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+X,It.__webglTexture,st)}else if(Dt){const It=X;for(let Bt=0;Bt<N.textures.length;Bt++){const qt=wt.get(N.textures[Bt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Bt,qt.__webglTexture,st,It)}}else if(N!==null&&st!==0){const It=wt.get(N.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,It.__webglTexture,st)}z=-1};function td(N){const X=wt.get(N);return(X.__readFormat!==N.format||X.__readType!==N.type)&&(X.__readFormat=N.format,X.__readType=N.type,X.__formatReadable=kt.textureFormatReadable(N.format),X.__typeReadable=kt.textureTypeReadable(N.type)),X}this.readRenderTargetPixels=function(N,X,st,K,J,Dt,zt,It=0){if(!(N&&N.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=wt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&zt!==void 0&&(Bt=Bt[zt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){ht.bindFramebuffer(O.FRAMEBUFFER,Bt);try{const qt=N.textures[It],oe=qt.format,me=qt.type;N.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+It);const Vt=td(qt);if(Vt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=N.width-K&&st>=0&&st<=N.height-J&&O.readPixels(X,st,K,J,Tt.convert(oe),Tt.convert(me),Dt)}finally{const qt=k!==null?wt.get(k).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(N,X,st,K,J,Dt,zt,It=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=wt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&zt!==void 0&&(Bt=Bt[zt],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(X>=0&&X<=N.width-K&&st>=0&&st<=N.height-J){ht.bindFramebuffer(O.FRAMEBUFFER,Bt);const qt=N.textures[It],oe=qt.format,me=qt.type;N.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+It);const Vt=td(qt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ge),O.bufferData(O.PIXEL_PACK_BUFFER,Dt.byteLength,O.STREAM_READ),O.readPixels(X,st,K,J,Tt.convert(oe),Tt.convert(me),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const qe=k!==null?wt.get(k).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,qe);const Ee=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await r0(O,Ee,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ge),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Dt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ge),O.deleteSync(Ee),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,X=null,st=0){const K=Math.pow(2,-st),J=Math.floor(N.image.width*K),Dt=Math.floor(N.image.height*K),zt=X!==null?X.x:0,It=X!==null?X.y:0;Ct.setTexture2D(N,0),O.copyTexSubImage2D(O.TEXTURE_2D,st,0,0,zt,It,J,Dt),ht.unbindTexture()},this.copyTextureToTexture=function(N,X,st=null,K=null,J=0,Dt=0){let zt,It,Bt,qt,oe,me,Vt,ge,qe;const Ee=N.isCompressedTexture?N.mipmaps[Dt]:N.image;if(st!==null)zt=st.max.x-st.min.x,It=st.max.y-st.min.y,Bt=st.isBox3?st.max.z-st.min.z:1,qt=st.min.x,oe=st.min.y,me=st.isBox3?st.min.z:0;else{const xe=Math.pow(2,-J);zt=Math.floor(Ee.width*xe),It=Math.floor(Ee.height*xe),N.isDataArrayTexture?Bt=Ee.depth:N.isData3DTexture?Bt=Math.floor(Ee.depth*xe):Bt=1,qt=0,oe=0,me=0}K!==null?(Vt=K.x,ge=K.y,qe=K.z):(Vt=0,ge=0,qe=0);const Te=Tt.convert(X.format),vn=Tt.convert(X.type);let Ht;X.isData3DTexture?(Ct.setTexture3D(X,0),Ht=O.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ct.setTexture2DArray(X,0),Ht=O.TEXTURE_2D_ARRAY):(Ct.setTexture2D(X,0),Ht=O.TEXTURE_2D),ht.activeTexture(O.TEXTURE0),ht.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,X.flipY),ht.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),ht.pixelStorei(O.UNPACK_ALIGNMENT,X.unpackAlignment);const En=ht.getParameter(O.UNPACK_ROW_LENGTH),ye=ht.getParameter(O.UNPACK_IMAGE_HEIGHT),Us=ht.getParameter(O.UNPACK_SKIP_PIXELS),Mn=ht.getParameter(O.UNPACK_SKIP_ROWS),aa=ht.getParameter(O.UNPACK_SKIP_IMAGES);ht.pixelStorei(O.UNPACK_ROW_LENGTH,Ee.width),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ee.height),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,qt),ht.pixelStorei(O.UNPACK_SKIP_ROWS,oe),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,me);const fs=N.isDataArrayTexture||N.isData3DTexture,Bs=X.isDataArrayTexture||X.isData3DTexture;if(N.isDepthTexture){const xe=wt.get(N),fn=wt.get(X),ai=wt.get(xe.__renderTarget),Ne=wt.get(fn.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,ai.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let an=0;an<Bt;an++)fs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.get(N).__webglTexture,J,me+an),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.get(X).__webglTexture,Dt,qe+an)),O.blitFramebuffer(qt,oe,qt+zt,oe+It,Vt,ge,Vt+zt,ge+It,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||N.isRenderTargetTexture||wt.has(N)){const xe=wt.get(N),fn=wt.get(X);ht.bindFramebuffer(O.READ_FRAMEBUFFER,C),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,R);for(let ai=0;ai<Bt;ai++)fs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xe.__webglTexture,J,me+ai):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xe.__webglTexture,J),Bs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,fn.__webglTexture,Dt,qe+ai):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,fn.__webglTexture,Dt),J!==0?O.blitFramebuffer(qt,oe,qt+zt,oe+It,Vt,ge,Vt+zt,ge+It,O.COLOR_BUFFER_BIT,O.NEAREST):Bs?O.copyTexSubImage3D(Ht,Dt,Vt,ge,qe+ai,qt,oe,zt,It):O.copyTexSubImage2D(Ht,Dt,Vt,ge,qt,oe,zt,It);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Bs?N.isDataTexture||N.isData3DTexture?O.texSubImage3D(Ht,Dt,Vt,ge,qe,zt,It,Bt,Te,vn,Ee.data):X.isCompressedArrayTexture?O.compressedTexSubImage3D(Ht,Dt,Vt,ge,qe,zt,It,Bt,Te,Ee.data):O.texSubImage3D(Ht,Dt,Vt,ge,qe,zt,It,Bt,Te,vn,Ee):N.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Dt,Vt,ge,zt,It,Te,vn,Ee.data):N.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Dt,Vt,ge,Ee.width,Ee.height,Te,Ee.data):O.texSubImage2D(O.TEXTURE_2D,Dt,Vt,ge,zt,It,Te,vn,Ee);ht.pixelStorei(O.UNPACK_ROW_LENGTH,En),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,Us),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Mn),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,aa),Dt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&O.generateMipmap(Ht),ht.unbindTexture()},this.initRenderTarget=function(N){wt.get(N).__webglFramebuffer===void 0&&Ct.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Ct.setTextureCube(N,0):N.isData3DTexture?Ct.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Ct.setTexture2DArray(N,0):Ct.setTexture2D(N,0),ht.unbindTexture()},this.resetState=function(){F=0,U=0,k=null,ht.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const wf={type:"change"},zu={type:"start"},qm={type:"end"},Ua=new nr,Tf=new zn,OS=Math.cos(70*Fe.DEG2RAD),Je=new D,Nn=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Fc=1e-6;class kS extends G_{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Br.ROTATE,MIDDLE:Br.DOLLY,RIGHT:Br.PAN},this.touches={ONE:Nr.ROTATE,TWO:Nr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new jt,this._lastTargetPosition=new D,this._quat=new jt().setFromUnitVectors(t.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qd,this._sphericalDelta=new Qd,this._scale=1,this._panOffset=new D,this._rotateStart=new Jt,this._rotateEnd=new Jt,this._rotateDelta=new Jt,this._panStart=new Jt,this._panEnd=new Jt,this._panDelta=new Jt,this._dollyStart=new Jt,this._dollyEnd=new Jt,this._dollyDelta=new Jt,this._dollyDirection=new D,this._mouse=new Jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=VS.bind(this),this._onPointerDown=zS.bind(this),this._onPointerUp=HS.bind(this),this._onContextMenu=KS.bind(this),this._onMouseWheel=XS.bind(this),this._onKeyDown=qS.bind(this),this._onTouchStart=$S.bind(this),this._onTouchMove=YS.bind(this),this._onMouseDown=GS.bind(this),this._onMouseMove=WS.bind(this),this._interceptControlDown=JS.bind(this),this._interceptControlUp=ZS.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(wf),this.update(),this.state=ve.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Nn:n>Math.PI&&(n-=Nn),s<-Math.PI?s+=Nn:s>Math.PI&&(s-=Nn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Je.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ua.origin.copy(this.object.position),Ua.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ua.direction))<OS?this.object.lookAt(this.target):(Tf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ua.intersectPlane(Tf,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Fc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Fc||this._lastTargetPosition.distanceToSquared(this.target)>Fc?(this.dispatchEvent(wf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Nn/60*this.autoRotateSpeed*t:Nn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Je.copy(s).sub(this.target);let r=Je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function zS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function VS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function HS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qm),this.state=ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function GS(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Br.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ve.DOLLY;break;case Br.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}break;case Br.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(zu)}function WS(i){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function XS(i){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(i.preventDefault(),this.dispatchEvent(zu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qm))}function qS(i){this.enabled!==!1&&this._handleKeyDown(i)}function $S(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Nr.ROTATE:if(this.enableRotate===!1){this.state=ve.NONE;break}this._handleTouchStartRotate(i),this.state=ve.TOUCH_ROTATE;break;case Nr.PAN:if(this.enablePan===!1){this.state=ve.NONE;break}this._handleTouchStartPan(i),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case Nr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ve.TOUCH_DOLLY_PAN;break;case Nr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(zu)}function YS(i){switch(this._trackPointer(i),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ve.NONE}}function KS(i){this.enabled!==!1&&i.preventDefault()}function JS(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ZS(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ef(i,t){if(t===$g)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Gh||t===pm){let e=i.getIndex();if(e===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=e.count-2,s=[];if(t===Gh)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function jS(i){const t=new Map,e=new Map,n=i.clone();return $m(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=t.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function $m(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)$m(i.children[n],t.children[n],e)}class QS extends no{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new sb(e)}),this.register(function(e){return new rb(e)}),this.register(function(e){return new ob(e)}),this.register(function(e){return new mb(e)}),this.register(function(e){return new gb(e)}),this.register(function(e){return new _b(e)}),this.register(function(e){return new lb(e)}),this.register(function(e){return new cb(e)}),this.register(function(e){return new hb(e)}),this.register(function(e){return new ub(e)}),this.register(function(e){return new ib(e)}),this.register(function(e){return new db(e)}),this.register(function(e){return new ab(e)}),this.register(function(e){return new pb(e)}),this.register(function(e){return new fb(e)}),this.register(function(e){return new eb(e)}),this.register(function(e){return new Af(e,ue.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Af(e,ue.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new xb(e)})}load(t,e,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Oo.extractUrlBase(t);o=Oo.resolveURL(c,this.path)}else o=Oo.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Dm(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Ym){try{o[ue.KHR_BINARY_GLTF]=new yb(t)}catch(u){s&&s(u);return}r=JSON.parse(o[ue.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Ib(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ue.KHR_MATERIALS_UNLIT:o[u]=new nb;break;case ue.KHR_DRACO_MESH_COMPRESSION:o[u]=new vb(r,this.dracoLoader);break;case ue.KHR_TEXTURE_TRANSFORM:o[u]=new Mb;break;case ue.KHR_MESH_QUANTIZATION:o[u]=new Sb;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){const n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}}function tb(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Be(i,t,e){const n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}const ue={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class eb{constructor(t){this.parser=t,this.name=ue.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let s=e.cache.get(n);if(s)return s;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const h=new ee(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],$n);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Fu(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new A_(h),c.distance=u;break;case"spot":c=new T_(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class nb{constructor(){this.name=ue.KHR_MATERIALS_UNLIT}getMaterialType(){return Gn}extendParams(t,e,n){const s=[];t.color=new ee(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],$n),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,_n))}return Promise.all(s)}}class ib{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class sb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Be(this.parser,t,this.name)!==null?xi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Jt(r,r)}return Promise.all(s)}}class rb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Be(this.parser,t,this.name)!==null?xi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class ob{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Be(this.parser,t,this.name)!==null?xi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class ab{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Be(this.parser,t,this.name)!==null?xi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class lb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_SHEEN}getMaterialType(t){return Be(this.parser,t,this.name)!==null?xi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];if(e.sheenColor=new ee(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],$n)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,_n)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class cb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Be(this.parser,t,this.name)!==null?xi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class hb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_VOLUME}getMaterialType(t){return Be(this.parser,t,this.name)!==null?xi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return e.attenuationColor=new ee().setRGB(r[0],r[1],r[2],$n),Promise.all(s)}}class ub{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_IOR}getMaterialType(t){return Be(this.parser,t,this.name)!==null?xi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}}class db{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Be(this.parser,t,this.name)!==null?xi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return e.specularColor=new ee().setRGB(r[0],r[1],r[2],$n),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,_n)),Promise.all(s)}}class fb{constructor(t){this.parser=t,this.name=ue.EXT_MATERIALS_BUMP}getMaterialType(t){return Be(this.parser,t,this.name)!==null?xi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}}class pb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Be(this.parser,t,this.name)!==null?xi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class mb{constructor(t){this.parser=t,this.name=ue.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class gb{constructor(t){this.parser=t,this.name=ue.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class _b{constructor(t){this.parser=t,this.name=ue.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class Af{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}}class xb{constructor(t){this.name=ue.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=e.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==ti.TRIANGLES&&c.mode!==ti.TRIANGLE_STRIP&&c.mode!==ti.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const x=new Gt,g=new D,m=new jt,y=new D(1,1,1),S=new Y0(p.geometry,p.material,d);for(let M=0;M<d;M++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),S.setMatrixAt(M,x.compose(g,m,y));let v=null;for(const M in l)if(M==="_COLOR_0"){const w=l[M];S.instanceColor=new Il(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(v===null){const _=S.geometry;v=new ze,v.name=_.name;for(const b in _.attributes)v.setAttribute(b,_.attributes[b]);for(const b in _.morphAttributes)v.morphAttributes[b]=_.morphAttributes[b];_.index!==null&&v.setIndex(_.index),v.morphTargetsRelative=_.morphTargetsRelative;for(const b of _.groups)v.addGroup(b.start,b.count,b.materialIndex);_.boundingBox!==null&&(v.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(v.boundingSphere=_.boundingSphere.clone()),v.drawRange.start=_.drawRange.start,v.drawRange.count=_.drawRange.count,v.userData=Object.assign({},_.userData),S.geometry=v}const w=l[M];v.setAttribute(M,new Il(w.array,w.itemSize,w.normalized))}Ie.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Ym="glTF",_o=12,Rf={JSON:1313821514,BIN:5130562};class yb{constructor(t){this.name=ue.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,_o),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ym)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-_o,r=new DataView(t,_o);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Rf.JSON){const c=new Uint8Array(t,_o+o,a);this.content=n.decode(c)}else if(l===Rf.BIN){const c=_o+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class vb{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ue.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const u=Kh[h]||h.toLowerCase();a[u]=o[h]}for(const h in t.attributes){const u=Kh[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[t.attributes[h]],f=Vr[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(const p in f.attributes){const x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}u(f)},a,c,$n,d)})})}}class Mb{constructor(){this.name=ue.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){const n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}}class Sb{constructor(){this.name=ue.KHR_MESH_QUANTIZATION}}class Km extends Qr{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-e,u=(n-e)/h,d=u*u,f=d*u,p=t*c,x=p-c,g=-2*f+3*d,m=f-d,y=1-g,S=m-d+u;for(let v=0;v!==a;v++){const M=o[x+v+a],w=o[x+v+l]*h,_=o[p+v+a],b=o[p+v]*h;r[v]=y*M+S*w+g*_+m*b}return r}}const bb=new jt;class wb extends Km{interpolate_(t,e,n,s){const r=super.interpolate_(t,e,n,s);return bb.fromArray(r).normalize().toArray(r),r}}const ti={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pf={9728:Qe,9729:xn,9984:am,9985:pl,9986:Lo,9987:Di},Cf={33071:Ii,33648:Al,10497:Gr},Uc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Tb={CUBICSPLINE:void 0,LINEAR:$o,STEP:qo},Bc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Eb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ki({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:gi})),i.DefaultMaterial}function Hs(i,t,e){for(const n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Pi(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Ab(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(n){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Rb(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Pb(i){let t;const e=i.extensions&&i.extensions[ue.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Oc(e.attributes):t=i.indices+":"+Oc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Oc(i.targets[n]);return t}function Oc(i){let t="";const e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function Jh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Lb=new Gt;class Ib{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new tb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new S_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new P_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Dm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Hs(r,a,s),Pi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){const o=e[s].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){const o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const s=t(e[n]);if(s)return s}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let s=0;s<e.length;s++){const r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ue.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Oo.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){const e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){const o=Uc[s.type],a=Vr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new he(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Uc[s.type],c=Vr[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let x,g;if(f&&f!==u){const m=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let S=e.cache.get(y);S||(x=new c(a,m*f,s.count*f/h),S=new k0(x,f/h),e.cache.add(y,S)),g=new Au(S,l,d%f/h,p)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),g=new he(x,l,p);if(s.sparse!==void 0){const m=Uc.SCALAR,y=Vr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,M=new y(o[1],S,s.sparse.count*m),w=new c(o[2],v,s.sparse.count*l);a!==null&&(g=new he(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let _=0,b=M.length;_<b;_++){const T=M[_];if(g.setX(T,w[_*l]),l>=2&&g.setY(T,w[_*l+1]),l>=3&&g.setZ(T,w[_*l+2]),l>=4&&g.setW(T,w[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const s=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Pf[d.magFilter]||xn,h.minFilter=Pf[d.minFilter]||Di,h.wrapS=Cf[d.wrapS]||Gr,h.wrapT=Cf[d.wrapT]||Gr,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qe&&h.minFilter!==xn,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const o=s.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,h;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,p){e.parse(d,f,p)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;e.isImageBitmapLoader===!0&&(x=function(g){const m=new dn(g);m.needsUpdate=!0,f(m)}),e.load(Oo.resolveURL(d,r.path),x,void 0,p)})})}const u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Pi(d,o),d.userData.mimeType=o.mimeType||Cb(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ue.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ue.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[ue.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Em,Fi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Lu,Fi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return ki}loadMaterial(t){const e=this,n=this.json,s=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[ue.KHR_MATERIALS_UNLIT]){const u=s[ue.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,e))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new ee(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],$n),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",u.baseColorTexture,_n)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Vn);const h=r.alphaMode||Bc.OPAQUE;if(h===Bc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Bc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Gn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Jt(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Gn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Gn){const u=r.emissiveFactor;a.emissive=new ee().setRGB(u[0],u[1],u[2],$n)}return r.emissiveTexture!==void 0&&o!==Gn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,_n)),Promise.all(c).then(function(){const u=new o(a);return r.name&&(u.name=r.name),Pi(u,r),e.associations.set(u,{materials:t}),r.extensions&&Hs(s,u,r),u})}createUniqueName(t){const e=be.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ue.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Lf(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=Pb(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[ue.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Lf(new ze,c,e),c.mode===ti.TRIANGLE_STRIP?d=d.then(f=>Ef(f,pm)):c.mode===ti.TRIANGLE_FAN&&(d=d.then(f=>Ef(f,Gh))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?Eb(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const x=h[f],g=o[f];let m;const y=c[f];if(g.mode===ti.TRIANGLES||g.mode===ti.TRIANGLE_STRIP||g.mode===ti.TRIANGLE_FAN||g.mode===void 0){const S=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");S&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=S&&v?new X0(x,y):new Ue(x,y),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===ti.LINES)m=new J0(x,y);else if(g.mode===ti.LINE_STRIP)m=new ql(x,y);else if(g.mode===ti.LINE_LOOP)m=new Z0(x,y);else if(g.mode===ti.POINTS)m=new j0(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Rb(m,r),m.name=e.createUniqueName(r.name||"mesh_"+t),Pi(m,r),g.extensions&&Hs(s,m,g),e.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return r.extensions&&Hs(s,u[0],r),u[0];const d=new ii;r.extensions&&Hs(s,d,r),e.associations.set(d,{meshes:t});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Un(Fe.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Nu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Pi(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const u=o[c];if(u){a.push(u);const d=new Gt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new Pu(a,l)})}loadAnimation(t){const e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){const f=s.channels[u],p=s.samplers[f.sampler],x=f.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",y)),c.push(p),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let S=0,v=d.length;S<v;S++){const M=d[S],w=f[S],_=p[S],b=x[S],T=g[S];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const E=n._createAnimationTracks(M,w,_,b,T);if(E)for(let A=0;A<E.length;A++)m.push(E[A])}const y=new m_(r,void 0,m);return Pi(y,s),y})}createNodeMesh(t){const e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(t){const e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Lb)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){const f=h.userData.pivot,p=u[0];h.pivot=new D().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Tm:c.length>1?h=new ii:c.length===1?h=c[0]:h=new Ie,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Pi(h,r),r.extensions&&Hs(n,h,r),r.matrix!==void 0){const u=new Gt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],s=this,r=new ii;n.name&&(r.name=s.createUniqueName(n.name)),Pi(r,n),n.extensions&&Hs(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){const d=l[h];d.parent!==null?r.add(jS(d)):r.add(d)}const c=h=>{const u=new Map;for(const[d,f]of s.associations)(d instanceof Fi||d instanceof dn)&&u.set(d,f);return h.traverse(d=>{const f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){const o=[],a=t.name?t.name:t.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}ys[r.path]===ys.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let h;switch(ys[r.path]){case ys.weights:h=Zo;break;case ys.rotation:h=jo;break;case ys.translation:case ys.scale:h=Fl;break;default:n.itemSize===1?h=Zo:h=Fl;break}const u=s.interpolation!==void 0?Tb[s.interpolation]:$o,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const x=new h(l[f]+"."+ys[r.path],e.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Jh(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const s=this instanceof jo?wb:Km;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Db(i,t,e){const n=t.attributes,s=new on;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){const h=Jh(Vr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const x=Jh(Vr[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Vi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Lf(i,t,e){const n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=Kh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){const o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return fe.workingColorSpace!==$n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${fe.workingColorSpace}" not supported.`),Pi(i,t),Db(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Ab(i,t.targets,e):i})}const Jm=0,Nb=1,Fb=2,If=2,kc=1.25,Df=1,Xn=32,Ye=Xn/4,Zm=65535,vl=Math.pow(2,-24),Vu=Symbol("SKIP_GENERATION"),jm={strategy:Jm,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Vu]:!1};function ke(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function Zh(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){const s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Nf(i,t,e){for(let n=0;n<3;n++){const s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function zc(i){const t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function Xe(i,t){return t[i+15]===Zm}function hn(i,t){return t[i+6]}function wn(i,t){return t[i+14]}function tn(i){return i+Ye}function en(i,t){const e=t[i+6];return i+e*Ye}function Hu(i,t){return t[i+7]}function Vc(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0,u=1/0,d=1/0,f=1/0,p=-1/0,x=-1/0,g=-1/0;const m=i.offset||0;for(let y=(t-m)*6,S=(t+e-m)*6;y<S;y+=6){const v=i[y+0],M=i[y+1],w=v-M,_=v+M;w<r&&(r=w),_>l&&(l=_),v<u&&(u=v),v>p&&(p=v);const b=i[y+2],T=i[y+3],E=b-T,A=b+T;E<o&&(o=E),A>c&&(c=A),b<d&&(d=b),b>x&&(x=b);const P=i[y+4],I=i[y+5],C=P-I,R=P+I;C<a&&(a=C),R>h&&(h=R),P<f&&(f=P),P>g&&(g=P)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=h,s[0]=u,s[1]=d,s[2]=f,s[3]=p,s[4]=x,s[5]=g}const Ci=8,Gu=8,Hc=new Int32Array(Ci),bi=new Float32Array(Ci*6),Mr=new Float32Array(Ci*6),ui=new Float32Array(6),Ba=new Float32Array(6),vs=new Int32Array(Gu),Ff=new Float32Array(Gu*6);function Ub(i,t,e,n){for(let s=0;s<3;s++){const r=t[i+2*s],o=t[i+2*s+1],a=r-o,l=r+o;a<e[n+s]&&(e[n+s]=a),l>e[n+s+3]&&(e[n+s+3]=l)}}function Uf(i,t){const e=i[t+3]-i[t],n=i[t+4]-i[t+1],s=i[t+5]-i[t+2];return 2*(e*n+n*s+s*e)}function Bb(i,t,e,n,s,r){let o=-1,a=0;if(r===Jm)o=Zh(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===Nb)o=Zh(i),o!==-1&&(a=Ob(e,n,s,o));else if(r===Fb){const l=zc(i);let c=kc*s;const h=e.offset||0,u=(n-h)*6,d=(n+s-h)*6;for(let f=0;f<3;f++){const p=t[f],m=(t[f+3]-p)/Ci;if(s<Gu){for(let y=0;y<s;y++){const S=u+y*6,v=e[S+2*f];let M=y;for(;M>0&&e[vs[M-1]+2*f]>v;)vs[M]=vs[M-1],M--;vs[M]=S}for(let y=0;y<3;y++)ui[y]=1/0,ui[y+3]=-1/0,Ba[y]=1/0,Ba[y+3]=-1/0;for(let y=s-1;y>=0;y--)Nf(vs[y],e,Ba),Ff.set(Ba,y*6);for(let y=0;y<s-1;y++){Nf(vs[y],e,ui);const S=e[vs[y+1]+2*f];if(e[vs[y]+2*f]===S)continue;const v=y+1,M=s-v,w=zc(ui)/l,_=Uf(Ff,v*6)/l,b=Df+kc*(w*v+_*M);b<c&&(o=f,c=b,a=S)}}else{for(let v=0;v<Ci;v++){Hc[v]=0;for(let M=0;M<3;M++)bi[v*6+M]=1/0,bi[v*6+M+3]=-1/0}for(let v=u;v<d;v+=6){let _=~~((e[v+2*f]-p)/m);_>=Ci&&(_=Ci-1),Hc[_]++,Ub(v,e,bi,_*6)}const y=(Ci-1)*6;for(let v=0;v<6;v++)Mr[y+v]=bi[y+v];for(let v=Ci-2;v>=0;v--){const M=v*6,w=M+6;for(let _=0;_<3;_++)Mr[M+_]=Math.min(bi[M+_],Mr[w+_]),Mr[M+_+3]=Math.max(bi[M+_+3],Mr[w+_+3])}let S=0;for(let v=0;v<Ci-1;v++){const M=v*6,w=Hc[v];if(w!==0)for(let A=0;A<3;A++)S===0?(ui[A]=bi[M+A],ui[A+3]=bi[M+A+3]):(ui[A]=Math.min(ui[A],bi[M+A]),ui[A+3]=Math.max(ui[A+3],bi[M+A+3]));S+=w;let _=0,b=0;S!==0&&(_=zc(ui)/l);const T=s-S;T!==0&&(b=Uf(Mr,M+6)/l);const E=Df+kc*(_*S+b*T);E<c&&(o=f,c=E,a=p+m+v*m)}}}}else typeof r=="function"?{axis:o,pos:a}=r(i,t,e,n,s,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function Ob(i,t,e,n){let s=0;const r=i.offset;for(let o=t,a=t+e;o<a;o++)s+=i[(o-r)*6+n*2];return s/e}function kb(i,t,e,n,s,r){let o=n,a=n+s-1;const l=r.pos,c=r.axis*2,h=e.offset||0;for(;;){for(;o<=a&&e[(o-h)*6+c]<l;)o++;for(;o<=a&&e[(a-h)*6+c]>=l;)a--;if(o<a){for(let u=0;u<t;u++){let d=i[o*t+u];i[o*t+u]=i[a*t+u],i[a*t+u]=d}for(let u=0;u<6;u++){const d=o-h,f=a-h,p=e[d*6+u];e[d*6+u]=e[f*6+u],e[f*6+u]=p}o++,a--}else return o}}const zb=Math.pow(2,32),Sr=new Float32Array(6),Oa=new Float32Array(6);function Vb(i,t,e,n,s,r){const{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:h,onProgress:u,useSharedArrayBuffer:d=!1}=s,f=i.primitiveBuffer,p=i.primitiveBufferStride,x=d?SharedArrayBuffer:ArrayBuffer,g=new x(Xn*Math.max(1,2*Math.ceil(n)-1)),m=new Float32Array(g),y=new Uint32Array(g),S=new Uint16Array(g);let v=0,M=!1;return Vc(t,e,n,Sr,Oa),b(e,n,0),g.slice(0,v*Xn);function w(T){u&&u((T-r.offset)/r.count)}function _(T,E,A){const P=T*2;y[T+6]=E,S[P+14]=A,S[P+15]=Zm,w(E+A)}function b(T,E,A){const P=v++,I=P*Ye;m.set(Sr,I),!M&&A>=o&&(M=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));const C=E>c;if(E<=l&&!C||A>=o){_(I,T,E);return}const R=Bb(Sr,Oa,t,T,E,h);let F=R.axis===-1?-1:kb(f,p,t,T,E,R);if(R.axis===-1||F===T||F===T+E){if(!C){_(I,T,E);return}R.axis=Math.max(0,Zh(Sr)),F=T+Math.max(1,Math.floor(E/2))}y[I+7]=R.axis;const U=F-T;Vc(t,T,U,Sr,Oa),b(T,U,A+1);const k=v-P;if(k>zb)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");y[I+6]=k;const z=E-U;Vc(t,F,z,Sr,Oa),b(F,z,A+1)}}function Hb(i,t){const e=i.getRootRanges(t.range),n=e[0],s=e[e.length-1],r={offset:n.offset,count:s.offset+s.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,o),i._roots=e.map(a=>Vb(i,o,a.offset,a.count,t,r))}class Wu{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){const t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}}class Gb{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const t=[];let e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}}const we=new Gb;let As,Fr;const br=[],ka=new Wu(()=>new on);function Wb(i,t,e,n,s,r){As=ka.getPrimitive(),Fr=ka.getPrimitive(),br.push(As,Fr),we.setBuffer(i._roots[t]);const o=jh(0,i.geometry,e,n,s,r);we.clearBuffer(),ka.releasePrimitive(As),ka.releasePrimitive(Fr),br.pop(),br.pop();const a=br.length;return a>0&&(Fr=br[a-1],As=br[a-2]),o}function jh(i,t,e,n,s=null,r=0,o=0){const{float32Array:a,uint16Array:l,uint32Array:c}=we;let h=i*2;if(Xe(h,l)){const d=hn(i,c),f=wn(h,l);return ke(i,a,As),n(d,f,!1,o,r+i/Ye,As)}else{let E=function(P){const{uint16Array:I,uint32Array:C}=we;let R=P*2;for(;!Xe(R,I);)P=tn(P),R=P*2;return hn(P,C)},A=function(P){const{uint16Array:I,uint32Array:C}=we;let R=P*2;for(;!Xe(R,I);)P=en(P,C),R=P*2;return hn(P,C)+wn(R,I)};const d=tn(i),f=en(i,c);let p=d,x=f,g,m,y,S;if(s&&(y=As,S=Fr,ke(p,a,y),ke(x,a,S),g=s(y),m=s(S),m<g)){p=f,x=d;const P=g;g=m,m=P,y=S}y||(y=As,ke(p,a,y));const v=Xe(p*2,l),M=e(y,v,g,o+1,r+p/Ye);let w;if(M===If){const P=E(p),C=A(p)-P;w=n(P,C,!0,o+1,r+p/Ye,y)}else w=M&&jh(p,t,e,n,s,r,o+1);if(w)return!0;S=Fr,ke(x,a,S);const _=Xe(x*2,l),b=e(S,_,m,o+1,r+x/Ye);let T;if(b===If){const P=E(x),C=A(x)-P;T=n(P,C,!0,o+1,r+x/Ye,S)}else T=b&&jh(x,t,e,n,s,r,o+1);return!!T}}const ko=new we.constructor,Bl=new we.constructor,bs=new Wu(()=>new on),wr=new on,Tr=new on,Gc=new on,Wc=new on;let Xc=!1;function Xb(i,t,e,n){if(Xc)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Xc=!0;const s=i._roots,r=t._roots;let o,a=0,l=0;const c=new Gt().copy(e).invert();for(let h=0,u=s.length;h<u;h++){ko.setBuffer(s[h]),l=0;const d=bs.getPrimitive();ke(0,ko.float32Array,d),d.applyMatrix4(c);for(let f=0,p=r.length;f<p&&(Bl.setBuffer(r[f]),o=di(0,0,e,c,n,a,l,0,0,d),Bl.clearBuffer(),l+=r[f].byteLength/Xn,!o);f++);if(bs.releasePrimitive(d),ko.clearBuffer(),a+=s[h].byteLength/Xn,o)break}return Xc=!1,o}function di(i,t,e,n,s,r=0,o=0,a=0,l=0,c=null,h=!1){let u,d;h?(u=Bl,d=ko):(u=ko,d=Bl);const f=u.float32Array,p=u.uint32Array,x=u.uint16Array,g=d.float32Array,m=d.uint32Array,y=d.uint16Array,S=i*2,v=t*2,M=Xe(S,x),w=Xe(v,y);let _=!1;if(w&&M)h?_=s(hn(t,m),wn(t*2,y),hn(i,p),wn(i*2,x),l,o+t/Ye,a,r+i/Ye):_=s(hn(i,p),wn(i*2,x),hn(t,m),wn(t*2,y),a,r+i/Ye,l,o+t/Ye);else if(w){const b=bs.getPrimitive();ke(t,g,b),b.applyMatrix4(e);const T=tn(i),E=en(i,p);ke(T,f,wr),ke(E,f,Tr);const A=b.intersectsBox(wr),P=b.intersectsBox(Tr);_=A&&di(t,T,n,e,s,o,r,l,a+1,b,!h)||P&&di(t,E,n,e,s,o,r,l,a+1,b,!h),bs.releasePrimitive(b)}else{const b=tn(t),T=en(t,m);ke(b,g,Gc),ke(T,g,Wc);const E=c.intersectsBox(Gc),A=c.intersectsBox(Wc);if(E&&A)_=di(i,b,e,n,s,r,o,a,l+1,c,h)||di(i,T,e,n,s,r,o,a,l+1,c,h);else if(E)if(M)_=di(i,b,e,n,s,r,o,a,l+1,c,h);else{const P=bs.getPrimitive();P.copy(Gc).applyMatrix4(e);const I=tn(i),C=en(i,p);ke(I,f,wr),ke(C,f,Tr);const R=P.intersectsBox(wr),F=P.intersectsBox(Tr);_=R&&di(b,I,n,e,s,o,r,l,a+1,P,!h)||F&&di(b,C,n,e,s,o,r,l,a+1,P,!h),bs.releasePrimitive(P)}else if(A)if(M)_=di(i,T,e,n,s,r,o,a,l+1,c,h);else{const P=bs.getPrimitive();P.copy(Wc).applyMatrix4(e);const I=tn(i),C=en(i,p);ke(I,f,wr),ke(C,f,Tr);const R=P.intersectsBox(wr),F=P.intersectsBox(Tr);_=R&&di(T,I,n,e,s,o,r,l,a+1,P,!h)||F&&di(T,C,n,e,s,o,r,l,a+1,P,!h),bs.releasePrimitive(P)}}return _}const qc=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=r._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let o=r*2;for(;!Xe(o,e);)r=tn(r),o=r*2;return hn(r,t)},this.getRangeEnd=r=>{let o=r*2;for(;!Xe(o,e);)r=en(r,t),o=r*2;return hn(r,t)+wn(o,e)};const s=(r,o,a)=>{const l=o*2,c=Xe(l,e);if(!r(a,c,o)&&!c){const u=tn(o),d=en(o,t);s(r,u,a+1),s(r,d,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){const c=l*2,h=t[l+6],u=e[c+14];return r(o,a,new Float32Array(i,l*4,6),h,u)}else{const c=Hu(l,t);return r(o,a,new Float32Array(i,l*4,6),c)}})}}},qb="0.10.0",Bf=new on,Er=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=qb);class $b{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...jm,...t},Hb(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,h=-1/0;for(let u=t,d=t+e;u<d;u++){this.writePrimitiveBounds(u,Er,0);const[f,p,x,g,m,y]=Er;f<r&&(r=f),g>l&&(l=g),p<o&&(o=p),m>c&&(c=m),x<a&&(a=x),y>h&&(h=y)}return n[s+0]=r,n[s+1]=o,n[s+2]=a,n[s+3]=l,n[s+4]=c,n[s+5]=h,n}computePrimitiveBounds(t,e,n){const s=n.offset||0;for(let r=t,o=t+e;r<o;r++){this.writePrimitiveBounds(r,Er,0);const[a,l,c,h,u,d]=Er,f=(a+h)/2,p=(l+u)/2,x=(c+d)/2,g=(h-a)/2,m=(u-l)/2,y=(d-c)/2,S=(r-s)*6;n[S+0]=f,n[S+1]=g+(Math.abs(f)+g)*vl,n[S+2]=p,n[S+3]=m+(Math.abs(p)+m)*vl,n[S+4]=x,n[S+5]=y+(Math.abs(x)+y)*vl}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){const n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,s=e.length;n<s;n++)e[n]+=t}else{const n=this._roots;for(let s=0;s<n.length;s++){const r=n[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/Xn;for(let c=0;c<l;c++){const h=Ye*c,u=2*h;Xe(u,a)&&(o[h+6]+=t)}}}}traverse(t,e=0){qc.setBVH(this,e),qc.traverse(t),qc.reset()}refit(){const t=this._roots;for(let e=0,n=t.length;e<n;e++){const s=t[e],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/Xn;for(let c=l-1;c>=0;c--){const h=c*Ye,u=h*2;if(Xe(u,o)){const f=hn(h,r),p=wn(u,o);this.writePrimitiveRangeBounds(f,p,Er,0),a.set(Er,h)}else{const f=tn(h),p=en(h,r);for(let x=0;x<3;x++){const g=a[f+x],m=a[f+x+3],y=a[p+x],S=a[p+x+3];a[h+x]=g<y?g:y,a[h+x+3]=m>S?m:S}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ke(0,new Float32Array(n),Bf),t.union(Bf)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=t;if(s&&r){const u=s;s=(d,f,p,x,g)=>u(d,f,p,x,g)?!0:a(d,f,this,r,p,x,o)}else s||(r?s=(u,d,f,p)=>a(u,d,this,r,f,p,o):s=(u,d,f)=>f);let l=!1,c=0;const h=this._roots;for(let u=0,d=h.length;u<d;u++){const f=h[u];if(l=Wb(this,u,n,s,e,c),l)break;c+=f.byteLength/Xn}return l}bvhcast(t,e,n){let{intersectsRanges:s}=n;return Xb(this,t,e,s)}}function Yb(){return typeof SharedArrayBuffer<"u"}function Xu(i){return i.index?i.index.count:i.attributes.position.count}function Jl(i){return Xu(i)/3}function Kb(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function Jb(i,t){if(!i.index){const e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Kb(e,n);i.setIndex(new he(s,1));for(let r=0;r<e;r++)s[r]=r}}function Zb(i,t,e){const n=Xu(i)/e,s=t||i.drawRange,r=s.start/e,o=(s.start+s.count)/e,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function jb(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Of(i,t,e){const n=Zb(i,t,e),s=jb(i,e);if(!s.length)return[n];const r=[],o=n.offset,a=n.offset+n.count,l=Xu(i)/e,c=[];for(const d of s){const{offset:f,count:p}=d,x=f,g=isFinite(p)?p:l-f,m=f+g;x<a&&m>o&&(c.push({pos:Math.max(o,x),isStart:!0}),c.push({pos:Math.min(a,m),isStart:!1}))}c.sort((d,f)=>d.pos!==f.pos?d.pos-f.pos:d.type==="end"?-1:1);let h=0,u=null;for(const d of c){const f=d.pos;h!==0&&f!==u&&r.push({offset:u,count:f-u}),h+=d.isStart?1:-1,u=f}return r}function Qb(i,t){const e=i[i.length-1],n=e.offset+e.count>2**16,s=i.reduce((c,h)=>c+h.count,0),r=n?4:2,o=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=n?new Uint32Array(o):new Uint16Array(o);let l=0;for(let c=0;c<i.length;c++){const{offset:h,count:u}=i[c];for(let d=0;d<u;d++)a[l+d]=h+d;l+=u}return a}class tw extends $b{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!Yb())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...jm,...e},e[Vu]||this.init(e)}init(t){const{geometry:e,primitiveStride:n}=this;if(t.indirect){const s=Of(e,t.range,n),r=Qb(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else Jb(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new on))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Of(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}class as{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){const l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){const a=e[r],l=t.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}}as.prototype.setFromBox=(function(){const i=new D;return function(e,n){const s=n.min,r=n.max;let o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let h=0;h<=1;h++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*h+r.z*(1-h);const u=e.dot(i);o=Math.min(u,o),a=Math.max(u,a)}this.min=o,this.max=a}})();const ew=(function(){const i=new D,t=new D,e=new D;return function(s,r,o){const a=s.start,l=i,c=r.start,h=t;e.subVectors(a,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);const u=e.dot(h),d=h.dot(l),f=h.dot(h),p=e.dot(l),g=l.dot(l)*f-d*d;let m,y;g!==0?m=(u*d-p*f)/g:m=0,y=(u+m*d)/f,o.x=m,o.y=y}})(),qu=(function(){const i=new Jt,t=new D,e=new D;return function(s,r,o,a){ew(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let h;l<0?h=s.start:h=s.end;let u;c<0?u=r.start:u=r.end;const d=t,f=e;if(s.closestPointToPoint(u,!0,t),r.closestPointToPoint(h,!0,e),d.distanceToSquared(u)<=f.distanceToSquared(h)){o.copy(d),a.copy(u);return}else{o.copy(h),a.copy(f);return}}}})(),nw=(function(){const i=new D,t=new D,e=new zn,n=new os;return function(r,o){const{radius:a,center:l}=r,{a:c,b:h,c:u}=o;if(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=h,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;const x=o.getPlane(e);if(Math.abs(x.distanceToPoint(l))<=a){const m=x.projectPoint(l,t);if(o.containsPoint(m))return!0}return!1}})(),iw=["x","y","z"],Qi=1e-15,kf=Qi*Qi;function Zn(i){return Math.abs(i)<Qi}class _i extends We{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new as),this.points=[this.a,this.b,this.c],this.plane=new zn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new os,this.needsUpdate=!0}intersectsSphere(t){return nw(t,this)}update(){const t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);const c=r[1],h=o[1];c.subVectors(t,e),h.setFromPoints(c,s);const u=r[2],d=o[2];u.subVectors(e,n),d.setFromPoints(u,s);const f=r[3],p=o[3];f.subVectors(n,t),p.setFromPoints(f,s);const x=c.length(),g=u.length(),m=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<Qi?g<Qi||m<Qi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):g<Qi?m<Qi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):m<Qi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}}_i.prototype.closestPointToSegment=(function(){const i=new D,t=new D,e=new os;return function(s,r=null,o=null){this.needsUpdate&&this.update();const{start:a,end:l}=s,c=this.points;let h,u=1/0;const d=this.plane.distanceToPoint(a),f=this.plane.distanceToPoint(l);if(d*f<0&&this.plane.intersectLine(s,i)!==null&&this.containsPoint(i))return r&&r.copy(i),o&&o.copy(i),0;for(let p=0;p<3;p++){const x=(p+1)%3;e.start.copy(c[p]),e.end.copy(c[x]),qu(e,s,i,t),h=i.distanceToSquared(t),h<u&&(u=h,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),h=a.distanceToSquared(i),h<u&&(u=h,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),h=l.distanceToSquared(i),h<u&&(u=h,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(u)}})();_i.prototype.intersectsTriangle=(function(){const i=new _i,t=new as,e=new as,n=new D,s=new D,r=new D,o=new D,a=new os,l=new os,c=new D,h=new Jt,u=new Jt;function d(S,v,M,w){const _=n;!S.isDegenerateIntoPoint&&!S.isDegenerateIntoSegment?_.copy(S.plane.normal):_.copy(v.plane.normal);const b=S.satBounds,T=S.satAxes;for(let P=1;P<4;P++){const I=b[P],C=T[P];if(t.setFromPoints(C,v.points),I.isSeparated(t)||(o.copy(_).cross(C),t.setFromPoints(o,S.points),e.setFromPoints(o,v.points),t.isSeparated(e)))return!1}const E=v.satBounds,A=v.satAxes;for(let P=1;P<4;P++){const I=E[P],C=A[P];if(t.setFromPoints(C,S.points),I.isSeparated(t)||(o.crossVectors(_,C),t.setFromPoints(o,S.points),e.setFromPoints(o,v.points),t.isSeparated(e)))return!1}return M&&(w||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),M.start.set(0,0,0),M.end.set(0,0,0)),!0}function f(S,v,M,w,_,b,T,E,A,P,I){let C=T/(T-E);P.x=w+(_-w)*C,I.start.subVectors(v,S).multiplyScalar(C).add(S),C=T/(T-A),P.y=w+(b-w)*C,I.end.subVectors(M,S).multiplyScalar(C).add(S)}function p(S,v,M,w,_,b,T,E,A,P,I){if(_>0)f(S.c,S.a,S.b,w,v,M,A,T,E,P,I);else if(b>0)f(S.b,S.a,S.c,M,v,w,E,T,A,P,I);else if(E*A>0||T!=0)f(S.a,S.b,S.c,v,M,w,T,E,A,P,I);else if(E!=0)f(S.b,S.a,S.c,M,v,w,E,T,A,P,I);else if(A!=0)f(S.c,S.a,S.b,w,v,M,A,T,E,P,I);else return!0;return!1}function x(S,v,M,w){const _=v.degenerateSegment,b=S.plane.distanceToPoint(_.start),T=S.plane.distanceToPoint(_.end);return Zn(b)?Zn(T)?d(S,v,M,w):(M&&(M.start.copy(_.start),M.end.copy(_.start)),S.containsPoint(_.start)):Zn(T)?(M&&(M.start.copy(_.end),M.end.copy(_.end)),S.containsPoint(_.end)):S.plane.intersectLine(_,n)!=null?(M&&(M.start.copy(n),M.end.copy(n)),S.containsPoint(n)):!1}function g(S,v,M){const w=v.a;return Zn(S.plane.distanceToPoint(w))&&S.containsPoint(w)?(M&&(M.start.copy(w),M.end.copy(w)),!0):!1}function m(S,v,M){const w=S.degenerateSegment,_=v.a;return w.closestPointToPoint(_,!0,n),_.distanceToSquared(n)<kf?(M&&(M.start.copy(_),M.end.copy(_)),!0):!1}function y(S,v,M,w){if(S.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){const _=S.degenerateSegment,b=v.degenerateSegment,T=s,E=r;_.delta(T),b.delta(E);const A=n.subVectors(b.start,_.start),P=T.x*E.y-T.y*E.x;if(Zn(P))return!1;const I=(A.x*E.y-A.y*E.x)/P,C=-(T.x*A.y-T.y*A.x)/P;if(I<0||I>1||C<0||C>1)return!1;const R=_.start.z+T.z*I,F=b.start.z+E.z*C;return Zn(R-F)?(M&&(M.start.copy(_.start).addScaledVector(T,I),M.end.copy(_.start).addScaledVector(T,I)),!0):!1}else return v.isDegenerateIntoPoint?m(S,v,M):x(v,S,M,w);else{if(S.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(S.a)<kf?(M&&(M.start.copy(S.a),M.end.copy(S.a)),!0):!1:v.isDegenerateIntoSegment?m(v,S,M):g(v,S,M);if(v.isDegenerateIntoPoint)return g(S,v,M);if(v.isDegenerateIntoSegment)return x(S,v,M,w)}}return function(v,M=null,w=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(i.copy(v),i.update(),v=i);const _=y(this,v,M,w);if(_!==void 0)return _;const b=this.plane,T=v.plane;let E=T.distanceToPoint(this.a),A=T.distanceToPoint(this.b),P=T.distanceToPoint(this.c);Zn(E)&&(E=0),Zn(A)&&(A=0),Zn(P)&&(P=0);const I=E*A,C=E*P;if(I>0&&C>0)return!1;let R=b.distanceToPoint(v.a),F=b.distanceToPoint(v.b),U=b.distanceToPoint(v.c);Zn(R)&&(R=0),Zn(F)&&(F=0),Zn(U)&&(U=0);const k=R*F,z=R*U;if(k>0&&z>0)return!1;s.copy(b.normal),r.copy(T.normal);const H=s.cross(r);let G=0,q=Math.abs(H.x);const lt=Math.abs(H.y);lt>q&&(q=lt,G=1),Math.abs(H.z)>q&&(G=2);const Q=iw[G],ut=this.a[Q],Et=this.b[Q],ft=this.c[Q],ct=v.a[Q],Ft=v.b[Q],Rt=v.c[Q];if(p(this,ut,Et,ft,I,C,E,A,P,h,a))return d(this,v,M,w);if(p(v,ct,Ft,Rt,k,z,R,F,U,u,l))return d(this,v,M,w);if(h.y<h.x){const $t=h.y;h.y=h.x,h.x=$t,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(u.y<u.x){const $t=u.y;u.y=u.x,u.x=$t,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return h.y<u.x||u.y<h.x?!1:(M&&(u.x>h.x?M.start.copy(l.start):M.start.copy(a.start),u.y<h.y?M.end.copy(l.end):M.end.copy(a.end)),!0)}})();_i.prototype.distanceToPoint=(function(){const i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();_i.prototype.distanceToTriangle=(function(){const i=new D,t=new D,e=["a","b","c"],n=new os,s=new os;return function(o,a=null,l=null){const c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let h=1/0;for(let u=0;u<3;u++){let d;const f=e[u],p=o[f];this.closestPointToPoint(p,i),d=p.distanceToSquared(i),d<h&&(h=d,a&&a.copy(i),l&&l.copy(p));const x=this[f];o.closestPointToPoint(x,i),d=x.distanceToSquared(i),d<h&&(h=d,a&&a.copy(x),l&&l.copy(i))}for(let u=0;u<3;u++){const d=e[u],f=e[(u+1)%3];n.set(this[d],this[f]);for(let p=0;p<3;p++){const x=e[p],g=e[(p+1)%3];s.set(o[x],o[g]),qu(n,s,i,t);const m=i.distanceToSquared(t);m<h&&(h=m,a&&a.copy(i),l&&l.copy(t))}}return Math.sqrt(h)}})();class In{constructor(t,e,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Gt,this.invMatrix=new Gt,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new as),this.alignedSatBounds=new Array(3).fill().map(()=>new as),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}}In.prototype.update=(function(){return function(){const t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){const d=1*c|2*h|4*u,f=s[d];f.x=c?n.x:e.x,f.y=h?n.y:e.y,f.z=u?n.z:e.z,f.applyMatrix4(t)}const r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){const h=o[c],u=r[c],d=1<<c,f=s[d];h.subVectors(a,f),u.setFromPoints(h,s)}const l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();In.prototype.intersectsBox=(function(){const i=new as;return function(e){this.needsUpdate&&this.update();const n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){const c=o[l],h=r[l];if(i.setFromBox(c,e),h.isSeparated(i))return!1}return!0}})();In.prototype.intersectsTriangle=(function(){const i=new _i,t=new Array(3),e=new as,n=new as,s=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);const a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let d=0;d<3;d++){const f=a[d],p=l[d];if(e.setFromPoints(p,t),f.isSeparated(e))return!1}const c=o.satBounds,h=o.satAxes,u=this.points;for(let d=0;d<3;d++){const f=c[d],p=h[d];if(e.setFromPoints(p,u),f.isSeparated(e))return!1}for(let d=0;d<3;d++){const f=l[d];for(let p=0;p<4;p++){const x=h[p];if(s.crossVectors(f,x),e.setFromPoints(s,t),n.setFromPoints(s,u),e.isSeparated(n))return!1}}return!0}})();In.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();In.prototype.distanceToPoint=(function(){const i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();In.prototype.distanceToBox=(function(){const i=["x","y","z"],t=new Array(12).fill().map(()=>new os),e=new Array(12).fill().map(()=>new os),n=new D,s=new D;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.clampPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;const h=a*a,u=o.min,d=o.max,f=this.points;let p=1/0;for(let g=0;g<8;g++){const m=f[g];s.copy(m).clamp(u,d);const y=m.distanceToSquared(s);if(y<p&&(p=y,l&&l.copy(m),c&&c.copy(s),y<h))return Math.sqrt(y)}let x=0;for(let g=0;g<3;g++)for(let m=0;m<=1;m++)for(let y=0;y<=1;y++){const S=(g+1)%3,v=(g+2)%3,M=m<<S|y<<v,w=1<<g|m<<S|y<<v,_=f[M],b=f[w];t[x].set(_,b);const E=i[g],A=i[S],P=i[v],I=e[x],C=I.start,R=I.end;C[E]=u[E],C[A]=m?u[A]:d[A],C[P]=y?u[P]:d[P],R[E]=d[E],R[A]=m?u[A]:d[A],R[P]=y?u[P]:d[P],x++}for(let g=0;g<=1;g++)for(let m=0;m<=1;m++)for(let y=0;y<=1;y++){s.x=g?d.x:u.x,s.y=m?d.y:u.y,s.z=y?d.z:u.z,this.closestPointToPoint(s,n);const S=s.distanceToSquared(n);if(S<p&&(p=S,l&&l.copy(n),c&&c.copy(s),S<h))return Math.sqrt(S)}for(let g=0;g<12;g++){const m=t[g];for(let y=0;y<12;y++){const S=e[y];qu(m,S,n,s);const v=n.distanceToSquared(s);if(v<p&&(p=v,l&&l.copy(n),c&&c.copy(s),v<h))return Math.sqrt(v)}}return Math.sqrt(p)}})();class sw extends Wu{constructor(){super(()=>new _i)}}const si=new sw,xo=new D,$c=new D;function rw(i,t,e={},n=0,s=1/0){const r=n*n,o=s*s;let a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:h=>(xo.copy(t).clamp(h.min,h.max),xo.distanceToSquared(t)),intersectsBounds:(h,u,d)=>d<a&&d<o,intersectsTriangle:(h,u)=>{h.closestPointToPoint(t,xo);const d=t.distanceToSquared(xo);return d<a&&($c.copy(xo),a=d,l=u),d<r}}),a===1/0)return null;const c=Math.sqrt(a);return e.point?e.point.copy($c):e.point=$c.clone(),e.distance=c,e.faceIndex=l,e}const za=parseInt(ea)>=169,ow=parseInt(ea)<=161,Gs=new D,Ws=new D,Xs=new D,Va=new Jt,Ha=new Jt,Ga=new Jt,zf=new D,Vf=new D,Hf=new D,yo=new D;function aw(i,t,e,n,s,r,o,a){let l;if(r===Cn?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==Vn,s),l===null)return null;const c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function Gf(i,t,e,n,s,r,o,a,l,c,h){Gs.fromBufferAttribute(t,r),Ws.fromBufferAttribute(t,o),Xs.fromBufferAttribute(t,a);const u=aw(i,Gs,Ws,Xs,yo,l,c,h);if(u){if(n){Va.fromBufferAttribute(n,r),Ha.fromBufferAttribute(n,o),Ga.fromBufferAttribute(n,a),u.uv=new Jt;const f=We.getInterpolation(yo,Gs,Ws,Xs,Va,Ha,Ga,u.uv);za||(u.uv=f)}if(s){Va.fromBufferAttribute(s,r),Ha.fromBufferAttribute(s,o),Ga.fromBufferAttribute(s,a),u.uv1=new Jt;const f=We.getInterpolation(yo,Gs,Ws,Xs,Va,Ha,Ga,u.uv1);za||(u.uv1=f),ow&&(u.uv2=u.uv1)}if(e){zf.fromBufferAttribute(e,r),Vf.fromBufferAttribute(e,o),Hf.fromBufferAttribute(e,a),u.normal=new D;const f=We.getInterpolation(yo,Gs,Ws,Xs,zf,Vf,Hf,u.normal);u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1),za||(u.normal=f)}const d={a:r,b:o,c:a,normal:new D,materialIndex:0};if(We.getNormal(Gs,Ws,Xs,d.normal),u.face=d,u.faceIndex=r,za){const f=new D;We.getBarycoord(yo,Gs,Ws,Xs,f),u.barycoord=f}}return u}function Wf(i){return i&&i.isMaterial?i.side:i}function Zl(i,t,e,n,s,r,o){const a=n*3;let l=a+0,c=a+1,h=a+2;const{index:u,groups:d}=i;i.index&&(l=u.getX(l),c=u.getX(c),h=u.getX(h));const{position:f,normal:p,uv:x,uv1:g}=i.attributes;if(Array.isArray(t)){const m=n*3;for(let y=0,S=d.length;y<S;y++){const{start:v,count:M,materialIndex:w}=d[y];if(m>=v&&m<v+M){const _=Wf(t[w]),b=Gf(e,f,p,x,g,l,c,h,_,r,o);if(b)if(b.faceIndex=n,b.face.materialIndex=w,s)s.push(b);else return b}}}else{const m=Wf(t),y=Gf(e,f,p,x,g,l,c,h,m,r,o);if(y)if(y.faceIndex=n,y.face.materialIndex=0,s)s.push(y);else return y}return null}function un(i,t,e,n){const s=i.a,r=i.b,o=i.c;let a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function lw(i,t,e,n,s,r,o,a){const{geometry:l,_indirectBuffer:c}=i;for(let h=n,u=n+s;h<u;h++)Zl(l,t,e,h,r,o,a)}function cw(i,t,e,n,s,r,o){const{geometry:a,_indirectBuffer:l}=i;let c=1/0,h=null;for(let u=n,d=n+s;u<d;u++){let f;f=Zl(a,t,e,u,null,r,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function hw(i,t,e,n,s,r,o){const{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=i,u=t+i;h<u;h++){let d;if(d=h,un(o,d*3,l,c),o.needsUpdate=!0,n(o,d,s,r))return!0}return!1}function uw(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,l,c=0;const h=i._roots;for(let d=0,f=h.length;d<f;d++)r=h[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(d,f,p=!1){const x=d*2;if(Xe(x,a)){const g=hn(d,o),m=wn(x,a);let y=1/0,S=1/0,v=1/0,M=-1/0,w=-1/0,_=-1/0;for(let b=3*g,T=3*(g+m);b<T;b++){let E=n[b];const A=s.getX(E),P=s.getY(E),I=s.getZ(E);A<y&&(y=A),A>M&&(M=A),P<S&&(S=P),P>w&&(w=P),I<v&&(v=I),I>_&&(_=I)}return l[d+0]!==y||l[d+1]!==S||l[d+2]!==v||l[d+3]!==M||l[d+4]!==w||l[d+5]!==_?(l[d+0]=y,l[d+1]=S,l[d+2]=v,l[d+3]=M,l[d+4]=w,l[d+5]=_,!0):!1}else{const g=tn(d),m=en(d,o);let y=p,S=!1,v=!1;if(t){if(!y){const E=g/Ye+f/Xn,A=m/Ye+f/Xn;S=t.has(E),v=t.has(A),y=!S&&!v}}else S=!0,v=!0;const M=y||S,w=y||v;let _=!1;M&&(_=u(g,f,y));let b=!1;w&&(b=u(m,f,y));const T=_||b;if(T)for(let E=0;E<3;E++){const A=g+E,P=m+E,I=l[A],C=l[A+3],R=l[P],F=l[P+3];l[d+E]=I<R?I:R,l[d+E+3]=C>F?C:F}return T}}}function oi(i,t,e,n,s){let r,o,a,l,c,h;const u=1/e.direction.x,d=1/e.direction.y,f=1/e.direction.z,p=e.origin.x,x=e.origin.y,g=e.origin.z;let m=t[i],y=t[i+3],S=t[i+1],v=t[i+3+1],M=t[i+2],w=t[i+3+2];return u>=0?(r=(m-p)*u,o=(y-p)*u):(r=(y-p)*u,o=(m-p)*u),d>=0?(a=(S-x)*d,l=(v-x)*d):(a=(v-x)*d,l=(S-x)*d),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),f>=0?(c=(M-g)*f,h=(w-g)*f):(c=(w-g)*f,h=(M-g)*f),r>h||c>o)?!1:((c>r||r!==r)&&(r=c),(h<o||o!==o)&&(o=h),r<=s&&o>=n)}function dw(i,t,e,n,s,r,o,a){const{geometry:l,_indirectBuffer:c}=i;for(let h=n,u=n+s;h<u;h++){let d=c?c[h]:h;Zl(l,t,e,d,r,o,a)}}function fw(i,t,e,n,s,r,o){const{geometry:a,_indirectBuffer:l}=i;let c=1/0,h=null;for(let u=n,d=n+s;u<d;u++){let f;f=Zl(a,t,e,l?l[u]:u,null,r,o),f&&f.distance<c&&(h=f,c=f.distance)}return h}function pw(i,t,e,n,s,r,o){const{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let h=i,u=t+i;h<u;h++){let d;if(d=e.resolveTriangleIndex(h),un(o,d*3,l,c),o.needsUpdate=!0,n(o,d,s,r))return!0}return!1}function mw(i,t,e,n,s,r,o){we.setBuffer(i._roots[t]),oi(0,we.float32Array,n,r,o)&&Qh(0,i,e,n,s,r,o),we.clearBuffer()}function Qh(i,t,e,n,s,r,o){const{float32Array:a,uint16Array:l,uint32Array:c}=we,h=i*2;if(Xe(h,l)){const d=hn(i,c),f=wn(h,l);lw(t,e,n,d,f,s,r,o)}else{const d=tn(i);oi(d,a,n,r,o)&&Qh(d,t,e,n,s,r,o);const f=en(i,c);oi(f,a,n,r,o)&&Qh(f,t,e,n,s,r,o)}}const gw=["x","y","z"];function _w(i,t,e,n,s,r){we.setBuffer(i._roots[t]);let o=null;return oi(0,we.float32Array,n,s,r)&&(o=tu(0,i,e,n,s,r)),we.clearBuffer(),o}function tu(i,t,e,n,s,r){const{float32Array:o,uint16Array:a,uint32Array:l}=we;let c=i*2;if(Xe(c,a)){const u=hn(i,l),d=wn(c,a);return cw(t,e,n,u,d,s,r)}else{const u=Hu(i,l),d=gw[u],p=n.direction[d]>=0;let x,g;p?(x=tn(i),g=en(i,l)):(x=en(i,l),g=tn(i));const y=oi(x,o,n,s,r)?tu(x,t,e,n,s,r):null;if(y){const M=y.point[d];if(p?M<=o[g+u]:M>=o[g+u+3])return y}const v=oi(g,o,n,s,r)?tu(g,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}const Wa=new on,Ar=new _i,Rr=new _i,vo=new Gt,Xf=new In,Xa=new In;function xw(i,t,e,n){we.setBuffer(i._roots[t]);const s=eu(0,i,e,n);return we.clearBuffer(),s}function eu(i,t,e,n,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=we;let l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Xf.set(e.boundingBox.min,e.boundingBox.max,n),s=Xf),Xe(l,o)){const h=t.geometry,u=h.index,d=h.attributes.position,f=e.index,p=e.attributes.position,x=hn(i,a),g=wn(l,o);if(vo.copy(n).invert(),e.boundsTree)return ke(i,r,Xa),Xa.matrix.copy(vo),Xa.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>Xa.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let S=x*3,v=(g+x)*3;S<v;S+=3)if(un(Rr,S,u,d),Rr.needsUpdate=!0,y.intersectsTriangle(Rr))return!0;return!1}});{const m=Jl(e);for(let y=x*3,S=(g+x)*3;y<S;y+=3){un(Ar,y,u,d),Ar.a.applyMatrix4(vo),Ar.b.applyMatrix4(vo),Ar.c.applyMatrix4(vo),Ar.needsUpdate=!0;for(let v=0,M=m*3;v<M;v+=3)if(un(Rr,v,f,p),Rr.needsUpdate=!0,Ar.intersectsTriangle(Rr))return!0}}}else{const h=tn(i),u=en(i,a);return ke(h,r,Wa),!!(s.intersectsBox(Wa)&&eu(h,t,e,n,s)||(ke(u,r,Wa),s.intersectsBox(Wa)&&eu(u,t,e,n,s)))}}const qa=new Gt,Yc=new In,Mo=new In,yw=new D,vw=new D,Mw=new D,Sw=new D;function bw(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Yc.set(t.boundingBox.min,t.boundingBox.max,e),Yc.needsUpdate=!0;const a=i.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,u=t.index,d=si.getPrimitive(),f=si.getPrimitive();let p=yw,x=vw,g=null,m=null;s&&(g=Mw,m=Sw);let y=1/0,S=null,v=null;return qa.copy(e).invert(),Mo.matrix.copy(qa),i.shapecast({boundsTraverseOrder:M=>Yc.distanceToBox(M),intersectsBounds:(M,w,_)=>_<y&&_<o?(w&&(Mo.min.copy(M.min),Mo.max.copy(M.max),Mo.needsUpdate=!0),!0):!1,intersectsRange:(M,w)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:b=>Mo.distanceToBox(b),intersectsBounds:(b,T,E)=>E<y&&E<o,intersectsRange:(b,T)=>{for(let E=b,A=b+T;E<A;E++){un(f,3*E,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let P=M,I=M+w;P<I;P++){un(d,3*P,c,l),d.needsUpdate=!0;const C=d.distanceToTriangle(f,p,g);if(C<y&&(x.copy(p),m&&m.copy(g),y=C,S=P,v=E),C<r)return!0}}}});{const _=Jl(t);for(let b=0,T=_;b<T;b++){un(f,3*b,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let E=M,A=M+w;E<A;E++){un(d,3*E,c,l),d.needsUpdate=!0;const P=d.distanceToTriangle(f,p,g);if(P<y&&(x.copy(p),m&&m.copy(g),y=P,S=E,v=b),P<r)return!0}}}}}),si.releasePrimitive(d),si.releasePrimitive(f),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=S,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(qa),x.applyMatrix4(qa),s.distance=x.sub(s.point).length(),s.faceIndex=v),n)}function ww(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,l,c=0;const h=i._roots;for(let d=0,f=h.length;d<f;d++)r=h[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),u(0,c),c+=r.byteLength;function u(d,f,p=!1){const x=d*2;if(Xe(x,a)){const g=hn(d,o),m=wn(x,a);let y=1/0,S=1/0,v=1/0,M=-1/0,w=-1/0,_=-1/0;for(let b=g,T=g+m;b<T;b++){const E=3*i.resolveTriangleIndex(b);for(let A=0;A<3;A++){let P=E+A;P=n?n[P]:P;const I=s.getX(P),C=s.getY(P),R=s.getZ(P);I<y&&(y=I),I>M&&(M=I),C<S&&(S=C),C>w&&(w=C),R<v&&(v=R),R>_&&(_=R)}}return l[d+0]!==y||l[d+1]!==S||l[d+2]!==v||l[d+3]!==M||l[d+4]!==w||l[d+5]!==_?(l[d+0]=y,l[d+1]=S,l[d+2]=v,l[d+3]=M,l[d+4]=w,l[d+5]=_,!0):!1}else{const g=tn(d),m=en(d,o);let y=p,S=!1,v=!1;if(t){if(!y){const E=g/Ye+f/Xn,A=m/Ye+f/Xn;S=t.has(E),v=t.has(A),y=!S&&!v}}else S=!0,v=!0;const M=y||S,w=y||v;let _=!1;M&&(_=u(g,f,y));let b=!1;w&&(b=u(m,f,y));const T=_||b;if(T)for(let E=0;E<3;E++){const A=g+E,P=m+E,I=l[A],C=l[A+3],R=l[P],F=l[P+3];l[d+E]=I<R?I:R,l[d+E+3]=C>F?C:F}return T}}}function Tw(i,t,e,n,s,r,o){we.setBuffer(i._roots[t]),oi(0,we.float32Array,n,r,o)&&nu(0,i,e,n,s,r,o),we.clearBuffer()}function nu(i,t,e,n,s,r,o){const{float32Array:a,uint16Array:l,uint32Array:c}=we,h=i*2;if(Xe(h,l)){const d=hn(i,c),f=wn(h,l);dw(t,e,n,d,f,s,r,o)}else{const d=tn(i);oi(d,a,n,r,o)&&nu(d,t,e,n,s,r,o);const f=en(i,c);oi(f,a,n,r,o)&&nu(f,t,e,n,s,r,o)}}const Ew=["x","y","z"];function Aw(i,t,e,n,s,r){we.setBuffer(i._roots[t]);let o=null;return oi(0,we.float32Array,n,s,r)&&(o=iu(0,i,e,n,s,r)),we.clearBuffer(),o}function iu(i,t,e,n,s,r){const{float32Array:o,uint16Array:a,uint32Array:l}=we;let c=i*2;if(Xe(c,a)){const u=hn(i,l),d=wn(c,a);return fw(t,e,n,u,d,s,r)}else{const u=Hu(i,l),d=Ew[u],p=n.direction[d]>=0;let x,g;p?(x=tn(i),g=en(i,l)):(x=en(i,l),g=tn(i));const y=oi(x,o,n,s,r)?iu(x,t,e,n,s,r):null;if(y){const M=y.point[d];if(p?M<=o[g+u]:M>=o[g+u+3])return y}const v=oi(g,o,n,s,r)?iu(g,t,e,n,s,r):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}const $a=new on,Pr=new _i,Cr=new _i,So=new Gt,qf=new In,Ya=new In;function Rw(i,t,e,n){we.setBuffer(i._roots[t]);const s=su(0,i,e,n);return we.clearBuffer(),s}function su(i,t,e,n,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=we;let l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),qf.set(e.boundingBox.min,e.boundingBox.max,n),s=qf),Xe(l,o)){const h=t.geometry,u=h.index,d=h.attributes.position,f=e.index,p=e.attributes.position,x=hn(i,a),g=wn(l,o);if(So.copy(n).invert(),e.boundsTree)return ke(i,r,Ya),Ya.matrix.copy(So),Ya.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>Ya.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let S=x,v=g+x;S<v;S++)if(un(Cr,3*t.resolveTriangleIndex(S),u,d),Cr.needsUpdate=!0,y.intersectsTriangle(Cr))return!0;return!1}});{const m=Jl(e);for(let y=x,S=g+x;y<S;y++){const v=t.resolveTriangleIndex(y);un(Pr,3*v,u,d),Pr.a.applyMatrix4(So),Pr.b.applyMatrix4(So),Pr.c.applyMatrix4(So),Pr.needsUpdate=!0;for(let M=0,w=m*3;M<w;M+=3)if(un(Cr,M,f,p),Cr.needsUpdate=!0,Pr.intersectsTriangle(Cr))return!0}}}else{const h=tn(i),u=en(i,a);return ke(h,r,$a),!!(s.intersectsBox($a)&&su(h,t,e,n,s)||(ke(u,r,$a),s.intersectsBox($a)&&su(u,t,e,n,s)))}}const Ka=new Gt,Kc=new In,bo=new In,Pw=new D,Cw=new D,Lw=new D,Iw=new D;function Dw(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Kc.set(t.boundingBox.min,t.boundingBox.max,e),Kc.needsUpdate=!0;const a=i.geometry,l=a.attributes.position,c=a.index,h=t.attributes.position,u=t.index,d=si.getPrimitive(),f=si.getPrimitive();let p=Pw,x=Cw,g=null,m=null;s&&(g=Lw,m=Iw);let y=1/0,S=null,v=null;return Ka.copy(e).invert(),bo.matrix.copy(Ka),i.shapecast({boundsTraverseOrder:M=>Kc.distanceToBox(M),intersectsBounds:(M,w,_)=>_<y&&_<o?(w&&(bo.min.copy(M.min),bo.max.copy(M.max),bo.needsUpdate=!0),!0):!1,intersectsRange:(M,w)=>{if(t.boundsTree){const _=t.boundsTree;return _.shapecast({boundsTraverseOrder:b=>bo.distanceToBox(b),intersectsBounds:(b,T,E)=>E<y&&E<o,intersectsRange:(b,T)=>{for(let E=b,A=b+T;E<A;E++){const P=_.resolveTriangleIndex(E);un(f,3*P,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let I=M,C=M+w;I<C;I++){const R=i.resolveTriangleIndex(I);un(d,3*R,c,l),d.needsUpdate=!0;const F=d.distanceToTriangle(f,p,g);if(F<y&&(x.copy(p),m&&m.copy(g),y=F,S=I,v=E),F<r)return!0}}}})}else{const _=Jl(t);for(let b=0,T=_;b<T;b++){un(f,3*b,u,h),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let E=M,A=M+w;E<A;E++){const P=i.resolveTriangleIndex(E);un(d,3*P,c,l),d.needsUpdate=!0;const I=d.distanceToTriangle(f,p,g);if(I<y&&(x.copy(p),m&&m.copy(g),y=I,S=E,v=b),I<r)return!0}}}}}),si.releasePrimitive(d),si.releasePrimitive(f),y===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=y,n.faceIndex=S,s&&(s.point?s.point.copy(m):s.point=m.clone(),s.point.applyMatrix4(Ka),x.applyMatrix4(Ka),s.distance=x.sub(s.point).length(),s.faceIndex=v),n)}function $f(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}const Ja=new In,Za=new nr,Yf=new D,Kf=new Gt,Jf=new D,Jc=["getX","getY","getZ"];class Yr extends tw{static serialize(t,e={}){e={cloneBuffers:!0,...e};const n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};const{index:s,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));const a=new Yr(e,{...n,[Vu]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){const c=e.getIndex();if(c===null){const h=new he(t.index,1,!1);e.setIndex(h)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let h=0;h<c.length;h++){const u=c[h],d=new Uint32Array(u),f=new Uint16Array(u);for(let p=0,x=u.byteLength/Xn;p<x;p++){const g=Ye*p,m=2*g;Xe(m,f)||(d[g+6]=d[g+6]/Ye-p)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[t]:t)*3;let h=c+0,u=c+1,d=c+2;a&&(h=a[h],u=a[u],d=a[d]);for(let f=0;f<3;f++){const p=o[Jc[f]](h),x=o[Jc[f]](u),g=o[Jc[f]](d);let m=p;x<m&&(m=x),g<m&&(m=g);let y=p;x>y&&(y=x),g>y&&(y=g),e[n+f]=m,e[n+f+3]=y}return e}computePrimitiveBounds(t,e,n){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const c=o.array,h=o.offset||0;let u=3;o.isInterleavedBufferAttribute&&(u=o.data.stride);const d=["getX","getY","getZ"],f=n.offset;for(let p=t,x=t+e;p<x;p++){const m=(r?r[p]:p)*3,y=(p-f)*6;let S=m+0,v=m+1,M=m+2;a&&(S=a[S],v=a[v],M=a[M]),l||(S=S*u+h,v=v*u+h,M=M*u+h);for(let w=0;w<3;w++){let _,b,T;l?(_=o[d[w]](S),b=o[d[w]](v),T=o[d[w]](M)):(_=c[S+w],b=c[v+w],T=c[M+w]);let E=_;b<E&&(E=b),T<E&&(E=T);let A=_;b>A&&(A=b),T>A&&(A=T);const P=(A-E)/2,I=w*2;n[y+I+0]=E+P,n[y+I+1]=P+(Math.abs(E)+P)*vl}}return n}raycastObject3D(t,e,n=[]){const{material:s}=t;if(s===void 0)return;Kf.copy(t.matrixWorld).invert(),Za.copy(e.ray).applyMatrix4(Kf),Jf.setFromMatrixScale(t.matrixWorld),Yf.copy(Za.direction).multiply(Jf);const r=Yf.length(),o=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(Za,s,o,a);l=$f(l,t,e),l&&n.push(l)}else{const l=this.raycast(Za,s,o,a);for(let c=0,h=l.length;c<h;c++){const u=$f(l[c],t,e);u&&n.push(u)}}return n}refit(t=null){return(this.indirect?ww:uw)(this,t)}raycast(t,e=gi,n=0,s=1/0){const r=this._roots,o=[],a=this.indirect?Tw:mw;for(let l=0,c=r.length;l<c;l++)a(this,l,e,t,o,n,s);return o}raycastFirst(t,e=gi,n=0,s=1/0){const r=this._roots;let o=null;const a=this.indirect?Aw:_w;for(let l=0,c=r.length;l<c;l++){const h=a(this,l,e,t,n,s);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(t,e){let n=!1;const s=this._roots,r=this.indirect?Rw:xw;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){const e=si.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?pw:hw});return si.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n;const o=si.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=si.getPrimitive(),h=t.geometry.index,u=t.geometry.attributes.position;if(r){if(!(t instanceof Yr))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');const d=(f,p,x,g,m,y,S,v)=>{for(let M=x,w=x+g;M<w;M++){const _=t.resolveTriangleIndex(M);un(c,_*3,h,u),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let b=f,T=f+p;b<T;b++){const E=this.resolveTriangleIndex(b);if(un(o,E*3,a,l),o.needsUpdate=!0,r(o,c,E,_,m,y,S,v))return!0}}return!1};if(s){const f=s;s=function(p,x,g,m,y,S,v,M){return f(p,x,g,m,y,S,v,M)?!0:d(p,x,g,m,y,S,v,M)}}else s=d}return super.bvhcast(t,e,{intersectsRanges:s})}intersectsBox(t,e){return Ja.set(t.min,t.max,e),Ja.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Ja.intersectsBox(n),intersectsTriangle:n=>Ja.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?Dw:bw)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return rw(this,t,e,n,s)}}const Zf=new D,jf=new D,Qf=new D,ja=new D,Qa=new D,tl=new D,el=new D,tp=new D,Nw={point:new D,distance:0,faceIndex:0};class Fw{renderMesh;mesh;vertCount;restPos;restNorm;skinIndices;skinWeights;indices;worldPos;prevWorldPos;worldNorm;vertexSoftness;vertexMaxIndent;geometry;bvh;bindToWorld=new Gt;dirty=!0;constructor(t,e){this.mesh=t;const n=t.geometry,s=n.getAttribute("position"),r=n.getAttribute("normal"),o=n.getIndex(),a=n.getAttribute("skinIndex"),l=n.getAttribute("skinWeight");if(this.vertCount=s.count,this.restPos=Float32Array.from(s.array),this.restNorm=Float32Array.from(r.array),this.skinIndices=a.array,this.skinWeights=l.array,o)this.indices=Uint32Array.from(o.array);else{this.indices=new Uint32Array(this.vertCount);for(let c=0;c<this.vertCount;c++)this.indices[c]=c}if(this.worldPos=new Float32Array(this.vertCount*3),this.prevWorldPos=new Float32Array(this.vertCount*3),this.worldNorm=new Float32Array(this.vertCount*3),this.vertexSoftness=new Float32Array(this.vertCount).fill(1),this.vertexMaxIndent=new Float32Array(this.vertCount).fill(.004),e){const c=t.skeleton.bones;for(let h=0;h<this.vertCount;h++){const u=h*4;let d=0,f=0,p=0;for(let x=0;x<4;x++){const g=this.skinWeights[u+x];if(g===0)continue;const m=c[this.skinIndices[u+x]],y=m?e.get(m.name):void 0;d+=g*(y?.softness??1),f+=g*(y?.maxIndent??.0035),p+=g}p>1e-6&&(this.vertexSoftness[h]=d/p,this.vertexMaxIndent[h]=f/p)}}this.renderMesh={positions:new Float32Array(this.vertCount*3),normals:new Float32Array(this.vertCount*3),indices:this.indices},this.geometry=new ze,this.geometry.setAttribute("position",new he(this.worldPos,3)),this.geometry.setIndex(new he(this.indices,1)),this.syncSkin(!0),this.prevWorldPos.set(this.worldPos),this.bvh=new Yr(this.geometry,{indirect:!1})}markDirty(){this.dirty=!0}refreshRenderMesh(){this.renderMesh.positions.set(this.worldPos),this.renderMesh.normals.set(this.worldNorm)}beginStep(){this.dirty&&(this.syncSkin(!1),this.bvh.refit(),this.dirty=!1)}endStep(){this.prevWorldPos.set(this.worldPos)}query(t,e,n,s,r,o){tp.set(t,e,n);const a=this.bvh.closestPointToPoint(tp,Nw,0,s+Math.max(.015,r+.004));if(!a)return!1;const l=a.faceIndex*3,c=this.indices[l],h=this.indices[l+1],u=this.indices[l+2],d=c*3,f=h*3,p=u*3;Zf.set(this.worldPos[d],this.worldPos[d+1],this.worldPos[d+2]),jf.set(this.worldPos[f],this.worldPos[f+1],this.worldPos[f+2]),Qf.set(this.worldPos[p],this.worldPos[p+1],this.worldPos[p+2]),We.getBarycoord(a.point,Zf,jf,Qf,el);const x=el.x,g=el.y,m=el.z;ja.set(this.worldNorm[d],this.worldNorm[d+1],this.worldNorm[d+2]),Qa.set(this.worldNorm[f],this.worldNorm[f+1],this.worldNorm[f+2]),tl.set(this.worldNorm[p],this.worldNorm[p+1],this.worldNorm[p+2]);let y=ja.x*x+Qa.x*g+tl.x*m,S=ja.y*x+Qa.y*g+tl.y*m,v=ja.z*x+Qa.z*g+tl.z*m;const M=Math.hypot(y,S,v)||1;y/=M,S/=M,v/=M;const w=t-a.point.x,_=e-a.point.y,b=n-a.point.z,T=w*y+_*S+b*v-s;if(T>=r)return!1;o.distance=T,o.nx=y,o.ny=S,o.nz=v;const E=this.prevWorldPos[d]*x+this.prevWorldPos[f]*g+this.prevWorldPos[p]*m,A=this.prevWorldPos[d+1]*x+this.prevWorldPos[f+1]*g+this.prevWorldPos[p+1]*m,P=this.prevWorldPos[d+2]*x+this.prevWorldPos[f+2]*g+this.prevWorldPos[p+2]*m;return o.vx=a.point.x-E,o.vy=a.point.y-A,o.vz=a.point.z-P,o.softness=this.vertexSoftness[c]*x+this.vertexSoftness[h]*g+this.vertexSoftness[u]*m,o.maxIndent=this.vertexMaxIndent[c]*x+this.vertexMaxIndent[h]*g+this.vertexMaxIndent[u]*m,!0}syncSkin(t){this.mesh.updateWorldMatrix(!0,!1),this.mesh.skeleton.update();const e=this.mesh.skeleton.boneMatrices;if(!e)return;const n=this.mesh.bindMatrix.elements;this.bindToWorld.multiplyMatrices(this.mesh.matrixWorld,this.mesh.bindMatrixInverse);const s=this.bindToWorld.elements,r=this.mesh.bindMode===El,o=this.vertCount;for(let a=0;a<o;a++){const l=a*3,c=a*4,h=this.restPos[l],u=this.restPos[l+1],d=this.restPos[l+2],f=n[0]*h+n[4]*u+n[8]*d+n[12],p=n[1]*h+n[5]*u+n[9]*d+n[13],x=n[2]*h+n[6]*u+n[10]*d+n[14],g=this.restNorm[l],m=this.restNorm[l+1],y=this.restNorm[l+2],S=n[0]*g+n[4]*m+n[8]*y,v=n[1]*g+n[5]*m+n[9]*y,M=n[2]*g+n[6]*m+n[10]*y;let w=0,_=0,b=0,T=0,E=0,A=0;for(let I=0;I<4;I++){const C=this.skinWeights[c+I];if(C===0)continue;const R=this.skinIndices[c+I]*16;w+=C*(e[R]*f+e[R+4]*p+e[R+8]*x+e[R+12]),_+=C*(e[R+1]*f+e[R+5]*p+e[R+9]*x+e[R+13]),b+=C*(e[R+2]*f+e[R+6]*p+e[R+10]*x+e[R+14]),T+=C*(e[R]*S+e[R+4]*v+e[R+8]*M),E+=C*(e[R+1]*S+e[R+5]*v+e[R+9]*M),A+=C*(e[R+2]*S+e[R+6]*v+e[R+10]*M)}if(r)this.worldPos[l]=w,this.worldPos[l+1]=_,this.worldPos[l+2]=b;else{this.worldPos[l]=s[0]*w+s[4]*_+s[8]*b+s[12],this.worldPos[l+1]=s[1]*w+s[5]*_+s[9]*b+s[13],this.worldPos[l+2]=s[2]*w+s[6]*_+s[10]*b+s[14];const I=s[0]*T+s[4]*E+s[8]*A,C=s[1]*T+s[5]*E+s[9]*A,R=s[2]*T+s[6]*E+s[10]*A;T=I,E=C,A=R}const P=Math.hypot(T,E,A)||1;this.worldNorm[l]=T/P,this.worldNorm[l+1]=E/P,this.worldNorm[l+2]=A/P}t&&this.refreshRenderMesh()}}const Uw=[{name:"torso",startBone:"J_Bip_C_Hips",endBone:"J_Bip_C_UpperChest",radiusA:.115,radiusB:.11},{name:"upperArmL",startBone:"J_Bip_L_UpperArm",endBone:"J_Bip_L_LowerArm",radiusA:.042,radiusB:.034},{name:"forearmL",startBone:"J_Bip_L_LowerArm",endBone:"J_Bip_L_Hand",radiusA:.033,radiusB:.023},{name:"upperArmR",startBone:"J_Bip_R_UpperArm",endBone:"J_Bip_R_LowerArm",radiusA:.042,radiusB:.034},{name:"forearmR",startBone:"J_Bip_R_LowerArm",endBone:"J_Bip_R_Hand",radiusA:.033,radiusB:.023},{name:"thighL",startBone:"J_Bip_L_UpperLeg",endBone:"J_Bip_L_LowerLeg",radiusA:.072,radiusB:.05},{name:"shinL",startBone:"J_Bip_L_LowerLeg",endBone:"J_Bip_L_Foot",radiusA:.048,radiusB:.032},{name:"thighR",startBone:"J_Bip_R_UpperLeg",endBone:"J_Bip_R_LowerLeg",radiusA:.072,radiusB:.05},{name:"shinR",startBone:"J_Bip_R_LowerLeg",endBone:"J_Bip_R_Foot",radiusA:.048,radiusB:.032}],Kr={shoulderL:{min:-.55,max:2.65},shoulderL_fwd:{min:-1.05,max:2.9},elbowL:{min:0,max:2.62},shoulderR:{min:-.55,max:2.65},shoulderR_fwd:{min:-1.05,max:2.9},elbowR:{min:0,max:2.62},hipL:{min:-2.1,max:.5},kneeL:{min:0,max:2.5},hipR:{min:-2.1,max:.5},kneeR:{min:0,max:2.5},hipL_abd:{min:-.52,max:.79},hipR_abd:{min:-.52,max:.79},shoulderL_rot:{min:-1.55,max:1.55},shoulderR_rot:{min:-1.55,max:1.55},elbowL_rot:{min:-1.5,max:1.5},elbowR_rot:{min:-1.5,max:1.5},hipL_rot:{min:-.9,max:.7},hipR_rot:{min:-.9,max:.7},spine:{min:-.35,max:1.1}};function Bw(i){const t=Ml.find(e=>e.key===i&&e.twist);return t?{boneName:t.boneName,axis:t.axis,sign:t.sign}:null}const Ow={min:-1.6,max:1.6};function nl(i,t){const e=Kr[i]??Ow;return Math.max(e.min,Math.min(e.max,t))}const Ml=[{key:"shoulderL",boneName:"J_Bip_L_UpperArm",axis:"z",sign:-1,restOffset:1.25},{key:"shoulderL_fwd",boneName:"J_Bip_L_UpperArm",axis:"y",sign:-1,restOffset:0},{key:"elbowL",boneName:"J_Bip_L_LowerArm",axis:"y",sign:-1,restOffset:0},{key:"shoulderR",boneName:"J_Bip_R_UpperArm",axis:"z",sign:1,restOffset:-1.25},{key:"shoulderR_fwd",boneName:"J_Bip_R_UpperArm",axis:"y",sign:1,restOffset:0},{key:"elbowR",boneName:"J_Bip_R_LowerArm",axis:"y",sign:1,restOffset:0},{key:"hipL",boneName:"J_Bip_L_UpperLeg",axis:"x",sign:-1,restOffset:0},{key:"hipL_abd",boneName:"J_Bip_L_UpperLeg",axis:"z",sign:-1,restOffset:0},{key:"kneeL",boneName:"J_Bip_L_LowerLeg",axis:"x",sign:-1,restOffset:0},{key:"hipR",boneName:"J_Bip_R_UpperLeg",axis:"x",sign:-1,restOffset:0},{key:"hipR_abd",boneName:"J_Bip_R_UpperLeg",axis:"z",sign:1,restOffset:0},{key:"kneeR",boneName:"J_Bip_R_LowerLeg",axis:"x",sign:-1,restOffset:0},{key:"shoulderL_rot",boneName:"J_Bip_L_UpperArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"shoulderR_rot",boneName:"J_Bip_R_UpperArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"elbowL_rot",boneName:"J_Bip_L_LowerArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"elbowR_rot",boneName:"J_Bip_R_LowerArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"hipL_rot",boneName:"J_Bip_L_UpperLeg",axis:"y",sign:1,restOffset:0,twist:!0},{key:"hipR_rot",boneName:"J_Bip_R_UpperLeg",axis:"y",sign:-1,restOffset:0,twist:!0},{key:"spine",boneName:"J_Bip_C_Spine",axis:"x",sign:-1,restOffset:0}],wo=new D,il=new D,wi=new D,To=new D,ep=new D,sl=new D,np=new Gt,kw=new Map([["J_Bip_C_Hips",{softness:1.5,maxIndent:.005}],["J_Bip_C_Spine",{softness:1.6,maxIndent:.005}],["J_Bip_C_Chest",{softness:1.4,maxIndent:.0045}],["J_Bip_C_UpperChest",{softness:1.1,maxIndent:.0035}],["J_Bip_L_UpperLeg",{softness:1.5,maxIndent:.005}],["J_Bip_R_UpperLeg",{softness:1.5,maxIndent:.005}],["J_Bip_L_LowerLeg",{softness:.7,maxIndent:.0025}],["J_Bip_R_LowerLeg",{softness:.7,maxIndent:.0025}],["J_Bip_L_Foot",{softness:.25,maxIndent:.0012}],["J_Bip_R_Foot",{softness:.25,maxIndent:.0012}],["J_Bip_L_UpperArm",{softness:1,maxIndent:.0032}],["J_Bip_R_UpperArm",{softness:1,maxIndent:.0032}],["J_Bip_L_LowerArm",{softness:.55,maxIndent:.002}],["J_Bip_R_LowerArm",{softness:.55,maxIndent:.002}],["J_Bip_L_Hand",{softness:.25,maxIndent:.0012}],["J_Bip_R_Hand",{softness:.25,maxIndent:.0012}]]);function ip(i){return(Array.isArray(i.material)?i.material[0]:i.material)?.name??""}class $u{root;skinMesh;parts=[];mesh;collider;bones=new Map;restQuats=new Map;partRefs=[];pose={};poseDirty=!0;skinVersion=0;constructor(t,e){this.root=t,this.skinMesh=e,t.traverse(r=>{if(r.isBone){const o=r;this.bones.set(o.name,o),this.restQuats.set(o.name,o.quaternion.clone())}});const n=new ki({color:15262428,roughness:.58,metalness:.02}),s=new ki({color:12762294,roughness:.65,metalness:.02});t.traverse(r=>{if(!r.isSkinnedMesh)return;const o=r,a=ip(o);o===e||a.includes("HAIR")?o.visible=!1:a.includes("Face_00_SKIN")?(o.material=n,o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1):a.includes("EyeHighlight")?o.visible=!1:(o.material=s,o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1)}),this.collider=new Fw(e,kw),this.mesh=this.collider.renderMesh;for(const r of Uw){const o=this.bones.get(r.startBone),a=this.bones.get(r.endBone);if(!o||!a)throw new Error(`Missing bone for part "${r.name}": ${r.startBone} -> ${r.endBone}`);const l={name:r.name,matrix:new Gt,length:.22,radiusA:r.radiusA,radiusB:r.radiusB};this.parts.push(l),this.partRefs.push({part:l,start:o,end:a})}this.update()}static async load(t="/silkcord/public/models/fem_vroid.vrm"){const s=(await new QS().loadAsync(t)).scene;s.rotation.y=Math.PI,s.updateMatrixWorld(!0);let r=null;if(s.traverse(o=>{if(o.isSkinnedMesh){const a=o;ip(a).includes("Body_00_SKIN")&&(r=a)}}),!r)throw new Error(`Could not find Body_00_SKIN SkinnedMesh in ${t}`);return new $u(s,r)}setPose(t){for(const e of Object.keys(t)){const n=nl(e,t[e]);this.pose[e]!==n&&(this.pose[e]=n,this.poseDirty=!0)}}get poseVersion(){return this.skinVersion}update(){this.applyPoseToParts(),this.collider.beginStep(),this.collider.refreshRenderMesh()}updatePartsOnly(){this.applyPoseToParts()}applyPoseToParts(){if(this.poseDirty){const t=new Map,e=new Map,n={x:new D(1,0,0),y:new D(0,1,0),z:new D(0,0,1)};for(const s of Ml){const r=(this.pose[s.key]??0)*s.sign+s.restOffset;if(s.twist){const o=e.get(s.boneName)??new jt;o.multiply(new jt().setFromAxisAngle(n[s.axis],r)),e.set(s.boneName,o)}else t.has(s.boneName)||t.set(s.boneName,{x:0,y:0,z:0}),t.get(s.boneName)[s.axis]+=r}for(const s of new Set([...t.keys(),...e.keys()])){const r=this.bones.get(s),o=this.restQuats.get(s);if(!r||!o)continue;const a=t.get(s)??{x:0,y:0,z:0},l=new jt().setFromEuler(new rs(a.x,a.y,a.z,"ZYX"));r.quaternion.copy(o).multiply(l);const c=e.get(s);c&&r.quaternion.multiply(c)}this.root.updateMatrixWorld(!0),this.collider.markDirty(),this.poseDirty=!1,this.skinVersion++}for(const{part:t,start:e,end:n}of this.partRefs){wo.setFromMatrixPosition(e.matrixWorld),il.setFromMatrixPosition(n.matrixWorld),wi.subVectors(il,wo);const s=wi.length();t.length=s,s>1e-6?wi.divideScalar(s):wi.set(0,1,0),sl.setFromMatrixColumn(e.matrixWorld,2).normalize(),Math.abs(sl.dot(wi))>.95&&sl.set(1,0,0),To.crossVectors(wi,sl).normalize(),ep.crossVectors(To,wi).normalize(),np.makeBasis(To,wi,ep),t.matrix.copy(np).setPosition(wo)}}part(t){const e=this.parts.find(n=>n.name===t);if(!e)throw new Error(`unknown body part "${t}"`);return e}getBoneWorldPosition(t,e){const n=this.bones.get(t);if(!n)throw new Error(`unknown bone "${t}"`);return e.setFromMatrixPosition(n.matrixWorld)}getBoneWorldQuaternion(t,e){const n=this.bones.get(t);if(!n)throw new Error(`unknown bone "${t}"`);return n.getWorldQuaternion(e)}solveJointTarget(t,e,n,s){const r=this.bones.get(t),o=this.bones.get(e),a=this.restQuats.get(t);if(!r||!o||!a||!r.parent)return;const l=Ml.filter(T=>T.boneName===t&&!T.twist);if(l.length===0)return;const c=wo.setFromMatrixPosition(r.matrixWorld),h=il.setFromMatrixPosition(o.matrixWorld),u=wi.subVectors(n,c),d=To.subVectors(h,c);if(u.lengthSq()<1e-8||d.lengthSq()<1e-8)return;const f=new jt;r.getWorldQuaternion(f);const p=d.clone().applyQuaternion(f.invert()).normalize(),x=new jt;r.parent.getWorldQuaternion(x);const g=x.multiply(a),m=u.clone().applyQuaternion(g.invert()).normalize(),y=T=>{let E=(T+Math.PI)%(2*Math.PI);return E<0&&(E+=2*Math.PI),E-Math.PI};if(l.length===1){const T=l[0],E=T.axis==="x"?new D(1,0,0):T.axis==="y"?new D(0,1,0):new D(0,0,1),A=p.clone().addScaledVector(E,-p.dot(E)),P=m.clone().addScaledVector(E,-m.dot(E));if(A.lengthSq()<1e-6||P.lengthSq()<1e-6)return;A.normalize(),P.normalize();const I=E.dot(new D().crossVectors(A,P)),C=A.dot(P),R=Math.atan2(I,C),F=y((R-T.restOffset)/T.sign);s[T.key]=nl(T.key,F);return}const S=T=>T==="x"?new D(1,0,0):T==="y"?new D(0,1,0):new D(0,0,1),v=[...l].sort((T,E)=>T.axis.localeCompare(E.axis)),M=new Map;for(const T of v)M.set(T.key,(s[T.key]??0)*T.sign+T.restOffset);const w=()=>{const T=p.clone();for(const E of v)T.applyAxisAngle(S(E.axis),M.get(E.key));return T},_=T=>{const E=S(T.axis);for(const A of v)A.axis>T.axis&&E.applyAxisAngle(S(A.axis),M.get(A.key));return E},b=[...v].reverse();for(let T=0;T<4;T++)for(const E of b){const A=w(),P=_(E),I=A.clone().addScaledVector(P,-A.dot(P)),C=m.clone().addScaledVector(P,-m.dot(P));if(I.lengthSq()<1e-6||C.lengthSq()<1e-6)continue;I.normalize(),C.normalize();const R=Math.atan2(P.dot(new D().crossVectors(I,C)),I.dot(C)),F=M.get(E.key),U=nl(E.key,y((F+R-E.restOffset)/E.sign));M.set(E.key,U*E.sign+E.restOffset),s[E.key]=U}}solveKeyPoint(t,e,n,s,r){const o=this.bones.get(e),a=this.bones.get(n),l=this.restQuats.get(e);if(!o||!a||!l||!o.parent)return;const c=Ml.filter(E=>E.boneName===e&&!E.twist),h=c.find(E=>E.key===t);if(!h)return;const u=wo.setFromMatrixPosition(o.matrixWorld),d=il.setFromMatrixPosition(a.matrixWorld),f=wi.subVectors(s,u),p=To.subVectors(d,u);if(f.lengthSq()<1e-8||p.lengthSq()<1e-8)return;const x=new jt;o.getWorldQuaternion(x);const g=p.clone().applyQuaternion(x.invert()).normalize(),m=new jt;o.parent.getWorldQuaternion(m);const y=m.multiply(l),S=f.clone().applyQuaternion(y.invert()).normalize(),v=E=>{let A=(E+Math.PI)%(2*Math.PI);return A<0&&(A+=2*Math.PI),A-Math.PI},M=E=>E==="x"?new D(1,0,0):E==="y"?new D(0,1,0):new D(0,0,1),w=[...c].sort((E,A)=>E.axis.localeCompare(A.axis)),_=new Map;for(const E of w)_.set(E.key,(r[E.key]??0)*E.sign+E.restOffset);const b=()=>{const E=g.clone();for(const A of w)E.applyAxisAngle(M(A.axis),_.get(A.key));return E},T=M(h.axis);for(const E of w)E.axis>h.axis&&T.applyAxisAngle(M(E.axis),_.get(E.key));for(let E=0;E<4;E++){const A=b(),P=A.clone().addScaledVector(T,-A.dot(T)),I=S.clone().addScaledVector(T,-S.dot(T));if(P.lengthSq()<1e-6||I.lengthSq()<1e-6)break;P.normalize(),I.normalize();const C=Math.atan2(T.dot(new D().crossVectors(P,I)),P.dot(I)),R=_.get(t),F=nl(t,v((R+C-h.restOffset)/h.sign));_.set(t,F*h.sign+h.restOffset),r[t]=F}}}const Qm={bust:1.05,waist:1,hips:1.05,thigh:1,softnessScale:1};function le(i,t,e){return i<t?t:i>e?e:i}function Ce(i,t,e){const n=le((e-i)/(t-i),0,1);return n*n*(3-2*n)}function de(i,t,e){const n=(i-t)/e;return Math.exp(-.5*n*n)}function He(i,t){let e=i-t;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function zw(i,t,e,n){const o=.805+i*.65,a=Math.sin(t),l=Math.cos(t),c=He(t,0),h=He(t,Math.PI),u=He(t,Math.PI*.5),d=He(t,-Math.PI*.5),f=de(i,.19,.13),p=de(i,.45,.125),x=de(i,.72,.14),g=de(i,.89,.07),m=Ce(.86,1,i),y=Ce(0,.12,i),S=Ce(0,.085,i);let v=.116+.062*e.hips*f-.025*(2-e.waist)*p+.026*x+.044*g;v=v*(1-.65*m)*(.19+.81*y);let M=.09+.026*e.hips*f-.016*(2-e.waist)*p+.02*x;M=M*(1-.48*m)*(.44+.56*S);const w=.013*de(i,.38,.15)-.011*de(i,.76,.15)-.008*de(i,.15,.12),_=.9+.07*p+.08*(1-y),b=Math.sign(a)*Math.pow(Math.abs(a),_),T=Math.sign(l)*Math.pow(Math.abs(l),_);let E=v*b,A=M*T+w;const P=He(t,.44),I=He(t,-.44),C=de(i,.665,.068)*(1+.25*Ce(.73,.61,i)),R=Math.exp(-.5*(P/.31)**2)+Math.exp(-.5*(I/.31)**2),F=R*C,U=.048*e.bust*F;A+=U*Math.max(0,l),E+=U*.2*a;const k=de(i,.575,.022)*R;A-=.006*e.bust*k;const z=He(t,Math.PI-.46),H=He(t,-Math.PI+.46),G=de(i,.175,.095),lt=(Math.exp(-.5*(z/.36)**2)+Math.exp(-.5*(H/.36)**2))*G,W=.052*e.hips*lt;A-=W*Math.max(0,-l),E+=W*.16*a;const Q=de(i,.15,.11)*Math.exp(-.5*(h/.11)**2);A+=.017*e.hips*Q;const ut=de(i,.105,.042)*Math.exp(-.5*(c/.34)**2);A+=.014*(.7+.3*e.hips)*ut;const Et=1-Ce(.01,.095,i),ft=He(t,.3),ct=He(t,-.3),Ft=Et*(Math.exp(-.5*(ft/.28)**2)+Math.exp(-.5*(ct/.28)**2)),Rt=Et*(Math.exp(-.5*(c/.12)**2)+.7*Math.exp(-.5*(h/.14)**2)),$t=-.008*Ft+.006*Rt,Qt=He(t,.68),Wt=He(t,-.68),ne=de(i,.095,.032)*(Math.exp(-.5*(Qt/.22)**2)+Math.exp(-.5*(Wt/.22)**2));A-=.006*ne;const tt=de(i,.29,.105)*Math.exp(-.5*(c/.52)**2);A+=.014*e.waist*tt;const ot=de(i,.35,.018)*Math.exp(-.5*(c/.08)**2);A-=.004*ot;const dt=Ce(.2,.3,i)*(1-Ce(.84,.96,i))*Math.exp(-.5*(h/.14)**2);A+=.012*dt;const Mt=de(i,.67,.09)*Math.exp(-.5*(c/.13)**2);A-=.009*Mt;const yt=He(t,.55),$=He(t,-.55),pt=de(i,.895,.022)*(Math.exp(-.5*(yt/.38)**2)+Math.exp(-.5*($/.38)**2));A+=.005*pt;const gt=de(i,.35,.13)*(Math.exp(-.5*(u/.42)**2)+Math.exp(-.5*(d/.42)**2));n.set(E,o+$t,A);const O=Ce(.015,.06,i)*(1-Ce(.91,.98,i)),Lt=le(1-.82*dt-.72*Mt-.75*pt-.68*m,.12,1);let Pt=.007+.025*F*e.bust+.025*lt*e.hips+.014*tt*e.waist+.012*gt*e.waist+.01*ut+.009*Ft;Pt=le(Pt*Lt*e.softnessScale,.002,.038);let kt=(.22+.74*F+.72*lt+.5*tt+.42*gt+.34*ut+.32*Ft)*Lt*O;return kt=le(kt,0,1),{thickness:Pt,softness:kt}}function Vw(i,t,e){const r=1.445+i*.29000000000000004,o=Math.sin(t),a=Math.cos(t),l=He(t,0),c=Ce(.24,.42,i),h=Ce(.76,1,i),u=Math.sqrt(Math.max(.01,1-h*h)),d=.052-.004*de(i,.14,.1),f=.054-.004*de(i,.14,.1),p=(.076+.006*de(i,.66,.14)-.016*de(i,.34,.08))*u,x=(.094+.008*de(i,.62,.16))*u,g=d*(1-c)+p*c,m=f*(1-c)+x*c,y=.016*de(i,.39,.055)*Math.exp(-.5*(l/.45)**2),S=.013*de(i,.57,.048)*Math.exp(-.5*(l/.18)**2),v=.005*de(i,.67,.03)*Math.exp(-.5*(l/.55)**2),M=-.004*de(i,.62,.025)*(Math.exp(-.5*(He(t,.3)/.16)**2)+Math.exp(-.5*(He(t,-.3)/.16)**2)),w=.01*c-.004*(1-c),_=g*o,b=m*a+w+y+S+v+M;return e.set(_,r,b),{thickness:.003,softness:.04*(1-h)*Ce(.02,.15,i)}}function sp(i,t,e,n,s){const r=Math.sin(e),o=Math.cos(e),a=He(e,0),l=He(e,Math.PI),c=He(e,-i*Math.PI*.5),h=i*(.094*(.65+.35*n.hips)),u=.48,d=.91;if(t<=d){const S=.875-t/d*.79,v=h-i*.012*(t/d),M=-.006*(1-t/d)-.008*de(t,.68,.12),w=le(t/u,0,1),_=le((t-u)/(d-u),0,1),b=t>u;let T;if(!b)T=(.084*(1-w)+.052*w)*n.thigh;else{const W=.013*de(_,.34,.22);T=(.052*(1-_)+.033*_)*(.7+.3*n.thigh)+W}const E=b?0:de(w,.44,.28)*Math.exp(-.5*(a/.72)**2),A=b?0:de(w,.32,.26)*Math.exp(-.5*(l/.72)**2),P=b?0:de(w,.18,.22)*Math.exp(-.5*(c/.65)**2),I=b?de(_,.33,.2)*Math.exp(-.5*(l/.68)**2):0,C=de(t,u,.038)*Math.exp(-.5*(a/.45)**2),R=T*.95+.006*P,F=T*1.04+.008*E+.01*A+.012*I+.005*C,U=v+R*r,k=M+F*o;s.set(U,S,k);const z=Ce(.02,.1,t),H=b?Math.exp(-.5*(a/.4)**2):0,G=1-Ce(.84,.91,t);let q,lt;return b?(q=le((.005+.01*I)*(1-.65*H)*n.softnessScale,.002,.016),lt=le((.16+.42*I)*(1-.72*H)*G,0,.65)):(q=le((.012+.012*A+.011*P+.008*E)*(1-.45*w)*n.softnessScale,.003,.028),lt=le((.4+.42*A+.36*P+.28*E)*(1-.42*w)*z,0,1)),{thickness:q,softness:lt,isShin:b,localT:b?_:w}}const f=(t-d)/(1-d),p=h-i*.012,x=.085*(1-f*.94),g=.065*Ce(.15,.95,f),m=.034*(1-.25*f),y=(.036+.048*Math.sin(f*Math.PI*.85))*(1-.22*Ce(.75,1,f));return s.set(p+m*r,x,-.004+g+y*o),{thickness:.002,softness:0,isShin:!0,localT:1}}function rp(i,t,e,n,s){const r=Math.sin(e),o=Math.cos(e),a=He(e,Math.PI),l=i*.168,c=1.355,h=-.012,u=.46,d=.86,p=t*.56,x=.21,g=l+i*p*x,m=c-p*Math.sqrt(1-x*x),y=h+.012*Ce(u,1,t),S=t>u,v=le(t/u,0,1),M=le((t-u)/(d-u),0,1);let w,_;if(t<=u){const C=.011*de(v,.14,.16),R=(.044*(1-v)+.034*v)*(.82+.18*n.thigh)+C;w=R*.96,_=R*1.04}else if(t<=d){const C=.004*de(M,.25,.2),R=(.034*(1-M)+.023*M)*(.85+.15*n.thigh)+C;w=R*.92,_=R*1.08}else{const C=(t-d)/(1-d),R=Math.sqrt(Math.max(.05,1-Math.pow(Ce(.55,1,C),2)));w=.015*R,_=(.033+.008*de(C,.35,.22))*R}const b=w*r,T=_*o;s.set(g+b,m,y+T);const E=S?0:Math.exp(-.5*(a/.85)**2),A=Ce(.04,.14,t)*(1-Ce(.76,.86,t));let P=.003,I=0;return S?t<=d&&(P=le(.005*(1-.5*M)*n.softnessScale,.002,.009),I=le(.18*(1-.65*M)*A,0,.35)):(P=le((.008+.006*E)*n.softnessScale,.003,.016),I=le((.28+.26*E)*A,0,.65)),{thickness:P,softness:I,isForearm:S,localT:S?Math.min(1,M):v}}function Hw(i,t){const e=new Float32Array(i.length);for(let n=0;n<t.length;n+=3){const s=t[n]*3,r=t[n+1]*3,o=t[n+2]*3,a=i[r]-i[s],l=i[r+1]-i[s+1],c=i[r+2]-i[s+2],h=i[o]-i[s],u=i[o+1]-i[s+1],d=i[o+2]-i[s+2],f=l*d-c*u,p=c*h-a*d,x=a*u-l*h;e[s]+=f,e[s+1]+=p,e[s+2]+=x,e[r]+=f,e[r+1]+=p,e[r+2]+=x,e[o]+=f,e[o+1]+=p,e[o+2]+=x}for(let n=0;n<e.length;n+=3){const s=Math.hypot(e[n],e[n+1],e[n+2])||1;e[n]/=s,e[n+1]/=s,e[n+2]/=s}return e}function Gw(i,t){const e=i.length/3,n=new Set,s=Array.from({length:e},()=>[]),r=(d,f)=>{const p=d<f?d:f,x=d<f?f:d,g=p*e+x;n.has(g)||(n.add(g),s[p].push(x),s[x].push(p))};for(let d=0;d<t.length;d+=3){const f=t[d],p=t[d+1],x=t[d+2];r(f,p),r(p,x),r(x,f)}const o=new Uint32Array(n.size*2),a=new Float32Array(n.size);let l=0;for(const d of n){const f=Math.floor(d/e),p=d-f*e;o[l*2]=f,o[l*2+1]=p;const x=i[p*3]-i[f*3],g=i[p*3+1]-i[f*3+1],m=i[p*3+2]-i[f*3+2];a[l]=Math.hypot(x,g,m),l++}const c=new Uint32Array(e+1);let h=0;for(let d=0;d<e;d++)c[d]=h,h+=s[d].length;c[e]=h;const u=new Uint32Array(h);for(let d=0;d<e;d++){const f=c[d],p=s[d];for(let x=0;x<p.length;x++)u[f+x]=p[x]}return{edges:o,edgeRestLengths:a,neighborOffsets:c,neighbors:u}}function op(i=Qm){const t=[],e=[],n=[],s=[],r=[],o=[],a=new D,l=(g,m,y,S)=>{const v=t.length/3;for(let C=0;C<=g;C++){const R=C/g;for(let F=0;F<m;F++){const U=F/m*Math.PI*2,k=S(R,U,a);t.push(a.x,a.y,a.z),e.push(k.thickness),n.push(k.softness),s.push(k.region),r.push(k.axialT)}}for(let C=0;C<g;C++){const R=v+C*m,F=v+(C+1)*m;for(let U=0;U<m;U++){const k=(U+1)%m,z=R+U,H=R+k,G=F+k,q=F+U;y?o.push(z,G,H,z,q,G):o.push(z,H,G,z,G,q)}}let M=0,w=0,_=0;for(let C=0;C<m;C++){const R=(v+C)*3;M+=t[R],w+=t[R+1],_+=t[R+2]}const b=t.length/3;t.push(M/m,w/m,_/m),e.push(.004),n.push(0),s.push(s[v]),r.push(0);for(let C=0;C<m;C++){const R=(C+1)%m;y?o.push(b,v+C,v+R):o.push(b,v+R,v+C)}let T=0,E=0,A=0;const P=v+g*m;for(let C=0;C<m;C++){const R=(P+C)*3;T+=t[R],E+=t[R+1],A+=t[R+2]}const I=t.length/3;t.push(T/m,E/m,A/m),e.push(.002),n.push(0),s.push(s[P]),r.push(1);for(let C=0;C<m;C++){const R=(C+1)%m;y?o.push(I,P+R,P+C):o.push(I,P+C,P+R)}};l(84,92,!1,(g,m,y)=>{const{thickness:S,softness:v}=zw(g,m,i,y);return{thickness:S,softness:v,region:0,axialT:g}}),l(30,36,!1,(g,m,y)=>{const{thickness:S,softness:v}=Vw(g,m,y);return{thickness:S,softness:v,region:1,axialT:g}}),l(54,40,!0,(g,m,y)=>{const S=sp(1,g,m,i,y);return{thickness:S.thickness,softness:S.softness,region:S.isShin?3:2,axialT:S.localT}}),l(54,40,!0,(g,m,y)=>{const S=sp(-1,g,m,i,y);return{thickness:S.thickness,softness:S.softness,region:S.isShin?5:4,axialT:S.localT}}),l(44,32,!0,(g,m,y)=>{const S=rp(1,g,m,i,y);return{thickness:S.thickness,softness:S.softness,region:S.isForearm?7:6,axialT:S.localT}}),l(44,32,!0,(g,m,y)=>{const S=rp(-1,g,m,i,y);return{thickness:S.thickness,softness:S.softness,region:S.isForearm?9:8,axialT:S.localT}});const c=new Float32Array(t),h=new Uint32Array(o),u=Hw(c,h),{edges:d,edgeRestLengths:f,neighborOffsets:p,neighbors:x}=Gw(c,h);return{restPositions:c,restNormals:u,indices:h,thickness:new Float32Array(e),softness:new Float32Array(n),region:new Uint8Array(s),axialT:new Float32Array(r),edges:d,edgeRestLengths:f,neighborOffsets:p,neighbors:x}}const Oe=new D,pn=new D,Eo=new jt,Ti=new jt,Ze=new D(1,0,0),Ei=new D(0,0,1);class Ww{parts=[];mesh;data;params;posedPositions;posedNormals;pose={};poseDirty=!0;versionCounter=0;constructor(t={}){this.params={...Qm,...t},this.data=op(this.params);const e=this.data.restPositions.length;this.posedPositions=new Float32Array(e),this.posedNormals=new Float32Array(e),this.mesh={positions:new Float32Array(e),normals:new Float32Array(e),indices:this.data.indices};const n=[["torso",.56,.135*this.params.hips,.125*this.params.bust],["upperArmL",.26,.044,.034],["forearmL",.24,.034,.023],["upperArmR",.26,.044,.034],["forearmR",.24,.034,.023],["thighL",.42,.084*this.params.thigh,.052*this.params.thigh],["shinL",.37,.052,.033],["thighR",.42,.084*this.params.thigh,.052*this.params.thigh],["shinR",.37,.052,.033]];for(const[s,r,o,a]of n)this.parts.push({name:s,matrix:new Gt,length:r,radiusA:o,radiusB:a});this.update()}get surfaceVersion(){return this.versionCounter}rebuild(t){this.params={...this.params,...t};const e=op(this.params);this.data.restPositions.set(e.restPositions),this.data.restNormals.set(e.restNormals),this.data.thickness.set(e.thickness),this.data.softness.set(e.softness),this.data.edgeRestLengths.set(e.edgeRestLengths),this.parts[0].radiusA=.135*this.params.hips,this.parts[0].radiusB=.125*this.params.bust,this.parts[5].radiusA=.084*this.params.thigh,this.parts[5].radiusB=.052*this.params.thigh,this.parts[7].radiusA=.084*this.params.thigh,this.parts[7].radiusB=.052*this.params.thigh,this.poseDirty=!0,this.update()}setPose(t){for(const e of Object.keys(t))this.pose[e]!==t[e]&&(this.pose[e]=t[e],this.poseDirty=!0)}updatePartsOnly(){this.computePartMatrices()}update(){if(!this.poseDirty)return;this.poseDirty=!1,this.versionCounter++;const t=le(this.pose.spine??0,-.35,.85),e=le(this.pose.hipL??0,-1.6,.5),n=le(this.pose.hipR??0,-1.6,.5),s=le(this.pose.hipL_abd??0,-.35,.75),r=le(this.pose.hipR_abd??0,-.35,.75),o=le(this.pose.kneeL??0,0,2.3),a=le(this.pose.kneeR??0,0,2.3),l=le(this.pose.shoulderL??0,-.45,2.4),c=le(this.pose.shoulderL_fwd??0,-.9,2.4),h=le(this.pose.elbowL??0,0,2.4),u=le(this.pose.shoulderR??0,-.45,2.4),d=le(this.pose.shoulderR_fwd??0,-.9,2.4),f=le(this.pose.elbowR??0,0,2.4),p=.094*(.65+.35*this.params.hips),x=.92,g=.875,m=.455,y=.168,S=1.355,v=-.012,M=.258,w=.21,_=M*w,b=S-M*Math.sqrt(1-w*w),T=new jt().setFromAxisAngle(Ze,t),E=new jt().setFromAxisAngle(Ze,e).multiply(new jt().setFromAxisAngle(Ei,s)),A=new jt().setFromAxisAngle(Ze,n).multiply(new jt().setFromAxisAngle(Ei,-r)),P=new jt().setFromAxisAngle(Ze,o),I=new jt().setFromAxisAngle(Ze,a),C=new jt().setFromAxisAngle(Ei,l).multiply(new jt().setFromAxisAngle(Ze,-c)),R=new jt().setFromAxisAngle(Ei,-u).multiply(new jt().setFromAxisAngle(Ze,-d)),F=new jt().setFromAxisAngle(Ze,-h),U=new jt().setFromAxisAngle(Ze,-f),k=this.data.restPositions,z=this.data.restNormals,H=this.data.region,G=k.length/3,q=(lt,W,Q,ut,Et,ft)=>{lt.x-=Q,lt.y-=ut,lt.z-=Et,lt.applyQuaternion(ft),lt.x+=Q,lt.y+=ut,lt.z+=Et,W.applyQuaternion(ft)};for(let lt=0;lt<G;lt++){const W=lt*3;Oe.set(k[W],k[W+1],k[W+2]),pn.set(z[W],z[W+1],z[W+2]);const Q=H[lt];if(Q===0){if(Math.abs(t)>1e-5&&Oe.y>x){const ut=Ce(x,1.32,Oe.y);Ti.copy(Eo).slerp(T,ut),q(Oe,pn,0,x,0,Ti)}}else if(Q===1)Math.abs(t)>1e-5&&q(Oe,pn,0,x,0,T);else if(Q===2||Q===3){if(Q===3&&Math.abs(o)>1e-5&&q(Oe,pn,p-.006,m,-.004,P),Math.abs(e)>1e-5||Math.abs(s)>1e-5){const ut=Q===3?1:Ce(g,g-.1,Oe.y);Ti.copy(Eo).slerp(E,ut),q(Oe,pn,p,g,-.006,Ti)}}else if(Q===4||Q===5){if(Q===5&&Math.abs(a)>1e-5&&q(Oe,pn,-p+.006,m,-.004,I),Math.abs(n)>1e-5||Math.abs(r)>1e-5){const ut=Q===5?1:Ce(g,g-.1,Oe.y);Ti.copy(Eo).slerp(A,ut),q(Oe,pn,-p,g,-.006,Ti)}}else if(Q===6||Q===7){if(Q===7&&Math.abs(h)>1e-5&&q(Oe,pn,y+_,b,v,F),Math.abs(l)>1e-5||Math.abs(c)>1e-5){const ut=Q===7?1:Ce(S,S-.06,Oe.y);Ti.copy(Eo).slerp(C,ut),q(Oe,pn,y,S,v,Ti)}Math.abs(t)>1e-5&&q(Oe,pn,0,x,0,T)}else if(Q===8||Q===9){if(Q===9&&Math.abs(f)>1e-5&&q(Oe,pn,-y-_,b,v,U),Math.abs(u)>1e-5||Math.abs(d)>1e-5){const ut=Q===9?1:Ce(S,S-.06,Oe.y);Ti.copy(Eo).slerp(R,ut),q(Oe,pn,-y,S,v,Ti)}Math.abs(t)>1e-5&&q(Oe,pn,0,x,0,T)}pn.normalize(),this.posedPositions[W]=Oe.x,this.posedPositions[W+1]=Oe.y,this.posedPositions[W+2]=Oe.z,this.posedNormals[W]=pn.x,this.posedNormals[W+1]=pn.y,this.posedNormals[W+2]=pn.z}this.mesh.positions.set(this.posedPositions),this.mesh.normals.set(this.posedNormals),this.computePartMatrices()}computePartMatrices(){const t=le(this.pose.spine??0,-.35,.85),e=le(this.pose.hipL??0,-1.6,.5),n=le(this.pose.hipR??0,-1.6,.5),s=le(this.pose.hipL_abd??0,-.35,.75),r=le(this.pose.hipR_abd??0,-.35,.75),o=le(this.pose.kneeL??0,0,2.3),a=le(this.pose.kneeR??0,0,2.3),l=le(this.pose.shoulderL??0,-.45,2.4),c=le(this.pose.shoulderL_fwd??0,-.9,2.4),h=le(this.pose.elbowL??0,0,2.4),u=le(this.pose.shoulderR??0,-.45,2.4),d=le(this.pose.shoulderR_fwd??0,-.9,2.4),f=le(this.pose.elbowR??0,0,2.4),p=.094*(.65+.35*this.params.hips),x=.92,g=.168,m=1.355,y=-.012,S=new jt().setFromAxisAngle(Ze,Math.PI),v=new D(1,1,1),M=new jt().setFromAxisAngle(Ze,t);this.parts[0].matrix.compose(new D(0,.86,0),M,v);const w=new jt().setFromAxisAngle(Ei,.21).multiply(S),_=new jt().setFromAxisAngle(Ei,l).multiply(new jt().setFromAxisAngle(Ze,-c)),b=M.clone().multiply(_).multiply(w),T=new D(g,m-x,y).applyQuaternion(M);T.y+=x,this.parts[1].matrix.compose(T,b,v);const E=new D(0,.26,0).applyQuaternion(b).add(T),A=b.clone().multiply(new jt().setFromAxisAngle(Ze,h));this.parts[2].matrix.compose(E,A,v);const P=new jt().setFromAxisAngle(Ei,-.21).multiply(S),I=new jt().setFromAxisAngle(Ei,-u).multiply(new jt().setFromAxisAngle(Ze,-d)),C=M.clone().multiply(I).multiply(P),R=new D(-g,m-x,y).applyQuaternion(M);R.y+=x,this.parts[3].matrix.compose(R,C,v);const F=new D(0,.26,0).applyQuaternion(C).add(R),U=C.clone().multiply(new jt().setFromAxisAngle(Ze,f));this.parts[4].matrix.compose(F,U,v);const k=new jt().setFromAxisAngle(Ze,e).multiply(new jt().setFromAxisAngle(Ei,s)).multiply(S),z=new D(p,.875,-.006);this.parts[5].matrix.compose(z,k,v);const H=new D(0,.42,0).applyQuaternion(k).add(z),G=k.clone().multiply(new jt().setFromAxisAngle(Ze,-o));this.parts[6].matrix.compose(H,G,v);const q=new jt().setFromAxisAngle(Ze,n).multiply(new jt().setFromAxisAngle(Ei,-r)).multiply(S),lt=new D(-p,.875,-.006);this.parts[7].matrix.compose(lt,q,v);const W=new D(0,.42,0).applyQuaternion(q).add(lt),Q=q.clone().multiply(new jt().setFromAxisAngle(Ze,-a));this.parts[8].matrix.compose(W,Q,v)}}function jn(i,t,e){return i<t?t:i>e?e:i}function Xw(i,t,e){const n=jn((e-i)/(t-i),0,1);return n*n*(3-2*n)}function qw(i){const t=i.geometry,e=t.getAttribute("position"),n=t.getAttribute("normal"),s=t.getIndex(),r=t.getAttribute("skinIndex"),o=t.getAttribute("skinWeight"),a=e.count,l=e.array,c=n.array,h=r.array,u=o.array,d=s?s.array:Array.from({length:a},(ot,dt)=>dt),f=new Map,p=new Uint32Array(a),x=[],g=[],m=[],y=[];for(let ot=0;ot<a;ot++){const dt=ot*3,Mt=l[dt],yt=l[dt+1],$=l[dt+2],pt=`${Math.round(Mt*1e5)}_${Math.round(yt*1e5)}_${Math.round($*1e5)}`;let gt=f.get(pt);if(gt===void 0){gt=x.length/3,f.set(pt,gt),x.push(Mt,yt,$),g.push(c[dt],c[dt+1],c[dt+2]);const O=ot*4;m.push(h[O],h[O+1],h[O+2],h[O+3]),y.push(u[O],u[O+1],u[O+2],u[O+3])}else{const O=gt*3;g[O]+=c[dt],g[O+1]+=c[dt+1],g[O+2]+=c[dt+2]}p[ot]=gt}const S=x.length/3;for(let ot=0;ot<S;ot++){const dt=ot*3,Mt=Math.hypot(g[dt],g[dt+1],g[dt+2])||1;g[dt]/=Mt,g[dt+1]/=Mt,g[dt+2]/=Mt}const v=Math.floor(d.length/3),M=[...x],w=[...g],_=[...m],b=[...y],T=new Map,E=[],A=.55,P=(ot,dt,Mt,yt)=>{const $=[],pt=(Pt,kt)=>{if(kt<=1e-6)return;const ht=$.find(Zt=>Zt.bone===Pt);ht?ht.w+=kt:$.push({bone:Pt,w:kt})};for(let Pt=0;Pt<4;Pt++)pt(_[ot*4+Pt],b[ot*4+Pt]*.5),pt(_[dt*4+Pt],b[dt*4+Pt]*.5);$.sort((Pt,kt)=>kt.w-Pt.w);const gt=$.slice(0,4);let O=0;for(const Pt of gt)O+=Pt.w;const Lt=O>1e-6?1/O:1;for(let Pt=0;Pt<4;Pt++)Mt.push(gt[Pt]?.bone??0),yt.push(gt[Pt]?gt[Pt].w*Lt:0)},I=(ot,dt)=>{const Mt=ot<dt?ot:dt,yt=ot<dt?dt:ot,$=`${Mt}_${yt}`,pt=T.get($);if(pt!==void 0)return pt;const gt=Mt*3,O=yt*3,Lt=M[gt],Pt=M[gt+1],kt=M[gt+2],ht=M[O],Zt=M[O+1],wt=M[O+2],Ct=w[gt],B=w[gt+1],L=w[gt+2],Y=w[O],mt=w[O+1],at=w[O+2],xt=.5*(Lt+ht),vt=.5*(Pt+Zt),et=.5*(kt+wt),rt=(xt-Lt)*Ct+(vt-Pt)*B+(et-kt)*L,St=(xt-ht)*Y+(vt-Zt)*mt+(et-wt)*at,V=xt-rt*Ct,it=vt-rt*B,nt=et-rt*L,At=xt-St*Y,Tt=vt-St*mt,_t=et-St*at,Xt=.5*(V+At),re=.5*(it+Tt),bt=.5*(nt+_t),Yt=xt+A*(Xt-xt),ie=vt+A*(re-vt),Nt=et+A*(bt-et);let pe=Ct+Y,Pe=B+mt,Dn=L+at;const us=Math.hypot(pe,Pe,Dn)||1;pe/=us,Pe/=us,Dn/=us;const ds=M.length/3;return M.push(Yt,ie,Nt),w.push(pe,Pe,Dn),P(Mt,yt,_,b),T.set($,ds),ds};for(let ot=0;ot<v;ot++){const dt=p[d[ot*3]],Mt=p[d[ot*3+1]],yt=p[d[ot*3+2]];if(dt===Mt||Mt===yt||yt===dt)continue;const $=I(dt,Mt),pt=I(Mt,yt),gt=I(yt,dt);E.push(dt,$,gt),E.push($,Mt,pt),E.push(gt,pt,yt),E.push($,pt,gt)}const C=M.length/3,R=new Float32Array(M),F=new Float32Array(w),U=new Uint32Array(E),k=new Uint16Array(_),z=new Float32Array(b),H=new Set,G=Array.from({length:C},()=>[]),q=(ot,dt)=>{const Mt=ot<dt?ot:dt,yt=ot<dt?dt:ot,$=Mt*C+yt;H.has($)||(H.add($),G[Mt].push(yt),G[yt].push(Mt))};for(let ot=0;ot<U.length;ot+=3)q(U[ot],U[ot+1]),q(U[ot+1],U[ot+2]),q(U[ot+2],U[ot]);const lt=new Uint32Array(H.size*2),W=new Float32Array(H.size);let Q=0;for(const ot of H){const dt=Math.floor(ot/C),Mt=ot-dt*C;lt[Q*2]=dt,lt[Q*2+1]=Mt,W[Q]=Math.hypot(R[Mt*3]-R[dt*3],R[Mt*3+1]-R[dt*3+1],R[Mt*3+2]-R[dt*3+2]),Q++}const ut=new Uint32Array(C+1);let Et=0;for(let ot=0;ot<C;ot++)ut[ot]=Et,Et+=G[ot].length;ut[C]=Et;const ft=new Uint32Array(Et);for(let ot=0;ot<C;ot++){const dt=ut[ot],Mt=G[ot];for(let yt=0;yt<Mt.length;yt++)ft[dt+yt]=Mt[yt]}const ct=new Float32Array(C),Ft=new Float32Array(C),Rt=new Uint8Array(C),$t=new Float32Array(C),Qt=i.skeleton.bones;for(let ot=0;ot<C;ot++){const dt=ot*3,Mt=ot*4,yt=R[dt],$=R[dt+1],pt=F[dt],gt=F[dt+2];let O=-1,Lt="";for(let wt=0;wt<4;wt++){const Ct=z[Mt+wt];Ct>O&&(O=Ct,Lt=Qt[k[Mt+wt]]?.name??"")}const Pt=gt>.35&&Math.abs(yt)<.032&&$>.92&&$<1.45,kt=gt<-.55&&Math.abs(yt)<.022&&$>1.1&&$<1.38;let ht=.004,Zt=0;if(Lt.includes("Neck")||Lt.includes("Head")||Lt.includes("Hand")||Lt.includes("Foot")||Lt.includes("Toes")||Lt.includes("Shoulder"))ht=.002,Zt=0;else if(Lt.includes("UpperChest")||Lt.includes("Chest")){const wt=jn(-gt,0,1)*Xw(.02,.09,Math.abs(yt));ht=.007+.024*wt,Zt=.25+.72*wt}else if(Lt.includes("Spine")){const wt=jn(-gt,0,1),Ct=Math.abs(pt);ht=.008+.015*wt+.012*Ct,Zt=.35+.5*wt+.35*Ct}else if(Lt.includes("Hips")){const wt=jn(gt,0,1),Ct=jn(-gt,0,1);ht=.009+.024*wt+.014*Ct,Zt=.38+.58*wt+.36*Ct}else if(Lt.includes("UpperLeg")){const wt=jn(gt,0,1),Ct=jn(-Math.sign(yt)*pt,0,1);ht=.009+.015*wt+.012*Ct,Zt=.38+.45*wt+.36*Ct}else if(Lt.includes("LowerLeg")){const wt=jn(gt,0,1),Ct=jn(-gt,0,1);ht=.004+.011*wt*(1-.65*Ct),Zt=.14+.45*wt*(1-.7*Ct)}else if(Lt.includes("UpperArm")){const wt=jn(gt,0,1);ht=.006+.009*wt,Zt=.24+.34*wt}else Lt.includes("LowerArm")&&(ht=.004,Zt=.14);Pt?(ht=Math.min(ht,.003),Zt*=.15):kt&&(ht=Math.min(ht,.0045),Zt*=.25),ct[ot]=jn(ht,.002,.036),Ft[ot]=jn(Zt,0,1),Rt[ot]=0}const Wt={restPositions:R,restNormals:F,indices:U,thickness:ct,softness:Ft,region:Rt,axialT:$t,edges:lt,edgeRestLengths:W,neighborOffsets:ut,neighbors:ft},ne=new Gt;return{data:Wt,skinToWorld:(ot,dt)=>{i.updateWorldMatrix(!0,!1),i.skeleton.update();const Mt=i.skeleton.boneMatrices;if(!Mt)return;const yt=i.bindMatrix.elements;ne.multiplyMatrices(i.matrixWorld,i.bindMatrixInverse);const $=ne.elements,pt=i.bindMode===El;for(let gt=0;gt<C;gt++){const O=gt*3,Lt=gt*4,Pt=R[O],kt=R[O+1],ht=R[O+2],Zt=yt[0]*Pt+yt[4]*kt+yt[8]*ht+yt[12],wt=yt[1]*Pt+yt[5]*kt+yt[9]*ht+yt[13],Ct=yt[2]*Pt+yt[6]*kt+yt[10]*ht+yt[14],B=F[O],L=F[O+1],Y=F[O+2],mt=yt[0]*B+yt[4]*L+yt[8]*Y,at=yt[1]*B+yt[5]*L+yt[9]*Y,xt=yt[2]*B+yt[6]*L+yt[10]*Y;let vt=0,et=0,rt=0,St=0,V=0,it=0;for(let At=0;At<4;At++){const Tt=z[Lt+At];if(Tt===0)continue;const _t=k[Lt+At]*16;vt+=Tt*(Mt[_t]*Zt+Mt[_t+4]*wt+Mt[_t+8]*Ct+Mt[_t+12]),et+=Tt*(Mt[_t+1]*Zt+Mt[_t+5]*wt+Mt[_t+9]*Ct+Mt[_t+13]),rt+=Tt*(Mt[_t+2]*Zt+Mt[_t+6]*wt+Mt[_t+10]*Ct+Mt[_t+14]),St+=Tt*(Mt[_t]*mt+Mt[_t+4]*at+Mt[_t+8]*xt),V+=Tt*(Mt[_t+1]*mt+Mt[_t+5]*at+Mt[_t+9]*xt),it+=Tt*(Mt[_t+2]*mt+Mt[_t+6]*at+Mt[_t+10]*xt)}if(pt)ot[O]=vt,ot[O+1]=et,ot[O+2]=rt;else{ot[O]=$[0]*vt+$[4]*et+$[8]*rt+$[12],ot[O+1]=$[1]*vt+$[5]*et+$[9]*rt+$[13],ot[O+2]=$[2]*vt+$[6]*et+$[10]*rt+$[14];const At=$[0]*St+$[4]*V+$[8]*it,Tt=$[1]*St+$[5]*V+$[9]*it,_t=$[2]*St+$[6]*V+$[10]*it;St=At,V=Tt,it=_t}const nt=Math.hypot(St,V,it)||1;dt[O]=St/nt,dt[O+1]=V/nt,dt[O+2]=it/nt}},baseVertCount:S,baseTriCount:v}}function De(i,t){return i.radiusA+(i.radiusB-i.radiusA)*t}function Yu(i,t){return i<t?`${i}|${t}`:`${t}|${i}`}const $w=new Set(["head|torso","torso|upperArmL","torso|upperArmR","torso|thighL","torso|thighR","forearmL|upperArmL","forearmR|upperArmR","shinL|thighL","shinR|thighR"].map(i=>{const[t,e]=i.split("|");return Yu(t,e)})),Yw=new Set(["forearmL|forearmR","thighL|thighR","shinL|shinR","forearmL|thighL","forearmL|thighR","forearmR|thighL","forearmR|thighR","forearmL|shinL","forearmL|shinR","forearmR|shinL","forearmR|shinR","shinL|thighR","shinR|thighL","forearmL|upperArmR","forearmR|upperArmL"].map(i=>{const[t,e]=i.split("|");return Yu(t,e)}));function tg(i,t){const e=Yu(i,t);return $w.has(e)?"ignore":Yw.has(e)?"touch":"collide"}const Kw=new D,Jw=new D,Zw=new D;function Qo(i,t,e){t.setFromMatrixPosition(i.matrix),e.set(0,i.length,0).applyMatrix4(i.matrix)}function eg(i,t,e,n,s,r,o){const a=Kw.subVectors(t,i),l=Jw.subVectors(n,e),c=Zw.subVectors(i,e),h=a.dot(a),u=l.dot(l),d=l.dot(c),f=1e-9;let p,x;if(h<=f&&u<=f)p=0,x=0;else if(h<=f)p=0,x=Fe.clamp(d/u,0,1);else{const g=a.dot(c);if(u<=f)x=0,p=Fe.clamp(-g/h,0,1);else{const m=a.dot(l),y=h*u-m*m;p=y>f?Fe.clamp((m*d-g*u)/y,0,1):0,x=(m*p+d)/u,x<0?(x=0,p=Fe.clamp(-g/h,0,1)):x>1&&(x=1,p=Fe.clamp((m-g)/h,0,1))}}return s.copy(i).addScaledVector(a,p),r.copy(e).addScaledVector(l,x),o[0]=p,o[1]=x,s.distanceToSquared(r)}function ng(i,t={}){const e=t.radiusScale??.92,n=t.touchAllowance??.02,s=t.collideAllowance??.006,r=[],o=new D,a=new D,l=new D,c=new D,h=new D,u=new D,d=[0,0];for(let f=0;f<i.length;f++)for(let p=f+1;p<i.length;p++){const x=i[f],g=i[p],m=tg(x.name,g.name);if(m==="ignore")continue;Qo(x,o,a),Qo(g,l,c);const y=Math.sqrt(eg(o,a,l,c,h,u,d)),S=De(x,d[0])*e,v=De(g,d[1])*e,M=S+v-y,w=m==="touch"?n:s;M>w&&r.push({a:x.name,b:g.name,mode:m,depth:M-w,rawDepth:M,pointA:h.clone(),pointB:u.clone()})}return r.sort((f,p)=>p.depth-f.depth),r}class jw{mesh;body;geometry=new ze;affected;accumNorm;constructor(t,e){this.body=t;const n=t.positions.length/3;this.affected=new Uint8Array(n),this.accumNorm=new Float32Array(t.positions.length),this.geometry.setAttribute("position",new he(t.positions,3).setUsage(ri)),this.geometry.setAttribute("normal",new he(t.normals,3).setUsage(ri)),this.geometry.setIndex(new he(t.indices,1)),this.mesh=new Ue(this.geometry,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}applyIndentation(t){let e=1/0,n=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0,l=0,c=0;for(const x of t){const g=x.contactDepths(),m=x.positions(),y=x.radius*3.4;for(let S=0;S<g.length;S++){if(g[S]<=1e-5)continue;const v=m[S*3],M=m[S*3+1],w=m[S*3+2];v<e&&(e=v),M<n&&(n=M),w<s&&(s=w),v>r&&(r=v),M>o&&(o=M),w>a&&(a=w),y>l&&(l=y),c++}}if(c===0)return;e-=l,n-=l,s-=l,r+=l,o+=l,a+=l;const h=this.body.positions,u=this.body.normals,d=h.length/3;this.affected.fill(0);let f=!1;for(let x=0;x<d;x++){const g=x*3,m=h[g],y=h[g+1],S=h[g+2];if(m<e||m>r||y<n||y>o||S<s||S>a)continue;let v=0,M=0;for(const _ of t){const b=_.contactDepths(),T=_.positions(),E=_.radius*1.75,A=_.radius*3.4,P=E*E,I=A*A;for(let C=0;C<b.length;C++){const R=b[C];if(R<=1e-5)continue;const F=C*3,U=m-T[F],k=y-T[F+1],z=S-T[F+2],H=U*U+k*k+z*z;if(!(H>=I))if(H<P){const G=1-H/P,q=R*G*G;q>v&&(v=q)}else{const G=(Math.sqrt(H)-E)/(A-E),q=Math.sin(G*Math.PI),lt=R*.22*q*q;lt>M&&(M=lt)}}}const w=v>0?-v+M*.35:M;Math.abs(w)>1e-6&&(h[g]=m+u[g]*w,h[g+1]=y+u[g+1]*w,h[g+2]=S+u[g+2]*w,this.affected[x]=1,f=!0)}if(!f)return;const p=this.body.indices;this.accumNorm.fill(0);for(let x=0;x<p.length;x+=3){const g=p[x],m=p[x+1],y=p[x+2];if(!this.affected[g]&&!this.affected[m]&&!this.affected[y])continue;const S=g*3,v=m*3,M=y*3,w=h[v]-h[S],_=h[v+1]-h[S+1],b=h[v+2]-h[S+2],T=h[M]-h[S],E=h[M+1]-h[S+1],A=h[M+2]-h[S+2],P=_*A-b*E,I=b*T-w*A,C=w*E-_*T;this.affected[g]&&(this.accumNorm[S]+=P,this.accumNorm[S+1]+=I,this.accumNorm[S+2]+=C),this.affected[m]&&(this.accumNorm[v]+=P,this.accumNorm[v+1]+=I,this.accumNorm[v+2]+=C),this.affected[y]&&(this.accumNorm[M]+=P,this.accumNorm[M+1]+=I,this.accumNorm[M+2]+=C)}for(let x=0;x<d;x++){if(!this.affected[x])continue;const g=x*3,m=this.accumNorm[g],y=this.accumNorm[g+1],S=this.accumNorm[g+2],v=Math.hypot(m,y,S);v>1e-8&&(u[g]=m/v,u[g+1]=y/v,u[g+2]=S/v)}}update(){this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0}}class Qw{mesh;cloth;geometry=new ze;constructor(t,e){this.cloth=t,this.geometry.setAttribute("position",new he(t.pos,3).setUsage(ri)),this.geometry.setAttribute("normal",new he(t.norm,3).setUsage(ri)),this.geometry.setAttribute("uv",new he(t.uvs,2)),this.geometry.setAttribute("aStrain",new he(t.strain,1).setUsage(ri)),this.geometry.setIndex(new he(t.indices,1)),this.mesh=new Ue(this.geometry,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}update(){this.cloth.recomputeNormals(),this.cloth.computeStrain(),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.geometry.attributes.aStrain.needsUpdate=!0}dispose(){this.geometry.dispose()}}function tT(){const i=new BS({antialias:!0,powerPreference:"high-performance",stencil:!1,depth:!0});return i.setPixelRatio(Math.min(window.devicePixelRatio,2)),i.setSize(window.innerWidth,window.innerHeight),i.shadowMap.enabled=!0,i.shadowMap.type=Jp,i.toneMapping=pu,i}async function eT(i){const t=i.getContext(),e=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext;let n="WebGL";const s=t.getExtension("WEBGL_debug_renderer_info");if(s){const l=t.getParameter(s.UNMASKED_RENDERER_WEBGL);typeof l=="string"&&l.length>0&&(n=l)}let r=!1,o="unavailable";const a=navigator;if(a.gpu)try{const l=await a.gpu.requestAdapter({powerPreference:"high-performance"});if(l){r=!0;const c=l.info;o=c?.description||c?.device||c?.vendor||"WebGPU High-Performance Adapter"}}catch{r=!1}return{webglRenderer:n,webgl2:e,webgpuAvailable:r,webgpuAdapter:o}}const Ao=8;class ig{mesh;particleCount;radius;geometry=new ze;positions;normals;colors;tangent=new D;normal=new D;binormal=new D;previousTangent=new D;rotation=new jt;constructor(t,e,n){this.particleCount=t,this.radius=e;const s=Ao+1;this.positions=new Float32Array(t*s*3),this.normals=new Float32Array(t*s*3),this.colors=new Float32Array(t*s*3).fill(1);const r=new Float32Array(t*s*2),o=[];for(let a=0;a<t;a++)for(let l=0;l<s;l++)r[(a*s+l)*2]=l/Ao,r[(a*s+l)*2+1]=a;for(let a=0;a+1<t;a++)for(let l=0;l<Ao;l++){const c=a*s+l,h=c+1,u=c+s,d=u+1;o.push(c,h,u,h,d,u)}this.geometry.setAttribute("position",new he(this.positions,3).setUsage(ri)),this.geometry.setAttribute("normal",new he(this.normals,3).setUsage(ri)),this.geometry.setAttribute("color",new he(this.colors,3).setUsage(ri)),this.geometry.setAttribute("uv",new he(r,2)),this.geometry.setIndex(o),this.mesh=new Ue(this.geometry,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0}update(t,e,n=.08){const s=Ao+1,r=this.particleCount;for(let o=0;o<r;o++){const a=Math.max(o-1,0)*3,l=Math.min(o+1,r-1)*3;if(this.tangent.set(t[l]-t[a],t[l+1]-t[a+1],t[l+2]-t[a+2]),this.tangent.lengthSq()<1e-10){const x=o>0?(o-1)*3:o*3,g=o+1<r?(o+1)*3:o*3;this.tangent.set(t[g]-t[x],t[g+1]-t[x+1],t[g+2]-t[x+2])}this.tangent.lengthSq()<1e-10?this.tangent.copy(o>0?this.previousTangent:this.tangent.set(0,1,0)):this.tangent.normalize(),o===0?(this.normal.set(1,0,0),Math.abs(this.tangent.x)>.9&&this.normal.set(0,1,0),this.normal.addScaledVector(this.tangent,-this.normal.dot(this.tangent)).normalize()):(this.rotation.setFromUnitVectors(this.previousTangent,this.tangent),this.normal.applyQuaternion(this.rotation),this.normal.addScaledVector(this.tangent,-this.normal.dot(this.tangent)),this.normal.lengthSq()<1e-10&&(this.normal.set(1,0,0),Math.abs(this.tangent.x)>.9&&this.normal.set(0,1,0),this.normal.addScaledVector(this.tangent,-this.normal.dot(this.tangent))),this.normal.normalize()),this.previousTangent.copy(this.tangent),this.binormal.crossVectors(this.tangent,this.normal);const c=t[o*3],h=t[o*3+1],u=t[o*3+2];let d=1,f=1,p=1;if(e){const x=o>0?e[o-1]:e[0]??0,g=o<e.length?e[o]:e[e.length-1]??0,m=Math.min(1,Math.max(0,.5*(x+g)/n));if(m<.5){const y=m*2;d=.2*(1-y)+.3*y,f=.5*(1-y)+.95*y,p=1*(1-y)+.25*y}else{const y=(m-.5)*2;d=.3*(1-y)+1*y,f=.95*(1-y)+.2*y,p=.25*(1-y)+.1*y}}for(let x=0;x<s;x++){const g=x/Ao*Math.PI*2,m=Math.cos(g),y=Math.sin(g),S=m*this.normal.x+y*this.binormal.x,v=m*this.normal.y+y*this.binormal.y,M=m*this.normal.z+y*this.binormal.z,w=(o*s+x)*3;this.normals[w]=S,this.normals[w+1]=v,this.normals[w+2]=M,this.positions[w]=c+S*this.radius,this.positions[w+1]=h+v*this.radius,this.positions[w+2]=u+M*this.radius,this.colors[w]=d,this.colors[w+1]=f,this.colors[w+2]=p}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0}dispose(){this.geometry.dispose()}}const nT={clay:0,softness:1,crease:2};class sg{mesh;sim;data;geometry=new ze;tissueAttr;vertCount;modeUniform={value:0};constructor(t,e){this.sim=t,this.data=e,this.vertCount=t.renderMesh.positions.length/3,this.tissueAttr=new Float32Array(this.vertCount*4),this.geometry.setAttribute("position",new he(t.renderMesh.positions,3).setUsage(ri)),this.geometry.setAttribute("normal",new he(t.renderMesh.normals,3).setUsage(ri)),this.geometry.setAttribute("aTissue",new he(this.tissueAttr,4).setUsage(ri)),this.geometry.setIndex(new he(t.renderMesh.indices,1));const n=new ki({color:16777215,roughness:.52,metalness:.02}),s=this.modeUniform;n.onBeforeCompile=r=>{r.uniforms.uTissueMode=s,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aTissue;
varying vec4 vTissue;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTissue = aTissue;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTissueMode;
varying vec4 vTissue;`).replace("#include <color_fragment>",`#include <color_fragment>
float tComp = vTissue.x;
float tBulge = vTissue.y;
float tCreep = vTissue.z;
float tSoft = vTissue.w;

if (uTissueMode > 1.5) {
  // Diagnostic crease (red) vs flanking bulge (cyan)
  float c = clamp((tComp + tCreep * 0.9) / 0.012, 0.0, 1.0);
  float b = clamp(tBulge / 0.008, 0.0, 1.0);
  diffuseColor.rgb = vec3(
    0.72 + 0.28 * c - 0.35 * b,
    0.72 - 0.52 * c + 0.16 * b,
    0.72 - 0.56 * c + 0.26 * b
  );
} else if (uTissueMode > 0.5) {
  // Subcutaneous softness heatmap (blue=bony -> peach=soft)
  diffuseColor.rgb = vec3(
    0.25 + 0.72 * tSoft,
    0.38 + 0.44 * (1.0 - abs(tSoft - 0.5) * 1.4),
    0.65 - 0.42 * tSoft
  );
} else {
  // Clay mannequin skin + GPU Contact AO + warm viscoelastic crease tint
  float cInst = clamp(tComp / 0.011, 0.0, 1.0);
  float cCreep = clamp(tCreep / 0.007, 0.0, 1.0);
  float bAmt = clamp(tBulge / 0.008, 0.0, 1.0);
  float ao = 1.0 - 0.28 * cInst - 0.14 * cCreep;
  float redness = clamp(cInst * 0.55 + cCreep * 0.85, 0.0, 1.0);
  float highlight = 1.0 + 0.05 * bAmt;
  diffuseColor.rgb = clamp(vec3(
    (0.91 * ao + 0.09 * redness) * highlight,
    (0.875 * ao - 0.15 * redness) * highlight,
    (0.843 * ao - 0.17 * redness) * highlight
  ), 0.0, 1.0);
}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
if (uTissueMode < 0.5) {
  float cR = clamp((vTissue.x + vTissue.z * 0.5) / 0.012, 0.0, 1.0);
  float bR = clamp(vTissue.y / 0.008, 0.0, 1.0);
  roughnessFactor = clamp(roughnessFactor + 0.14 * cR - 0.10 * bR, 0.25, 0.85);
}`)},n.customProgramCacheKey=()=>"silkcord-soft-tissue-gpu-v1",this.mesh=new Ue(this.geometry,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.packAttributes()}setMode(t){this.modeUniform.value=nT[t]}update(){this.packAttributes(),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.geometry.attributes.aTissue.needsUpdate=!0}packAttributes(){const t=this.tissueAttr,e=this.sim.compression,n=this.sim.bulge,s=this.sim.creep,r=this.data.softness,o=this.vertCount;for(let a=0;a<o;a++){const l=a*4;t[l]=e[a],t[l+1]=n[a],t[l+2]=s[a],t[l+3]=r[a]}}dispose(){this.geometry.dispose(),this.mesh.material.dispose()}}function iT(i){const t=Fe.clamp(i,5,200);return{stretchCompliance:32e-6*Math.pow(20/t,.55),bendCompliance:.03,friction:.55,thickness:7e-4+t*11e-6,restScale:.99-t*18e-5}}const Ms={thickness:.0025,stretchCompliance:1e-5,bendCompliance:.02,friction:.65,substeps:8,iterations:3,damping:.9,gravity:-9.81};class Zc{vertexCount;thickness;pos;prevPos;vel;invMass;norm;indices;uvs;strain;strainCount;calmVel;clearance;rsHit={distance:0,nx:0,ny:1,nz:0};collider;options;edgeA;edgeB;edgeRest;lambdaStretch;bendA;bendB;bendRest;lambdaBend;anchorPart;anchorLocal;anchorParts=[];bindCompliance;bindDeadzone;calmLocal;calmBlend;calmSpeed;bindEnabled;calmReady=!1;cActive;cPx;cPy;cPz;cNx;cNy;cNz;cVx;cVy;cVz;hit={distance:0,nx:0,ny:0,nz:0,vx:0,vy:0,vz:0};constructor(t,e,n){this.collider=t;const s=n.preset==="stockings"?iT(n.denier??80):null;this.thickness=n.thickness??s?.thickness??Ms.thickness,this.options={thickness:this.thickness,stretchCompliance:n.stretchCompliance??s?.stretchCompliance??Ms.stretchCompliance,bendCompliance:n.bendCompliance??s?.bendCompliance??Ms.bendCompliance,friction:n.friction??s?.friction??Ms.friction,substeps:n.substeps??Ms.substeps,iterations:n.iterations??Ms.iterations,damping:n.damping??Ms.damping,gravity:n.gravity??Ms.gravity};const r=[];if(n.preset==="stockings")for(const v of["L","R"]){const M=e.find(T=>T.name===`thigh${v}`),w=e.find(T=>T.name===`shin${v}`);if(!M||!w)throw new Error("Stockings require thigh/shin BodyParts");const _=28,b=16;r.push({cols:_,rows:b,point:(T,E,A)=>{const P=T/b,I=P<.5?M:w,C=P<.5?.16+P/.5*.76:.04+(P-.5)/.5*.88,R=E/_*Math.PI*2,F=De(I,C);A.set(F*Math.cos(R),C*I.length,F*Math.sin(R)).applyMatrix4(I.matrix)},restScale:()=>s.restScale,partAt:T=>T/b<.5?M:w,conform:!0})}else{const v=e.find(E=>E.name==="torso");if(!v)throw new Error("Cloth requires torso BodyPart");const M=n.preset==="corset_band",w=M?36:40,_=M?9:11,b=M?.12:-.58,T=M?.62:.08;r.push({cols:w,rows:_,point:(E,A,P)=>{const I=E/_,C=b+(T-b)*I,R=De(v,Fe.clamp(C,0,1)),F=M?R*1.26:R*(1.35+(1-I)*.45),U=M?R*.94:R*(1+(1-I)*.45);P.set(F*Math.cos(A/w*Math.PI*2),C*v.length,U*Math.sin(A/w*Math.PI*2)).applyMatrix4(v.matrix)},restScale:E=>!M&&E>=_-1?.94:.985,partAt:()=>v})}const o=r.reduce((v,M)=>v+M.cols*(M.rows+1),0);this.vertexCount=o,this.anchorPart=new Int32Array(o).fill(-1),this.anchorLocal=new Float32Array(o*3),this.calmLocal=new Float32Array(o*3),this.calmBlend=n.calmBlend??.04,this.calmSpeed=n.calmSpeed??.02,this.bindCompliance=n.bindCompliance??5e-6,this.bindDeadzone=n.bindDeadzone??.004;const a=n.bindAnchors??n.preset==="stockings";this.bindEnabled=a,this.pos=new Float32Array(o*3),this.prevPos=new Float32Array(o*3),this.vel=new Float32Array(o*3),this.invMass=new Float32Array(o).fill(1/.005),this.norm=new Float32Array(o*3),this.uvs=new Float32Array(o*2),this.strain=new Float32Array(o),this.strainCount=new Int32Array(o),this.calmVel=new Float32Array(o*3),this.clearance=new Float32Array(o),this.cActive=new Uint8Array(o),this.cPx=new Float32Array(o),this.cPy=new Float32Array(o),this.cPz=new Float32Array(o),this.cNx=new Float32Array(o),this.cNy=new Float32Array(o),this.cNz=new Float32Array(o),this.cVx=new Float32Array(o),this.cVy=new Float32Array(o),this.cVz=new Float32Array(o),this.collider.beginStep();const l=new D,c=this.thickness+.002,h=this.thickness+5e-4;{let v=0;const M=new Gt,w=new D;for(const _ of r)for(let b=0;b<=_.rows;b++)for(let T=0;T<_.cols;T++){_.point(b,T,l);let E=0,A=!1;if(this.collider.query(l.x,l.y,l.z,this.thickness,.06,this.hit))if(_.conform){const I=h-(this.hit.distance+this.thickness);l.x+=this.hit.nx*I,l.y+=this.hit.ny*I,l.z+=this.hit.nz*I,A=!0}else{const I=c-(this.hit.distance+this.thickness);I>0&&(l.x+=this.hit.nx*I,l.y+=this.hit.ny*I,l.z+=this.hit.nz*I)}if(A&&n.renderSurface&&n.renderSurface.query(l.x,l.y,l.z,.03,this.rsHit)&&this.rsHit.nx*this.hit.nx+this.rsHit.ny*this.hit.ny+this.rsHit.nz*this.hit.nz>.3&&this.rsHit.distance<.0012){const R=Math.min(.0012-this.rsHit.distance,.004);l.x+=this.rsHit.nx*R,l.y+=this.rsHit.ny*R,l.z+=this.rsHit.nz*R,E=R+5e-4}const P=v++;this.clearance[P]=E,this.pos[P*3]=l.x,this.pos[P*3+1]=l.y,this.pos[P*3+2]=l.z,this.prevPos[P*3]=l.x,this.prevPos[P*3+1]=l.y,this.prevPos[P*3+2]=l.z,this.uvs[P*2]=T/_.cols,this.uvs[P*2+1]=b/_.rows;{const I=_.partAt(b);let C=this.anchorParts.indexOf(I);C<0&&(C=this.anchorParts.length,this.anchorParts.push(I)),this.anchorPart[P]=C,w.copy(l).applyMatrix4(M.copy(I.matrix).invert()),this.anchorLocal[P*3]=w.x,this.anchorLocal[P*3+1]=w.y,this.anchorLocal[P*3+2]=w.z}}}const u=[],d=[],f=[],p=[],x=[],g=[],m=[],y=(v,M,w,_)=>{d.push(v),f.push(M),p.push(w),x.push(_)};{let v=0;r.forEach((M,w)=>{const{cols:_,rows:b}=M;for(let T=0;T<=b;T++)for(let E=0;E<_;E++){const A=(E+1)%_,P=v+T*_+E,I=v+T*_+A;y(P,I,T,w);const C=(E+2)%_;if(g.push(P),m.push(v+T*_+C),T<b){const R=v+(T+1)*_+E,F=v+(T+1)*_+A;u.push(P,I,F,P,F,R),y(P,R,T,w),y(P,F,T,w),y(I,R,T,w),T+2<=b&&(g.push(P),m.push(v+(T+2)*_+E))}}v+=_*(b+1)})}this.indices=new Uint32Array(u),this.edgeA=new Int32Array(d),this.edgeB=new Int32Array(f),this.edgeRest=new Float32Array(d.length),this.lambdaStretch=new Float32Array(d.length);for(let v=0;v<d.length;v++){const M=d[v]*3,w=f[v]*3,_=Math.hypot(this.pos[w]-this.pos[M],this.pos[w+1]-this.pos[M+1],this.pos[w+2]-this.pos[M+2]);this.edgeRest[v]=_*r[x[v]].restScale(p[v])}this.bendA=new Int32Array(g),this.bendB=new Int32Array(m),this.bendRest=new Float32Array(g.length),this.lambdaBend=new Float32Array(g.length);for(let v=0;v<g.length;v++){const M=g[v]*3,w=m[v]*3;this.bendRest[v]=Math.hypot(this.pos[w]-this.pos[M],this.pos[w+1]-this.pos[M+1],this.pos[w+2]-this.pos[M+2])}const S=n.calmSteps??60;if(S>0){for(let _=0;_<S;_++)this.step(1/60);const v=new Gt,M=new D,w=new D;for(let _=0;_<o;_++){const b=this.anchorPart[_];if(b<0)continue;const T=this.anchorParts[b];w.set(this.pos[_*3],this.pos[_*3+1],this.pos[_*3+2]),M.copy(w).applyMatrix4(v.copy(T.matrix).invert()),this.calmLocal[_*3]=M.x,this.calmLocal[_*3+1]=M.y,this.calmLocal[_*3+2]=M.z,this.anchorLocal[_*3]=M.x,this.anchorLocal[_*3+1]=M.y,this.anchorLocal[_*3+2]=M.z}this.prevPos.set(this.pos),this.vel.fill(0)}else this.calmLocal.set(this.anchorLocal);this.calmReady=!0,this.recomputeNormals()}step(t=1/60){const{substeps:e,iterations:n,gravity:s,stretchCompliance:r,bendCompliance:o,friction:a,damping:l,thickness:c}=this.options;this.collider.beginStep();const h=this.vertexCount,u=t/e,d=u*u,f=r/d,p=o/d,x=Math.pow(l,1/e);for(let g=0;g<e;g++){for(let M=0;M<h;M++){if(this.invMass[M]===0)continue;const w=M*3;this.prevPos[w]=this.pos[w],this.prevPos[w+1]=this.pos[w+1],this.prevPos[w+2]=this.pos[w+2],this.vel[w+1]+=s*u,this.pos[w]+=this.vel[w]*u,this.pos[w+1]+=this.vel[w+1]*u,this.pos[w+2]+=this.vel[w+2]*u}this.lambdaStretch.fill(0),this.lambdaBend.fill(0);const m=this.edgeA.length,y=this.bendA.length;for(let M=0;M<n;M++){const w=(g+M&1)===0;for(let _=0;_<m;_++){const b=w?_:m-1-_;this.solveDist(this.edgeA[b],this.edgeB[b],this.edgeRest[b],f,this.lambdaStretch,b)}for(let _=0;_<y;_++){const b=w?_:y-1-_;this.solveDist(this.bendA[b],this.bendB[b],this.bendRest[b],p,this.lambdaBend,b)}}if(this.bindEnabled){const M=this.bindCompliance/d;for(let w=0;w<h;w++){const _=this.anchorPart[w];if(_<0)continue;const b=this.invMass[w];if(b===0)continue;const T=w*3,E=this.anchorParts[_].matrix.elements,A=this.anchorLocal[T],P=this.anchorLocal[T+1],I=this.anchorLocal[T+2],C=E[0]*A+E[4]*P+E[8]*I+E[12],R=E[1]*A+E[5]*P+E[9]*I+E[13],F=E[2]*A+E[6]*P+E[10]*I+E[14],U=this.pos[T]-C,k=this.pos[T+1]-R,z=this.pos[T+2]-F,H=Math.hypot(U,k,z);if(H>this.bindDeadzone){const G=b/(b+M)*((H-this.bindDeadzone)/H);this.pos[T]-=U*G,this.pos[T+1]-=k*G,this.pos[T+2]-=z*G}}}const S=g===0||g===Math.floor(e/2);for(let M=0;M<h;M++){if(this.invMass[M]===0)continue;const _=M*3,b=this.pos[_],T=this.pos[_+1],E=this.pos[_+2];let A,P,I,C,R,F,U;if(S)if(this.collider.query(b,T,E,c+this.clearance[M],.008,this.hit))this.cActive[M]=1,this.cPx[M]=b-this.hit.nx*this.hit.distance,this.cPy[M]=T-this.hit.ny*this.hit.distance,this.cPz[M]=E-this.hit.nz*this.hit.distance,this.cNx[M]=this.hit.nx,this.cNy[M]=this.hit.ny,this.cNz[M]=this.hit.nz,this.cVx[M]=this.hit.vx,this.cVy[M]=this.hit.vy,this.cVz[M]=this.hit.vz,A=this.hit.distance,P=this.hit.nx,I=this.hit.ny,C=this.hit.nz,R=this.hit.vx,F=this.hit.vy,U=this.hit.vz;else{this.cActive[M]=0;continue}else{if(!this.cActive[M])continue;P=this.cNx[M],I=this.cNy[M],C=this.cNz[M],A=(b-this.cPx[M])*P+(T-this.cPy[M])*I+(E-this.cPz[M])*C,R=this.cVx[M],F=this.cVy[M],U=this.cVz[M],A<-.0025&&this.collider.query(b,T,E,c+this.clearance[M],.008,this.hit)&&(this.cPx[M]=b-this.hit.nx*this.hit.distance,this.cPy[M]=T-this.hit.ny*this.hit.distance,this.cPz[M]=E-this.hit.nz*this.hit.distance,this.cNx[M]=this.hit.nx,this.cNy[M]=this.hit.ny,this.cNz[M]=this.hit.nz,this.cVx[M]=this.hit.vx,this.cVy[M]=this.hit.vy,this.cVz[M]=this.hit.vz,A=this.hit.distance,P=this.hit.nx,I=this.hit.ny,C=this.hit.nz,R=this.hit.vx,F=this.hit.vy,U=this.hit.vz)}if(A>=.001)continue;const k=A<0?-A:0,z=b+P*k,H=T+I*k,G=E+C*k,q=z-this.prevPos[_]-R/e,lt=H-this.prevPos[_+1]-F/e,W=G-this.prevPos[_+2]-U/e,Q=q*P+lt*I+W*C,ut=q-Q*P,Et=lt-Q*I,ft=W-Q*C,ct=Math.hypot(ut,Et,ft),Ft=a*(k+4e-4);if(ct>1e-9&&Ft>0){const Rt=ct<=Ft?1:Ft/ct;this.pos[_]=z-ut*Rt,this.pos[_+1]=H-Et*Rt,this.pos[_+2]=G-ft*Rt}else this.pos[_]=z,this.pos[_+1]=H,this.pos[_+2]=G}const v=1/u;for(let M=0;M<h;M++){if(this.invMass[M]===0)continue;const w=M*3;this.vel[w]=(this.pos[w]-this.prevPos[w])*v*x,this.vel[w+1]=(this.pos[w+1]-this.prevPos[w+1])*v*x,this.vel[w+2]=(this.pos[w+2]-this.prevPos[w+2])*v*x}}if(this.calmReady&&this.calmBlend>0){const g=this.calmSpeed*10;for(let m=0;m<h;m++){const y=this.anchorPart[m];if(y<0)continue;const S=m*3;this.calmVel[S]+=(this.vel[S]-this.calmVel[S])*.12,this.calmVel[S+1]+=(this.vel[S+1]-this.calmVel[S+1])*.12,this.calmVel[S+2]+=(this.vel[S+2]-this.calmVel[S+2])*.12;const M=1-Math.hypot(this.calmVel[S],this.calmVel[S+1],this.calmVel[S+2])/g;if(M<=0)continue;const w=this.calmBlend*(M>1?1:M),_=this.anchorParts[y].matrix.elements,b=this.calmLocal[S],T=this.calmLocal[S+1],E=this.calmLocal[S+2],A=_[0]*b+_[4]*T+_[8]*E+_[12],P=_[1]*b+_[5]*T+_[9]*E+_[13],I=_[2]*b+_[6]*T+_[10]*E+_[14];this.pos[S]+=(A-this.pos[S])*w,this.pos[S+1]+=(P-this.pos[S+1])*w,this.pos[S+2]+=(I-this.pos[S+2])*w,this.prevPos[S]+=(A-this.prevPos[S])*w,this.prevPos[S+1]+=(P-this.prevPos[S+1])*w,this.prevPos[S+2]+=(I-this.prevPos[S+2])*w}}this.collider.endStep()}calmDistance(){const t=this.vertexCount;let e=0,n=0;for(let s=0;s<t;s++){const r=this.anchorPart[s];if(r<0)continue;const o=s*3,a=this.anchorParts[r].matrix.elements,l=this.calmLocal[o],c=this.calmLocal[o+1],h=this.calmLocal[o+2],u=a[0]*l+a[4]*c+a[8]*h+a[12],d=a[1]*l+a[5]*c+a[9]*h+a[13],f=a[2]*l+a[6]*c+a[10]*h+a[14];e+=Math.hypot(this.pos[o]-u,this.pos[o+1]-d,this.pos[o+2]-f),n++}return n>0?e/n:0}computeStrain(){const t=this.vertexCount;this.strain.fill(0),this.strainCount.fill(0);const e=this.edgeA.length;for(let n=0;n<e;n++){const s=this.edgeA[n],r=this.edgeB[n],o=this.pos[s*3],a=this.pos[s*3+1],l=this.pos[s*3+2],h=Math.hypot(this.pos[r*3]-o,this.pos[r*3+1]-a,this.pos[r*3+2]-l)/this.edgeRest[n]-1;this.strain[s]+=h,this.strain[r]+=h,this.strainCount[s]++,this.strainCount[r]++}for(let n=0;n<t;n++)this.strainCount[n]>0&&(this.strain[n]/=this.strainCount[n])}recomputeNormals(){this.norm.fill(0);const t=this.indices,e=this.pos;for(let n=0;n<t.length;n+=3){const s=t[n]*3,r=t[n+1]*3,o=t[n+2]*3,a=e[r]-e[s],l=e[r+1]-e[s+1],c=e[r+2]-e[s+2],h=e[o]-e[s],u=e[o+1]-e[s+1],d=e[o+2]-e[s+2],f=l*d-c*u,p=c*h-a*d,x=a*u-l*h;this.norm[s]+=f,this.norm[s+1]+=p,this.norm[s+2]+=x,this.norm[r]+=f,this.norm[r+1]+=p,this.norm[r+2]+=x,this.norm[o]+=f,this.norm[o+1]+=p,this.norm[o+2]+=x}for(let n=0;n<this.vertexCount;n++){const s=n*3,r=Math.hypot(this.norm[s],this.norm[s+1],this.norm[s+2])||1;this.norm[s]/=r,this.norm[s+1]/=r,this.norm[s+2]/=r}}solveDist(t,e,n,s,r,o){const a=this.invMass[t],l=this.invMass[e],c=a+l;if(c===0)return;const h=t*3,u=e*3,d=this.pos[u]-this.pos[h],f=this.pos[u+1]-this.pos[h+1],p=this.pos[u+2]-this.pos[h+2],x=Math.hypot(d,f,p);if(x<1e-9)return;const m=(-(x-n)-s*r[o])/(c+s);r[o]+=m;const y=m/x;a>0&&(this.pos[h]-=d*y*a,this.pos[h+1]-=f*y*a,this.pos[h+2]-=p*y*a),l>0&&(this.pos[u]+=d*y*l,this.pos[u+1]+=f*y*l,this.pos[u+2]+=p*y*l)}}const ap=new D,sT={point:new D,distance:0,faceIndex:0},lp=new D,cp=new D,hp=new D,Ai=new D;class rT{bvh;positions;normals;indices;constructor(t,e,n){this.positions=new Float32Array(t),this.normals=new Float32Array(e),this.indices=n;const s=new ze;s.setAttribute("position",new he(this.positions,3)),s.setIndex(new he(this.indices,1)),this.bvh=new Yr(s)}query(t,e,n,s,r){ap.set(t,e,n);const o=this.bvh.closestPointToPoint(ap,sT,0,s);if(!o)return!1;const a=o.faceIndex*3,l=this.indices[a]*3,c=this.indices[a+1]*3,h=this.indices[a+2]*3;lp.set(this.positions[l],this.positions[l+1],this.positions[l+2]),cp.set(this.positions[c],this.positions[c+1],this.positions[c+2]),hp.set(this.positions[h],this.positions[h+1],this.positions[h+2]),We.getBarycoord(o.point,lp,cp,hp,Ai);let u=this.normals[l]*Ai.x+this.normals[c]*Ai.y+this.normals[h]*Ai.z,d=this.normals[l+1]*Ai.x+this.normals[c+1]*Ai.y+this.normals[h+1]*Ai.z,f=this.normals[l+2]*Ai.x+this.normals[c+2]*Ai.y+this.normals[h+2]*Ai.z;const p=Math.hypot(u,d,f)||1;return u/=p,d/=p,f/=p,r.distance=(t-o.point.x)*u+(e-o.point.y)*d+(n-o.point.z)*f,r.nx=u,r.ny=d,r.nz=f,!0}}function oT(i,t,e=2){const n=t.pos,s=t.invMass,r=t.vertexCount;if(!(r===0||i.length===0))for(let o=0;o<e;o++)for(const a of i){const l=a.positions(),c=a.invMasses(),h=a.particleCount,u=a.radius+t.thickness,d=u*u;let f=1/0,p=1/0,x=1/0,g=-1/0,m=-1/0,y=-1/0;for(let S=0;S<h;S++){const v=l[S*3],M=l[S*3+1],w=l[S*3+2];v<f&&(f=v),M<p&&(p=M),w<x&&(x=w),v>g&&(g=v),M>m&&(m=M),w>y&&(y=w)}f-=u,p-=u,x-=u,g+=u,m+=u,y+=u;for(let S=0;S<r;S++){const v=s[S];if(v===0)continue;const M=S*3,w=n[M],_=n[M+1],b=n[M+2];if(!(w<f||w>g||_<p||_>m||b<x||b>y))for(let T=0;T<h;T++){const E=c[T],A=v+E;if(A===0)continue;const P=T*3,I=l[P]-w,C=l[P+1]-_,R=l[P+2]-b,F=I*I+C*C+R*R;if(F>=d||F<1e-12)continue;const U=Math.sqrt(F),k=(u-U)/(U*A);n[M]-=I*k*v,n[M+1]-=C*k*v,n[M+2]-=R*k*v,E>0&&(l[P]+=I*k*E,l[P+1]+=C*k*E,l[P+2]+=R*k*E)}}}}const aT={stiffness:1,damping:.22,gravityScale:.45,bulgeStrength:.75,creepRate:1,creepRecoverySec:4.5,substeps:3},rl=new D,ol=new D,al=new D,ll=new D,cl=new D,hl=new D,Fn=new D,up=new D,lT={point:new D,distance:0,faceIndex:0};class rg{renderMesh;config;compression;bulge;creep;data;vertCount;restPos;restNorm;pos;prevPos;prevStepPos;vel;norm;extForce;tmpBulge;activeVerts;bvhGeom;bvh;constructor(t,e,n,s={}){this.data=t,this.config={...aT,...s},this.vertCount=t.restPositions.length/3,this.restPos=new Float32Array(e),this.restNorm=new Float32Array(n),this.pos=new Float32Array(e),this.prevPos=new Float32Array(e),this.prevStepPos=new Float32Array(e),this.vel=new Float32Array(this.vertCount*3),this.norm=new Float32Array(n),this.extForce=new Float32Array(this.vertCount*3),this.compression=new Float32Array(this.vertCount),this.bulge=new Float32Array(this.vertCount),this.creep=new Float32Array(this.vertCount),this.tmpBulge=new Float32Array(this.vertCount);const r=[];for(let o=0;o<this.vertCount;o++)t.softness[o]>.01&&r.push(o);this.activeVerts=new Uint32Array(r),this.renderMesh={positions:this.pos,normals:this.norm,indices:t.indices},this.bvhGeom=new ze,this.bvhGeom.setAttribute("position",new he(this.pos,3)),this.bvhGeom.setIndex(new he(t.indices,1)),this.bvh=new Yr(this.bvhGeom,{indirect:!1})}setRestSurface(t,e){this.restPos.set(t),this.restNorm.set(e)}reset(){this.pos.set(this.restPos),this.prevPos.set(this.restPos),this.prevStepPos.set(this.restPos),this.norm.set(this.restNorm),this.vel.fill(0),this.extForce.fill(0),this.compression.fill(0),this.bulge.fill(0),this.creep.fill(0),this.bvh.refit()}applyImpulse(t,e,n){const s=this.data.softness,r=this.data.thickness;for(let o=0;o<this.activeVerts.length;o++){const a=this.activeVerts[o],l=s[a]*Math.min(1.5,r[a]/.018),c=a*3;this.vel[c]+=t*l,this.vel[c+1]+=e*l,this.vel[c+2]+=n*l}}applyDrag(t,e,n,s,r,o,a=.075,l=420){const c=a*a,h=s-t,u=r-e,d=o-n,f=this.data.softness;for(let p=0;p<this.activeVerts.length;p++){const x=this.activeVerts[p],g=x*3,m=this.pos[g]-t,y=this.pos[g+1]-e,S=this.pos[g+2]-n,v=m*m+y*y+S*S;if(v>=c)continue;const M=Math.sqrt(v)/a,w=(1-M)*(1-M)*(1-M)*(1+3*M),_=l*w*(.25+.75*f[x]);this.extForce[g]+=h*_,this.extForce[g+1]+=u*_,this.extForce[g+2]+=d*_}}applyPoke(t,e,n,s,r,o,a=.045,l=14){const c=a*a,h=this.data.softness;for(let u=0;u<this.activeVerts.length;u++){const d=this.activeVerts[u],f=d*3,p=this.pos[f]-t,x=this.pos[f+1]-e,g=this.pos[f+2]-n,m=p*p+x*x+g*g;if(m>=c)continue;const y=Math.sqrt(m)/a,S=(1-y)*(1-y),v=l*S*(.3+.7*h[d]);this.extForce[f]-=s*v,this.extForce[f+1]-=r*v,this.extForce[f+2]-=o*v}}applyRopeContacts(t){if(t.length===0)return;let e=1/0,n=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0,l=0,c=0;for(const u of t){const d=u.contactDepths(),f=u.positions(),p=u.radius*2.4;for(let x=0;x<d.length;x++){if(d[x]<=1e-5)continue;const g=f[x*3],m=f[x*3+1],y=f[x*3+2];g<e&&(e=g),m<n&&(n=m),y<s&&(s=y),g>r&&(r=g),m>o&&(o=m),y>a&&(a=y),p>l&&(l=p),c++}}if(c===0)return;e-=l,n-=l,s-=l,r+=l,o+=l,a+=l;const h=this.data.softness;for(let u=0;u<this.activeVerts.length;u++){const d=this.activeVerts[u],f=d*3,p=this.restPos[f],x=this.restPos[f+1],g=this.restPos[f+2];if(p<e||p>r||x<n||x>o||g<s||g>a)continue;let m=0;for(const y of t){const S=y.contactDepths(),v=y.positions(),M=y.radius*2.1,w=M*M;for(let _=0;_<S.length;_++){const b=S[_];if(b<=1e-5)continue;const T=_*3,E=p-v[T],A=x-v[T+1],P=g-v[T+2],I=E*E+A*A+P*P;if(I>=w)continue;const C=1-I/w,R=b*C*C;R>m&&(m=R)}}if(m>1e-5){const y=m*2400*(.35+.65*h[d]);this.extForce[f]-=this.restNorm[f]*y,this.extForce[f+1]-=this.restNorm[f+1]*y,this.extForce[f+2]-=this.restNorm[f+2]*y}}}step(t){if(t<=0)return;this.prevStepPos.set(this.pos);const e=Math.max(1,this.config.substeps),n=t/e,s=n*n,r=this.data.softness,o=this.data.thickness,a=this.data.edges,l=this.data.edgeRestLengths,c=this.data.neighborOffsets,h=this.data.neighbors,u=Math.exp(-this.config.damping*9.5*n),d=-9.81*.14*this.config.gravityScale,f=Math.max(.1,this.config.stiffness);for(let m=0;m<this.vertCount;m++)if(r[m]<=.01){const y=m*3;this.pos[y]=this.restPos[y],this.pos[y+1]=this.restPos[y+1],this.pos[y+2]=this.restPos[y+2],this.vel[y]=0,this.vel[y+1]=0,this.vel[y+2]=0}for(let m=0;m<e;m++){for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],T=b*3;this.prevPos[T]=this.pos[T],this.prevPos[T+1]=this.pos[T+1],this.prevPos[T+2]=this.pos[T+2];const E=r[b]*r[b]*Math.min(1.5,o[b]/.02),A=(this.vel[T]+this.extForce[T]*n)*u,P=(this.vel[T+1]+(d*E+this.extForce[T+1])*n)*u,I=(this.vel[T+2]+this.extForce[T+2]*n)*u;this.pos[T]+=A*n,this.pos[T+1]+=P*n,this.pos[T+2]+=I*n}this.tmpBulge.fill(0);const y=this.config.bulgeStrength;if(y>0)for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],T=b*3,E=(this.pos[T]-this.restPos[T])*this.restNorm[T]+(this.pos[T+1]-this.restPos[T+1])*this.restNorm[T+1]+(this.pos[T+2]-this.restPos[T+2])*this.restNorm[T+2],A=Math.max(0,-E-this.creep[b]);if(A<=1e-4)continue;const P=c[b],I=c[b+1],C=I-P;if(C>0){const R=A*y*.55/C;for(let F=P;F<I;F++){const U=h[F];r[U]>.05&&(this.tmpBulge[U]+=R*r[U])}}}for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],T=b*3,E=this.restNorm[T],A=this.restNorm[T+1],P=this.restNorm[T+2],C=Math.min(this.tmpBulge[b],o[b]*.35)-this.creep[b],R=this.restPos[T]+E*C,F=this.restPos[T+1]+A*C,U=this.restPos[T+2]+P*C,k=this.pos[T]-R,z=this.pos[T+1]-F,H=this.pos[T+2]-U,G=k*E+z*A+H*P,q=k-G*E,lt=z-G*A,W=H-G*P,Q=r[b]*(.45+.55*Math.min(1.4,o[b]/.02)),ut=.0016*Q*Q/f,Et=.001*Q*Q/f,ft=1/(1+ut/s),ct=1/(1+Et/s);this.pos[T]-=G*E*ft+q*ct,this.pos[T+1]-=G*A*ft+lt*ct,this.pos[T+2]-=G*P*ft+W*ct}const v=45e-5/f/s,M=l.length;for(let _=0;_<M;_++){const b=a[_*2],T=a[_*2+1],E=r[b],A=r[T],P=E+A;if(P<=1e-4)continue;const I=b*3,C=T*3,R=this.pos[C]-this.pos[I],F=this.pos[C+1]-this.pos[I+1],U=this.pos[C+2]-this.pos[I+2],k=Math.hypot(R,F,U);if(k<1e-7)continue;const z=(k-l[_])/(k*(P+v)),H=E*z,G=A*z;this.pos[I]+=R*H,this.pos[I+1]+=F*H,this.pos[I+2]+=U*H,this.pos[C]-=R*G,this.pos[C+1]-=F*G,this.pos[C+2]-=U*G}for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],T=b*3,E=this.restNorm[T],A=this.restNorm[T+1],P=this.restNorm[T+2],I=this.pos[T]-this.restPos[T],C=this.pos[T+1]-this.restPos[T+1],R=this.pos[T+2]-this.restPos[T+2],F=I*E+C*A+R*P,U=o[b]*.85;if(F<-U){const k=-U-F;this.pos[T]+=E*k,this.pos[T+1]+=A*k,this.pos[T+2]+=P*k}}const w=1/n;for(let _=0;_<this.activeVerts.length;_++){const b=this.activeVerts[_],T=b*3,E=this.pos[T]-this.restPos[T],A=this.pos[T+1]-this.restPos[T+1],P=this.pos[T+2]-this.restPos[T+2],I=Math.hypot(E,A,P),C=Math.max(.012,o[b]*2.2);if(I>C){const R=C/I;this.pos[T]=this.restPos[T]+E*R,this.pos[T+1]=this.restPos[T+1]+A*R,this.pos[T+2]=this.restPos[T+2]+P*R}this.vel[T]=(this.pos[T]-this.prevPos[T])*w,this.vel[T+1]=(this.pos[T+1]-this.prevPos[T+1])*w,this.vel[T+2]=(this.pos[T+2]-this.prevPos[T+2])*w}}this.extForce.fill(0);const p=this.config.creepRate,x=1-Math.exp(-t*2.2*p),g=Math.exp(-t/Math.max(.3,this.config.creepRecoverySec));for(let m=0;m<this.vertCount;m++){const y=m*3,S=(this.pos[y]-this.restPos[y])*this.restNorm[y]+(this.pos[y+1]-this.restPos[y+1])*this.restNorm[y+1]+(this.pos[y+2]-this.restPos[y+2])*this.restNorm[y+2],v=S<0?-S:0;if(this.compression[m]=v,this.bulge[m]=S>0?S:0,p>0&&r[m]>.05){const w=Math.max(0,v-this.creep[m])>.001?Math.min(o[m]*.42,v*.52):0;w>this.creep[m]?this.creep[m]+=(w-this.creep[m])*x:(this.creep[m]*=g,this.creep[m]<1e-6&&(this.creep[m]=0))}else this.creep[m]=0}this.recomputeNormals(),this.bvh.refit()}commitExternalUpdate(t=!0){this.prevStepPos.set(this.pos),this.recomputeNormals(),t&&this.bvh.refit()}raycast(t){const e=this.bvh.raycastFirst(t,gi);if(!e||e.faceIndex==null)return null;const n=e.faceIndex*3,s=this.data.indices[n],r=this.data.indices[n+1],o=this.data.indices[n+2],a=s*3,l=r*3,c=o*3;rl.set(this.pos[a],this.pos[a+1],this.pos[a+2]),ol.set(this.pos[l],this.pos[l+1],this.pos[l+2]),al.set(this.pos[c],this.pos[c+1],this.pos[c+2]),We.getBarycoord(e.point,rl,ol,al,Fn);const h=this.norm[a]*Fn.x+this.norm[l]*Fn.y+this.norm[c]*Fn.z,u=this.norm[a+1]*Fn.x+this.norm[l+1]*Fn.y+this.norm[c+1]*Fn.z,d=this.norm[a+2]*Fn.x+this.norm[l+2]*Fn.y+this.norm[c+2]*Fn.z,f=new D(h,u,d).normalize();return{point:e.point.clone(),normal:f,distance:e.distance}}stats(){let t=0,e=0,n=0,s=0,r=0;for(let o=0;o<this.vertCount;o++){const a=o*3,l=Math.hypot(this.pos[a]-this.restPos[a],this.pos[a+1]-this.restPos[a+1],this.pos[a+2]-this.restPos[a+2]);l>t&&(t=l),this.compression[o]>e&&(e=this.compression[o]),this.bulge[o]>n&&(n=this.bulge[o]),this.creep[o]>s&&(s=this.creep[o]),r+=this.vel[a]*this.vel[a]+this.vel[a+1]*this.vel[a+1]+this.vel[a+2]*this.vel[a+2]}return{maxDisplacementMm:t*1e3,maxCompressionMm:e*1e3,maxBulgeMm:n*1e3,maxCreepMm:s*1e3,rmsVelocity:Math.sqrt(r/Math.max(1,this.activeVerts.length))}}beginStep(){}endStep(){}query(t,e,n,s,r,o){up.set(t,e,n);const a=this.bvh.closestPointToPoint(up,lT,0,s+Math.max(.015,r+.004));if(!a)return!1;const l=a.faceIndex*3,c=this.data.indices[l],h=this.data.indices[l+1],u=this.data.indices[l+2],d=c*3,f=h*3,p=u*3;rl.set(this.pos[d],this.pos[d+1],this.pos[d+2]),ol.set(this.pos[f],this.pos[f+1],this.pos[f+2]),al.set(this.pos[p],this.pos[p+1],this.pos[p+2]),We.getBarycoord(a.point,rl,ol,al,Fn);const x=Fn.x,g=Fn.y,m=Fn.z;ll.set(this.norm[d],this.norm[d+1],this.norm[d+2]),cl.set(this.norm[f],this.norm[f+1],this.norm[f+2]),hl.set(this.norm[p],this.norm[p+1],this.norm[p+2]);let y=ll.x*x+cl.x*g+hl.x*m,S=ll.y*x+cl.y*g+hl.y*m,v=ll.z*x+cl.z*g+hl.z*m;const M=Math.hypot(y,S,v)||1;y/=M,S/=M,v/=M;const w=t-a.point.x,_=e-a.point.y,b=n-a.point.z,T=w*y+_*S+b*v-s;if(T>=r)return!1;o.distance=T,o.nx=y,o.ny=S,o.nz=v;const E=this.prevStepPos[d]*x+this.prevStepPos[f]*g+this.prevStepPos[p]*m,A=this.prevStepPos[d+1]*x+this.prevStepPos[f+1]*g+this.prevStepPos[p+1]*m,P=this.prevStepPos[d+2]*x+this.prevStepPos[f+2]*g+this.prevStepPos[p+2]*m;o.vx=a.point.x-E,o.vy=a.point.y-A,o.vz=a.point.z-P;const I=this.data.softness,C=this.data.thickness;return o.softness=.25+1.55*(I[c]*x+I[h]*g+I[u]*m),o.maxIndent=(C[c]*x+C[h]*g+C[u]*m)*.5,!0}recomputeNormals(){const t=this.pos,e=this.norm,n=this.data.indices;e.fill(0);for(let s=0;s<n.length;s+=3){const r=n[s]*3,o=n[s+1]*3,a=n[s+2]*3,l=t[o]-t[r],c=t[o+1]-t[r+1],h=t[o+2]-t[r+2],u=t[a]-t[r],d=t[a+1]-t[r+1],f=t[a+2]-t[r+2],p=c*f-h*d,x=h*u-l*f,g=l*d-c*u;e[r]+=p,e[r+1]+=x,e[r+2]+=g,e[o]+=p,e[o+1]+=x,e[o+2]+=g,e[a]+=p,e[a+1]+=x,e[a+2]+=g}for(let s=0;s<e.length;s+=3){const r=Math.hypot(e[s],e[s+1],e[s+2]);r>1e-8&&(e[s]/=r,e[s+1]/=r,e[s+2]/=r)}}}const dp=1,fp=4,Ri=8,cT=64,qs=128,pp=1,jc=1024,hT=`
struct Params {
  vertCount: u32,
  substeps: u32,
  toolMode: u32,        // 0 = none, 1 = drag, 2 = poke
  hasImpulse: u32,
  ropeContactCount: u32,
  nbrBaseOffset: u32,   // = vertCount + 1
  pad1: u32,
  pad2: u32,
  dt: f32,
  stiffness: f32,
  damping: f32,
  gravityScale: f32,
  bulgeStrength: f32,
  creepRate: f32,
  creepRecoverySec: f32,
  toolRadius: f32,
  toolAnchor: vec4<f32>,  // xyz = anchor, w = strength/pressure
  toolTarget: vec4<f32>,  // xyz = target (drag) or normal (poke), w = ropeCoreRadius
  impulse: vec4<f32>,     // xyz = impulse velocity, w = unused
  ropeMin: vec4<f32>,     // xyz = rope contact AABB min
  ropeMax: vec4<f32>,     // xyz = rope contact AABB max
};

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> restData: array<vec4<f32>>;
@group(0) @binding(2) var<storage, read_write> pos: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> vel: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> posScratch: array<vec4<f32>>;
@group(0) @binding(5) var<storage, read_write> outMetrics: array<vec4<f32>>;
@group(0) @binding(6) var<storage, read> ropeContacts: array<vec4<f32>>;
@group(0) @binding(7) var<storage, read> nbrData: array<u32>;

@compute @workgroup_size(64)
fn pass_integrate(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  if (i >= params.vertCount) { return; }

  let rp = restData[i * 2u];
  let rn = restData[i * 2u + 1u];
  let thickness = rp.w;
  let softness = rn.w;

  if (softness <= 0.01) {
    posScratch[i] = vec4<f32>(rp.xyz, 0.0);
    vel[i] = vec4<f32>(0.0, 0.0, 0.0, 0.0);
    outMetrics[i] = vec4<f32>(0.0, 0.0, 0.0, softness);
    return;
  }

  var p = pos[i].xyz;
  var creep = pos[i].w;
  var v = vel[i].xyz;

  if (params.hasImpulse != 0u) {
    let wImp = softness * min(1.5, thickness / 0.018);
    v += params.impulse.xyz * wImp;
  }

  var extF = vec3<f32>(0.0, 0.0, 0.0);

  if (params.toolMode == 1u) {
    let dVec = p - params.toolAnchor.xyz;
    let dist = length(dVec);
    if (dist < params.toolRadius) {
      let q = dist / params.toolRadius;
      let oq = 1.0 - q;
      let w = oq * oq * oq * (1.0 + 3.0 * q);
      let gain = params.toolAnchor.w * w * (0.25 + 0.75 * softness);
      extF += (params.toolTarget.xyz - params.toolAnchor.xyz) * gain;
    }
  } else if (params.toolMode == 2u) {
    let dVec = p - params.toolAnchor.xyz;
    let dist = length(dVec);
    if (dist < params.toolRadius) {
      let q = dist / params.toolRadius;
      let oq = 1.0 - q;
      let w = oq * oq;
      let mag = params.toolAnchor.w * w * (0.3 + 0.7 * softness);
      extF -= params.toolTarget.xyz * mag;
    }
  }

  if (params.ropeContactCount > 0u) {
    let inBox = all(rp.xyz >= params.ropeMin.xyz) && all(rp.xyz <= params.ropeMax.xyz);
    if (inBox) {
      let coreR = params.toolTarget.w;
      let coreRSq = coreR * coreR;
      var maxIndent = 0.0;
      for (var c: u32 = 0u; c < params.ropeContactCount; c = c + 1u) {
        let rc = ropeContacts[c];
        let d = rp.xyz - rc.xyz;
        let dSq = dot(d, d);
        if (dSq < coreRSq) {
          let w = 1.0 - dSq / coreRSq;
          let ind = rc.w * w * w;
          if (ind > maxIndent) {
            maxIndent = ind;
          }
        }
      }
      if (maxIndent > 1e-5) {
        extF -= rn.xyz * (maxIndent * 2400.0 * (0.35 + 0.65 * softness));
      }
    }
  }

  let sub = max(1u, params.substeps);
  let h = params.dt / f32(sub);
  let h2 = h * h;
  let dampFactor = exp(-params.damping * 9.5 * h);
  let gravY = -9.81 * 0.14 * params.gravityScale;
  let gScale = softness * softness * min(1.5, thickness / 0.02);
  let stiffMult = max(0.1, params.stiffness);
  let mob = softness * (0.45 + 0.55 * min(1.4, thickness / 0.02));
  let alphaNorm = (0.0016 * mob * mob) / stiffMult;
  let alphaTang = (0.0010 * mob * mob) / stiffMult;
  let wNorm = 1.0 / (1.0 + alphaNorm / h2);
  let wTang = 1.0 / (1.0 + alphaTang / h2);
  let maxIn = thickness * 0.85;
  let maxDisp = max(0.012, thickness * 2.2);

  for (var s: u32 = 0u; s < sub; s = s + 1u) {
    let prevP = p;
    v = (v + vec3<f32>(extF.x, gravY * gScale + extF.y, extF.z) * h) * dampFactor;
    p = p + v * h;

    let target = rp.xyz - rn.xyz * creep;
    let delta = p - target;
    let dn = dot(delta, rn.xyz);
    let tang = delta - rn.xyz * dn;
    p = p - rn.xyz * (dn * wNorm) - tang * wTang;

    let dnRest = dot(p - rp.xyz, rn.xyz);
    if (dnRest < -maxIn) {
      p = p + rn.xyz * (-maxIn - dnRest);
    }

    let off = p - rp.xyz;
    let offLen = length(off);
    if (offLen > maxDisp) {
      p = rp.xyz + off * (maxDisp / offLen);
    }

    v = (p - prevP) / h;
  }

  let finalDn = dot(p - rp.xyz, rn.xyz);
  let comp = max(0.0, -finalDn);
  let activeComp = max(0.0, comp - creep);

  if (params.creepRate > 0.0 && softness > 0.05) {
    let loadAlpha = 1.0 - exp(-params.dt * 2.2 * params.creepRate);
    let recoverDecay = exp(-params.dt / max(0.3, params.creepRecoverySec));
    let targetCreep = select(0.0, min(thickness * 0.42, comp * 0.52), activeComp > 0.001);
    if (targetCreep > creep) {
      creep = creep + (targetCreep - creep) * loadAlpha;
    } else {
      creep = creep * recoverDecay;
      if (creep < 1e-6) { creep = 0.0; }
    }
  } else {
    creep = 0.0;
  }

  posScratch[i] = vec4<f32>(p, creep);
  vel[i] = vec4<f32>(v, activeComp);
}

// Pass 2: 1-ring membrane shear coupling + local volume-preserving flanking bulge
@compute @workgroup_size(64)
fn pass_couple(@builtin(global_invocation_id) gid: vec3<u32>) {
  let i = gid.x;
  if (i >= params.vertCount) { return; }

  let rp = restData[i * 2u];
  let rn = restData[i * 2u + 1u];
  let thickness = rp.w;
  let softness = rn.w;
  let ps = posScratch[i];

  if (softness <= 0.01) {
    pos[i] = vec4<f32>(rp.xyz, 0.0);
    outMetrics[i] = vec4<f32>(0.0, 0.0, 0.0, softness);
    return;
  }

  let start = nbrData[i];
  let end = nbrData[i + 1u];
  let deg = end - start;
  let base = params.nbrBaseOffset;

  var p = ps.xyz;
  if (deg > 0u) {
    var avgDisp = vec3<f32>(0.0, 0.0, 0.0);
    var nbrCompSum = 0.0;
    for (var k: u32 = start; k < end; k = k + 1u) {
      let j = nbrData[base + k];
      avgDisp += (posScratch[j].xyz - restData[j * 2u].xyz);
      nbrCompSum += vel[j].w;
    }
    let invDeg = 1.0 / f32(deg);
    let selfDisp = p - rp.xyz;
    let shearBlend = 0.16 * softness;
    p = rp.xyz + mix(selfDisp, avgDisp * invDeg, shearBlend);

    let selfComp = vel[i].w;
    if (params.bulgeStrength > 0.0 && nbrCompSum > 1e-4 && selfComp < 0.002) {
      let bulgeOut = min(nbrCompSum * invDeg * params.bulgeStrength * 0.58 * softness, thickness * 0.35);
      p += rn.xyz * bulgeOut;
    }
  }

  let dn = dot(p - rp.xyz, rn.xyz);
  let comp = max(0.0, -dn);
  let bulgeVal = max(0.0, dn);

  pos[i] = vec4<f32>(p, ps.w);
  outMetrics[i] = vec4<f32>(comp, bulgeVal, ps.w, softness);
}
`;class jl{vertCount;adapterName;device;integratePipeline;couplePipeline;bindGroup;uniformBuf;restDataBuf;posBuf;velBuf;posScratchBuf;metricsBuf;ropeContactBuf;nbrDataBuf;readPosBuf;readMetricsBuf;uniformData=new ArrayBuffer(144);uniformU32=new Uint32Array(this.uniformData);uniformF32=new Float32Array(this.uniformData);restDataPacked;posInitPacked;ropePacked=new Float32Array(jc*4);readbackPending=!1;destroyed=!1;failed=!1;failReason="";pendingImpulse=null;latestPosVec4=null;latestMetricsVec4=null;hasFreshData=!1;get isHealthy(){return!this.destroyed&&!this.failed}get errorReason(){return this.failReason}constructor(t,e,n,s,r){this.device=t,this.adapterName=e,this.vertCount=n.restPositions.length/3;const o=this.vertCount*4*4;this.restDataPacked=new Float32Array(this.vertCount*8),this.posInitPacked=new Float32Array(this.vertCount*4),this.packRest(n,s,r);for(let f=0;f<this.vertCount;f++)this.posInitPacked[f*4]=s[f*3],this.posInitPacked[f*4+1]=s[f*3+1],this.posInitPacked[f*4+2]=s[f*3+2],this.posInitPacked[f*4+3]=0;const a=new Uint32Array(n.neighborOffsets.length+n.neighbors.length);a.set(n.neighborOffsets,0),a.set(n.neighbors,n.neighborOffsets.length),this.uniformBuf=t.createBuffer({size:144,usage:cT|Ri}),this.restDataBuf=t.createBuffer({size:o*2,usage:qs|Ri}),this.posBuf=t.createBuffer({size:o,usage:qs|fp|Ri}),this.velBuf=t.createBuffer({size:o,usage:qs|Ri}),this.posScratchBuf=t.createBuffer({size:o,usage:qs|Ri}),this.metricsBuf=t.createBuffer({size:o,usage:qs|fp|Ri}),this.ropeContactBuf=t.createBuffer({size:jc*4*4,usage:qs|Ri}),this.nbrDataBuf=t.createBuffer({size:Math.max(4,a.byteLength),usage:qs|Ri}),this.readPosBuf=t.createBuffer({size:o,usage:dp|Ri}),this.readMetricsBuf=t.createBuffer({size:o,usage:dp|Ri}),t.queue.writeBuffer(this.restDataBuf,0,this.restDataPacked),t.queue.writeBuffer(this.posBuf,0,this.posInitPacked),t.queue.writeBuffer(this.posScratchBuf,0,this.posInitPacked),t.queue.writeBuffer(this.velBuf,0,new Float32Array(this.vertCount*4)),t.queue.writeBuffer(this.nbrDataBuf,0,a);const l=t.createShaderModule({code:hT}),c=t,h=c.createBindGroupLayout({entries:[{binding:0,visibility:4,buffer:{type:"uniform"}},{binding:1,visibility:4,buffer:{type:"read-only-storage"}},{binding:2,visibility:4,buffer:{type:"storage"}},{binding:3,visibility:4,buffer:{type:"storage"}},{binding:4,visibility:4,buffer:{type:"storage"}},{binding:5,visibility:4,buffer:{type:"storage"}},{binding:6,visibility:4,buffer:{type:"read-only-storage"}},{binding:7,visibility:4,buffer:{type:"read-only-storage"}}]}),u=c.createPipelineLayout({bindGroupLayouts:[h]});this.integratePipeline=t.createComputePipeline({layout:u,compute:{module:l,entryPoint:"pass_integrate"}}),this.couplePipeline=t.createComputePipeline({layout:u,compute:{module:l,entryPoint:"pass_couple"}}),this.bindGroup=t.createBindGroup({layout:h,entries:[{binding:0,resource:{buffer:this.uniformBuf}},{binding:1,resource:{buffer:this.restDataBuf}},{binding:2,resource:{buffer:this.posBuf}},{binding:3,resource:{buffer:this.velBuf}},{binding:4,resource:{buffer:this.posScratchBuf}},{binding:5,resource:{buffer:this.metricsBuf}},{binding:6,resource:{buffer:this.ropeContactBuf}},{binding:7,resource:{buffer:this.nbrDataBuf}}]}),t.addEventListener?.("uncapturederror",f=>{this.failed=!0,this.failReason=f?.error?.message??"WebGPU uncapturederror",console.error("[SoftTissueGpuAccelerator] WebGPU error, falling back to CPU:",this.failReason)})}static async create(t,e,n){const s=typeof navigator<"u"?navigator:null;if(!s?.gpu)return null;try{const r=await s.gpu.requestAdapter({powerPreference:"high-performance"});if(!r)return null;const o=await r.requestDevice(),a=r.info,l=a?.description||a?.device||a?.vendor||"WebGPU GPU";return new jl(o,l,t,e,n)}catch{return null}}packRest(t,e,n){const s=this.vertCount;for(let r=0;r<s;r++){const o=r*3,a=r*8;this.restDataPacked[a]=e[o],this.restDataPacked[a+1]=e[o+1],this.restDataPacked[a+2]=e[o+2],this.restDataPacked[a+3]=t.thickness[r],this.restDataPacked[a+4]=n[o],this.restDataPacked[a+5]=n[o+1],this.restDataPacked[a+6]=n[o+2],this.restDataPacked[a+7]=t.softness[r]}}syncRestSurface(t,e,n){this.destroyed||(this.packRest(t,e,n),this.device.queue.writeBuffer(this.restDataBuf,0,this.restDataPacked))}reset(t){if(!this.destroyed){for(let e=0;e<this.vertCount;e++){const n=e*3,s=e*4;this.posInitPacked[s]=t[n],this.posInitPacked[s+1]=t[n+1],this.posInitPacked[s+2]=t[n+2],this.posInitPacked[s+3]=0}this.device.queue.writeBuffer(this.posBuf,0,this.posInitPacked),this.device.queue.writeBuffer(this.posScratchBuf,0,this.posInitPacked),this.device.queue.writeBuffer(this.velBuf,0,new Float32Array(this.vertCount*4)),this.pendingImpulse=null}}queueImpulse(t,e,n){this.pendingImpulse=[t,e,n]}dispatchStep(t,e,n,s=[]){if(this.destroyed)return;let r=0,o=1/0,a=1/0,l=1/0,c=-1/0,h=-1/0,u=-1/0,d=.012;for(const S of s){const v=S.contactDepths(),M=S.positions(),w=S.radius*2.2;w>d&&(d=w);for(let _=0;_<v.length&&r<jc;_++){const b=v[_];if(b<=1e-5)continue;const T=M[_*3],E=M[_*3+1],A=M[_*3+2],P=r*4;this.ropePacked[P]=T,this.ropePacked[P+1]=E,this.ropePacked[P+2]=A,this.ropePacked[P+3]=b,T<o&&(o=T),E<a&&(a=E),A<l&&(l=A),T>c&&(c=T),E>h&&(h=E),A>u&&(u=A),r++}}r>0&&(o-=d,a-=d,l-=d,c+=d,h+=d,u+=d,this.device.queue.writeBuffer(this.ropeContactBuf,0,this.ropePacked.subarray(0,r*4))),this.uniformU32[0]=this.vertCount,this.uniformU32[1]=Math.max(1,e.substeps),this.uniformU32[2]=n.mode,this.uniformU32[3]=this.pendingImpulse?1:0,this.uniformU32[4]=r,this.uniformU32[5]=this.vertCount+1,this.uniformU32[6]=0,this.uniformU32[7]=0,this.uniformF32[8]=t,this.uniformF32[9]=e.stiffness,this.uniformF32[10]=e.damping,this.uniformF32[11]=e.gravityScale,this.uniformF32[12]=e.bulgeStrength,this.uniformF32[13]=e.creepRate,this.uniformF32[14]=e.creepRecoverySec,this.uniformF32[15]=n.radius,this.uniformF32[16]=n.anchorX,this.uniformF32[17]=n.anchorY,this.uniformF32[18]=n.anchorZ,this.uniformF32[19]=n.strength,this.uniformF32[20]=n.targetX,this.uniformF32[21]=n.targetY,this.uniformF32[22]=n.targetZ,this.uniformF32[23]=d,this.pendingImpulse?(this.uniformF32[24]=this.pendingImpulse[0],this.uniformF32[25]=this.pendingImpulse[1],this.uniformF32[26]=this.pendingImpulse[2],this.uniformF32[27]=0,this.pendingImpulse=null):(this.uniformF32[24]=0,this.uniformF32[25]=0,this.uniformF32[26]=0,this.uniformF32[27]=0),this.uniformF32[28]=r>0?o:0,this.uniformF32[29]=r>0?a:0,this.uniformF32[30]=r>0?l:0,this.uniformF32[31]=0,this.uniformF32[32]=r>0?c:0,this.uniformF32[33]=r>0?h:0,this.uniformF32[34]=r>0?u:0,this.uniformF32[35]=0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformData);const f=Math.ceil(this.vertCount/64),p=this.device.createCommandEncoder(),x=p.beginComputePass();x.setPipeline(this.integratePipeline),x.setBindGroup(0,this.bindGroup),x.dispatchWorkgroups(f),x.end();const g=p.beginComputePass();g.setPipeline(this.couplePipeline),g.setBindGroup(0,this.bindGroup),g.dispatchWorkgroups(f),g.end();const m=!this.readbackPending,y=this.vertCount*4*4;m&&(p.copyBufferToBuffer(this.posBuf,0,this.readPosBuf,0,y),p.copyBufferToBuffer(this.metricsBuf,0,this.readMetricsBuf,0,y)),this.device.queue.submit([p.finish()]),m&&(this.readbackPending=!0,Promise.all([this.readPosBuf.mapAsync(pp),this.readMetricsBuf.mapAsync(pp)]).then(()=>{if(this.destroyed)return;const S=new Float32Array(this.readPosBuf.getMappedRange()),v=new Float32Array(this.readMetricsBuf.getMappedRange());this.latestPosVec4||(this.latestPosVec4=new Float32Array(S.length)),this.latestMetricsVec4||(this.latestMetricsVec4=new Float32Array(v.length)),this.latestPosVec4.set(S),this.latestMetricsVec4.set(v),this.readPosBuf.unmap(),this.readMetricsBuf.unmap(),this.hasFreshData=!0,this.readbackPending=!1}).catch(S=>{this.failed=!0,this.failReason=S instanceof Error?S.message:String(S),console.error("[SoftTissueGpuAccelerator] Readback failed, falling back to CPU:",this.failReason),this.readbackPending=!1}))}consumeLatest(t,e,n,s){if(!this.hasFreshData||!this.latestPosVec4||!this.latestMetricsVec4)return!1;this.hasFreshData=!1;const r=this.latestPosVec4,o=this.latestMetricsVec4,a=this.vertCount,l=r[1],c=r[Math.floor(a/2)*4+1];if(!Number.isFinite(l)||!Number.isFinite(c)||Math.abs(l)<1e-4&&Math.abs(c)<1e-4)return!1;for(let h=0;h<a;h++){const u=h*3,d=h*4;t[u]=r[d],t[u+1]=r[d+1],t[u+2]=r[d+2],e[h]=o[d],n[h]=o[d+1],s[h]=o[d+2]}return!0}dispose(){this.destroyed=!0,this.uniformBuf.destroy(),this.restDataBuf.destroy(),this.posBuf.destroy(),this.velBuf.destroy(),this.posScratchBuf.destroy(),this.metricsBuf.destroy(),this.ropeContactBuf.destroy(),this.nbrDataBuf.destroy(),this.readPosBuf.destroy(),this.readMetricsBuf.destroy(),this.device.destroy()}}function uT(i,t,e,n){for(const s of Object.keys(t)){const r=i[s]??0,o=t[s]-r,a=e*(n?.[s]??1);i[s]=Math.abs(o)<=a?t[s]:r+Math.sign(o)*a}}function dT(){const i=new Set,t=new Map,e=new Map,n=.0015,s=.05;return{scales(r){const o={};for(const a of Object.keys(r))o[a]=i.has(a)?s:1;return o},observe(r,o,a){for(const l of Object.keys(a)){const c=a[l],h=t.get(l);(h===void 0||Math.abs(c-h)>1e-4)&&(i.delete(l),e.set(l,0),t.set(l,c));const u=(o[l]??0)-(r[l]??0),d=c-(r[l]??0);if(Math.abs(u)>n&&(Math.abs(d)<1e-9||Math.sign(u)===-Math.sign(d)))i.add(l),e.set(l,0);else if(i.has(l))if(Math.abs(u)<=n){const p=(e.get(l)??0)+1;e.set(l,p),p>=3&&i.delete(l)}else e.set(l,0)}}}}const mp=new D,gp=new D,fT=new D;function Ol(i,t,e){return Qo(i,mp,gp),e.copy(mp).lerp(gp,t)}function kl(i,t){const e=i.find(n=>n.name===t);if(!e)throw new Error(`unknown body part "${t}"`);return e}function og(i,t){const e=Ol(kl(i,t.partA),t.atA,fT),n=Ol(kl(i,t.partB),t.atB,new D);return e.distanceTo(n)}function pT(i,t){return og(i,t)-t.maxDistance}function Zs(i,t,e,n,s,r,o=1){const a={id:t,partA:e,atA:n,partB:s,atB:r,maxDistance:0};return a.maxDistance=og(i,a)*o,a}const Zi={id:"double-column-wrists",partA:"forearmL",atA:.85,partB:"forearmR",atB:.85},ji={id:"double-column-ankles",partA:"shinL",atA:.85,partB:"shinR",atB:.85};function mT(i,t=1){return[Zi,ji,{id:"hogtie-connector-l",partA:"forearmL",atA:.85,partB:"shinL",atB:.9},{id:"hogtie-connector-r",partA:"forearmR",atA:.85,partB:"shinR",atB:.9}].map(n=>Zs(i,n.id,n.partA,n.atA,n.partB,n.atB,t))}function gT(i,t=1){return[Zi,{id:"tk-chest-l",partA:"forearmL",atA:.5,partB:"torso",atB:.8},{id:"tk-chest-r",partA:"forearmR",atA:.5,partB:"torso",atB:.8}].map(n=>Zs(i,n.id,n.partA,n.atA,n.partB,n.atB,t))}function _T(i,t=1){return[ji,{id:"ebi-connector-l",partA:"shinL",atA:.9,partB:"torso",atB:.75},{id:"ebi-connector-r",partA:"shinR",atA:.9,partB:"torso",atB:.75}].map(n=>Zs(i,n.id,n.partA,n.atA,n.partB,n.atB,t))}function xT(i){return{id:`futomomo-${i}`,partA:`shin${i}`,atA:.9,partB:`thigh${i}`,atB:.1}}const _p=new D,xp=new D,yp=new D,vp=new D,yT=new D,vT=new D,Mp=new D,Sp=new D,Qc=[0,0];function Sl(i,t){const e=[],n=i.parts;if(t.ties)for(const s of t.ties)Ol(kl(n,s.partA),s.atA,Mp),Ol(kl(n,s.partB),s.atB,Sp),e.push({key:`tie:${s.id}`,value:Mp.distanceTo(Sp)-s.maxDistance});if(t.selfCollision!==!1){const s=t.selfCollision??{},r=s.radiusScale??.92,o=s.touchAllowance??.02,a=s.collideAllowance??.006;for(let l=0;l<n.length;l++)for(let c=l+1;c<n.length;c++){const h=n[l],u=n[c],d=tg(h.name,u.name);if(d==="ignore")continue;Qo(h,_p,xp),Qo(u,yp,vp);const f=Math.sqrt(eg(_p,xp,yp,vp,yT,vT,Qc)),p=De(h,Qc[0])*r,x=De(u,Qc[1])*r,g=d==="touch"?o:a;e.push({key:`sc:${h.name}|${u.name}`,value:p+x-f-g})}}return e}function MT(i,t={}){let e={value:0,key:null};for(const n of Sl(i,t))n.value>e.value&&(e={value:n.value,key:n.key});return e}function bp(i,t,e={}){const n=e.iterations??10,s=e.gain??.8,r=e.tolerance??.0015,o=e.fdStep??.01,a=e.maxStepPerKey??.1,l=Object.keys(t),c=()=>{i.setPose(t),i.updatePartsOnly()};c();let h=Sl(i,e),u=Math.max(0,...h.map(x=>x.value)),d=null,f=Number.POSITIVE_INFINITY,p=0;for(;u>r&&p<n;){p++;const x=h.filter(m=>m.value>r);if(x.length===0)break;if(!d||u>.7*f){d=new Map;for(const m of l){const y=t[m];t[m]=y+o,c();const S=Sl(i,e);t[m]=y;for(const v of x){const M=S.find(_=>_.key===v.key);if(!M)continue;let w=d.get(v.key);w||(w=new Float64Array(l.length),d.set(v.key,w)),w[l.indexOf(m)]=(M.value-v.value)/o}}c()}f=u;const g=new Float64Array(l.length);for(const m of x){const y=d.get(m.key);if(!y)continue;let S=0;for(let M=0;M<l.length;M++)S+=y[M]*y[M];if(S<1e-9)continue;const v=-s*m.value/(S+1e-6);for(let M=0;M<l.length;M++)g[M]+=y[M]*v}for(let m=0;m<l.length;m++){const y=Fe.clamp(g[m],-a,a);t[l[m]]+=y;const S=e.limits?.[l[m]];S&&(t[l[m]]=Fe.clamp(t[l[m]],S.min,S.max))}c(),h=Sl(i,e),u=Math.max(0,...h.map(m=>m.value))}return{maxViolation:u,iterationsUsed:p,converged:u<=r}}const ST=[{id:"light",maxPa:1960},{id:"comfort",maxPa:3920},{id:"above-comfort",maxPa:5880},{id:"discomfort",maxPa:9800},{id:"high",maxPa:Number.POSITIVE_INFINITY}];function wp(i){for(const t of ST)if(i<=t.maxPa)return t.id;return"high"}const Tp={ok:0,note:1,warn:2};function bT(i){const t=[],e=(s,r,o={})=>t.push({code:s,severity:r,values:o});if(i.ropes.length===0)return e("no-ropes","note"),{findings:t,overall:"note"};for(const s of i.ropes){const r=wp(s.peakPressurePa);e("pressure",r==="light"||r==="comfort"?"ok":r==="above-comfort"?"note":"warn",{peakKpa:Math.round(s.peakPressurePa/100)/10,band:r}),s.knot?s.knot.state==="locked"?e("knot-locked","ok",{kind:s.knot.kind,latched:s.knot.latchedLocking,locking:s.knot.lockingPairs}):s.knot.state==="friction-held"?e("knot-friction","note",{kind:s.knot.kind,maxSlipMm:s.knot.maxSlipMm}):e("knot-slipping","warn",{kind:s.knot.kind,maxSlipMm:s.knot.maxSlipMm}):e("knot-none","note");const a=s.maxDepthMm<=4.5?"ok":s.maxDepthMm<=8?"note":"warn";e("penetration",a,{maxMm:Math.round(s.maxDepthMm*10)/10})}if(i.pressureZone&&i.pressureZone.peakPa>0){const s=wp(i.pressureZone.peakPa);e("pressure-zone",s==="light"||s==="comfort"?"ok":s==="above-comfort"?"note":"warn",{part:i.pressureZone.part,peakKpa:Math.round(i.pressureZone.peakPa/100)/10,doseKpaS:Math.round(i.pressureZone.dosePaS/100)/10})}if(i.ties.length>0){const s=i.ties.reduce((o,a)=>a.violationMm>o.violationMm?a:o),r=s.violationMm<=2?"ok":s.violationMm<=10?"note":"warn";e("tie",r,{id:s.id,worstMm:Math.round(s.violationMm*10)/10,count:i.ties.length})}if(i.selfCollision){const s=i.selfCollision.depthMm<=4?"ok":"warn";e("self-collision",s,{a:i.selfCollision.a,b:i.selfCollision.b,depthMm:Math.round(i.selfCollision.depthMm*10)/10})}const n=t.reduce((s,r)=>Tp[r.severity]>Tp[s]?r.severity:s,"ok");return{findings:t,overall:n}}const zo=16,ws=24,Lr=zo*ws,wT=zo,TT=ws;class ET{grids=new Map;record(t,e,n,s,r){if(!(s>0)||!(r>0))return;let o=this.grids.get(t);o||(o={peak:new Float32Array(Lr),dose:new Float32Array(Lr)},this.grids.set(t,o));const a=Math.min(zo-1,Math.max(0,Math.floor(e*zo))),l=(n/(Math.PI*2)%1+1)%1,c=Math.floor(l*ws)%ws,h=a*ws+c;s>o.peak[h]&&(o.peak[h]=s),o.dose[h]+=s*r}zoneAt(t,e,n){const s=Math.floor(e/ws),r=e%ws;return{part:t,t:(s+.5)/zo,thetaDeg:(r+.5)/ws*360,peakPa:n.peak[e],dosePaS:n.dose[e]}}worst(){let t=null;for(const[e,n]of this.grids)for(let s=0;s<Lr;s++)n.peak[s]>0&&(t===null||n.peak[s]>t.peakPa)&&(t=this.zoneAt(e,s,n));return t}topZones(t=5){const e=[];for(const[n,s]of this.grids)for(let r=0;r<Lr;r++)s.peak[r]>0&&e.push(this.zoneAt(n,r,s));return e.sort((n,s)=>s.peakPa-n.peakPa||s.dosePaS-n.dosePaS),e.slice(0,t)}partPeak(t){const e=this.grids.get(t);if(!e)return 0;let n=0;for(let s=0;s<Lr;s++)e.peak[s]>n&&(n=e.peak[s]);return n}reset(){this.grids.clear()}gridFor(t){return this.grids.get(t)??null}maxDose(){let t=0;for(const e of this.grids.values())for(let n=0;n<Lr;n++)e.dose[n]>t&&(t=e.dose[n]);return t}}const AT=9800,RT=.0045,No=wT,fi=TT;function PT(i){const t=Math.min(1,Math.max(0,i));if(t<.5){const n=t*2;return[.2*(1-n)+.3*n,.5*(1-n)+.95*n,1*(1-n)+.25*n]}const e=(t-.5)*2;return[.3*(1-e)+1*e,.95*(1-e)+.2*e,.25*(1-e)+.1*e]}function CT(i,t,e,n){const s=t==="peak"?AT:Math.max(1,e);for(let r=0;r<No*fi;r++){const o=i?t==="peak"?i.peak[r]:i.dose[r]:0,a=r*4;if(!(o>0)){n[a]=0,n[a+1]=0,n[a+2]=0,n[a+3]=0;continue}const l=Math.min(1,o/s),[c,h,u]=PT(l);n[a]=c,n[a+1]=h,n[a+2]=u,n[a+3]=.25+.65*l}}class LT{object=new ii;material=new Gn({vertexColors:!0,transparent:!0,depthWrite:!1});overlays=new Map;constructor(){this.object.frustumCulled=!1,this.object.visible=!1}syncParts(t){const e=new Set(t.map(n=>n.name));for(const[n,s]of this.overlays)e.has(n)||(this.object.remove(s.mesh),s.mesh.geometry.dispose(),this.overlays.delete(n));for(const n of t){const s=this.overlays.get(n.name);if(s&&s.part===n)continue;s&&(this.object.remove(s.mesh),s.mesh.geometry.dispose(),this.overlays.delete(n.name));const r=No*fi,o=new Float32Array(r*3),a=new Float32Array(r*4);for(let u=0;u<No;u++){const d=(u+.5)/No,f=De(n,d)+RT;for(let p=0;p<fi;p++){const x=(p+.5)/fi*Math.PI*2,g=(u*fi+p)*3;o[g]=f*Math.cos(x),o[g+1]=d*n.length,o[g+2]=f*Math.sin(x)}}const l=[];for(let u=0;u<No-1;u++)for(let d=0;d<fi;d++){const f=(d+1)%fi,p=u*fi+d,x=u*fi+f,g=(u+1)*fi+d,m=(u+1)*fi+f;l.push(p,g,m,p,m,x)}const c=new ze;c.setAttribute("position",new he(o,3)),c.setAttribute("color",new he(a,4).setUsage(ri)),c.setIndex(l);const h=new Ue(c,this.material);h.matrixAutoUpdate=!1,h.frustumCulled=!1,h.renderOrder=5,this.object.add(h),this.overlays.set(n.name,{part:n,mesh:h,colors:a})}}update(t,e){const n=t.maxDose();for(const s of this.overlays.values()){CT(t.gridFor(s.part.name),e,n,s.colors);const r=s.mesh.geometry.getAttribute("color");r.needsUpdate=!0}}updateMatrices(){for(const t of this.overlays.values())t.mesh.matrix.copy(t.part.matrix),t.mesh.matrixWorldNeedsUpdate=!0}setVisible(t){this.object.visible=t}dispose(){for(const t of this.overlays.values())t.mesh.geometry.dispose();this.overlays.clear(),this.material.dispose()}}function IT(i,t,e={}){const n=e.stepDeg??2,s=e.maxDeg??90,r=e.tolerance??.002,o=n*Math.PI/180,a=Math.max(1,Math.round(s/n)),l={...t},c={},h=(u,d)=>{for(let f=1;f<=a;f++){const p={...l,[u]:l[u]+d*o*f};i.setPose(p),i.updatePartsOnly();const x=MT(i,e);if(x.value>r)return{degrees:(f-1)*n,blocker:x.key,capped:!1}}return{degrees:a*n,blocker:null,capped:!0}};for(const u of Object.keys(l))c[u]={plus:h(u,1),minus:h(u,-1)};return i.setPose(l),i.updatePartsOnly(),c}const Ir={shoulderL:-.05,shoulderR:-.05},DT={shoulderL:0,shoulderR:0,shoulderL_fwd:-.65,shoulderR_fwd:-.65,shoulderL_rot:.3,shoulderR_rot:.3,elbowL:2.4,elbowR:2.4},ag={crisscross:{},helix:{},figure8_wrists:{fixedPart:"forearmL",pose:{shoulderL:-.2,shoulderR:-.2,shoulderL_fwd:.5,shoulderR_fwd:.5,shoulderL_rot:.5,shoulderR_rot:.5,elbowL:2,elbowR:2},turns:3,from:.65,to:.92},figure8_thighs:{fixedPart:"thighL",pose:{hipL:-.12,hipR:-.12},turns:3,from:.25,to:.75},figure8_shins:{fixedPart:"shinL",pose:{hipL:-.3,hipR:-.3,kneeL:2.2,kneeR:2.2},turns:3,from:.6,to:.92},torso_harness:{fixedPart:"torso",pose:{...Ir},turns:3,from:.15,to:.85},arms_torso:{fixedPart:"torso",pose:{...Ir},turns:3,from:.2,to:.8},futomomo:{allowedParts:["thighL","thighR"],poseFor:i=>{const t=i.endsWith("R")?"R":"L";return{[`hip${t}`]:-.15,[`knee${t}`]:2.6}},turns:3,from:.45,to:.75},shinju:{fixedPart:"torso",pose:{...Ir},turns:2,from:.15,to:.85},takatekote:{fixedPart:"torso",pose:{...DT},turns:2,from:.45,to:.95},hishi:{fixedPart:"torso",pose:{...Ir},turns:3,from:.1,to:.9},mermaid:{fixedPart:"thighL",pose:{...Ir},turns:4,from:.1,to:.9},ebi:{fixedPart:"torso",pose:{...Ir,hipL:-2.05,hipR:-2.05,kneeL:1.7,kneeR:1.7,spine:.8},turns:2,from:.15,to:.85}};function lg(i,t){return i.poseFor?i.poseFor(t):i.pose??{}}class NT{caches;constructor(t){this.caches=t.map(e=>{const n={part:e,invMatrix:new Gt,prevMatrix:new Gt().copy(e.matrix),m00:1,m01:0,m02:0,m10:0,m11:1,m12:0,m20:0,m21:0,m22:1,i00:1,i01:0,i02:0,i03:0,i10:0,i11:1,i12:0,i13:0,i20:0,i21:0,i22:1,i23:0,p00:1,p01:0,p02:0,p03:0,p10:0,p11:1,p12:0,p13:0,p20:0,p21:0,p22:1,p23:0};return this.syncCache(n,e.matrix),this.syncPrevCache(n,e.matrix),n})}beginStep(){for(const t of this.caches)this.syncCache(t,t.part.matrix)}endStep(){for(const t of this.caches)t.prevMatrix.copy(t.part.matrix),this.syncPrevCache(t,t.prevMatrix)}query(t,e,n,s,r,o){let a=r,l=null,c=0,h=0,u=0,d=0,f=0,p=0;for(let _=0;_<this.caches.length;_++){const b=this.caches[_],T=b.i00*t+b.i01*e+b.i02*n+b.i03,E=b.i10*t+b.i11*e+b.i12*n+b.i13,A=b.i20*t+b.i21*e+b.i22*n+b.i23,P=b.part.length,I=E<0?0:E>P?P:E,C=P>1e-6?I/P:0,R=De(b.part,C),F=T,U=E-I,k=A,z=Math.hypot(F,U,k),H=z-(R+s);if(H<a)if(a=H,l=b,c=T,h=E,u=A,z>1e-8){const G=1/z;d=F*G,f=U*G,p=k*G}else d=1,f=0,p=0}if(l===null)return!1;const x=l,g=x.m00*d+x.m01*f+x.m02*p,m=x.m10*d+x.m11*f+x.m12*p,y=x.m20*d+x.m21*f+x.m22*p,S=Math.hypot(g,m,y)||1;o.distance=a,o.nx=g/S,o.ny=m/S,o.nz=y/S;const v=x.p00*c+x.p01*h+x.p02*u+x.p03,M=x.p10*c+x.p11*h+x.p12*u+x.p13,w=x.p20*c+x.p21*h+x.p22*u+x.p23;return o.vx=t-v,o.vy=e-M,o.vz=n-w,!0}syncCache(t,e){const n=e.elements;t.m00=n[0],t.m01=n[4],t.m02=n[8],t.m10=n[1],t.m11=n[5],t.m12=n[9],t.m20=n[2],t.m21=n[6],t.m22=n[10],t.invMatrix.copy(e).invert();const s=t.invMatrix.elements;t.i00=s[0],t.i01=s[4],t.i02=s[8],t.i03=s[12],t.i10=s[1],t.i11=s[5],t.i12=s[9],t.i13=s[13],t.i20=s[2],t.i21=s[6],t.i22=s[10],t.i23=s[14]}syncPrevCache(t,e){const n=e.elements;t.p00=n[0],t.p01=n[4],t.p02=n[8],t.p03=n[12],t.p10=n[1],t.p11=n[5],t.p12=n[9],t.p13=n[13],t.p20=n[2],t.p21=n[6],t.p22=n[10],t.p23=n[14]}}const Ki=(i,t,e)=>new D(i*Math.cos(e),t,i*Math.sin(e));function cg(i,t,e,n,s,r,o){const a=n,l=r[r.length-1],c=Math.atan2(l.z,l.x),h=l.y,u=(t.to-t.from)*i.length/Math.max(1,t.turns),d=_=>De(i,Fe.clamp(_/i.length,0,1))+a,f=_=>d(_)-t.interference,p=[],x=[],g=_=>(p.push(_),p.length-1);if(e==="lark"){const _=p.length,b=s/Math.max(.01,d(h));let T=c,E=h;const A=Math.floor(Math.PI*2*.92/b);for(let k=0;k<=A;k++)T=c+k*b,E=h+u*.3*(k/A),g(Ki(f(E),E,T));const P=_+Math.floor(A/2);let I=-1;const C=6;for(let k=1;k<=C;k++){const z=k/C;T+=b*.8;const H=E-u*.22*z,G=f(H)+(d(H)+.2*a-f(H))*Math.sin(z*Math.PI/2),q=g(Ki(G,H,T));k===Math.floor(C/2)&&(I=q),E=H}const R=7;let F=-1;for(let k=1;k<=R;k++){const z=k/R;T+=b*.8;const H=E+u*.1*z,G=d(H)+.2*a+(f(H)+.3*a-d(H)-.2*a)*z,q=g(Ki(G,H,T));k===Math.floor(R/2)&&(F=q),E=H}const U=p[_+1].clone();x.push({coreLocal:I,otherPos:U,otherIsBase:!1,phi:Math.PI,locking:!0}),x.push({coreLocal:I+2,otherPos:l.clone(),otherIsBase:!0,phi:Math.PI/2,locking:!0}),x.push({coreLocal:F,otherPos:p[P].clone(),otherIsBase:!1,phi:Math.PI/2,locking:!1})}else{const _=e==="hitch2"?2:1;let b=c,T=h;for(let E=0;E<_;E++){const A=b+.18,P=h-u+(A-c)*(u/(Math.PI*2)),I=f(P),C=2*a*.92,R=3,F=E===0?l.clone():p[p.length-1].clone();for(let G=1;G<=R;G++){const q=G/R,lt=b+(A-b)*q,W=Fe.lerp(Math.hypot(F.x,F.z),I,q),Q=Fe.lerp(F.y,P+C,q);g(Ki(W,Q,lt))}const U=.55;let k=-1,z=-1;for(let G=U;G<Math.PI*2-1e-6;G+=U){const q=I+C*Math.sin(G),lt=P+C*Math.cos(G),W=g(Ki(q,lt,A));Math.abs(G-Math.PI*1.5)<U/2+.01&&(k=W),Math.abs(G-Math.PI)<U/2+.01&&(z=W)}g(Ki(I,P+C,A));const H=Ki(I,P,A);k>=0&&x.push({coreLocal:k,otherPos:H,otherIsBase:!0,phi:Math.PI,locking:!0}),z>=0&&x.push({coreLocal:z,otherPos:H,otherIsBase:!0,phi:Math.PI/2,locking:!0}),b=A+.37,T=P+C}for(let E=1;E<=4;E++)b+=.06,T+=s*.8,g(Ki(f(T)+.4*a,T,b))}const m=p.map(_=>{const b=Math.hypot(_.x,_.z),T=d(_.y),E=T+(b-T)*1.2+a*.3,A=Math.atan2(_.z,_.x);return Ki(E,h+(_.y-h)*1.06,A)}),y=r.length,S=[...r,...p],v=(_,b,T)=>{let E=-1,A=1/0;for(let P=b;P<=T;P++){const I=S[P].distanceToSquared(_);I<A&&(A=I,E=P)}return E},M=[];for(const _ of x){const b=y+_.coreLocal,T=_.otherIsBase?v(_.otherPos,Math.max(0,y-90),y-1):v(_.otherPos,y,y+p.length-1);T>=0&&T!==b&&M.push({a:b,b:T,phi:_.phi,locking:_.locking})}const w=M.filter(_=>_.locking).reduce((_,b)=>_+b.phi,0);return{tight:S,rest:[...o,...m],meta:{kind:e,pairs:M,coreStart:y,coreEnd:y+p.length-1,lockingPhi:w}}}function Ep(i,t,e){if(e<=i[0])return t[0];for(let n=1;n<i.length;n++)if(e<=i[n]){const s=i[n]-i[n-1],r=s>1e-9?(e-i[n-1])/s:0;return t[n-1]+(t[n]-t[n-1])*r}return t[t.length-1]}function Ap(i,t,e,n,s=-t.interference){const r=t.turns*Math.PI*2,o=[],a=Math.round(t.turns),l=x=>x!==void 0&&Math.abs(t.turns-a)<1e-6&&a>=1&&x.length===a,c=l(t.turnPos),h=s<0&&l(t.turnTight),u=[0];for(let x=0;x<a;x++)u.push(x+.5);u.push(t.turns);const d=c?[t.from,...t.turnPos,t.to]:null,f=h?[t.turnTight[0],...t.turnTight,t.turnTight[a-1]]:null;let p=0;for(;p<=r;){const x=p/(Math.PI*2),g=d?Ep(u,d,x):t.from+(t.to-t.from)*(p/r),m=De(i,g)+e,y=f?s*Fe.clamp(Ep(u,f,x),0,3):s,S=m+y;o.push(S*Math.cos(p),g*i.length,S*Math.sin(p)),p+=n/Math.max(.005,m-t.interference)}return new Float32Array(o)}function ul(i,t){const e=new Float32Array(t.length),n=new D;for(let s=0;s<t.length;s+=3)n.set(t[s],t[s+1],t[s+2]).applyMatrix4(i.matrix),e[s]=n.x,e[s+1]=n.y,e[s+2]=n.z;return e}function Yn(i,t,e){if(i.length<2)return new Float32Array(0);const n=new Float64Array(i.length);for(let c=1;c<i.length;c++)n[c]=n[c-1]+i[c].distanceTo(i[c-1]);const s=n[i.length-1],r=e??Math.max(2,Math.round(s/t)),o=new Float32Array((r+1)*3);let a=0;const l=new D;for(let c=0;c<=r;c++){const h=c/r*s;for(;a+1<i.length-1&&n[a+1]<h;)a++;const u=n[a+1]-n[a],d=u>1e-9?(h-n[a])/u:0;l.lerpVectors(i[a],i[a+1],d),o[c*3]=l.x,o[c*3+1]=l.y,o[c*3+2]=l.z}return o}function FT(i,t,e,n,s){const r=Math.max(1,t.turns),o=r*Math.PI*2,a=[],l=[],c=t.crossFlip?-1:1,h=(f,p)=>{const x=Math.max(24,Math.round(r*.28/n));for(let g=0;g<=x;g++){if(!f&&g===0)continue;const m=g/x,y=f?t.from+(t.to-t.from)*m:t.to+(t.from-t.to)*m,S=c*(f?m*o:o*(1+m)),v=De(i,y)+e+p,M=v+s,w=Math.max(.005,v-t.interference),_=y*i.length,b=Math.cos(S),T=Math.sin(S);a.push(new D(M*b,_,M*T).applyMatrix4(i.matrix)),l.push(new D(w*b,_,w*T).applyMatrix4(i.matrix))}};h(!0,0),h(!1,e*.4);const u=Yn(a,n),d=u.length/3-1;return{restingWorld:u,tightWorld:Yn(l,n,d),startPart:i,endPart:i,parts:[i]}}function th(i,t,e,n,s,r){const o=Math.max(1,e.turns),a=e.from,l=e.to;new D(0,a*i.length,0).applyMatrix4(i.matrix),new D(0,a*t.length,0).applyMatrix4(t.matrix);const c=new D().setFromMatrixColumn(i.matrix,1).normalize(),h=new D().setFromMatrixColumn(t.matrix,1).normalize(),u=c.clone().add(h).normalize();u.lengthSq()<1e-6&&u.copy(c);const d=[],f=[],x=o*48;for(let y=0;y<=x;y++){const S=y/x,v=S*o%1,M=a+(l-a)*S,w=new D(0,M*i.length,0).applyMatrix4(i.matrix),_=new D(0,M*t.length,0).applyMatrix4(t.matrix),b=_.clone().sub(w),T=b.length();T>1e-6?b.divideScalar(T):b.set(1,0,0);const E=new D().crossVectors(b,u).normalize(),A=De(i,M)+n,P=De(t,M)+n,I=Math.max(.005,A-e.interference),C=Math.max(.005,P-e.interference),R=new D,F=new D;if(v<.35){const U=Math.PI*.5+v/.35*Math.PI,k=Math.cos(U),z=Math.sin(U);R.copy(w).addScaledVector(b,(A+r)*k).addScaledVector(E,(A+r)*z),F.copy(w).addScaledVector(b,I*k).addScaledVector(E,I*z)}else if(v<.5){const U=(v-.35)/.15,k=w.clone().addScaledVector(E,-(A+r)),z=_.clone().addScaledVector(E,P+r);R.lerpVectors(k,z,U);const H=w.clone().addScaledVector(E,-I),G=_.clone().addScaledVector(E,C);F.lerpVectors(H,G,U)}else if(v<.85){const U=Math.PI*.5-(v-.5)/.35*Math.PI,k=Math.cos(U),z=Math.sin(U);R.copy(_).addScaledVector(b,(P+r)*k).addScaledVector(E,(P+r)*z),F.copy(_).addScaledVector(b,C*k).addScaledVector(E,C*z)}else{const U=(v-.85)/.15,k=_.clone().addScaledVector(E,-(P+r)),z=w.clone().addScaledVector(E,A+r);R.lerpVectors(k,z,U);const H=_.clone().addScaledVector(E,-C),G=w.clone().addScaledVector(E,I);F.lerpVectors(H,G,U)}d.push(R),f.push(F)}const g=Yn(d,s),m=g.length/3-1;return{restingWorld:g,tightWorld:Yn(f,s,m),startPart:i,endPart:t,parts:[i,t]}}function UT(i,t,e,n,s){const r=Math.max(2,t.turns),o=[],a=[],l=(u,d)=>{const f=Math.max(48,Math.round(r*.7/n));for(let p=0;p<=f;p++){if(!u&&p===0)continue;const x=p/f,g=u?t.from+(t.to-t.from)*x:t.to+(t.from-t.to)*x,m=(u?x:1+x)*r*Math.PI*2,y=De(i,g)+e+d,S=y*1.32,v=y*.92,M=g*i.length,w=Math.cos(m),_=Math.sin(m);o.push(new D((S+s)*w,M,(v+s)*_).applyMatrix4(i.matrix)),a.push(new D(Math.max(.01,S-t.interference)*w,M,Math.max(.01,v-t.interference)*_).applyMatrix4(i.matrix))}};l(!0,0),l(!1,e*.4);const c=Yn(o,n),h=c.length/3-1;return{restingWorld:c,tightWorld:Yn(a,n,h),startPart:i,endPart:i,parts:[i]}}function BT(i,t,e,n,s,r,o){const a=Math.max(2,n.turns),l=[],c=[],h=i.matrix.clone().invert(),u=new D(0,t.length*.5,0).applyMatrix4(t.matrix).applyMatrix4(h),d=new D(0,e.length*.5,0).applyMatrix4(e.matrix).applyMatrix4(h),f=Math.max(.16,.5*Math.abs(u.x-d.x)+t.radiusA+s),p=.5*(u.z+d.z)*.4,x=(y,S)=>{const v=Math.max(64,Math.round(a*.95/r));for(let M=0;M<=v;M++){if(!y&&M===0)continue;const w=M/v,_=y?n.from+(n.to-n.from)*w:n.to+(n.from-n.to)*w,b=(y?w:1+w)*a*Math.PI*2,T=f+S,E=De(i,_)*.95+s+S,A=_*i.length,P=Math.cos(b),I=Math.sin(b);l.push(new D((T+o)*P,A,p+(E+o)*I).applyMatrix4(i.matrix)),c.push(new D(Math.max(.02,T-n.interference)*P,A,p+Math.max(.02,E-n.interference)*I).applyMatrix4(i.matrix))}};x(!0,0),x(!1,s*.4);const g=Yn(l,r),m=g.length/3-1;return{restingWorld:g,tightWorld:Yn(c,r,m),startPart:i,endPart:i,parts:[i,t,e]}}function ru(i,t,e,n,s,r,o,a,l,c){const h=i.matrix.clone().invert(),u=new D(0,0,0).applyMatrix4(t.matrix).applyMatrix4(h),d=new D(0,t.length,0).applyMatrix4(t.matrix).applyMatrix4(h),f=Math.max(.25,s)*Math.PI*2,p=[],x=[],g=Math.max(32,Math.round(Math.max(.25,s)*.5/o));for(let m=0;m<=g;m++){const y=m/g,S=e+(n-e)*y,v=y*f,M=S*i.length,w=Fe.clamp((M-u.y)/(d.y-u.y||1e-6),0,1),_=u.x+(d.x-u.x)*w,b=u.z+(d.z-u.z)*w,T=Math.hypot(_,b),E=T>1e-6?_/T:1,A=T>1e-6?b/T:0,P=_/2,I=b/2,C=Math.max(De(i,S),De(t,w)),R=v/(Math.PI*2)%1,F=k=>{const z=Math.max(.01,k),H=2*T+2*Math.PI*z;let G=R*H,q=0,lt=0;if(G<T)q=-T/2+G,lt=z;else if(G<T+Math.PI*z){const W=Math.PI/2-(G-T)/z;q=T/2+z*Math.cos(W),lt=z*Math.sin(W)}else if(G<2*T+Math.PI*z)G-=T+Math.PI*z,q=T/2-G,lt=-z;else{G-=2*T+Math.PI*z;const W=-Math.PI/2-G/z;q=-T/2+z*Math.cos(W),lt=z*Math.sin(W)}return new D(P+E*q-A*lt,M,I+A*q+E*lt).applyMatrix4(i.matrix)},U=C+r+c;p.push(F(U+a)),x.push(F(U-l))}return{resting:p,tight:x}}function Ku(i,t,e,n,s,r){const o=Yn(i,e),a=o.length/3-1;return{restingWorld:o,tightWorld:Yn(t,e,a),startPart:n,endPart:s,parts:r}}function OT(i,t,e,n,s,r){const o=ru(i,t,e.from,e.to,e.turns,n,s,r,e.interference,0);return Ku(o.resting,o.tight,s,i,i,[i,t])}function kT(i,t,e,n,s){const r=u=>i.find(d=>d.name===u),o=Math.max(1,t.turns),a=ru(r("thighL"),r("thighR"),.12,.92,o/2,e,n,s,t.interference,0),l=ru(r("shinL"),r("shinR"),.08,.92,o/2,e,n,s,t.interference,e*.4),c=[...a.resting,...l.resting.slice(1)],h=[...a.tight,...l.tight.slice(1)];return Ku(c,h,n,r("thighL"),r("shinL"),[r("thighL"),r("thighR"),r("shinL"),r("shinR")])}function eh(i,t,e,n,s,r=1,o=.6,a=.4){const l=Math.max(1,t.turns),c=t.to-t.from,h=[t.from+c*o,t.to],u=[t.from,t.from+c*a],d=[],f=[],p=(S,v)=>{const M=De(i,S)+e+v;return{rx:M*1.32,rz:M*.92}},x=(S,v)=>{const M=Math.max(32,Math.round(l*.7/n));for(let w=0;w<=M;w++){if(w===0&&d.length>0)continue;const _=w/M,b=S[1]+(S[0]-S[1])*_,T=r*Math.PI/2+_*l*Math.PI*2,{rx:E,rz:A}=p(b,v),P=b*i.length,I=Math.cos(T),C=Math.sin(T);d.push(new D((E+s)*I,P,(A+s)*C).applyMatrix4(i.matrix)),f.push(new D(Math.max(.01,E-t.interference)*I,P,Math.max(.01,A-t.interference)*C).applyMatrix4(i.matrix))}},g=(S,v,M)=>{const w=Math.max(6,Math.round(Math.abs(v-S)*i.length/n));for(let _=1;_<=w;_++){const b=S+(v-S)*(_/w),{rz:T}=p(b,M),E=b*i.length;d.push(new D(0,E,r*(T+s)).applyMatrix4(i.matrix)),f.push(new D(0,E,r*Math.max(.01,T-t.interference)).applyMatrix4(i.matrix))}};x(h,0),g(h[0],u[1],e*.4),x(u,e*.4),g(u[0],h[0],e*.8);const m=Yn(d,n),y=m.length/3-1;return{restingWorld:m,tightWorld:Yn(f,n,y),startPart:i,endPart:i,parts:[i]}}function zT(i,t,e,n,s){const r=Math.max(1,t.turns),o=r*Math.PI*2,a=[],l=[],c=t.crossFlip?-1:1,h=(u,d)=>{const f=Math.max(48,Math.round(r*.7/n));for(let p=0;p<=f;p++){if(!u&&p===0)continue;const x=p/f,g=u?t.from+(t.to-t.from)*x:t.to+(t.from-t.to)*x,m=c*(u?x*o:o*(1-x)),y=De(i,g)+e+d,S=y*1.32,v=y*.92,M=g*i.length,w=Math.cos(m),_=Math.sin(m);a.push(new D((S+s)*w,M,(v+s)*_).applyMatrix4(i.matrix)),l.push(new D(Math.max(.01,S-t.interference)*w,M,Math.max(.01,v-t.interference)*_).applyMatrix4(i.matrix))}};return h(!0,0),h(!1,e*.4),Ku(a,l,n,i,i,[i])}function hg(i,t,e,n,s=2e-4){const r=h=>{const u=i.find(d=>d.name===h);if(!u)throw new Error(`unknown body part "${h}"`);return u},o=t.pattern??"helix";if(o==="figure8_wrists")return th(r("forearmL"),r("forearmR"),t,e,n,s);if(o==="figure8_thighs")return th(r("thighL"),r("thighR"),t,e,n,s);if(o==="figure8_shins")return th(r("shinL"),r("shinR"),t,e,n,s);if(o==="futomomo"){const h=r(t.part),u=t.part.endsWith("R")?"R":"L";return OT(h,r(`shin${u}`),t,e,n,s)}if(o==="shinju")return eh(r("torso"),t,e,n,s);if(o==="takatekote")return eh(r("torso"),t,e,n,s,-1,.5,.42);if(o==="ebi")return eh(r("torso"),t,e,n,s);if(o==="hishi")return zT(r("torso"),t,e,n,s);if(o==="mermaid")return kT(i,t,e,n,s);if(o==="torso_harness")return UT(r("torso"),t,e,n,s);if(o==="arms_torso")return BT(r("torso"),r("upperArmL"),r("upperArmR"),t,e,n,s);const a=r(t.part);if(o==="crisscross")return FT(a,t,e,n,s);const l=Ap(a,t,e,n,s),c=Ap(a,t,e,n,-t.interference);if(t.knot&&t.knot!=="none"){const h=f=>{const p=[];for(let x=0;x<f.length;x+=3)p.push(new D(f[x],f[x+1],f[x+2]));return p},u=f=>{const p=new Float32Array(f.length*3);return f.forEach((x,g)=>{p[g*3]=x.x,p[g*3+1]=x.y,p[g*3+2]=x.z}),p},d=cg(a,t,t.knot,e,n,h(c),h(l));return{restingWorld:ul(a,u(d.rest)),tightWorld:ul(a,u(d.tight)),startPart:a,endPart:a,parts:[a],knot:d.meta}}return{restingWorld:ul(a,l),tightWorld:ul(a,c),startPart:a,endPart:a,parts:[a]}}const Rn={radius:.005,segmentLength:.01,friction:.5,stretchCompliance:1e-6,bendCompliance:.005,skinCompliance:0,maxIndent:.004,tightness:.92,cinchDuration:.6,particleMass:.002,substeps:10,iterations:4,damping:.92,gravity:-9.81,pinEnds:!0,bindCompliance:2e-6,bindDeadzone:.003},Rp=2e-4;class ug{radius;particleCount;collider;options;pos;prevPos;vel;forces;invMass;restLen;bendRestLen;baseRestLen;baseBendRestLen;lambdaStretch;lambdaBend;depths;tensions;sortOrder;cActive;cPx;cPy;cPz;cNx;cNy;cNz;cVx;cVy;cVz;cSoft;cMaxInd;aActive;aPx;aPy;aPz;lambdaStep;lambdaPrev;lambdaSub;contactForce;pressures;edgePress;cinchElapsed=0;targetTightness;currentTightness=1;pinned=[];bindParts;bPart;bLocal;bTarget;hasBind=!1;knotMeta;kA;kB;kLock;kLatched;kAnchor;kStick;kLambda;kSlip;knotSlipEvents=0;kPart=null;kLocal;kGuide;kGuideActive=!1;guideElapsed=0;knotSettle=0;hit={distance:0,nx:0,ny:0,nz:0,vx:0,vy:0,vz:0};constructor(t,e,n,s=Rn){this.collider=Array.isArray(t)?new NT(t):t;const r=Array.isArray(e)?e:Array.isArray(t)?t:[e];this.radius=s.radius,this.options={radius:s.radius,segmentLength:s.segmentLength,friction:s.friction,stretchCompliance:s.stretchCompliance??Rn.stretchCompliance,bendCompliance:s.bendCompliance??Rn.bendCompliance,skinCompliance:s.skinCompliance??Rn.skinCompliance,maxIndent:s.maxIndent??Rn.maxIndent,tightness:s.tightness??Rn.tightness,cinchDuration:s.cinchDuration??Rn.cinchDuration,particleMass:s.particleMass,substeps:s.substeps??Rn.substeps,iterations:s.iterations??Rn.iterations,damping:s.damping??Rn.damping,gravity:s.gravity??Rn.gravity,pinEnds:s.pinEnds??Rn.pinEnds,bindAnchors:s.bindAnchors??!1,bindCompliance:s.bindCompliance??Rn.bindCompliance,bindDeadzone:s.bindDeadzone??Rn.bindDeadzone,knotFriction:s.knotFriction??(s.friction??Rn.friction)*1.25,preGenerated:s.preGenerated};const o=s.preGenerated??hg(r,n,s.radius,s.segmentLength,Rp),a=o.restingWorld.length/3;this.particleCount=a,this.pos=new Float32Array(a*3),this.prevPos=new Float32Array(a*3),this.vel=new Float32Array(a*3),this.forces=new Float32Array(a*3),this.invMass=new Float32Array(a),this.restLen=new Float32Array(Math.max(0,a-1)),this.bendRestLen=new Float32Array(Math.max(0,a-2)),this.baseRestLen=new Float32Array(Math.max(0,a-1)),this.baseBendRestLen=new Float32Array(Math.max(0,a-2)),this.lambdaStretch=new Float32Array(Math.max(0,a-1)),this.lambdaBend=new Float32Array(Math.max(0,a-2)),this.depths=new Float32Array(a),this.tensions=new Float32Array(Math.max(0,a-1)),this.sortOrder=new Int32Array(a);for(let p=0;p<a;p++)this.sortOrder[p]=p;this.cActive=new Uint8Array(a),this.cPx=new Float32Array(a),this.cPy=new Float32Array(a),this.cPz=new Float32Array(a),this.cNx=new Float32Array(a),this.cNy=new Float32Array(a),this.cNz=new Float32Array(a),this.cVx=new Float32Array(a),this.cVy=new Float32Array(a),this.cVz=new Float32Array(a),this.cSoft=new Float32Array(a),this.cMaxInd=new Float32Array(a),this.aActive=new Uint8Array(a),this.aPx=new Float32Array(a),this.aPy=new Float32Array(a),this.aPz=new Float32Array(a),this.lambdaStep=new Float32Array(a),this.lambdaPrev=new Float32Array(a),this.lambdaSub=new Float32Array(a),this.contactForce=new Float32Array(a),this.pressures=new Float32Array(a),this.edgePress=new Float32Array(Math.max(0,a-1)),this.bindParts=o.parts.length>0?o.parts:r,this.bPart=new Int32Array(a).fill(-1),this.bLocal=new Float32Array(a*3),this.bTarget=new Float32Array(a*3),this.knotMeta=o.knot;const l=o.knot?.pairs.length??0;this.kA=new Int32Array(l),this.kB=new Int32Array(l),this.kLock=new Uint8Array(l),this.kLatched=new Uint8Array(l),this.kAnchor=new Float32Array(l*3),this.kStick=new Int32Array(l),this.kLambda=new Float32Array(l),this.kSlip=new Float32Array(l),this.kLocal=new Float32Array(a*3),this.kGuide=new Float32Array(a*3),o.knot&&o.knot.pairs.forEach((p,x)=>{this.kA[x]=p.a,this.kB[x]=p.b,this.kLock[x]=p.locking?1:0}),this.targetTightness=this.options.tightness;const c=1/this.options.particleMass;this.invMass.fill(c),this.options.pinEnds&&(a>0&&(this.invMass[0]=0),a>1&&(this.invMass[a-1]=0)),this.collider.beginStep();const h={distance:0,nx:0,ny:0,nz:0,vx:0,vy:0,vz:0},u=new Float32Array(a*3);for(let p=0;p<a;p++){let x=o.restingWorld[p*3],g=o.restingWorld[p*3+1],m=o.restingWorld[p*3+2];if(s.preGenerated||o.knot&&p>=o.knot.coreStart&&p<=o.knot.coreEnd){u[p*3]=o.tightWorld[p*3],u[p*3+1]=o.tightWorld[p*3+1],u[p*3+2]=o.tightWorld[p*3+2],this.pos[p*3]=x,this.pos[p*3+1]=g,this.pos[p*3+2]=m,this.prevPos[p*3]=x,this.prevPos[p*3+1]=g,this.prevPos[p*3+2]=m;continue}const S=n.pattern==="helix"||n.pattern==="crisscross"||n.pattern==="torso_harness"?.06:.015;if(this.collider.query(x,g,m,s.radius,S,h)){const v=Rp-h.distance;x+=h.nx*v,g+=h.ny*v,m+=h.nz*v;const M=-n.interference-h.distance;u[p*3]=x+h.nx*(M-v),u[p*3+1]=g+h.ny*(M-v),u[p*3+2]=m+h.nz*(M-v)}else u[p*3]=o.tightWorld[p*3],u[p*3+1]=o.tightWorld[p*3+1],u[p*3+2]=o.tightWorld[p*3+2];this.pos[p*3]=x,this.pos[p*3+1]=g,this.pos[p*3+2]=m,this.prevPos[p*3]=x,this.prevPos[p*3+1]=g,this.prevPos[p*3+2]=m}for(let p=0;p+1<a;p++){const x=Math.hypot(u[(p+1)*3]-u[p*3],u[(p+1)*3+1]-u[p*3+1],u[(p+1)*3+2]-u[p*3+2]);this.baseRestLen[p]=x,this.restLen[p]=x}for(let p=0;p+2<a;p++){const x=Math.hypot(u[(p+2)*3]-u[p*3],u[(p+2)*3+1]-u[p*3+1],u[(p+2)*3+2]-u[p*3+2]);this.baseBendRestLen[p]=x,this.bendRestLen[p]=x}const d=o.startPart.matrix.clone().invert(),f=o.endPart.matrix.clone().invert();if(this.options.pinEnds&&a>0){const p=new D(this.pos[0],this.pos[1],this.pos[2]);this.pinned.push({index:0,part:o.startPart,local:p.clone().applyMatrix4(d),prevWorld:p.clone(),targetWorld:p.clone()})}if(this.options.pinEnds&&a>1){const p=(a-1)*3,x=new D(this.pos[p],this.pos[p+1],this.pos[p+2]);this.pinned.push({index:a-1,part:o.endPart,local:x.clone().applyMatrix4(f),prevWorld:x.clone(),targetWorld:x.clone()})}if(this.options.bindAnchors){const p=new D,x=new Gt;for(let g=0;g<a;g++){p.set(u[g*3],u[g*3+1],u[g*3+2]);let m=.02,y=-1,S=0;for(let M=0;M<this.bindParts.length;M++){const w=this.bindParts[M],_=w.matrix.elements;let b=_[4],T=_[5],E=_[6];const A=Math.hypot(b,T,E)||1;b/=A,T/=A,E/=A;const P=p.x-_[12],I=p.y-_[13],C=p.z-_[14];let R=(P*b+I*T+C*E)/w.length;R=Math.max(0,Math.min(1,R));const F=_[12]+b*R*w.length,U=_[13]+T*R*w.length,k=_[14]+E*R*w.length,H=Math.hypot(p.x-F,p.y-U,p.z-k)-De(w,R),G=Math.abs(H);G<m&&(m=G,y=M,S=H)}const v=o.knot&&g>=o.knot.coreStart&&g<=o.knot.coreEnd;if(y>=0&&!(v&&S<-.5*this.options.radius)){x.copy(this.bindParts[y].matrix).invert();const M=p.clone().applyMatrix4(x);this.bPart[g]=y,this.bLocal[g*3]=M.x,this.bLocal[g*3+1]=M.y,this.bLocal[g*3+2]=M.z,this.hasBind=!0}}}if(o.knot){this.kPart=o.endPart;const p=new Gt().copy(o.endPart.matrix).invert(),x=new D;for(let g=o.knot.coreStart;g<=o.knot.coreEnd;g++)x.set(u[g*3],u[g*3+1],u[g*3+2]).applyMatrix4(p),this.kLocal[g*3]=x.x,this.kLocal[g*3+1]=x.y,this.kLocal[g*3+2]=x.z}}step(t=1/60){const e=this.particleCount;if(e===0)return;const{substeps:n,iterations:s,gravity:r,stretchCompliance:o,bendCompliance:a,skinCompliance:l,maxIndent:c,cinchDuration:h,friction:u,damping:d,radius:f,bindCompliance:p,bindDeadzone:x}=this.options;if(h>0&&this.cinchElapsed<h){this.cinchElapsed=Math.min(h,this.cinchElapsed+t);const _=this.cinchElapsed/h,b=_*_*(3-2*_),T=1+(this.targetTightness-1)*b;this.applyTightnessScale(T)}else this.currentTightness!==this.targetTightness&&this.applyTightnessScale(this.targetTightness);this.lambdaStep.fill(0),this.knotSlipEvents=0;const g=t/n,m=g*g,y=o/m,S=a/m,v=Math.pow(d,1/n),M=f*2,w=M*M;this.collider.beginStep();for(const _ of this.pinned){const b=_.index*3;_.prevWorld.set(this.pos[b],this.pos[b+1],this.pos[b+2]),_.targetWorld.copy(_.local).applyMatrix4(_.part.matrix)}if(this.kGuideActive=!1,this.kPart&&this.knotMeta){const _=Math.max(this.options.cinchDuration,.3),b=this.guideElapsed<_;this.guideElapsed=Math.min(_,this.guideElapsed+t),this.kGuideActive=this.guideElapsed<_,b&&!this.kGuideActive&&(this.knotSettle=20)}if(this.knotSettle>0&&this.knotSettle--,this.kGuideActive&&this.kPart&&this.knotMeta){const _=new D;for(let b=this.knotMeta.coreStart;b<=this.knotMeta.coreEnd;b++)_.set(this.kLocal[b*3],this.kLocal[b*3+1],this.kLocal[b*3+2]).applyMatrix4(this.kPart.matrix),this.kGuide[b*3]=_.x,this.kGuide[b*3+1]=_.y,this.kGuide[b*3+2]=_.z}if(this.hasBind)for(let _=0;_<e;_++){const b=this.bPart[_];if(b<0)continue;const T=this.bindParts[b].matrix.elements,E=this.bLocal[_*3],A=this.bLocal[_*3+1],P=this.bLocal[_*3+2];this.bTarget[_*3]=T[0]*E+T[4]*A+T[8]*P+T[12],this.bTarget[_*3+1]=T[1]*E+T[5]*A+T[9]*P+T[13],this.bTarget[_*3+2]=T[2]*E+T[6]*A+T[10]*P+T[14]}for(let _=0;_<n;_++){const b=(_+1)/n;if(this.knotSettle>0&&this.knotMeta&&this.hasBind)for(let R=this.knotMeta.coreStart;R<=this.knotMeta.coreEnd;R++){const F=R*3;this.kGuide[F]=this.pos[F],this.kGuide[F+1]=this.pos[F+1],this.kGuide[F+2]=this.pos[F+2]}for(const R of this.pinned){const F=R.index*3;this.prevPos[F]=this.pos[F],this.prevPos[F+1]=this.pos[F+1],this.prevPos[F+2]=this.pos[F+2],this.pos[F]=R.prevWorld.x+(R.targetWorld.x-R.prevWorld.x)*b,this.pos[F+1]=R.prevWorld.y+(R.targetWorld.y-R.prevWorld.y)*b,this.pos[F+2]=R.prevWorld.z+(R.targetWorld.z-R.prevWorld.z)*b}for(let R=0;R<e;R++){if(this.invMass[R]===0)continue;const F=R*3;this.prevPos[F]=this.pos[F],this.prevPos[F+1]=this.pos[F+1],this.prevPos[F+2]=this.pos[F+2],this.vel[F+1]+=r*g;const U=this.invMass[R];this.vel[F]+=this.forces[F]*U*g,this.vel[F+1]+=this.forces[F+1]*U*g,this.vel[F+2]+=this.forces[F+2]*U*g,this.pos[F]+=this.vel[F]*g,this.pos[F+1]+=this.vel[F+1]*g,this.pos[F+2]+=this.vel[F+2]*g}this.lambdaStretch.fill(0),this.lambdaBend.fill(0),this.lambdaSub.fill(0);const T=e-1,E=e-2;for(let R=0;R<s;R++){const F=(_+R&1)===0;for(let U=0;U<T;U++){const k=F?U:T-1-U;this.solveDistance(k,k+1,this.restLen[k],y,this.lambdaStretch,k)}for(let U=0;U<E;U++){const k=F?U:E-1-U;this.solveDistance(k,k+2,this.bendRestLen[k],S,this.lambdaBend,k)}}const A=u*.8,P=this.sortOrder;for(let R=1;R<e;R++){const F=P[R],U=this.pos[F*3];let k=R-1;for(;k>=0&&this.pos[P[k]*3]>U;)P[k+1]=P[k],k--;P[k+1]=F}for(let R=0;R<e;R++){const F=P[R],U=F*3,k=this.invMass[F],z=this.pos[U];for(let H=R+1;H<e;H++){const G=P[H],q=G*3,lt=this.pos[q]-z;if(lt>=M)break;if(Math.abs(F-G)<3)continue;const W=this.invMass[G],Q=k+W;if(Q===0)continue;const ut=this.pos[q+1]-this.pos[U+1],Et=this.pos[q+2]-this.pos[U+2],ft=lt*lt+ut*ut+Et*Et;if(ft>=w||ft<1e-12)continue;const ct=Math.sqrt(ft),Ft=M-ct,Rt=1/ct,$t=lt*Rt,Qt=ut*Rt,Wt=Et*Rt,ne=Ft/Q;if(k>0&&(this.pos[U]-=$t*ne*k,this.pos[U+1]-=Qt*ne*k,this.pos[U+2]-=Wt*ne*k),W>0&&(this.pos[q]+=$t*ne*W,this.pos[q+1]+=Qt*ne*W,this.pos[q+2]+=Wt*ne*W),A>0){const tt=this.pos[q]-this.prevPos[q]-(this.pos[U]-this.prevPos[U]),ot=this.pos[q+1]-this.prevPos[q+1]-(this.pos[U+1]-this.prevPos[U+1]),dt=this.pos[q+2]-this.prevPos[q+2]-(this.pos[U+2]-this.prevPos[U+2]),Mt=tt*$t+ot*Qt+dt*Wt,yt=tt-Mt*$t,$=ot-Mt*Qt,pt=dt-Mt*Wt,gt=Math.hypot(yt,$,pt);if(gt>1e-9){const O=A*Ft,Pt=(gt<=O?1:O/gt)/Q;k>0&&(this.pos[U]+=yt*Pt*k,this.pos[U+1]+=$*Pt*k,this.pos[U+2]+=pt*Pt*k),W>0&&(this.pos[q]-=yt*Pt*W,this.pos[q+1]-=$*Pt*W,this.pos[q+2]-=pt*Pt*W)}}}}const I=_===0||_===Math.floor(n/2);if(I)for(let R=0;R+1<e;R++){const F=this.invMass[R],U=this.invMass[R+1],k=F+U;if(k===0)continue;const z=R*3,H=(R+1)*3,G=.5*(this.pos[z]+this.pos[H]),q=.5*(this.pos[z+1]+this.pos[H+1]),lt=.5*(this.pos[z+2]+this.pos[H+2]);if(!this.collider.query(G,q,lt,f,0,this.hit))continue;const W=-this.hit.distance,Q=this.hit.maxIndent??c,ut=l*(this.hit.softness??1),Et=Math.max(0,W-Q),ft=.5*k,ct=ut>0?W/(1+ut/(ft*m)):W,Ft=Math.max(Et,ct);this.lambdaStep[R]+=Ft/k,this.lambdaStep[R+1]+=Ft/k,this.lambdaSub[R]+=Ft/k,this.lambdaSub[R+1]+=Ft/k;const Rt=F/k,$t=U/k;F>0&&(this.pos[z]+=this.hit.nx*Ft*Rt,this.pos[z+1]+=this.hit.ny*Ft*Rt,this.pos[z+2]+=this.hit.nz*Ft*Rt),U>0&&(this.pos[H]+=this.hit.nx*Ft*$t,this.pos[H+1]+=this.hit.ny*Ft*$t,this.pos[H+2]+=this.hit.nz*Ft*$t)}this.depths.fill(0);for(let R=0;R<e;R++){const F=this.invMass[R];if(F===0)continue;const U=R*3,k=this.pos[U],z=this.pos[U+1],H=this.pos[U+2];let G,q,lt,W,Q,ut,Et,ft,ct;if(I)if(this.collider.query(k,z,H,f,.008,this.hit)){if(this.cActive[R]=1,this.cPx[R]=k-this.hit.nx*this.hit.distance,this.cPy[R]=z-this.hit.ny*this.hit.distance,this.cPz[R]=H-this.hit.nz*this.hit.distance,this.cNx[R]=this.hit.nx,this.cNy[R]=this.hit.ny,this.cNz[R]=this.hit.nz,this.cVx[R]=this.hit.vx,this.cVy[R]=this.hit.vy,this.cVz[R]=this.hit.vz,this.cSoft[R]=this.hit.softness??1,this.cMaxInd[R]=this.hit.maxIndent??c,!this.aActive[R])this.aActive[R]=1,this.aPx[R]=this.cPx[R],this.aPy[R]=this.cPy[R],this.aPz[R]=this.cPz[R];else{_===0&&(this.aPx[R]+=this.hit.vx,this.aPy[R]+=this.hit.vy,this.aPz[R]+=this.hit.vz);const yt=(this.aPx[R]-this.cPx[R])*this.hit.nx+(this.aPy[R]-this.cPy[R])*this.hit.ny+(this.aPz[R]-this.cPz[R])*this.hit.nz;this.aPx[R]-=this.hit.nx*yt,this.aPy[R]-=this.hit.ny*yt,this.aPz[R]-=this.hit.nz*yt}if(this.hasBind&&this.hit.distance<-2*f&&this.ejectDeep(R,k,z,H)){this.cActive[R]=0,this.aActive[R]=0;continue}G=this.hit.distance,q=this.hit.nx,lt=this.hit.ny,W=this.hit.nz,Q=this.hit.vx,ut=this.hit.vy,Et=this.hit.vz,ft=this.cSoft[R],ct=this.cMaxInd[R]}else{this.cActive[R]=0,this.aActive[R]=0;continue}else{if(!this.cActive[R])continue;q=this.cNx[R],lt=this.cNy[R],W=this.cNz[R],G=(k-this.cPx[R])*q+(z-this.cPy[R])*lt+(H-this.cPz[R])*W,Q=this.cVx[R],ut=this.cVy[R],Et=this.cVz[R],ft=this.cSoft[R],ct=this.cMaxInd[R]}if(G>=0)continue;const Ft=-G,Rt=l*ft,$t=Math.max(0,Ft-ct),Qt=Rt>0?Ft/(1+Rt/(F*m)):Ft,Wt=Math.max($t,Qt);this.lambdaStep[R]+=Wt/F,this.lambdaSub[R]+=Wt/F;const ne=k+q*Wt,tt=z+lt*Wt,ot=H+W*Wt,dt=Math.max(0,Ft-Wt);this.depths[R]=dt;const Mt=Rt>0?dt*F*m/Rt:0;if(this.aActive[R]){const yt=ne-this.aPx[R],$=tt-this.aPy[R],pt=ot-this.aPz[R],gt=yt*q+$*lt+pt*W,O=yt-gt*q,Lt=$-gt*lt,Pt=pt-gt*W,kt=Math.hypot(O,Lt,Pt),ht=u*(this.lambdaSub[R]+this.lambdaPrev[R]/n)*F;if(kt>1e-9&&ht>0&&kt<=ht)this.pos[U]=ne-O,this.pos[U+1]=tt-Lt,this.pos[U+2]=ot-Pt;else if(ht>0){const Zt=Q/n,wt=ut/n,Ct=Et/n,B=ne-this.prevPos[U]-Zt,L=tt-this.prevPos[U+1]-wt,Y=ot-this.prevPos[U+2]-Ct,mt=B*q+L*lt+Y*W,at=B-mt*q,xt=L-mt*lt,vt=Y-mt*W,et=Math.hypot(at,xt,vt);let rt=ne,St=tt,V=ot;if(et>1e-9){const nt=Math.min(1,ht/et);rt-=at*nt,St-=xt*nt,V-=vt*nt}this.pos[U]=rt,this.pos[U+1]=St,this.pos[U+2]=V;const it=(rt-this.cPx[R])*q+(St-this.cPy[R])*lt+(V-this.cPz[R])*W;this.aPx[R]=rt-q*it,this.aPy[R]=St-lt*it,this.aPz[R]=V-W*it}else this.pos[U]=ne,this.pos[U+1]=tt,this.pos[U+2]=ot}else{const yt=Math.max(Wt,Mt),$=Q/n,pt=ut/n,gt=Et/n,O=ne-this.prevPos[U]-$,Lt=tt-this.prevPos[U+1]-pt,Pt=ot-this.prevPos[U+2]-gt,kt=O*q+Lt*lt+Pt*W,ht=O-kt*q,Zt=Lt-kt*lt,wt=Pt-kt*W,Ct=Math.hypot(ht,Zt,wt),B=u*yt;if(Ct>1e-9&&B>0){const L=Ct<=B?1:B/Ct;this.pos[U]=ne-ht*L,this.pos[U+1]=tt-Zt*L,this.pos[U+2]=ot-wt*L}else this.pos[U]=ne,this.pos[U+1]=tt,this.pos[U+2]=ot}}if(this.hasBind){const R=p/m;for(let F=0;F<e;F++){if(this.bPart[F]<0)continue;const U=this.invMass[F];if(U===0)continue;const k=F*3,z=this.pos[k]-this.bTarget[k],H=this.pos[k+1]-this.bTarget[k+1],G=this.pos[k+2]-this.bTarget[k+2],q=Math.hypot(z,H,G);if(q<=x)continue;const lt=(q-x)/q*(U/(U+R));this.pos[k]-=z*lt,this.pos[k+1]-=H*lt,this.pos[k+2]-=G*lt}}if(this.kGuideActive&&this.knotMeta){const R=1e-6/m;for(let F=this.knotMeta.coreStart;F<=this.knotMeta.coreEnd;F++){const U=this.invMass[F];if(U===0)continue;const k=F*3,z=U/(U+R);this.pos[k]-=(this.pos[k]-this.kGuide[k])*z,this.pos[k+1]-=(this.pos[k+1]-this.kGuide[k+1])*z,this.pos[k+2]-=(this.pos[k+2]-this.kGuide[k+2])*z}}if(this.knotMeta&&this.solveKnotPairs(),this.knotSettle>0&&this.knotMeta&&this.hasBind)for(let F=this.knotMeta.coreStart;F<=this.knotMeta.coreEnd;F++){if(this.invMass[F]===0)continue;const U=F*3,k=this.pos[U]-this.kGuide[U],z=this.pos[U+1]-this.kGuide[U+1],H=this.pos[U+2]-this.kGuide[U+2],G=Math.hypot(k,z,H);if(G>3e-4){const q=3e-4/G;this.pos[U]=this.kGuide[U]+k*q,this.pos[U+1]=this.kGuide[U+1]+z*q,this.pos[U+2]=this.kGuide[U+2]+H*q}}const C=1/g;for(let R=0;R<e;R++){if(this.invMass[R]===0)continue;const F=R*3;this.vel[F]=(this.pos[F]-this.prevPos[F])*C*v,this.vel[F+1]=(this.pos[F+1]-this.prevPos[F+1])*C*v,this.vel[F+2]=(this.pos[F+2]-this.prevPos[F+2])*C*v}}for(let _=0;_+1<e;_++){const b=_*3,T=(_+1)*3,E=Math.hypot(this.pos[T]-this.pos[b],this.pos[T+1]-this.pos[b+1],this.pos[T+2]-this.pos[b+2]),A=this.restLen[_];this.tensions[_]=A>1e-9?Math.max(0,(E-A)/A):0}this.lambdaPrev.set(this.lambdaStep);{const _=n/(t*t),b=2*this.options.radius,T=this.particleCount;for(let E=0;E<T;E++){const A=this.lambdaPrev[E]*_;this.contactForce[E]=A;const P=E>0?this.restLen[E-1]:0,I=E<T-1?this.restLen[E]:0,R=(P>0&&I>0?.5*(P+I):P+I)*b;this.pressures[E]=R>1e-12?A/R:0}for(let E=0;E+1<T;E++)this.edgePress[E]=.5*(this.pressures[E]+this.pressures[E+1])}this.collider.endStep()}ejectDeep(t,e,n,s){let r=0,o=0,a=0,l=0,c=!1;for(const u of this.bindParts){const d=u.matrix.elements;let f=d[4],p=d[5],x=d[6];const g=Math.hypot(f,p,x)||1;f/=g,p/=g,x/=g;const m=e-d[12],y=n-d[13],S=s-d[14];let v=(m*f+y*p+S*x)/u.length;v=Math.max(0,Math.min(1,v));const M=d[12]+f*v*u.length,w=d[13]+p*v*u.length,_=d[14]+x*v*u.length,b=e-M,T=n-w,E=s-_,A=Math.hypot(b,T,E);if(A<1e-6)continue;const P=De(u,v),I=P-A;if(I>r){r=I;const C=(P+this.radius)/A;o=M+b*C,a=w+T*C,l=_+E*C,c=!0}}if(!c)return!1;const h=t*3;return this.pos[h]=o,this.pos[h+1]=a,this.pos[h+2]=l,!0}update(t=1/60){this.step(t)}positions(){return this.pos}invMasses(){return this.invMass}contactDepths(){return this.depths}edgeTensions(){return this.tensions}contactForces(){return this.contactForce}contactPressures(){return this.pressures}pressureSamples(){const t=[],e=new Gt,n=new D;for(let s=0;s<this.particleCount;s++){const r=this.pressures[s];if(!(r>0))continue;const o=this.bPart[s];if(o<0)continue;const a=this.bindParts[o];n.set(this.pos[s*3],this.pos[s*3+1],this.pos[s*3+2]).applyMatrix4(e.copy(a.matrix).invert()),t.push({part:a.name,t:Fe.clamp(n.y/a.length,0,1),theta:Math.atan2(n.z,n.x),pressurePa:r})}return t}edgePressures(){return this.edgePress}peakPressure(){let t=0;for(let e=0;e<this.pressures.length;e++)this.pressures[e]>t&&(t=this.pressures[e]);return t}maxStretch(){let t=0;for(let e=0;e<this.tensions.length;e++)this.tensions[e]>t&&(t=this.tensions[e]);return t}restLength(t){return this.restLen[t]}isPinned(t){return this.invMass[t]===0}solveKnotPairs(){const{pos:t,prevPos:e,invMass:n,radius:s}=this,r=this.knotMeta,o=this.options.knotFriction,a=o*Math.min(6,Math.exp(o*r.lockingPhi)),l=s*2,c=this.kA.length;for(let h=0;h<c;h++){const u=this.kA[h],d=this.kB[h],f=n[u],p=n[d],x=f+p;if(x===0)continue;const g=u*3,m=d*3;let y=t[m]-t[g],S=t[m+1]-t[g+1],v=t[m+2]-t[g+2],M=Math.hypot(y,S,v);if(M<1e-9)continue;let w=0;if(M>l+.02){this.kLatched[h]===1&&(this.kLatched[h]=0,this.knotSlipEvents++),this.kStick[h]=0;continue}if(M!==l){w=M<l?l-M:.002;const q=(M-l)/M*(M<l?.9:.5);if(t[g]+=y*q*(f/x),t[g+1]+=S*q*(f/x),t[g+2]+=v*q*(f/x),t[m]-=y*q*(p/x),t[m+1]-=S*q*(p/x),t[m+2]-=v*q*(p/x),this.kLambda[h]=Math.max(this.kLambda[h]*.95,w),y=t[m]-t[g],S=t[m+1]-t[g+1],v=t[m+2]-t[g+2],M=Math.hypot(y,S,v),M<1e-9)continue}const _=y/M,b=S/M,T=v/M,E=y*_+S*b+v*T,A=y-E*_,P=S-E*b,I=v-E*T;if(this.kLatched[h]===1){const q=A-this.kAnchor[h*3],lt=P-this.kAnchor[h*3+1],W=I-this.kAnchor[h*3+2],Q=Math.hypot(q,lt,W),Et=.002+(this.kLock[h]===1?a:o)*this.kLambda[h];Q<=Et?(t[g]+=q*(f/x),t[g+1]+=lt*(f/x),t[g+2]+=W*(f/x),t[m]-=q*(p/x),t[m+1]-=lt*(p/x),t[m+2]-=W*(p/x)):(this.kLatched[h]=0,this.kStick[h]=0,this.kSlip[h]+=Math.min(.05,Q-Et),this.knotSlipEvents++);continue}const C=t[m]-e[m]-(t[g]-e[g]),R=t[m+1]-e[m+1]-(t[g+1]-e[g+1]),F=t[m+2]-e[m+2]-(t[g+2]-e[g+2]),U=C*_+R*b+F*T,k=C-U*_,z=R-U*b,H=F-U*T,G=Math.hypot(k,z,H);if(G>1e-9&&w>0){const q=o*w,lt=G<=q?1:q/G,W=lt/x;t[g]+=k*W*f,t[g+1]+=z*W*f,t[g+2]+=H*W*f,t[m]-=k*W*p,t[m+1]-=z*W*p,t[m+2]-=H*W*p,lt>=1?(this.kStick[h]++,this.kStick[h]>=24&&(this.kLatched[h]=1,this.kAnchor[h*3]=A,this.kAnchor[h*3+1]=P,this.kAnchor[h*3+2]=I)):(this.kStick[h]=0,this.kSlip[h]+=G-q)}else this.kStick[h]=0}}knotReport(){const t=this.knotMeta;if(!t)return null;let e=0,n=0,s=0;for(let o=0;o<this.kA.length;o++)this.kLock[o]===1&&(e++,this.kLatched[o]===1&&n++),this.kSlip[o]>s&&(s=this.kSlip[o]);const r=this.knotSlipEvents>0?"slipping":e>0&&n===e?"locked":"friction-held";return{kind:t.kind,pairs:this.kA.length,lockingPairs:e,latchedLocking:n,maxSlipMm:Math.round(s*1e4)/10,coreStart:t.coreStart,coreEnd:t.coreEnd,state:r}}setParticleForce(t,e,n,s){const r=t*3;this.forces[r]=e,this.forces[r+1]=n,this.forces[r+2]=s}clearParticleForces(){this.forces.fill(0)}setFriction(t){this.options.friction=t}setSkinCompliance(t){this.options.skinCompliance=t}setTightness(t){this.targetTightness=t,this.cinchElapsed>=this.options.cinchDuration&&this.applyTightnessScale(t)}applyTightnessScale(t){this.currentTightness=t;for(let e=0;e<this.restLen.length;e++)this.restLen[e]=this.baseRestLen[e]*t;for(let e=0;e<this.bendRestLen.length;e++)this.bendRestLen[e]=this.baseBendRestLen[e]*t}dispose(){}solveDistance(t,e,n,s,r,o){const a=this.invMass[t],l=this.invMass[e],c=a+l;if(c===0)return;const h=t*3,u=e*3,d=this.pos[u]-this.pos[h],f=this.pos[u+1]-this.pos[h+1],p=this.pos[u+2]-this.pos[h+2],x=Math.hypot(d,f,p);if(x<1e-9)return;const m=(-(x-n)-s*r[o])/(c+s);r[o]+=m;const y=m/x;a>0&&(this.pos[h]-=d*y*a,this.pos[h+1]-=f*y*a,this.pos[h+2]-=p*y*a),l>0&&(this.pos[u]+=d*y*l,this.pos[u+1]+=f*y*l,this.pos[u+2]+=p*y*l)}}class Ui{constructor(t,e,n,s,r="div"){this.parent=t,this.object=e,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(r),this.domElement.classList.add("lil-controller"),this.domElement.classList.add(s),this.$name=document.createElement("div"),this.$name.classList.add("lil-name"),Ui.nextNameID=Ui.nextNameID||0,this.$name.id=`lil-gui-name-${++Ui.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("lil-widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",o=>o.stopPropagation()),this.domElement.addEventListener("keyup",o=>o.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(t){return this._name=t,this.$name.textContent=t,this}onChange(t){return this._onChange=t,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(t){return this._onFinishChange=t,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(t=!0){return this.disable(!t)}disable(t=!0){return t===this._disabled?this:(this._disabled=t,this.domElement.classList.toggle("lil-disabled",t),this.$disable.toggleAttribute("disabled",t),this)}show(t=!0){return this._hidden=!t,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(t){const e=this.parent.add(this.object,this.property,t);return e.name(this._name),this.destroy(),e}min(t){return this}max(t){return this}step(t){return this}decimals(t){return this}listen(t=!0){return this._listening=t,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const t=this.save();t!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=t}getValue(){return this.object[this.property]}setValue(t){return this.getValue()!==t&&(this.object[this.property]=t,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(t){return this.setValue(t),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class VT extends Ui{constructor(t,e,n){super(t,e,n,"lil-boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function ou(i){let t,e;return(t=i.match(/(#|0x)?([a-f0-9]{6})/i))?e=t[2]:(t=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?e=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(e=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),e?"#"+e:!1}const HT={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:ou,toHexString:ou},ta={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},GT={isPrimitive:!1,match:i=>Array.isArray(i)||ArrayBuffer.isView(i),fromHexString(i,t,e=1){const n=ta.fromHexString(i);t[0]=(n>>16&255)/255*e,t[1]=(n>>8&255)/255*e,t[2]=(n&255)/255*e},toHexString([i,t,e],n=1){n=255/n;const s=i*n<<16^t*n<<8^e*n<<0;return ta.toHexString(s)}},WT={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,t,e=1){const n=ta.fromHexString(i);t.r=(n>>16&255)/255*e,t.g=(n>>8&255)/255*e,t.b=(n&255)/255*e},toHexString({r:i,g:t,b:e},n=1){n=255/n;const s=i*n<<16^t*n<<8^e*n<<0;return ta.toHexString(s)}},XT=[HT,ta,GT,WT];function qT(i){return XT.find(t=>t.match(i))}class $T extends Ui{constructor(t,e,n,s){super(t,e,n,"lil-color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=qT(this.initialValue),this._rgbScale=s,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const r=ou(this.$text.value);r&&this._setValueFromHexString(r)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(t){if(this._format.isPrimitive){const e=this._format.fromHexString(t);this.setValue(e)}else this._format.fromHexString(t,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(t){return this._setValueFromHexString(t),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class nh extends Ui{constructor(t,e,n){super(t,e,n,"lil-function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",s=>{s.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class YT extends Ui{constructor(t,e,n,s,r,o){super(t,e,n,"lil-number"),this._initInput(),this.min(s),this.max(r);const a=o!==void 0;this.step(a?o:this._getImplicitStep(),a),this.updateDisplay()}decimals(t){return this._decimals=t,this.updateDisplay(),this}min(t){return this._min=t,this._onUpdateMinMax(),this}max(t){return this._max=t,this._onUpdateMinMax(),this}step(t,e=!0){return this._step=t,this._stepExplicit=e,this}updateDisplay(){const t=this.getValue();if(this._hasSlider){let e=(t-this._min)/(this._max-this._min);e=Math.max(0,Math.min(e,1)),this.$fill.style.width=e*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?t:t.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const e=()=>{let y=parseFloat(this.$input.value);isNaN(y)||(this._stepExplicit&&(y=this._snap(y)),this.setValue(this._clamp(y)))},n=y=>{const S=parseFloat(this.$input.value);isNaN(S)||(this._snapClampSetValue(S+y),this.$input.value=this.getValue())},s=y=>{y.key==="Enter"&&this.$input.blur(),y.code==="ArrowUp"&&(y.preventDefault(),n(this._step*this._arrowKeyMultiplier(y))),y.code==="ArrowDown"&&(y.preventDefault(),n(this._step*this._arrowKeyMultiplier(y)*-1))},r=y=>{this._inputFocused&&(y.preventDefault(),n(this._step*this._normalizeMouseWheel(y)))};let o=!1,a,l,c,h,u;const d=5,f=y=>{a=y.clientX,l=c=y.clientY,o=!0,h=this.getValue(),u=0,window.addEventListener("mousemove",p),window.addEventListener("mouseup",x)},p=y=>{if(o){const S=y.clientX-a,v=y.clientY-l;Math.abs(v)>d?(y.preventDefault(),this.$input.blur(),o=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(S)>d&&x()}if(!o){const S=y.clientY-c;u-=S*this._step*this._arrowKeyMultiplier(y),h+u>this._max?u=this._max-h:h+u<this._min&&(u=this._min-h),this._snapClampSetValue(h+u)}c=y.clientY},x=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",p),window.removeEventListener("mouseup",x)},g=()=>{this._inputFocused=!0},m=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",e),this.$input.addEventListener("keydown",s),this.$input.addEventListener("wheel",r,{passive:!1}),this.$input.addEventListener("mousedown",f),this.$input.addEventListener("focus",g),this.$input.addEventListener("blur",m)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("lil-slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("lil-fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("lil-has-slider");const t=(m,y,S,v,M)=>(m-y)/(S-y)*(M-v)+v,e=m=>{const y=this.$slider.getBoundingClientRect();let S=t(m,y.left,y.right,this._min,this._max);this._snapClampSetValue(S)},n=m=>{this._setDraggingStyle(!0),e(m.clientX),window.addEventListener("mousemove",s),window.addEventListener("mouseup",r)},s=m=>{e(m.clientX)},r=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",r)};let o=!1,a,l;const c=m=>{m.preventDefault(),this._setDraggingStyle(!0),e(m.touches[0].clientX),o=!1},h=m=>{m.touches.length>1||(this._hasScrollBar?(a=m.touches[0].clientX,l=m.touches[0].clientY,o=!0):c(m),window.addEventListener("touchmove",u,{passive:!1}),window.addEventListener("touchend",d))},u=m=>{if(o){const y=m.touches[0].clientX-a,S=m.touches[0].clientY-l;Math.abs(y)>Math.abs(S)?c(m):(window.removeEventListener("touchmove",u),window.removeEventListener("touchend",d))}else m.preventDefault(),e(m.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",u),window.removeEventListener("touchend",d)},f=this._callOnFinishChange.bind(this),p=400;let x;const g=m=>{if(Math.abs(m.deltaX)<Math.abs(m.deltaY)&&this._hasScrollBar)return;m.preventDefault();const S=this._normalizeMouseWheel(m)*this._step;this._snapClampSetValue(this.getValue()+S),this.$input.value=this.getValue(),clearTimeout(x),x=setTimeout(f,p)};this.$slider.addEventListener("mousedown",n),this.$slider.addEventListener("touchstart",h,{passive:!1}),this.$slider.addEventListener("wheel",g,{passive:!1})}_setDraggingStyle(t,e="horizontal"){this.$slider&&this.$slider.classList.toggle("lil-active",t),document.body.classList.toggle("lil-dragging",t),document.body.classList.toggle(`lil-${e}`,t)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(t){let{deltaX:e,deltaY:n}=t;return Math.floor(t.deltaY)!==t.deltaY&&t.wheelDelta&&(e=0,n=-t.wheelDelta/120,n*=this._stepExplicit?1:10),e+-n}_arrowKeyMultiplier(t){let e=this._stepExplicit?1:10;return t.shiftKey?e*=10:t.altKey&&(e/=10),e}_snap(t){let e=0;return this._hasMin?e=this._min:this._hasMax&&(e=this._max),t-=e,t=Math.round(t/this._step)*this._step,t+=e,t=parseFloat(t.toPrecision(15)),t}_clamp(t){return t<this._min&&(t=this._min),t>this._max&&(t=this._max),t}_snapClampSetValue(t){this.setValue(this._clamp(this._snap(t)))}get _hasScrollBar(){const t=this.parent.root.$children;return t.scrollHeight>t.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class KT extends Ui{constructor(t,e,n,s){super(t,e,n,"lil-option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("lil-focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("lil-focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(s)}options(t){return this._values=Array.isArray(t)?t:Object.values(t),this._names=Array.isArray(t)?t:Object.keys(t),this.$select.replaceChildren(),this._names.forEach(e=>{const n=document.createElement("option");n.textContent=e,this.$select.appendChild(n)}),this.updateDisplay(),this}updateDisplay(){const t=this.getValue(),e=this._values.indexOf(t);return this.$select.selectedIndex=e,this.$display.textContent=e===-1?t:this._names[e],this}}class JT extends Ui{constructor(t,e,n){super(t,e,n,"lil-string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",s=>{s.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var ZT=`.lil-gui {
  font-family: var(--font-family);
  font-size: var(--font-size);
  line-height: 1;
  font-weight: normal;
  font-style: normal;
  text-align: left;
  color: var(--text-color);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  --background-color: #1f1f1f;
  --text-color: #ebebeb;
  --title-background-color: #111111;
  --title-text-color: #ebebeb;
  --widget-color: #424242;
  --hover-color: #4f4f4f;
  --focus-color: #595959;
  --number-color: #2cc9ff;
  --string-color: #a2db3c;
  --font-size: 11px;
  --input-font-size: 11px;
  --font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Menlo, Monaco, Consolas, "Droid Sans Mono", monospace;
  --padding: 4px;
  --spacing: 4px;
  --widget-height: 20px;
  --title-height: calc(var(--widget-height) + var(--spacing) * 1.25);
  --name-width: 45%;
  --slider-knob-width: 2px;
  --slider-input-width: 27%;
  --color-input-width: 27%;
  --slider-input-min-width: 45px;
  --color-input-min-width: 45px;
  --folder-indent: 7px;
  --widget-padding: 0 0 0 3px;
  --widget-border-radius: 2px;
  --checkbox-size: calc(0.75 * var(--widget-height));
  --scrollbar-width: 5px;
}
.lil-gui, .lil-gui * {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
.lil-gui.lil-root {
  width: var(--width, 245px);
  display: flex;
  flex-direction: column;
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-title {
  background: var(--title-background-color);
  color: var(--title-text-color);
}
.lil-gui.lil-root > .lil-children {
  overflow-x: hidden;
  overflow-y: auto;
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar {
  width: var(--scrollbar-width);
  height: var(--scrollbar-width);
  background: var(--background-color);
}
.lil-gui.lil-root > .lil-children::-webkit-scrollbar-thumb {
  border-radius: var(--scrollbar-width);
  background: var(--focus-color);
}
@media (pointer: coarse) {
  .lil-gui.lil-allow-touch-styles, .lil-gui.lil-allow-touch-styles .lil-gui {
    --widget-height: 28px;
    --padding: 6px;
    --spacing: 6px;
    --font-size: 13px;
    --input-font-size: 16px;
    --folder-indent: 10px;
    --scrollbar-width: 7px;
    --slider-input-min-width: 50px;
    --color-input-min-width: 65px;
  }
}
.lil-gui.lil-force-touch-styles, .lil-gui.lil-force-touch-styles .lil-gui {
  --widget-height: 28px;
  --padding: 6px;
  --spacing: 6px;
  --font-size: 13px;
  --input-font-size: 16px;
  --folder-indent: 10px;
  --scrollbar-width: 7px;
  --slider-input-min-width: 50px;
  --color-input-min-width: 65px;
}
.lil-gui.lil-auto-place, .lil-gui.autoPlace {
  max-height: 100%;
  position: fixed;
  top: 0;
  right: 15px;
  z-index: 1001;
}

.lil-controller {
  display: flex;
  align-items: center;
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
}
.lil-controller.lil-disabled {
  opacity: 0.5;
}
.lil-controller.lil-disabled, .lil-controller.lil-disabled * {
  pointer-events: none !important;
}
.lil-controller > .lil-name {
  min-width: var(--name-width);
  flex-shrink: 0;
  white-space: pre;
  padding-right: var(--spacing);
  line-height: var(--widget-height);
}
.lil-controller .lil-widget {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  min-height: var(--widget-height);
}
.lil-controller.lil-string input {
  color: var(--string-color);
}
.lil-controller.lil-boolean {
  cursor: pointer;
}
.lil-controller.lil-color .lil-display {
  width: 100%;
  height: var(--widget-height);
  border-radius: var(--widget-border-radius);
  position: relative;
}
@media (hover: hover) {
  .lil-controller.lil-color .lil-display:hover:before {
    content: " ";
    display: block;
    position: absolute;
    border-radius: var(--widget-border-radius);
    border: 1px solid #fff9;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
  }
}
.lil-controller.lil-color input[type=color] {
  opacity: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.lil-controller.lil-color input[type=text] {
  margin-left: var(--spacing);
  font-family: var(--font-family-mono);
  min-width: var(--color-input-min-width);
  width: var(--color-input-width);
  flex-shrink: 0;
}
.lil-controller.lil-option select {
  opacity: 0;
  position: absolute;
  width: 100%;
  max-width: 100%;
}
.lil-controller.lil-option .lil-display {
  position: relative;
  pointer-events: none;
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  line-height: var(--widget-height);
  max-width: 100%;
  overflow: hidden;
  word-break: break-all;
  padding-left: 0.55em;
  padding-right: 1.75em;
  background: var(--widget-color);
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-display.lil-focus {
    background: var(--focus-color);
  }
}
.lil-controller.lil-option .lil-display.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-option .lil-display:after {
  font-family: "lil-gui";
  content: "↕";
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding-right: 0.375em;
}
.lil-controller.lil-option .lil-widget,
.lil-controller.lil-option select {
  cursor: pointer;
}
@media (hover: hover) {
  .lil-controller.lil-option .lil-widget:hover .lil-display {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number input {
  color: var(--number-color);
}
.lil-controller.lil-number.lil-has-slider input {
  margin-left: var(--spacing);
  width: var(--slider-input-width);
  min-width: var(--slider-input-min-width);
  flex-shrink: 0;
}
.lil-controller.lil-number .lil-slider {
  width: 100%;
  height: var(--widget-height);
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
  padding-right: var(--slider-knob-width);
  overflow: hidden;
  cursor: ew-resize;
  touch-action: pan-y;
}
@media (hover: hover) {
  .lil-controller.lil-number .lil-slider:hover {
    background: var(--hover-color);
  }
}
.lil-controller.lil-number .lil-slider.lil-active {
  background: var(--focus-color);
}
.lil-controller.lil-number .lil-slider.lil-active .lil-fill {
  opacity: 0.95;
}
.lil-controller.lil-number .lil-fill {
  height: 100%;
  border-right: var(--slider-knob-width) solid var(--number-color);
  box-sizing: content-box;
}

.lil-dragging .lil-gui {
  --hover-color: var(--widget-color);
}
.lil-dragging * {
  cursor: ew-resize !important;
}
.lil-dragging.lil-vertical * {
  cursor: ns-resize !important;
}

.lil-gui .lil-title {
  height: var(--title-height);
  font-weight: 600;
  padding: 0 var(--padding);
  width: 100%;
  text-align: left;
  background: none;
  text-decoration-skip: objects;
}
.lil-gui .lil-title:before {
  font-family: "lil-gui";
  content: "▾";
  padding-right: 2px;
  display: inline-block;
}
.lil-gui .lil-title:active {
  background: var(--title-background-color);
  opacity: 0.75;
}
@media (hover: hover) {
  body:not(.lil-dragging) .lil-gui .lil-title:hover {
    background: var(--title-background-color);
    opacity: 0.85;
  }
  .lil-gui .lil-title:focus {
    text-decoration: underline var(--focus-color);
  }
}
.lil-gui.lil-root > .lil-title:focus {
  text-decoration: none !important;
}
.lil-gui.lil-closed > .lil-title:before {
  content: "▸";
}
.lil-gui.lil-closed > .lil-children {
  transform: translateY(-7px);
  opacity: 0;
}
.lil-gui.lil-closed:not(.lil-transition) > .lil-children {
  display: none;
}
.lil-gui.lil-transition > .lil-children {
  transition-duration: 300ms;
  transition-property: height, opacity, transform;
  transition-timing-function: cubic-bezier(0.2, 0.6, 0.35, 1);
  overflow: hidden;
  pointer-events: none;
}
.lil-gui .lil-children:empty:before {
  content: "Empty";
  padding: 0 var(--padding);
  margin: var(--spacing) 0;
  display: block;
  height: var(--widget-height);
  font-style: italic;
  line-height: var(--widget-height);
  opacity: 0.5;
}
.lil-gui.lil-root > .lil-children > .lil-gui > .lil-title {
  border: 0 solid var(--widget-color);
  border-width: 1px 0;
  transition: border-color 300ms;
}
.lil-gui.lil-root > .lil-children > .lil-gui.lil-closed > .lil-title {
  border-bottom-color: transparent;
}
.lil-gui + .lil-controller {
  border-top: 1px solid var(--widget-color);
  margin-top: 0;
  padding-top: var(--spacing);
}
.lil-gui .lil-gui .lil-gui > .lil-title {
  border: none;
}
.lil-gui .lil-gui .lil-gui > .lil-children {
  border: none;
  margin-left: var(--folder-indent);
  border-left: 2px solid var(--widget-color);
}
.lil-gui .lil-gui .lil-controller {
  border: none;
}

.lil-gui label, .lil-gui input, .lil-gui button {
  -webkit-tap-highlight-color: transparent;
}
.lil-gui input {
  border: 0;
  outline: none;
  font-family: var(--font-family);
  font-size: var(--input-font-size);
  border-radius: var(--widget-border-radius);
  height: var(--widget-height);
  background: var(--widget-color);
  color: var(--text-color);
  width: 100%;
}
@media (hover: hover) {
  .lil-gui input:hover {
    background: var(--hover-color);
  }
  .lil-gui input:active {
    background: var(--focus-color);
  }
}
.lil-gui input:disabled {
  opacity: 1;
}
.lil-gui input[type=text],
.lil-gui input[type=number] {
  padding: var(--widget-padding);
  -moz-appearance: textfield;
}
.lil-gui input[type=text]:focus,
.lil-gui input[type=number]:focus {
  background: var(--focus-color);
}
.lil-gui input[type=checkbox] {
  appearance: none;
  width: var(--checkbox-size);
  height: var(--checkbox-size);
  border-radius: var(--widget-border-radius);
  text-align: center;
  cursor: pointer;
}
.lil-gui input[type=checkbox]:checked:before {
  font-family: "lil-gui";
  content: "✓";
  font-size: var(--checkbox-size);
  line-height: var(--checkbox-size);
}
@media (hover: hover) {
  .lil-gui input[type=checkbox]:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui button {
  outline: none;
  cursor: pointer;
  font-family: var(--font-family);
  font-size: var(--font-size);
  color: var(--text-color);
  width: 100%;
  border: none;
}
.lil-gui .lil-controller button {
  height: var(--widget-height);
  text-transform: none;
  background: var(--widget-color);
  border-radius: var(--widget-border-radius);
}
@media (hover: hover) {
  .lil-gui .lil-controller button:hover {
    background: var(--hover-color);
  }
  .lil-gui .lil-controller button:focus {
    box-shadow: inset 0 0 0 1px var(--focus-color);
  }
}
.lil-gui .lil-controller button:active {
  background: var(--focus-color);
}

@font-face {
  font-family: "lil-gui";
  src: url("data:application/font-woff2;charset=utf-8;base64,d09GMgABAAAAAALkAAsAAAAABtQAAAKVAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHFQGYACDMgqBBIEbATYCJAMUCwwABCAFhAoHgQQbHAbIDiUFEYVARAAAYQTVWNmz9MxhEgodq49wYRUFKE8GWNiUBxI2LBRaVnc51U83Gmhs0Q7JXWMiz5eteLwrKwuxHO8VFxUX9UpZBs6pa5ABRwHA+t3UxUnH20EvVknRerzQgX6xC/GH6ZUvTcAjAv122dF28OTqCXrPuyaDER30YBA1xnkVutDDo4oCi71Ca7rrV9xS8dZHbPHefsuwIyCpmT7j+MnjAH5X3984UZoFFuJ0yiZ4XEJFxjagEBeqs+e1iyK8Xf/nOuwF+vVK0ur765+vf7txotUi0m3N0m/84RGSrBCNrh8Ee5GjODjF4gnWP+dJrH/Lk9k4oT6d+gr6g/wssA2j64JJGP6cmx554vUZnpZfn6ZfX2bMwPPrlANsB86/DiHjhl0OP+c87+gaJo/gY084s3HoYL/ZkWHTRfBXvvoHnnkHvngKun4KBE/ede7tvq3/vQOxDXB1/fdNz6XbPdcr0Vhpojj9dG+owuSKFsslCi1tgEjirjXdwMiov2EioadxmqTHUCIwo8NgQaeIasAi0fTYSPTbSmwbMOFduyh9wvBrESGY0MtgRjtgQR8Q1bRPohn2UoCRZf9wyYANMXFeJTysqAe0I4mrherOekFdKMrYvJjLvOIUM9SuwYB5DVZUwwVjJJOaUnZCmcEkIZZrKqNvRGRMvmFZsmhP4VMKCSXBhSqUBxgMS7h0cZvEd71AWkEhGWaeMFcNnpqyJkyXgYL7PQ1MoSq0wDAkRtJIijkZSmqYTiSImfLiSWXIZwhRh3Rug2X0kk1Dgj+Iu43u5p98ghopcpSo0Uyc8SnjlYX59WUeaMoDqmVD2TOWD9a4pCRAzf2ECgwGcrHjPOWY9bNxq/OL3I/QjwEAAAA=") format("woff2");
}`;function jT(i){const t=document.createElement("style");t.innerHTML=i;const e=document.querySelector("head link[rel=stylesheet], head style");e?document.head.insertBefore(t,e):document.head.appendChild(t)}let Pp=!1;class Ju{constructor({parent:t,autoPlace:e=t===void 0,container:n,width:s,title:r="Controls",closeFolders:o=!1,injectStyles:a=!0,touchStyles:l=!0}={}){if(this.parent=t,this.root=t?t.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("lil-title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("lil-children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(r),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("lil-root"),l&&this.domElement.classList.add("lil-allow-touch-styles"),!Pp&&a&&(jT(ZT),Pp=!0),n?n.appendChild(this.domElement):e&&(this.domElement.classList.add("lil-auto-place","autoPlace"),document.body.appendChild(this.domElement)),s&&this.domElement.style.setProperty("--width",s+"px"),this._closeFolders=o}add(t,e,n,s,r){if(Object(n)===n)return new KT(this,t,e,n);const o=t[e];switch(typeof o){case"number":return new YT(this,t,e,n,s,r);case"boolean":return new VT(this,t,e);case"string":return new JT(this,t,e);case"function":return new nh(this,t,e)}console.error(`gui.add failed
	property:`,e,`
	object:`,t,`
	value:`,o)}addColor(t,e,n=1){return new $T(this,t,e,n)}addFolder(t){const e=new Ju({parent:this,title:t});return this.root._closeFolders&&e.close(),e}load(t,e=!0){return t.controllers&&this.controllers.forEach(n=>{n instanceof nh||n._name in t.controllers&&n.load(t.controllers[n._name])}),e&&t.folders&&this.folders.forEach(n=>{n._title in t.folders&&n.load(t.folders[n._title])}),this}save(t=!0){const e={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof nh)){if(n._name in e.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);e.controllers[n._name]=n.save()}}),t&&this.folders.forEach(n=>{if(n._title in e.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);e.folders[n._title]=n.save()}),e}open(t=!0){return this._setClosed(!t),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("lil-closed",this._closed),this}close(){return this.open(!1)}_setClosed(t){this._closed!==t&&(this._closed=t,this._callOnOpenClose(this))}show(t=!0){return this._hidden=!t,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(t=!0){return this._setClosed(!t),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const e=this.$children.clientHeight;this.$children.style.height=e+"px",this.domElement.classList.add("lil-transition");const n=r=>{r.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("lil-transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);const s=t?this.$children.scrollHeight:0;this.domElement.classList.toggle("lil-closed",!t),requestAnimationFrame(()=>{this.$children.style.height=s+"px"})}),this}title(t){return this._title=t,this.$title.textContent=t,this}reset(t=!0){return(t?this.controllersRecursive():this.controllers).forEach(n=>n.reset()),this}onChange(t){return this._onChange=t,this}_callOnChange(t){this.parent&&this.parent._callOnChange(t),this._onChange!==void 0&&this._onChange.call(this,{object:t.object,property:t.property,value:t.getValue(),controller:t})}onFinishChange(t){return this._onFinishChange=t,this}_callOnFinishChange(t){this.parent&&this.parent._callOnFinishChange(t),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:t.object,property:t.property,value:t.getValue(),controller:t})}onOpenClose(t){return this._onOpenClose=t,this}_callOnOpenClose(t){this.parent&&this.parent._callOnOpenClose(t),this._onOpenClose!==void 0&&this._onOpenClose.call(this,t)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(t=>t.destroy())}controllersRecursive(){let t=Array.from(this.controllers);return this.folders.forEach(e=>{t=t.concat(e.controllersRecursive())}),t}foldersRecursive(){let t=Array.from(this.folders);return this.folders.forEach(e=>{t=t.concat(e.foldersRecursive())}),t}}const dg="3d-tie-sim-lang",Ae={zh:{htmlLang:"zh-CN",pageTitle:"3D 绳索物理仿真器",appTitle:"3D 绳索物理仿真",appSubtitle:"XPBD 软体皮肤接触与张力模拟",quickDemosTitle:"快速展示预设",presets:{forearmCrisscross:"左前臂交叉绑",wristsFigure8:"双腕 8 字绑",thighsFigure8:"双腿 8 字绑",torsoHelix:"躯干螺旋绑",futomomoPreset:"太股缚",shinjuPreset:"真珠缚",takatekotePreset:"高手小手缚",hishiPreset:"龟甲缚",mermaidPreset:"人鱼缚",ebiPreset:"海老缚",hogtiePreset:"驷马缚（组合）"},resetCamera:"重置视角",controlsHint:"拖拽关节调姿势 · 空白处左键旋转 · 右键平移 · 滚轮缩放",tensionLegendTitle:"绳索张力热力图（应变）",tensionLow:"0% 松弛",tensionMid:"4% 中等",tensionHigh:"8%+ 高张力",pressureLegendTitle:"绳索压力热力图（接触压力）",pressureLow:"0 kPa 低压",pressureMid:"≈4.9 kPa 中等",pressureHigh:"9.8 kPa+ 高压",collisionWarningTitle:"肢体穿透警告",knotTitle:"绳结状态",knotStates:{locked:"已锁定","friction-held":"摩擦保持",slipping:"正在滑脱"},romTitle:"剩余活动范围",reportTitle:"验证报告",report:{overallOk:"总体：通过",overallNote:"总体：有注意事项",overallWarn:"总体：有警告",pressure:"峰值压力 {peak} kPa（{band}）",pressureZone:"历史压力峰值区 {part}：{peak} kPa（累积剂量 {dose} kPa·s）",knotLocked:"绳结 {kind}：已锁定（{latched}/{locking}）",knotFriction:"绳结 {kind}：仅摩擦保持，最大滑移 {slip} mm",knotSlipping:"绳结 {kind}：正在滑脱，最大滑移 {slip} mm",knotNone:"无收尾绳结：仅靠摩擦与绑附保持",penetration:"最大压入深度 {mm} mm",tie:"连接约束：最差残余 {mm} mm（共 {count} 条）",selfCollision:"自碰撞：{a} ↔ {b} · {mm} mm",noRopes:"当前没有绳索",pressureBands:{light:"轻压带",comfort:"舒适带","above-comfort":"超出舒适带",discomfort:"不适带",high:"过高"}},romNone:"当前无约束限制（90° 内）",guiTitle:"仿真参数控制",folders:{wrap:"缠绕设置（需重建绳索）",cloth:"布料模拟（Cloth）",physics:"物理参数（实时生效）",pose:"人体姿态调整",softTissue:"软组织实验体（代码生成躯干）",perTurn:"逐圈调节（仅单部位螺旋）",pathEdit:"路径编辑（自定义绑法）",nodeInspector:"当前节点",spanInspector:"当前段（跨部位）"},labels:{pattern:"缠绕模式",knot:"收尾绳结",part:"目标部位",turns:"缠绕圈数",from:"起始位置",to:"结束位置",interference:"预紧过盈量",crossFlip:"交叉方向翻转",turnPos:"第 %d 圈位置",turnTight:"第 %d 圈松紧",enablePerTurn:"启用逐圈调节",resetPerTurn:"重置为等距等紧",disablePerTurn:"关闭逐圈调节",ropeRadius:"绳索半径",rebuild:"重建绳索",addRope:"追加一条绳索 (多部位叠加)",clearRopes:"清空所有绳索",tightness:"收紧倍率",friction:"摩擦系数",skinSoftness:"皮肤柔软度",showTension:"显示张力热力图",showPressure:"显示压力热力图",pressureMapMode:"历史压力图（上身）",clothPreset:"布料服装",clothDenier:"丝袜丹尼尔 (D)",clothSheen:"应变光泽/变薄",demoCorset:"演示：束腰布带 + 绳索耦合",measureRom:"测量剩余活动范围",validateReport:"生成验证报告",raiseArm:"预设：抬起左臂",wristsFront:"预设：双手前伸",resetPose:"重置默认姿态",showJointHandles:"显示关节拖拽控件",bodyMode:"躯体来源",tissueTool:"鼠标交互工具",tissueView:"表面可视化",tissueRadius:"作用半径 (m)",tissueStiffness:"软组织弹性刚度",tissueDamping:"阻尼（越低越晃）",tissueBulge:"挤压溢出隆起",tissueCreep:"粘弹性残余勒痕",torsoBust:"体型：胸部丰满度",torsoWaist:"体型：腰围倍率",torsoHips:"体型：臀围倍率",torsoThigh:"体型：大腿围倍率",jiggleImpulse:"一键晃动测试（施加脉冲）",resetTissue:"重置软组织与残痕",gpuCompute:"启用 GPU 加速（WebGPU 计算）",gpuStatus:"当前 GPU 后端",targetFps:"目标帧率 / 物理频率",fpsReadout:"实时帧率",pathEditorOn:"路径编辑模式",pathAddMode:"加点模式",newPath:"新建路径",customPath:"自定义绑法库",buildCustom:"添加到场景",decomposeCopy:"当前预设转编辑副本",deleteCustom:"删除所选绑法",exportPath:"导出所选 (.json)",importPath:"导入绑法 (.json)",pathName:"保存名称",saveToLibrary:"保存编辑结果到库",nodePart:"部位",nodeT:"轴向位置 t",nodeTheta:"环绕角 θ (°)",nodeLift:"抬升 lift",nodeTight:"收紧倍率",deleteNode:"删除节点",insertMidpoint:"段中点插点",addTurn:"本段加一圈",reverseSegment:"反转本段绕向",spanSlack:"跨越段松弛",spanTie:"注册连接带",spanCinch:"连接带收紧",pathUndo:"撤销",pathRedo:"重做"},tooltips:{pattern:"选择绳索的缠绕几何路径",knot:"在绳尾拼接模板绳结（仅单部位螺旋缠绕）：云雀结较弱、双半结最牢",part:"单部位缠绕模式下绑定的身体部位",turns:"沿目标部位缠绕的圈数",from:"沿骨骼轴向的起始比例 (0~0.9)",to:"沿骨骼轴向的结束比例 (0.1~1.0)",interference:"绳索初始半径缩减量（米），越大勒得越紧",crossFlip:"镜像交叉缚/龟甲缚的对角走向，翻转交叉处谁在上（仅交叉缚与龟甲缚）",perTurn:"逐圈设置螺旋每圈的轴向位置与松紧倍率（1=全局过盈量）；改圈数/起止后点重置。需重建绳索",ropeRadius:"绳索横截面半径（米）",tightness:"实时缩放绳索静止长度（<1 更紧，>1 更松）",friction:"绳索与皮肤表面的静/动摩擦系数",skinSoftness:"皮肤法向柔顺度，越大勒痕越深",showTension:"按每段绳索应变率显示蓝-绿-红张力热力图",showPressure:"按每段绳索对身体的接触压力显示蓝-绿-红压力热力图（红色 = 9.8 kPa 以上）",showJointHandles:"在 3D 人物关节上显示可拖拽控件，用鼠标直接拖动调整姿势",pathEditor:"手动编辑绳索路径：拖动橙色节点改走向，加点模式下点击身体落点；编辑中的绳暂停模拟",decomposeCopy:"把当前预设（螺旋/交叉/龟甲/真珠等单部位绑法）反解为可编辑的路径副本并存入库"},pathEditor:{hint:`正在编辑：{name}（已暂停模拟）
拖动橙色节点改路径；加点模式下点击身体落点；长按节点后滚轮微调 t，Alt+滚轮调 θ`,newPathName:"自定义路径",copySuffix:"副本"},patterns:{crisscross:"交叉缠绕 (Crisscross)",helix:"螺旋缠绕 (Helix)",figure8_wrists:"双腕 8 字绑 (Figure-8 Wrists)",figure8_thighs:"双腿 8 字绑 (Figure-8 Thighs)",figure8_shins:"双踝 8 字绑 (Figure-8 Ankles)",torso_harness:"躯干交叉束缚 (Torso Harness)",arms_torso:"双臂+躯干连绑 (Arms & Torso)",futomomo:"太股缚 (Futomomo)",shinju:"真珠缚 (Shinju)",takatekote:"高手小手缚 (TK)",hishi:"龟甲缚 (Hishi)",mermaid:"人鱼缚 (Mermaid)",ebi:"海老缚（虾缚）"},knots:{none:"无结（仅重叠收尾）",lark:"云雀结 (Lark’s Head)",hitch:"半结锁 (Half Hitch)",hitch2:"双半结锁 (Two Half Hitches)"},parts:{torso:"躯干",upperArmL:"左上臂",forearmL:"左前臂",upperArmR:"右上臂",forearmR:"右前臂",thighL:"左大腿",shinL:"左小腿",thighR:"右大腿",shinR:"右小腿"},clothPresets:{none:"无布料（纯白模）",corset_band:"束腰/裹胸布带 (Corset)",skirt_wrap:"裹身短裙 (Skirt Wrap)",stockings:"丝袜（紧身）"},pressureMapModes:{off:"关",peak:"峰值",dose:"剂量"},bodyModes:{vrm_soft:"VRM 1:1 细分软组织版（推荐）",vrm:"VRM 原版白模",procedural:"代码生成参数化人台（可调体型）"},tissueTools:{drag:"拖拽皮肤（拉扯+回弹）",poke:"按压皮肤（凹陷+溢出+残痕）",off:"关闭（仅旋转视角）"},tissueViews:{clay:"白模 + 勒痕着暗/微红",softness:"皮下软度/厚度热图",crease:"压痕(红) / 溢出隆起(青)"},targetFpsModes:{60:"60 FPS（标准省电）",120:"120 FPS（高刷丝滑）"},poseKeys:{shoulderL:"左肩外展",shoulderL_fwd:"左肩前屈",elbowL:"左肘弯曲",shoulderL_rot:"左肩旋转（+内旋）",elbowL_rot:"左前臂旋转（+旋前）",shoulderR:"右肩外展",shoulderR_fwd:"右肩前屈",elbowR:"右肘弯曲",shoulderR_rot:"右肩旋转（+内旋）",elbowR_rot:"右前臂旋转（+旋前）",hipL:"左髋屈曲",hipL_abd:"左髋外展（+）/内收",kneeL:"左膝弯曲",hipL_rot:"左髋旋转（+内旋）",hipR:"右髋屈曲",hipR_abd:"右髋外展（+）/内收",kneeR:"右膝弯曲",hipR_rot:"右髋旋转（+内旋）",spine:"脊柱前倾"},jointHandles:{spine:"胸部 · 拖动调整脊柱前倾",shoulderL:"左肘 · 只调左肩外展（蓝点）",shoulderL_fwd:"左肩前屈 · 只调前屈/后伸（蓝点，肘旁）",elbowL:"左腕 · 拖动弯曲左肘",shoulderR:"右肘 · 只调右肩外展（蓝点）",shoulderR_fwd:"右肩前屈 · 只调前屈/后伸（蓝点，肘旁）",elbowR:"右腕 · 拖动弯曲右肘",hipL:"左膝 · 只调左髋屈曲（蓝点）",hipL_abd:"左髋外展 · 只调外展/内收（蓝点，膝旁）",kneeL:"左踝 · 拖动弯曲左膝",hipR:"右膝 · 只调右髋屈曲（蓝点）",hipR_abd:"右髋外展 · 只调外展/内收（蓝点，膝旁）",kneeR:"右踝 · 拖动弯曲右膝",shoulderL_rot:"左肩旋转 · 绕上臂轴拖动（紫点）",shoulderR_rot:"右肩旋转 · 绕上臂轴拖动（紫点）",elbowL_rot:"左前臂旋转 · 绕前臂轴拖动（紫点）",elbowR_rot:"右前臂旋转 · 绕前臂轴拖动（紫点）",hipL_rot:"左髋旋转 · 绕大腿轴拖动（紫点）",hipR_rot:"右髋旋转 · 绕大腿轴拖动（紫点）"}},en:{htmlLang:"en",pageTitle:"3D Tie Simulator",appTitle:"3D Tie Physics Simulator",appSubtitle:"XPBD Soft-Skin Contact & Tension",quickDemosTitle:"Showcase Presets",presets:{forearmCrisscross:"Forearm Crisscross",wristsFigure8:"Figure-8 Wrists",thighsFigure8:"Figure-8 Thighs",torsoHelix:"Torso Helix",futomomoPreset:"Futomomo",shinjuPreset:"Shinju",takatekotePreset:"Takatekote (TK)",hishiPreset:"Hishi",mermaidPreset:"Mermaid Tie",ebiPreset:"Ebi (Shrimp)",hogtiePreset:"Hogtie (Combo)"},resetCamera:"Reset View",controlsHint:"Drag joints to pose · Orbit: Left-drag · Pan: Right-drag · Zoom: Scroll",tensionLegendTitle:"Rope Tension Heatmap (Strain)",tensionLow:"0% Slack",tensionMid:"4% Medium",tensionHigh:"8%+ High",pressureLegendTitle:"Rope Pressure Heatmap (Contact Pressure)",pressureLow:"0 kPa Low",pressureMid:"≈4.9 kPa Medium",pressureHigh:"9.8 kPa+ High",collisionWarningTitle:"Limb Penetration Warning",knotTitle:"Knot Status",knotStates:{locked:"Locked","friction-held":"Friction-held",slipping:"Slipping"},romTitle:"Remaining Range of Motion",reportTitle:"Validation Report",report:{overallOk:"Overall: Pass",overallNote:"Overall: Notes",overallWarn:"Overall: Warnings",pressure:"Peak pressure {peak} kPa ({band})",pressureZone:"Historical peak zone {part}: {peak} kPa (dose {dose} kPa·s)",knotLocked:"Knot {kind}: locked ({latched}/{locking})",knotFriction:"Knot {kind}: friction-held only, max slip {slip} mm",knotSlipping:"Knot {kind}: slipping, max slip {slip} mm",knotNone:"No finishing knot: held by friction and binding only",penetration:"Max indentation {mm} mm",tie:"Connector ties: worst residual {mm} mm ({count} ties)",selfCollision:"Self-collision: {a} ↔ {b} · {mm} mm",noRopes:"No ropes in the scene",pressureBands:{light:"light",comfort:"comfort band","above-comfort":"above comfort",discomfort:"discomfort band",high:"high"}},romNone:"No constraint limits movement (within 90°)",guiTitle:"XPBD Tie Simulator",folders:{wrap:"Wrap (requires rebuild)",cloth:"Cloth Simulation",physics:"Physics (live)",pose:"Pose",softTissue:"Soft Tissue Lab (Procedural Torso)",perTurn:"Per-turn tuning (single-part helix only)",pathEdit:"Path Editor (Custom Bindings)",nodeInspector:"Selected Node",spanInspector:"Selected Span (cross-part)"},labels:{pattern:"Pattern",knot:"Finishing Knot",part:"Body Part",turns:"Turns",from:"Start (from)",to:"End (to)",interference:"Interference (m)",crossFlip:"Flip crossing direction",turnPos:"Turn %d position",turnTight:"Turn %d tightness",enablePerTurn:"Enable per-turn tuning",resetPerTurn:"Reset to even spacing",disablePerTurn:"Disable per-turn tuning",ropeRadius:"Rope Radius (m)",rebuild:"Rebuild Rope",addRope:"Add Rope (Multi-Part)",clearRopes:"Clear All Ropes",tightness:"Tightness Scale",friction:"Friction",skinSoftness:"Skin Softness",showTension:"Tension Heatmap",showPressure:"Pressure Heatmap",pressureMapMode:"Pressure Map (on body)",clothPreset:"Garment",clothDenier:"Stocking Denier (D)",clothSheen:"Strain Sheen/Thinning",demoCorset:"Demo: Cinched Corset + Rope",measureRom:"Measure Remaining ROM",validateReport:"Build Validation Report",raiseArm:"Demo: Raise Left Arm",wristsFront:"Demo: Wrists Front",resetPose:"Reset Pose",showJointHandles:"Show Joint Handles",bodyMode:"Body Source",tissueTool:"Surface Tool",tissueView:"Surface Shading",tissueRadius:"Tool Radius (m)",tissueStiffness:"Tissue Stiffness",tissueDamping:"Tissue Damping",tissueBulge:"Volume Bulge",tissueCreep:"Viscoelastic Creep",torsoBust:"Shape: Bust",torsoWaist:"Shape: Waist",torsoHips:"Shape: Hips",torsoThigh:"Shape: Thighs",jiggleImpulse:"Jiggle Test Impulse",resetTissue:"Reset Tissue & Creases",gpuCompute:"GPU Compute (WebGPU)",gpuStatus:"Active GPU Backend",targetFps:"Target Frame Rate",fpsReadout:"Live FPS",pathEditorOn:"Path Edit Mode",pathAddMode:"Add-Point Mode",newPath:"New Path",customPath:"Custom Binding Library",buildCustom:"Add to Scene",decomposeCopy:"Edit a Copy of Current Preset",deleteCustom:"Delete Selected Binding",exportPath:"Export Selected (.json)",importPath:"Import Binding (.json)",pathName:"Save Name",saveToLibrary:"Save Edited Path to Library",nodePart:"Part",nodeT:"Axial position t",nodeTheta:"Wrap angle θ (°)",nodeLift:"Lift",nodeTight:"Tightness ×",deleteNode:"Delete Node",insertMidpoint:"Insert Midpoint",addTurn:"Add a Turn Here",reverseSegment:"Reverse Segment Winding",spanSlack:"Span slack",spanTie:"Register Tie",spanCinch:"Tie cinch",pathUndo:"Undo",pathRedo:"Redo"},tooltips:{pattern:"Geometric wrapping pattern around the body",knot:"Template knot spliced onto the rope tail (single-part helix only): lark’s head is weaker, two half hitches lock hardest",part:"Target body segment for single-part patterns",turns:"Number of turns along the segment",from:"Normalized start position along segment (0–0.9)",to:"Normalized end position along segment (0.1–1.0)",interference:"Radial pre-tension offset in meters",crossFlip:"Mirror the diagonals of crisscross / hishi, flipping which strand crosses on top (those two patterns only)",perTurn:"Per-turn axial position and tightness multiplier for the helix (1 = global interference). Reset after changing turns or span. Requires rebuild",ropeRadius:"Cross-sectional rope radius in meters",tightness:"Live rest-length multiplier (<1 tighter, >1 looser)",friction:"Surface friction between rope and skin",skinSoftness:"Skin compliance; higher values produce deeper indentation",showTension:"Color rope segments by strain (blue → green → red)",showPressure:"Color rope segments by contact pressure on the body (red = 9.8 kPa and above)",showJointHandles:"Show draggable 3D joint handles on the character for direct posing",pathEditor:"Edit a rope path by hand: drag the orange nodes, or click the body in add-point mode. The rope being edited is paused",decomposeCopy:"Decompose the current preset (single-part patterns: helix, crisscross, hishi, shinju…) into an editable path copy and save it to the library"},pathEditor:{hint:`Editing: {name} (simulation paused)
Drag the orange nodes to reshape; in add-point mode, click the body to drop a point; long-press a node, then wheel = t, Alt+wheel = θ`,newPathName:"Custom path",copySuffix:"copy"},patterns:{crisscross:"Crisscross",helix:"Helix",figure8_wrists:"Figure-8 Wrists",figure8_thighs:"Figure-8 Thighs",figure8_shins:"Figure-8 Ankles",torso_harness:"Torso Harness",arms_torso:"Arms & Torso",futomomo:"Futomomo",shinju:"Shinju",takatekote:"Takatekote (TK)",hishi:"Hishi (Tortoiseshell)",mermaid:"Mermaid Tie",ebi:"Ebi (Shrimp Tie)"},knots:{none:"None (overlap only)",lark:"Lark’s Head",hitch:"Half Hitch",hitch2:"Two Half Hitches"},parts:{torso:"Torso",upperArmL:"Left Upper Arm",forearmL:"Left Forearm",upperArmR:"Right Upper Arm",forearmR:"Right Forearm",thighL:"Left Thigh",shinL:"Left Shin",thighR:"Right Thigh",shinR:"Right Shin"},clothPresets:{none:"None (Base Mesh Only)",corset_band:"Corset Band",skirt_wrap:"Skirt Wrap",stockings:"Stockings (tight)"},pressureMapModes:{off:"Off",peak:"Peak",dose:"Dose"},bodyModes:{vrm_soft:"VRM 1:1 Subdivided Soft-Tissue (Recommended)",vrm:"VRM Original Base Mesh",procedural:"Procedural Parametric Mannequin"},tissueTools:{drag:"Drag Skin (Shear + Bounce)",poke:"Poke Skin (Indent + Bulge + Creep)",off:"Off (Orbit Only)"},tissueViews:{clay:"Clay + Crease AO / Tint",softness:"Subcutaneous Softness Map",crease:"Compression (Red) / Bulge (Cyan)"},targetFpsModes:{60:"60 FPS (Standard)",120:"120 FPS (High Refresh)"},poseKeys:{shoulderL:"L Shoulder Abduct",shoulderL_fwd:"L Shoulder Forward",elbowL:"L Elbow Bend",shoulderL_rot:"L Shoulder Rotation (+internal)",elbowL_rot:"L Forearm Rotation (+pronation)",shoulderR:"R Shoulder Abduct",shoulderR_fwd:"R Shoulder Forward",elbowR:"R Elbow Bend",shoulderR_rot:"R Shoulder Rotation (+internal)",elbowR_rot:"R Forearm Rotation (+pronation)",hipL:"L Hip Flex",hipL_abd:"L Hip Abduct (+)/Adduct",kneeL:"L Knee Bend",hipL_rot:"L Hip Rotation (+internal)",hipR:"R Hip Flex",hipR_abd:"R Hip Abduct (+)/Adduct",kneeR:"R Knee Bend",hipR_rot:"R Hip Rotation (+internal)",spine:"Spine Bend"},jointHandles:{spine:"Chest · Drag to bend spine",shoulderL:"L Elbow · L shoulder abduction only (blue)",shoulderL_fwd:"L Shoulder Flexion only (blue, beside elbow)",elbowL:"L Wrist · Drag to bend L elbow",shoulderR:"R Elbow · R shoulder abduction only (blue)",shoulderR_fwd:"R Shoulder Flexion only (blue, beside elbow)",elbowR:"R Wrist · Drag to bend R elbow",hipL:"L Knee · L hip flexion only (blue)",hipL_abd:"L Hip Abduction only (blue, beside knee)",kneeL:"L Ankle · Drag to bend L knee",hipR:"R Knee · R hip flexion only (blue)",hipR_abd:"R Hip Abduction only (blue, beside knee)",kneeR:"R Ankle · Drag to bend R knee",shoulderL_rot:"L Shoulder Rotation · Drag around the upper arm (violet)",shoulderR_rot:"R Shoulder Rotation · Drag around the upper arm (violet)",elbowL_rot:"L Forearm Rotation · Drag around the forearm (violet)",elbowR_rot:"R Forearm Rotation · Drag around the forearm (violet)",hipL_rot:"L Hip Rotation · Drag around the thigh (violet)",hipR_rot:"R Hip Rotation · Drag around the thigh (violet)"}}};function QT(){try{const i=window.localStorage.getItem(dg);if(i==="zh"||i==="en")return i}catch{}return"zh"}function t1(i){try{window.localStorage.setItem(dg,i)}catch{}}const e1={slack:1.05,tie:!1,cinch:1},Cp=1200;function Ql(i,t){return i.spans?.[t]??e1}function au(i,t,e,n,s,r){const o=Math.max(.005,De(i,t)+n+s),a=t*i.length;return i.name==="torso"?r.set(o*1.32*Math.cos(e),a,o*.92*Math.sin(e)):r.set(o*Math.cos(e),a,o*Math.sin(e)),r}function lu(i,t,e){const n=Fe.clamp(t.y/i.length,0,1);let s,r;if(i.name==="torso"){const a=t.x/1.32,l=t.z/.92;s=Math.atan2(l,a),r=Math.hypot(a,l)}else s=Math.atan2(t.z,t.x),r=Math.hypot(t.x,t.z);const o=Math.max(0,(r-De(i,n)-e)/e);return{t:n,theta:s,lift:o}}function Vo(i,t){const e=i.find(n=>n.name===t);if(!e)throw new Error(`unknown body part "${t}"`);return e}function Ys(i,t,e,n,s,r,o){const a=Vo(i,t.part),l=t.lift*e+(s?-n*(t.tight??1):r);return au(a,t.t,t.theta,e,l,o),o.applyMatrix4(a.matrix)}function cu(i,t,e,n,s){const r=[],o=[];let a=[],l=[],c=null;const h=(u,d,f)=>{f&&r.length>0||(r.push(u),o.push(d))};for(let u=0;u<t.nodes.length-1;u++){const d=t.nodes[u],f=t.nodes[u+1],p=u===0;if(d.part===f.part){const x=Vo(i,d.part),g=[],m=[];let y=0,S=0;for(;;){const v=d.t+(f.t-d.t)*y,M=d.theta+(f.theta-d.theta)*y,w=d.lift+(f.lift-d.lift)*y,_=(d.tight??1)+((f.tight??1)-(d.tight??1))*y,b=s+w*e,T=w*e-t.interference*_;if(g.push(au(x,v,M,e,b,new D)),m.push(au(x,v,M,e,T,new D)),y>=1)break;const E=De(x,v)+e,A=(f.t-d.t)*x.length,P=(f.theta-d.theta)*E*(x.name==="torso"?1.1:1),I=Math.hypot(A,P),C=I>1e-9?n/I:1;if(y=Math.min(1,y+Math.max(.002,C)),++S>4e3)break}for(let v=0;v<g.length;v++)h(g[v].clone().applyMatrix4(x.matrix),m[v].clone().applyMatrix4(x.matrix),!p&&v===0);l=g,a=m,c=x}else{const x=Ql(t,u),g=Ys(i,d,e,t.interference,!1,s,new D),m=Ys(i,f,e,t.interference,!1,s,new D),y=Ys(i,d,e,t.interference,!0,s,new D),S=Ys(i,f,e,t.interference,!0,s,new D),v=Lp(g,m,x.slack,n),M=Lp(y,S,1+(x.slack-1)*.35,n),w=Math.floor(Math.min(v.length,M.length)/3);for(let _=0;_<w;_++){const b=new D().fromArray(v,_*3),T=new D().fromArray(M,_*3);h(b,T,!p&&_===0)}l=[],a=[],c=null}}return{resting:r,tight:o,tailLocalTight:a,tailLocalRest:l,tailPart:c}}function Lp(i,t,e,n){const s=i.distanceTo(t);if(s<1e-6)return new Float32Array([i.x,i.y,i.z,t.x,t.y,t.z]);const r=s*Math.max(1,e);let o=(r-s)*.6;const a=[],l=c=>{const h=i.clone().add(t).multiplyScalar(.5);h.y-=c;const u=[],d=40;for(let f=0;f<=d;f++){const p=f/d,x=new D().copy(i).multiplyScalar((1-p)*(1-p)).addScaledVector(h,2*(1-p)*p).addScaledVector(t,p*p);u.push(x)}return u};for(let c=0;c<5;c++){a.length=0,a.push(...l(o));let h=0;for(let u=1;u<a.length;u++)h+=a[u].distanceTo(a[u-1]);if(Math.abs(h-r)<.002||h<1e-9)break;o*=r/h}return Yn(a,n)}function n1(i,t,e,n,s=2e-4){if(t.nodes.length<2)throw new Error("RopePath needs at least 2 nodes");let r=cu(i,t,e,n,s);if(r.resting.length>Cp){const f=n*(r.resting.length/Cp);r=cu(i,t,e,f,s)}{const f=[];for(let p=0;p<r.tight.length;p++)(p===0||p===r.tight.length-1||r.tight[p].distanceTo(r.tight[f[f.length-1]])>1e-6)&&f.push(p);f.length<r.tight.length&&(r={...r,resting:f.map(p=>r.resting[p]),tight:f.map(p=>r.tight[p])})}const o=f=>{const p=new Float32Array(f.length*3);return f.forEach((x,g)=>{p[g*3]=x.x,p[g*3+1]=x.y,p[g*3+2]=x.z}),p},a=[];for(const f of t.nodes){const p=Vo(i,f.part);a.includes(p)||a.push(p)}const l=Vo(i,t.nodes[0].part),c=Vo(i,t.nodes[t.nodes.length-1].part);let h,u=r.resting,d=r.tight;if(t.knot&&t.knot!=="none"&&r.tailPart&&r.tailLocalTight.length>4){const f=r.tailPart.matrix.clone().invert(),p=d.map(w=>w.clone().applyMatrix4(f)),x=u.map(w=>w.clone().applyMatrix4(f)),g=t.nodes[t.nodes.length-1],m=t.nodes[t.nodes.length-2],y=Math.abs(g.theta-m.theta);Math.abs(g.t-m.t)*r.tailPart.length;const S={from:Math.min(m.t,g.t),to:Math.max(m.t,g.t),turns:Math.max(1,y/(Math.PI*2)),interference:t.interference},v=cg(r.tailPart,S,t.knot,e,n,p,x),M=r.tailPart.matrix;d=v.tight.map(w=>w.clone().applyMatrix4(M)),u=v.rest.map(w=>w.clone().applyMatrix4(M)),h=v.meta}return{restingWorld:o(u),tightWorld:o(d),startPart:l,endPart:c,parts:a,knot:h}}function i1(i,t,e,n=.01){const s=cu(i,t,e,n,2e-4),r=new Float32Array(s.tight.length*3);return s.tight.forEach((o,a)=>{r[a*3]=o.x,r[a*3+1]=o.y,r[a*3+2]=o.z}),r}function Ip(i,t){const e=[];return i.version!==1&&e.push(`unsupported version ${i.version}`),(!Array.isArray(i.nodes)||i.nodes.length<2)&&e.push("needs at least 2 nodes"),i.nodes?.forEach((n,s)=>{n.part||e.push(`node ${s}: missing part`),n.t>=0&&n.t<=1||e.push(`node ${s}: t ${n.t} outside [0,1]`),n.lift>=0||e.push(`node ${s}: negative lift`),Number.isFinite(n.theta)||e.push(`node ${s}: theta not finite`)}),i.interference>=0||e.push("negative interference"),e}function s1(i){for(const t of i.nodes)t.t=Fe.clamp(t.t,0,1),t.lift=Math.max(0,t.lift)}function Rs(i){return JSON.parse(JSON.stringify(i))}function r1(i,t,e,n){const s=t.pattern??"helix";if(s==="futomomo"||s==="mermaid"||s.startsWith("figure8"))throw new Error(`pattern "${s}" cannot be decomposed into a single-chain path`);const r=hg(i,t,e,n),o=r.startPart,a=o.matrix.clone().invert(),l=2e-4,c=[];for(let x=0;x<r.restingWorld.length;x+=3)c.push(new D(r.restingWorld[x],r.restingWorld[x+1],r.restingWorld[x+2]).applyMatrix4(a));const h=[];let u=0,d=0;c.forEach((x,g)=>{const m=lu(o,x,e);if(g===0)d=m.theta;else{let S=m.theta-u;for(;S>Math.PI;)S-=Math.PI*2;for(;S<-Math.PI;)S+=Math.PI*2;d+=S}u=m.theta;const y=Math.max(0,m.lift-l/e);h.push({part:o.name,t:m.t,theta:d,lift:y,tight:1})});let f=.0015,p=h;for(let x=0;x<8&&(p=o1(h,c,f),!(p.length<=40));x++)f*=1.6;return{version:1,name:"",nodes:p,knot:t.knot&&t.knot!=="none"?t.knot:"none",interference:t.interference}}function o1(i,t,e){if(t.length<=2)return i;const n=new Uint8Array(t.length);n[0]=1,n[t.length-1]=1;const s=[[0,t.length-1]],r=new D,o=new D;for(;s.length>0;){const[l,c]=s.pop();r.subVectors(t[c],t[l]);const h=r.length();let u=0,d=-1;for(let f=l+1;f<c;f++){o.subVectors(t[f],t[l]);const p=h>1e-9?o.cross(r).length()/h:o.length();o.subVectors(t[f],t[l]),p>u&&(u=p,d=f)}d>=0&&u>e&&(n[d]=1,s.push([l,d],[d,c]))}const a=[];for(let l=0;l<i.length;l++)n[l]&&a.push(i[l]);return a}const Dp=["crisscross","helix","figure8_wrists","figure8_thighs","figure8_shins","torso_harness","arms_torso","futomomo","shinju","takatekote","hishi","mermaid","ebi"],Np=["none","corset_band","skirt_wrap","stockings"],a1=[20,40,80,120],Fp=["off","peak","dose"],Up=["none","lark","hitch","hitch2"],Bp=["vrm_soft","vrm","procedural"],Op=["drag","poke","off"],kp=["clay","softness","crease"],zp=["60","120"];function Ji(i,t,e){const n={};for(const s of t)n[e[s]??s]=s;i.options(n)}function l1(i,t,e,n="zh"){const s=new Ju({title:Ae[n].guiTitle}),r=[],o=s.addFolder(Ae[n].folders.softTissue),a=o.add(i,"bodyMode",Bp).onChange(e.onBodyModeChange),l=o.add(i,"gpuCompute").onChange(e.onTissueParamChange),c=o.add(i,"targetFps",zp).onChange(e.onTissueParamChange),h=o.add(i,"gpuStatus").disable(),u=o.add(i,"fpsReadout").disable(),d=o.add(i,"tissueTool",Op).onChange(e.onTissueParamChange),f=o.add(i,"tissueView",kp).onChange(e.onTissueParamChange),p=o.add(i,"tissueRadius",.025,.14,.005).onChange(e.onTissueParamChange),x=o.add(i,"tissueStiffness",.25,2,.05).onChange(e.onTissueParamChange),g=o.add(i,"tissueDamping",.05,.8,.02).onChange(e.onTissueParamChange),m=o.add(i,"tissueBulge",0,1.5,.05).onChange(e.onTissueParamChange),y=o.add(i,"tissueCreep",0,2,.05).onChange(e.onTissueParamChange),S=o.add(i,"torsoBust",.5,1.6,.05).onChange(e.onTorsoShapeChange),v=o.add(i,"torsoWaist",.75,1.35,.05).onChange(e.onTorsoShapeChange),M=o.add(i,"torsoHips",.75,1.35,.05).onChange(e.onTorsoShapeChange),w=o.add(i,"torsoThigh",.75,1.35,.05).onChange(e.onTorsoShapeChange),_=o.add({jiggleImpulse:e.onJiggleImpulse},"jiggleImpulse"),b=o.add({resetTissue:e.onResetTissue},"resetTissue"),T=s.addFolder(Ae[n].folders.wrap),E=T.add(i,"pattern",Dp);E.onChange(()=>e.onPatternChange());const A=T.add(i,"knot",Up);A.onChange(()=>e.onRebuild());const P=T.add(i,"part",t),I=T.add(i,"turns",1,8,1);I.onChange(()=>G());const C=T.add(i,"from",0,.9,.01),R=T.add(i,"to",.1,1,.01),F=T.add(i,"interference",0,.006,5e-4),U=T.add(i,"crossFlip").onChange(()=>e.onRebuild()),k=T.addFolder(Ae[n].folders.perTurn),z=[],H=Ot=>{const Z=Math.max(1,Math.round(i.turns)),Me=i.turnTight;i.turnPos=Array.from({length:Z},(Ve,Tn)=>i.from+(i.to-i.from)*((Tn+.5)/Z)),i.turnTight=Array.from({length:Z},(Ve,Tn)=>Ot&&Me[Tn]!==void 0?Me[Tn]:1)};function G(){for(const Tn of z)Tn.destroy();z.length=0;const Ot=Ae[Ns],Z=Math.round(i.turns);if(i.turnPos.length!==Z||i.turnTight.length!==Z||Z<1)return;const Me=i.turnPos,Ve=i.turnTight;for(let Tn=0;Tn<Z;Tn++)z.push(k.add(Me,String(Tn),.02,.98,.005).name(Ot.labels.turnPos.replace("%d",String(Tn+1))),k.add(Ve,String(Tn),0,2,.05).name(Ot.labels.turnTight.replace("%d",String(Tn+1))))}const q=k.add({enablePerTurn(){H(!1),G(),e.onRebuild()}},"enablePerTurn"),lt=k.add({resetPerTurn(){H(!0),G(),e.onRebuild()}},"resetPerTurn"),W=k.add({disablePerTurn(){i.turnPos=[],i.turnTight=[],G(),e.onRebuild()}},"disablePerTurn"),Q=T.add(i,"ropeRadius",.002,.012,.001),ut=T.add({rebuild:e.onRebuild},"rebuild"),Et=T.add({addRope:e.onAddRope},"addRope"),ft=T.add({clearRopes:e.onClearRopes},"clearRopes"),ct=T.add({measureRom:e.onMeasureRom},"measureRom"),Ft=T.add({validateReport:e.onValidate},"validateReport"),Rt=s.addFolder(Ae[n].folders.cloth),$t=Rt.add(i,"clothPreset",Np).onChange(e.onClothChange),Qt=Rt.add(i,"clothDenier",a1).onChange(e.onClothChange),Wt=Rt.add(i,"clothSheen",0,1,.05).onChange(e.onDisplayChange),ne=Rt.add({demoCorset:e.onDemoCorset},"demoCorset"),tt=s.addFolder(Ae[n].folders.physics),ot=tt.add(i,"tightness",.7,1.05,.005).onChange(e.onSimParamChange),dt=tt.add(i,"friction",0,1.2,.05).onChange(e.onSimParamChange),Mt=tt.add(i,"skinSoftness",0,3,.1).onChange(e.onSimParamChange),yt=tt.add(i,"showTension").onChange(e.onDisplayChange),$=tt.add(i,"showPressure").onChange(e.onDisplayChange),pt=tt.add(i,"pressureMapMode",Fp).onChange(e.onDisplayChange),gt=s.addFolder(Ae[n].folders.pose),O=gt.add(i,"showJointHandles").onChange(e.onDisplayChange);r.push(O);const Lt=[];for(const Ot of Object.keys(i.pose)){const Z=Kr[Ot]??{min:-1.6,max:1.6},Me=gt.add(i.pose,Ot,Z.min,Z.max,.01);Lt.push({key:Ot,ctrl:Me}),r.push(Me)}const Pt=gt.add({raiseArm(){i.pose.shoulderL=.6,i.pose.shoulderL_fwd=.5,i.pose.elbowL=1;for(const Ot of Lt)Ot.ctrl.updateDisplay()}},"raiseArm"),kt=gt.add({wristsFront(){for(const Ot of Object.keys(i.pose))i.pose[Ot]=0;i.pose.shoulderL=.05,i.pose.shoulderL_fwd=.75,i.pose.elbowL=1.15,i.pose.shoulderR=.05,i.pose.shoulderR_fwd=.75,i.pose.elbowR=1.15;for(const Ot of Lt)Ot.ctrl.updateDisplay()}},"wristsFront"),ht=gt.add({reset(){for(const Ot of Object.keys(i.pose))i.pose[Ot]=0;i.pose.shoulderL=.15,i.pose.shoulderL_fwd=.25,i.pose.elbowL=.45;for(const Ot of Lt)Ot.ctrl.updateDisplay()}},"reset"),Zt="silkcord.customPaths.v1";let wt=(()=>{try{const Ot=localStorage.getItem(Zt);if(!Ot)return[];const Z=JSON.parse(Ot);return Array.isArray(Z)?Z.filter(Me=>Ip(Me).length===0):[]}catch{return[]}})();const Ct=()=>{try{localStorage.setItem(Zt,JSON.stringify(wt))}catch{}},B=s.addFolder(Ae[n].folders.pathEdit),L=B.add(i,"pathEditorOn").onChange(Ot=>e.onTogglePathEditor(Ot)),Y=B.add(i,"pathAddMode").onChange(Ot=>e.onPathAddMode(Ot)),mt=B.add({newPath:e.onNewCustomPath},"newPath"),at=B.add({decomposeCopy:e.onDecomposeCopy},"decomposeCopy");let xt;const vt=()=>{const Ot=wt.map(Me=>Me.name);Ot.includes(i.customPathName)||(i.customPathName=Ot[0]??"");const Z={};for(const Me of Ot)Z[Me]=Me;xt.options(Ot.length>0?Z:{"":""}),xt.updateDisplay()};xt=B.add(i,"customPathName",[""]);const et=()=>wt.find(Ot=>Ot.name===i.customPathName),rt=B.add({buildCustom(){const Ot=et();Ot&&e.onBuildCustomPath(Rs(Ot))}},"buildCustom"),St=B.add({deleteCustom(){wt=wt.filter(Ot=>Ot.name!==i.customPathName),Ct(),vt()}},"deleteCustom"),V=B.add({exportPath(){const Ot=et();if(!Ot)return;const Z=URL.createObjectURL(new Blob([JSON.stringify(Ot,null,1)],{type:"application/json"})),Me=document.createElement("a");Me.href=Z,Me.download=`${Ot.name}.ropepath.json`,Me.click(),URL.revokeObjectURL(Z)}},"exportPath"),it=document.createElement("input");it.type="file",it.accept=".json,application/json",it.style.display="none",document.body.appendChild(it);const nt=Ot=>{const Z=Rs(Ot),Me=wt.findIndex(Ve=>Ve.name===Z.name);Me>=0?wt[Me]=Z:wt.push(Z),i.customPathName=Z.name,Ct(),vt()};it.addEventListener("change",async()=>{const Ot=it.files?.[0];if(it.value="",!!Ot)try{const Z=JSON.parse(await Ot.text());Ip(Z).length===0&&nt(Z)}catch{}});const At=B.add({importPath(){it.click()}},"importPath"),Tt=B.add(i,"pathNameField"),_t=B.add({saveToLibrary:e.onPathSaveRequest},"saveToLibrary"),Xt=B.add({pathUndo:e.onPathUndo},"pathUndo"),re=B.add({pathRedo:e.onPathRedo},"pathRedo");vt();const bt=B.addFolder(Ae[n].folders.nodeInspector),Yt=bt.add(i,"nodePartLabel").disable(),ie=bt.add(i,"nodeT",0,1,.005).onChange(()=>e.onPathNodeEdit({t:i.nodeT})),Nt=bt.add(i,"nodeThetaDeg",-2880,2880,1).onChange(()=>e.onPathNodeEdit({theta:i.nodeThetaDeg*Math.PI/180})),pe=bt.add(i,"nodeLift",0,3,.05).onChange(()=>e.onPathNodeEdit({lift:i.nodeLift})),Pe=bt.add(i,"nodeTight",0,2,.05).onChange(()=>e.onPathNodeEdit({tight:i.nodeTight})),Dn=bt.add({deleteNode:e.onPathDeleteNode},"deleteNode"),us=bt.add({insertMidpoint:e.onPathInsertMidpoint},"insertMidpoint"),ds=bt.add({addTurn:e.onPathAddTurn},"addTurn"),nc=bt.add({reverseSegment:e.onPathReverseSegment},"reverseSegment"),Ds=B.addFolder(Ae[n].folders.spanInspector),so=Ds.add(i,"spanSlack",1,1.3,.01).onChange(()=>e.onPathSpanEdit({slack:i.spanSlack})),vi=Ds.add(i,"spanTie").onChange(()=>e.onPathSpanEdit({tie:i.spanTie})),ir=Ds.add(i,"spanCinch",.7,1,.01).onChange(()=>e.onPathSpanEdit({cinch:i.spanCinch})),ro=[L,Y,xt,Tt,Yt,ie,Nt,pe,Pe,so,vi,ir];r.push(...ro),r.push(E,A,P,I,C,R,F,U,q,lt,W,Q,$t,Qt,Wt,ot,dt,Mt,yt,$,pt,a,l,c,h,u,d,f,p,x,g,m,y,S,v,M,w);let Ns=n,Fs=null,oo=!1;const sr=Ot=>{Ns=Ot;const Z=Ae[Ot];s.title(Z.guiTitle),T.title(Z.folders.wrap),Rt.title(Z.folders.cloth),tt.title(Z.folders.physics),gt.title(Z.folders.pose),o.title(Z.folders.softTissue),a.name(Z.labels.bodyMode),l.name(Z.labels.gpuCompute),c.name(Z.labels.targetFps),h.name(Z.labels.gpuStatus),u.name(Z.labels.fpsReadout),d.name(Z.labels.tissueTool),f.name(Z.labels.tissueView),p.name(Z.labels.tissueRadius),x.name(Z.labels.tissueStiffness),g.name(Z.labels.tissueDamping),m.name(Z.labels.tissueBulge),y.name(Z.labels.tissueCreep),S.name(Z.labels.torsoBust),v.name(Z.labels.torsoWaist),M.name(Z.labels.torsoHips),w.name(Z.labels.torsoThigh),_.name(Z.labels.jiggleImpulse),b.name(Z.labels.resetTissue),E.name(Z.labels.pattern),A.name(Z.labels.knot),P.name(Z.labels.part),I.name(Z.labels.turns),C.name(Z.labels.from),R.name(Z.labels.to),F.name(Z.labels.interference),U.name(Z.labels.crossFlip),k.title(Z.folders.perTurn),q.name(Z.labels.enablePerTurn),lt.name(Z.labels.resetPerTurn),W.name(Z.labels.disablePerTurn),Q.name(Z.labels.ropeRadius),ut.name(Z.labels.rebuild),Et.name(Z.labels.addRope),ft.name(Z.labels.clearRopes),ct.name(Z.labels.measureRom),Ft.name(Z.labels.validateReport),$t.name(Z.labels.clothPreset),Qt.name(Z.labels.clothDenier),Wt.name(Z.labels.clothSheen),ne.name(Z.labels.demoCorset),ot.name(Z.labels.tightness),dt.name(Z.labels.friction),Mt.name(Z.labels.skinSoftness),yt.name(Z.labels.showTension),$.name(Z.labels.showPressure),pt.name(Z.labels.pressureMapMode),Ji(pt,Fp,Z.pressureMapModes),Pt.name(Z.labels.raiseArm),kt.name(Z.labels.wristsFront),ht.name(Z.labels.resetPose),O.name(Z.labels.showJointHandles),B.title(Z.folders.pathEdit),bt.title(Z.folders.nodeInspector),Ds.title(Z.folders.spanInspector),L.name(Z.labels.pathEditorOn),Y.name(Z.labels.pathAddMode),mt.name(Z.labels.newPath),at.name(Z.labels.decomposeCopy),xt.name(Z.labels.customPath),rt.name(Z.labels.buildCustom),St.name(Z.labels.deleteCustom),V.name(Z.labels.exportPath),At.name(Z.labels.importPath),Tt.name(Z.labels.pathName),_t.name(Z.labels.saveToLibrary),Xt.name(Z.labels.pathUndo),re.name(Z.labels.pathRedo),Yt.name(Z.labels.nodePart),ie.name(Z.labels.nodeT),Nt.name(Z.labels.nodeTheta),pe.name(Z.labels.nodeLift),Pe.name(Z.labels.nodeTight),Dn.name(Z.labels.deleteNode),us.name(Z.labels.insertMidpoint),ds.name(Z.labels.addTurn),nc.name(Z.labels.reverseSegment),so.name(Z.labels.spanSlack),vi.name(Z.labels.spanTie),ir.name(Z.labels.spanCinch),L.domElement.title=Z.tooltips.pathEditor,at.domElement.title=Z.tooltips.decomposeCopy,Ji(E,Dp,Z.patterns),Ji(A,Up,Z.knots),Ji(P,[...Fs??t],Z.parts),oo?P.disable():P.enable(),Ji($t,Np,Z.clothPresets),Ji(a,Bp,Z.bodyModes),Ji(d,Op,Z.tissueTools),Ji(f,kp,Z.tissueViews),Ji(c,zp,Z.targetFpsModes);for(const Me of Lt)Me.ctrl.name(Z.poseKeys[Me.key]??Me.key);E.domElement.title=Z.tooltips.pattern,A.domElement.title=Z.tooltips.knot,P.domElement.title=Z.tooltips.part,I.domElement.title=Z.tooltips.turns,C.domElement.title=Z.tooltips.from,R.domElement.title=Z.tooltips.to,F.domElement.title=Z.tooltips.interference,U.domElement.title=Z.tooltips.crossFlip,k.domElement.title=Z.tooltips.perTurn,Q.domElement.title=Z.tooltips.ropeRadius,ot.domElement.title=Z.tooltips.tightness,dt.domElement.title=Z.tooltips.friction,Mt.domElement.title=Z.tooltips.skinSoftness,yt.domElement.title=Z.tooltips.showTension,$.domElement.title=Z.tooltips.showPressure,O.domElement.title=Z.tooltips.showJointHandles,G()};return sr(n),{gui:s,setLang:sr,updateDisplay:()=>{for(const Ot of r)Ot.updateDisplay();for(const Ot of z)Ot.updateDisplay()},updateGpuStatusDisplay:()=>{h.updateDisplay(),u.updateDisplay()},setPartConstraints:(Ot,Z)=>{Fs=Ot,oo=Z,sr(Ns)},addCustomPath:Ot=>{nt(Ot)},setEditorSelection:(Ot,Z)=>{const Me=Ae[Ns];if(Z&&Ot.nodeIndex>=0&&Ot.nodeIndex<Z.nodes.length){const Ve=Z.nodes[Ot.nodeIndex];i.nodePartLabel=Me.parts[Ve.part]??Ve.part,i.nodeT=Ve.t,i.nodeThetaDeg=Ve.theta*180/Math.PI,i.nodeLift=Ve.lift,i.nodeTight=Ve.tight??1}if(Z&&Ot.segmentIndex>=0&&Ot.segmentIndex<Z.nodes.length-1){const Ve=Ql(Z,Ot.segmentIndex);i.spanSlack=Ve.slack,i.spanTie=Ve.tie,i.spanCinch=Ve.cinch}!i.pathNameField&&Z&&(i.pathNameField=Z.name);for(const Ve of ro)Ve.updateDisplay()}}}const c1={futomomoPreset:"futomomo",shinjuPreset:"shinju",takatekotePreset:"takatekote",hishiPreset:"hishi",mermaidPreset:"mermaid",ebiPreset:"ebi"},Vp=["forearmCrisscross","wristsFigure8","thighsFigure8","torsoHelix","futomomoPreset","shinjuPreset","takatekotePreset","hishiPreset","mermaidPreset","ebiPreset","hogtiePreset"];function h1(i,t){for(const n of Object.keys(i.pose))i.pose[n]=0;const e=c1[t];if(e){const n=ag[e];i.pattern=e,i.part=n.fixedPart??n.allowedParts?.[0]??i.part,n.turns!==void 0&&(i.turns=n.turns),n.from!==void 0&&(i.from=n.from),n.to!==void 0&&(i.to=n.to),Object.assign(i.pose,lg(n,i.part));return}switch(t){case"hogtiePreset":i.pose.shoulderL=-.05,i.pose.shoulderR=-.05,i.pose.shoulderL_fwd=-.5,i.pose.shoulderR_fwd=-.5,i.pose.shoulderL_rot=.3,i.pose.shoulderR_rot=.3,i.pose.elbowL=2,i.pose.elbowR=2,i.pose.hipL=.25,i.pose.hipR=.25,i.pose.kneeL=2,i.pose.kneeR=2,i.pattern="figure8_wrists",i.part="forearmL",i.turns=3,i.from=.65,i.to=.92;break;case"forearmCrisscross":i.pose.shoulderL=.15,i.pose.shoulderL_fwd=.25,i.pose.elbowL=.45,i.pattern="crisscross",i.part="forearmL",i.turns=3,i.from=.2,i.to=.8;break;case"wristsFigure8":i.pose.shoulderL=-.2,i.pose.shoulderL_fwd=.5,i.pose.shoulderL_rot=.5,i.pose.elbowL=2,i.pose.shoulderR=-.2,i.pose.shoulderR_fwd=.5,i.pose.shoulderR_rot=.5,i.pose.elbowR=2,i.pattern="figure8_wrists",i.part="forearmL",i.turns=3,i.from=.65,i.to=.92;break;case"thighsFigure8":i.pose.hipL=-.12,i.pose.hipR=-.12,i.pattern="figure8_thighs",i.part="thighL",i.turns=3,i.from=.25,i.to=.75;break;case"torsoHelix":i.pose.shoulderL=.45,i.pose.shoulderR=.45,i.pattern="helix",i.part="torso",i.turns=4,i.from=.15,i.to=.85;break}}function u1(i,t,e){let n=i,s="forearmCrisscross",r=t?"tension":null,o=null;const a=document.createElement("div");a.className="hud-top-left";const l=document.createElement("div");l.className="hud-card";const c=document.createElement("div");c.className="hud-header";const h=document.createElement("div"),u=document.createElement("h1");u.className="hud-title";const d=document.createElement("p");d.className="hud-subtitle",h.append(u,d);const f=document.createElement("div");f.className="lang-switch";const p=document.createElement("button");p.type="button",p.className="lang-btn",p.textContent="中文",p.addEventListener("click",()=>e.onLangChange("zh"));const x=document.createElement("button");x.type="button",x.className="lang-btn",x.textContent="EN",x.addEventListener("click",()=>e.onLangChange("en")),f.append(p,x),c.append(h,f);const g=document.createElement("p");g.className="hud-section-label",g.style.marginTop="10px";const m=document.createElement("div");m.className="preset-grid";const y=new Map;for(const ct of Vp){const Ft=document.createElement("button");Ft.type="button",Ft.className="preset-btn",Ft.addEventListener("click",()=>e.onSelectPreset(ct)),m.appendChild(Ft),y.set(ct,Ft)}l.append(c,g,m),a.appendChild(l);const S=document.createElement("div");S.className="hud-bottom-left";const v=document.createElement("div");v.className="tension-legend";const M=document.createElement("div");M.className="hud-section-label",M.style.marginBottom="2px";const w=document.createElement("div");w.className="tension-bar";const _=document.createElement("div");_.className="tension-ticks";const b=document.createElement("span"),T=document.createElement("span"),E=document.createElement("span");_.append(b,T,E),v.append(M,w,_);const A=document.createElement("div");A.className="hud-toolbar";const P=document.createElement("span");P.className="hud-controls-hint";const I=document.createElement("button");I.type="button",I.className="hud-action-btn",I.addEventListener("click",e.onResetCamera),A.append(P,I);const C=document.createElement("div");C.className="hidden",C.style.cssText="background:rgba(160,30,30,0.88);color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:300px;";let R=null;const F=document.createElement("div");F.className="hidden",F.style.cssText="color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:300px;";let U=null;const k=document.createElement("div");k.className="hidden",k.style.cssText="background:rgba(20,24,32,0.88);color:#e8ecf2;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;";let z=null;const H=document.createElement("div");H.className="hidden",H.style.cssText="background:rgba(20,24,32,0.88);color:#e8ecf2;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;";let G=null;const q=document.createElement("div");q.className="hidden",q.style.cssText="background:rgba(146,64,14,0.92);color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;",S.append(C,F,k,H,q,v,A),document.body.append(a,S);function lt(){G?(q.classList.remove("hidden"),q.textContent=G):(q.classList.add("hidden"),q.textContent="")}function W(){z&&z.length>0?(H.classList.remove("hidden"),H.textContent=`${Ae[n].reportTitle}
${z.join(`
`)}`):H.classList.add("hidden")}function Q(){U&&U.length>0?(k.classList.remove("hidden"),k.textContent=`${Ae[n].romTitle}
${U.join(`
`)}`):k.classList.add("hidden")}function ut(){const ct=Ae[n];if(R){F.classList.remove("hidden");const Ft=R.state==="locked"?"rgba(24,110,52,0.88)":R.state==="slipping"?"rgba(160,30,30,0.88)":"rgba(150,105,20,0.88)";F.style.background=Ft;const Rt=ct.knots[R.kind]??R.kind,$t=ct.knotStates[R.state]??R.state;F.textContent=`🪢 ${ct.knotTitle}: ${Rt} · ${$t} (${R.latchedLocking}/${R.lockingPairs})`+(R.maxSlipMm>.05?` · max slip ${R.maxSlipMm.toFixed(1)} mm`:"")}else F.classList.add("hidden")}function Et(){const ct=Ae[n];if(o){C.classList.remove("hidden");const Ft=Rt=>ct.parts[Rt]??Rt;C.textContent=`⚠ ${ct.collisionWarningTitle}: ${Ft(o.a)} ↔ ${Ft(o.b)} · ${o.depthMm.toFixed(0)} mm`}else C.classList.add("hidden")}function ft(){const ct=Ae[n];document.documentElement.lang=ct.htmlLang,document.title=ct.pageTitle,u.textContent=ct.appTitle,d.textContent=ct.appSubtitle,p.classList.toggle("active",n==="zh"),x.classList.toggle("active",n==="en"),g.textContent=ct.quickDemosTitle;for(const Ft of Vp){const Rt=y.get(Ft);Rt.textContent=ct.presets[Ft],Rt.classList.toggle("active",s===Ft)}v.classList.toggle("hidden",r===null),r==="pressure"?(M.textContent=ct.pressureLegendTitle,b.textContent=ct.pressureLow,T.textContent=ct.pressureMid,E.textContent=ct.pressureHigh):(M.textContent=ct.tensionLegendTitle,b.textContent=ct.tensionLow,T.textContent=ct.tensionMid,E.textContent=ct.tensionHigh),P.textContent=ct.controlsHint,I.textContent=ct.resetCamera,Et(),ut(),Q(),W()}return ft(),{setLang(ct){ct!==n&&(n=ct,ft())},setActivePreset(ct){s=ct,ft()},setTensionVisible(ct){r=ct?"tension":r==="tension"?null:r,ft()},setPressureVisible(ct){r=ct?"pressure":r==="pressure"?null:r,ft()},setCollisionWarning(ct){o=ct,Et()},setKnotStatus(ct){R=ct,ut()},setRomReport(ct){U=ct,Q()},setValidationReport(ct){z=ct,W()},setEditorHint(ct){G=ct,lt()},destroy(){a.remove(),S.remove()}}}const d1=[{id:"spine",controlBone:"J_Bip_C_Spine",endBone:"J_Bip_C_UpperChest"},{id:"shoulderL",controlBone:"J_Bip_L_UpperArm",endBone:"J_Bip_L_LowerArm"},{id:"shoulderL_fwd",controlBone:"J_Bip_L_UpperArm",endBone:"J_Bip_L_LowerArm",baseBone:"J_Bip_L_LowerArm",offset:[0,0,.095]},{id:"elbowL",controlBone:"J_Bip_L_LowerArm",endBone:"J_Bip_L_Hand"},{id:"shoulderR",controlBone:"J_Bip_R_UpperArm",endBone:"J_Bip_R_LowerArm"},{id:"shoulderR_fwd",controlBone:"J_Bip_R_UpperArm",endBone:"J_Bip_R_LowerArm",baseBone:"J_Bip_R_LowerArm",offset:[0,0,.095]},{id:"elbowR",controlBone:"J_Bip_R_LowerArm",endBone:"J_Bip_R_Hand"},{id:"hipL",controlBone:"J_Bip_L_UpperLeg",endBone:"J_Bip_L_LowerLeg"},{id:"hipL_abd",controlBone:"J_Bip_L_UpperLeg",endBone:"J_Bip_L_LowerLeg",baseBone:"J_Bip_L_LowerLeg",offset:[.095,0,0]},{id:"kneeL",controlBone:"J_Bip_L_LowerLeg",endBone:"J_Bip_L_Foot"},{id:"hipR",controlBone:"J_Bip_R_UpperLeg",endBone:"J_Bip_R_LowerLeg"},{id:"hipR_abd",controlBone:"J_Bip_R_UpperLeg",endBone:"J_Bip_R_LowerLeg",baseBone:"J_Bip_R_LowerLeg",offset:[.095,0,0]},{id:"kneeR",controlBone:"J_Bip_R_LowerLeg",endBone:"J_Bip_R_Foot"}],f1=3718648,p1=10980346,m1=16498468,g1=16347926,_1=[{id:"shoulderL_rot",boneName:"J_Bip_L_UpperArm",baseBone:"J_Bip_L_LowerArm",partName:"upperArmL",offset:[0,.075,0]},{id:"shoulderR_rot",boneName:"J_Bip_R_UpperArm",baseBone:"J_Bip_R_LowerArm",partName:"upperArmR",offset:[0,.075,0]},{id:"elbowL_rot",boneName:"J_Bip_L_LowerArm",baseBone:"J_Bip_L_Hand",partName:"forearmL",offset:[0,0,.095]},{id:"elbowR_rot",boneName:"J_Bip_R_LowerArm",baseBone:"J_Bip_R_Hand",partName:"forearmR",offset:[0,0,.095]},{id:"hipL_rot",boneName:"J_Bip_L_UpperLeg",baseBone:"J_Bip_L_LowerLeg",partName:"thighL",offset:[0,0,.105]},{id:"hipR_rot",boneName:"J_Bip_R_UpperLeg",baseBone:"J_Bip_R_LowerLeg",partName:"thighR",offset:[0,0,.105]}];function x1(i){const{scene:t,camera:e,domElement:n,orbitControls:s,body:r,pose:o,onPoseChange:a}=i;let l=i.initialLang,c=!0,h=null,u=null,d=null,f=null,p=0,x=0,g=!1;const m=450,y=new ii;y.name="JointControlHandles",t.add(y);const S=new Qs(.042,12,12),v=new Qs(.017,16,16),M=new Iu(.022,.028,24),w=new Gn({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),_=[],b=[],T=new Map,E=[...d1.map(tt=>({spec:tt,baseColor:f1})),..._1.map(tt=>({spec:{id:tt.id,controlBone:tt.boneName,endBone:tt.baseBone},twist:tt,baseColor:p1}))];for(const{spec:tt,twist:ot,baseColor:dt}of E){const Mt=new ii,yt=new Gn({color:dt,transparent:!0,opacity:.78,depthTest:!1,depthWrite:!1}),$=new Gn({color:16777215,transparent:!0,opacity:.65,side:Vn,depthTest:!1,depthWrite:!1}),pt=new Ue(S,w);pt.renderOrder=997;const gt=new Ue(v,yt);gt.renderOrder=999;const O=new Ue(M,$);O.renderOrder=998,Mt.add(pt,O,gt),y.add(Mt);const Lt={spec:tt,twist:ot,baseColor:dt,group:Mt,hitMesh:pt,dotMesh:gt,ringMesh:O,dotMat:yt,ringMat:$};_.push(Lt),b.push(pt),T.set(pt,Lt)}const A=document.createElement("div");A.className="joint-tooltip",A.style.display="none",document.body.appendChild(A);const P=new Ou,I=new Jt,C=new zn,R=new D,F=new D,U=new D,k=new jt,z=new D;let H=null;const G=tt=>((tt+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;function q(tt,ot){return z.copy(ot).sub(tt.axisOrigin),Math.atan2(z.dot(tt.v),z.dot(tt.u))}function lt(tt){const ot=tt.twist,dt=Bw(ot.id),Mt=r.parts.find(ht=>ht.name===ot.partName);if(!dt||!Mt)return;const yt=r.getBoneWorldPosition(ot.boneName,new D),$=new D(0,1,0).transformDirection(Mt.matrix).normalize(),pt=tt.group.position,gt=pt.clone().sub(yt);gt.addScaledVector($,-gt.dot($)),gt.lengthSq()<1e-8&&gt.set(1,0,0),gt.normalize();const O=new D().crossVectors($,gt).normalize(),Lt={x:new D(1,0,0),y:new D(0,1,0),z:new D(0,0,1)}[dt.axis];r.getBoneWorldQuaternion(ot.boneName,k);const Pt=Lt.clone().applyQuaternion(k),kt=Math.sign(Pt.dot($))||1;H={axisOrigin:yt,axisDir:$,u:gt,v:O,startAngle:0,startValue:o[ot.id]??0,signFactor:kt/dt.sign},H.startAngle=q(H,pt),C.setFromNormalAndCoplanarPoint($,yt)}function W(tt,ot){const dt=n.getBoundingClientRect();I.x=(tt-dt.left)/dt.width*2-1,I.y=-((ot-dt.top)/dt.height)*2+1}function Q(tt,ot,dt){const Mt=Ae[l].jointHandles;A.textContent=Mt[tt.spec.id]??tt.spec.id,A.style.left=`${ot+14}px`,A.style.top=`${dt+14}px`,A.style.display="block"}function ut(){A.style.display="none"}const Et=new D;function ft(tt){const ot=Ae[l].jointHandles,dt=(o[tt.spec.id]??0)*180/Math.PI;A.textContent=`${ot[tt.spec.id]??tt.spec.id} · ${dt.toFixed(0)}°`,Et.copy(tt.group.position).project(e);const Mt=n.getBoundingClientRect();A.style.left=`${Mt.left+(Et.x+1)/2*Mt.width+14}px`,A.style.top=`${Mt.top+(1-Et.y)/2*Mt.height+14}px`,A.style.display="block"}function ct(){for(const tt of _)tt===u||tt===d?(tt.dotMat.color.setHex(g1),tt.dotMat.opacity=1,tt.ringMat.opacity=.95,tt.group.scale.setScalar(1.32)):tt===h?(tt.dotMat.color.setHex(m1),tt.dotMat.opacity=.95,tt.ringMat.opacity=.9,tt.group.scale.setScalar(1.25)):(tt.dotMat.color.setHex(tt.baseColor),tt.dotMat.opacity=.78,tt.ringMat.opacity=.65,tt.group.scale.setScalar(1))}function Ft(tt,ot){if(!c)return null;W(tt,ot),P.setFromCamera(I,e);const dt=P.intersectObjects(b,!1);if(dt.length===0)return null;for(const Mt of dt){const yt=T.get(Mt.object);if(yt&&!yt.twist)return yt}return T.get(dt[0].object)??null}const Rt=tt=>{if(tt.button!==0||!c)return;const ot=Ft(tt.clientX,tt.clientY);if(!ot){d&&(d=null,ct(),ut());return}tt.stopImmediatePropagation(),d&&d!==ot&&(d=null),u=ot,h=ot,s.enabled=!1,n.style.cursor="grabbing",p=tt.clientX,x=tt.clientY,g=!1,f&&clearTimeout(f),f=setTimeout(()=>{u===ot&&!g&&(d=ot,ct(),ft(ot))},m),ot.twist?lt(ot):(H=null,e.getWorldDirection(F),C.setFromNormalAndCoplanarPoint(F,ot.group.position)),ct(),Q(ot,tt.clientX,tt.clientY)},$t=tt=>{if(u){if(Math.hypot(tt.clientX-p,tt.clientY-x)>5&&(g=!0),W(tt.clientX,tt.clientY),P.setFromCamera(I,e),P.ray.intersectPlane(C,R))if(u.twist&&H){const dt=G(q(H,R)-H.startAngle),Mt=Kr[u.twist.id]??{min:-1.6,max:1.6};o[u.twist.id]=Fe.clamp(H.startValue+dt*H.signFactor,Mt.min,Mt.max),a()}else r.getBoneWorldPosition(u.spec.endBone,U),z.copy(R).sub(u.group.position).add(U),r.solveKeyPoint(u.spec.id,u.spec.controlBone,u.spec.endBone,z,o),a();Q(u,tt.clientX,tt.clientY);return}if(!c||tt.target!==n){h&&(h=null,n.style.cursor="",ut(),ct());return}const ot=Ft(tt.clientX,tt.clientY);ot!==h&&(h=ot,ct()),ot?(n.style.cursor="grab",Q(ot,tt.clientX,tt.clientY)):(n.style.cursor="",ut())},Qt=()=>{f&&(clearTimeout(f),f=null),u&&(u=null,H=null,s.enabled=!0,n.style.cursor=h?"grab":"",d?ft(d):h||ut(),ct())},Wt=tt=>{const ot=u??d;if(!ot||!c)return;tt.preventDefault(),tt.stopImmediatePropagation();const dt=ot.spec.id,Mt=Kr[dt]??{min:-1.6,max:1.6},yt=(tt.deltaY>0?-1:1)*(tt.shiftKey?.004:.02);o[dt]=Fe.clamp((o[dt]??0)+yt,Mt.min,Mt.max),a(),ft(ot)},ne=tt=>{tt.key==="Escape"&&d&&(d=null,ct(),ut())};return n.addEventListener("pointerdown",Rt,!0),n.addEventListener("wheel",Wt,{capture:!0,passive:!1}),window.addEventListener("pointermove",$t),window.addEventListener("pointerup",Qt),window.addEventListener("pointercancel",Qt),window.addEventListener("keydown",ne),{setVisible(tt){c=tt,y.visible=tt,tt||(u&&Qt(),d=null,h=null,n.style.cursor="",ut(),ct())},setLang(tt){l=tt},update(){if(c)for(const tt of _)tt.twist?(r.getBoneWorldPosition(tt.twist.baseBone,U),r.getBoneWorldQuaternion(tt.twist.boneName,k),z.set(...tt.twist.offset).applyQuaternion(k),tt.group.position.copy(U).add(z)):tt.spec.offset&&tt.spec.baseBone?(r.getBoneWorldPosition(tt.spec.baseBone,U),r.getBoneWorldQuaternion(tt.spec.controlBone,k),z.set(...tt.spec.offset).applyQuaternion(k),tt.group.position.copy(U).add(z)):(r.getBoneWorldPosition(tt.spec.endBone,U),tt.group.position.copy(U)),tt.ringMesh.quaternion.copy(e.quaternion)},dispose(){f&&clearTimeout(f),n.removeEventListener("pointerdown",Rt,!0),n.removeEventListener("wheel",Wt,{capture:!0}),window.removeEventListener("pointermove",$t),window.removeEventListener("pointerup",Qt),window.removeEventListener("pointercancel",Qt),window.removeEventListener("keydown",ne),t.remove(y),A.remove(),S.dispose(),v.dispose(),M.dispose(),w.dispose();for(const tt of _)tt.dotMat.dispose(),tt.ringMat.dispose()}}}const Hp=16096779,y1=16498468,v1=15680580,M1=450,S1=50;function b1(i){const{scene:t,camera:e,domElement:n,orbitControls:s}=i;let r=null,o=!1,a=!1,l=-1,c=-1,h=[],u=[];const d=new ii;d.name="PathEditorHandles",d.visible=!1,t.add(d);const f=new Qs(.04,10,10),p=new Qs(.014,14,14),x=new Gn({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1});let g=[];const m=new Map,y=new ze,S=new Lu({color:16096779,transparent:!0,opacity:.95,depthTest:!1}),v=new ql(y,S);v.renderOrder=990,v.frustumCulled=!1,d.add(v);const M=new Ou,w=new Jt,_=new D,b=new D,T=new Gt,E=$=>(($+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;function A(){i.onSelectionChange({nodeIndex:l,segmentIndex:c})}function P(){return JSON.stringify(r)}function I(){r&&(h.push(P()),h.length>S1&&h.shift(),u=[])}function C(){r&&(s1(r),R(),i.onCommit(Rs(r)))}function R(){for(const $ of g)d.remove($.group),$.dotMat.dispose();g=[],m.clear(),r&&(r.nodes.forEach(($,pt)=>{const gt=new ii,O=new Gn({color:Hp,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}),Lt=new Ue(f,x);Lt.renderOrder=996;const Pt=new Ue(p,O);Pt.renderOrder=998,gt.add(Lt,Pt),d.add(gt),g.push({group:gt,hitMesh:Lt,dotMat:O}),m.set(Lt,pt)}),F())}function F(){g.forEach(($,pt)=>{pt===l||pt===H?($.dotMat.color.setHex(v1),$.group.scale.setScalar(1.35)):pt===z?($.dotMat.color.setHex(y1),$.group.scale.setScalar(1.2)):($.dotMat.color.setHex(Hp),$.group.scale.setScalar(1))})}function U(){if(!r||r.nodes.length<2){y.setAttribute("position",new he(new Float32Array(0),3));return}const $=i1(i.getParts(),r,i.getRopeRadius());y.setAttribute("position",new he($,3))}function k(){if(!r)return;const $=i.getParts(),pt=i.getRopeRadius();r.nodes.forEach((gt,O)=>{const Lt=g[O];Lt&&(Ys($,gt,pt,r.interference,!0,2e-4,_),Lt.group.position.copy(_))})}let z=-1,H=-1,G=-1,q=null,lt=0,W=0,Q=!1,ut=0,Et=!1,ft=null;function ct($){const pt=n.getBoundingClientRect();w.x=($.clientX-pt.left)/pt.width*2-1,w.y=-(($.clientY-pt.top)/pt.height)*2+1,M.setFromCamera(w,e)}function Ft($){ct($);const pt=M.intersectObjects(g.map(gt=>gt.hitMesh),!1);return pt.length===0?-1:m.get(pt[0].object)??-1}function Rt($,pt){const gt=_.set(0,0,0).applyMatrix4($.matrix),O=b.set(0,1,0).transformDirection($.matrix).normalize(),Lt=M.ray.origin,Pt=M.ray.direction,kt=new D().subVectors(Lt,gt),ht=Pt.dot(O),Zt=O.dot(kt),wt=Pt.clone().addScaledVector(O,-ht),Ct=kt.clone().addScaledVector(O,-Zt),B=wt.dot(wt),L=2*Ct.dot(wt),Y=Ct.dot(Ct)-pt*pt;let mt;const at=L*L-4*B*Y;if(B<1e-10)return null;if(at>=0){const rt=Math.sqrt(at),St=(-L-rt)/(2*B),V=(-L+rt)/(2*B);if(mt=St>0?St:V,mt<=0)return null}else if(mt=-L/(2*B),mt<=0)return null;const xt=Lt.clone().addScaledVector(Pt,mt),vt=xt.clone().sub(gt),et=vt.dot(O);return vt.addScaledVector(O,-et),vt.lengthSq()>1e-12&&(vt.normalize().multiplyScalar(pt),xt.copy(gt).addScaledVector(O,et).add(vt)),T.copy($.matrix).invert(),xt.applyMatrix4(T)}function $t($){if(!r||H<0)return;const pt=r.nodes[H],gt=i.getParts(),O=gt.find(Zt=>Zt.name===pt.part);if(!O)return;ct($),Ys(gt,pt,i.getRopeRadius(),r.interference,!0,2e-4,_),T.copy(O.matrix).invert();const Lt=_.clone().applyMatrix4(T),Pt=Math.hypot(Lt.x,Lt.z),kt=Rt(O,Math.max(.01,Pt));if(!kt)return;const ht=lu(O,kt,i.getRopeRadius());pt.t=ht.t,pt.theta+=E(ht.theta-ut),ut=ht.theta,Et=!0,U(),k()}function Qt($){if(!r)return;ct($);const pt=i.getRaycastTargets(),gt=M.intersectObjects(pt,!0);if(gt.length===0)return;const O=gt[0].point,Lt=i.getParts();let Pt=null,kt=null,ht=1/0;for(const L of Lt){T.copy(L.matrix).invert();const Y=O.clone().applyMatrix4(T),mt=lu(L,Y,i.getRopeRadius()),at=mt.lift*i.getRopeRadius();at<ht&&(ht=at,Pt=L,kt=mt)}if(!Pt||!kt)return;I();const Zt=c>=0?c+1:r.nodes.length,wt=r.nodes[Zt-1];let Ct=kt.theta;wt&&(Ct=wt.theta+E(Ct-wt.theta));const B={part:Pt.name,t:kt.t,theta:Ct,lift:0,tight:1};r.nodes.splice(Zt,0,B),l=Zt,c=Zt-1,A(),C()}const Wt=$=>{if($.button!==0||!o||!r)return;const pt=Ft($);if(pt>=0){$.stopImmediatePropagation(),G>=0&&G!==pt&&(G=-1),l=pt,c=pt-1>=0?pt-1:0,A(),H=pt,s.enabled=!1,n.style.cursor="grabbing",lt=$.clientX,W=$.clientY,Q=!1,Et=!1,I();const gt=r.nodes[pt],O=i.getParts().find(Lt=>Lt.name===gt.part);if(O){T.copy(O.matrix).invert(),Ys(i.getParts(),gt,i.getRopeRadius(),r.interference,!0,2e-4,_);const Lt=_.clone().applyMatrix4(T);ut=Math.atan2(Lt.z,Lt.x),O.name==="torso"&&(ut=Math.atan2(Lt.z/.92,Lt.x/1.32))}q&&clearTimeout(q),q=setTimeout(()=>{H===pt&&!Q&&(G=pt)},M1),F();return}if(a){Qt($);return}(l>=0||G>=0)&&(l=-1,c=-1,G=-1,A(),F())},ne=$=>{if(!o||!r)return;if(H>=0){Math.hypot($.clientX-lt,$.clientY-W)>5&&(Q=!0),$t($);return}if($.target!==n){z>=0&&(z=-1,n.style.cursor="",F());return}const pt=Ft($);pt!==z&&(z=pt,n.style.cursor=pt>=0?"grab":"",F())},tt=()=>{q&&(clearTimeout(q),q=null),!(H<0)&&(H=-1,s.enabled=!0,n.style.cursor="",Et?C():h.pop(),Et=!1,F())},ot=()=>{ft&&clearTimeout(ft),ft=setTimeout(()=>{ft=null,C()},250)},dt=$=>{const pt=H>=0?H:G;if(!o||!r||pt<0)return;$.preventDefault(),$.stopImmediatePropagation(),ft===null&&I();const gt=r.nodes[pt],O=$.deltaY>0?-1:1;$.altKey?gt.theta+=O*($.shiftKey?.002:.017):gt.t=Fe.clamp(gt.t+O*($.shiftKey?.001:.005),0,1),U(),k(),ot()},Mt=$=>{if(!o||!r)return;const pt=$.ctrlKey||$.metaKey;pt&&$.key.toLowerCase()==="z"?($.preventDefault(),$.shiftKey?yt.redo():yt.undo()):pt&&$.key.toLowerCase()==="y"?($.preventDefault(),yt.redo()):$.key==="Delete"||$.key==="Backspace"?l>=0&&($.preventDefault(),yt.deleteSelectedNode()):$.key==="Escape"&&(G=-1,l=-1,c=-1,A(),F())};n.addEventListener("pointerdown",Wt,!0),n.addEventListener("wheel",dt,{capture:!0,passive:!1}),window.addEventListener("pointermove",ne),window.addEventListener("pointerup",tt),window.addEventListener("pointercancel",tt),window.addEventListener("keydown",Mt);const yt={setPath($){r=$?Rs($):null,l=-1,c=-1,h=[],u=[],G=-1,H=-1,R(),U(),k(),A()},getPath:()=>r?Rs(r):null,setVisible($){o=$,d.visible=$,!$&&H>=0&&tt()},setAddMode($){a=$},update(){!o||!r||(k(),U())},undo(){!r||h.length===0||(u.push(P()),r=JSON.parse(h.pop()),l=Math.min(l,r.nodes.length-1),C(),A())},redo(){!r||u.length===0||(h.push(P()),r=JSON.parse(u.pop()),l=Math.min(l,r.nodes.length-1),C(),A())},deleteSelectedNode(){!r||l<0||r.nodes.length<=2||(I(),r.nodes.splice(l,1),r.spans={},l=Math.min(l,r.nodes.length-1),c=Math.max(0,l-1),C(),A())},insertMidpoint(){if(!r||c<0||c>=r.nodes.length-1)return;const $=r.nodes[c],pt=r.nodes[c+1];I(),r.nodes.splice(c+1,0,{part:($.part===pt.part,$.part),t:($.t+pt.t)/2,theta:($.theta+pt.theta)/2,lift:($.lift+pt.lift)/2,tight:(($.tight??1)+(pt.tight??1))/2}),l=c+1,C(),A()},addTurn(){if(!r||c<0||c>=r.nodes.length-1)return;const $=r.nodes[c],pt=r.nodes[c+1];if($.part!==pt.part)return;I();const gt=pt.theta-$.theta,O=gt!==0?Math.sign(gt):1,Lt={part:$.part,t:($.t+pt.t)/2,theta:$.theta+gt/2+Math.PI*2*O,lift:($.lift+pt.lift)/2,tight:(($.tight??1)+(pt.tight??1))/2};r.nodes.splice(c+1,0,Lt);for(let Pt=c+2;Pt<r.nodes.length;Pt++)r.nodes[Pt].theta+=Math.PI*2*O;l=c+1,C(),A()},reverseSegment(){if(!r||c<0||c>=r.nodes.length-1)return;const $=r.nodes[c],pt=r.nodes[c+1];if($.part!==pt.part)return;I();const gt=pt.theta-$.theta;pt.theta=$.theta-gt;for(let O=c+2;O<r.nodes.length;O++)r.nodes[O].theta-=2*gt;C()},setSelectedNode($){!r||l<0||(I(),Object.assign(r.nodes[l],$),C())},setSelectedSpan($){!r||c<0||(I(),r.spans=r.spans??{},r.spans[c]={...Ql(r,c),...$},C())},getSelection:()=>({nodeIndex:l,segmentIndex:c}),dispose(){q&&clearTimeout(q),ft&&clearTimeout(ft),n.removeEventListener("pointerdown",Wt,!0),n.removeEventListener("wheel",dt,{capture:!0}),window.removeEventListener("pointermove",ne),window.removeEventListener("pointerup",tt),window.removeEventListener("pointercancel",tt),window.removeEventListener("keydown",Mt),t.remove(d),f.dispose(),p.dispose(),x.dispose(),y.dispose(),S.dispose();for(const $ of g)$.dotMat.dispose()}};return yt}function w1(i){const{scene:t,camera:e,domElement:n,orbitControls:s,sim:r}=i;let o=r,a="drag",l=!1,c=.068,h=!1;const u=new D,d=new D,f=new D(0,0,1),p=new zn,x=new Ou,g=new Jt,m=new D,y=new Ue(new Qs(.012,16,12),new Gn({color:16743252,transparent:!0,opacity:.75,depthTest:!1}));y.visible=!1,y.renderOrder=10,t.add(y);const S=_=>{const b=n.getBoundingClientRect();g.x=(_.clientX-b.left)/b.width*2-1,g.y=-((_.clientY-b.top)/b.height)*2+1,x.setFromCamera(g,e)},v=_=>{if(!l||a==="off"||_.button!==0||!s.enabled)return;S(_);const b=o.raycast(x.ray);b&&(h=!0,s.enabled=!1,u.copy(b.point),d.copy(b.point),f.copy(b.normal),e.getWorldDirection(m),p.setFromNormalAndCoplanarPoint(m.negate(),b.point),y.position.copy(b.point),y.material.color.setHex(a==="drag"?5558783:16739156),y.visible=!0,n.setPointerCapture(_.pointerId))},M=_=>{if(h){if(S(_),a==="drag")x.ray.intersectPlane(p,d),y.position.copy(d);else if(a==="poke"){const b=o.raycast(x.ray);b&&(u.copy(b.point),f.copy(b.normal),y.position.copy(b.point))}}},w=_=>{h&&(h=!1,s.enabled=!0,y.visible=!1,_&&n.hasPointerCapture(_.pointerId)&&n.releasePointerCapture(_.pointerId))};return n.addEventListener("pointerdown",v),n.addEventListener("pointermove",M),n.addEventListener("pointerup",w),n.addEventListener("pointercancel",w),{setMode(_){a=_,a==="off"&&w()},setRadius(_){c=_},setEnabled(_){l=_,l||w()},setSim(_){o=_,w()},applyActiveForce(){!h||!l||(a==="drag"?o.applyDrag(u.x,u.y,u.z,d.x,d.y,d.z,c,480):a==="poke"&&o.applyPoke(u.x,u.y,u.z,f.x,f.y,f.z,c*.72,18))},getGpuToolState(){return!h||!l||a==="off"?{mode:0,anchorX:0,anchorY:0,anchorZ:0,targetX:0,targetY:0,targetZ:0,radius:c,strength:0}:a==="drag"?{mode:1,anchorX:u.x,anchorY:u.y,anchorZ:u.z,targetX:d.x,targetY:d.y,targetZ:d.z,radius:c,strength:480}:{mode:2,anchorX:u.x,anchorY:u.y,anchorZ:u.z,targetX:f.x,targetY:f.y,targetZ:f.z,radius:c*.72,strength:18}},dispose(){w(),n.removeEventListener("pointerdown",v),n.removeEventListener("pointermove",M),n.removeEventListener("pointerup",w),n.removeEventListener("pointercancel",w),t.remove(y),y.geometry.dispose(),y.material.dispose()}}}const T1=1/60,E1=2,_e=await $u.load("/silkcord/public/models/fem_vroid.vrm"),Is=tT();document.body.appendChild(Is.domElement);const zl=await eT(Is),Ke=new F0;Ke.background=new ee(2106411);const ls=new Un(45,window.innerWidth/window.innerHeight,.05,50);ls.position.set(.9,1.2,2.2);const Cs=new kS(ls,Is.domElement);Cs.target.set(0,.95,0);Cs.update();Ke.add(new b_(16185599,3883084,1.05));const hs=new Fu(16775149,2.05);hs.position.set(2.2,4,3);hs.castShadow=!0;hs.shadow.mapSize.set(2048,2048);hs.shadow.camera.left=-2;hs.shadow.camera.right=2;hs.shadow.camera.top=2.5;hs.shadow.camera.bottom=-.5;hs.shadow.bias=-4e-4;Ke.add(hs);const fg=new Fu(12375807,.85);fg.position.set(-2.4,2.2,-2.5);Ke.add(fg);const Zu=new Ue(new ia(12,12),new ki({color:2896186,roughness:.95}));Zu.rotation.x=-Math.PI/2;Zu.receiveShadow=!0;Ke.add(Zu);const Vl=new jw(_e.mesh,new ki({color:15131099,roughness:.55,metalness:.02}));Ke.add(_e.root);Ke.add(Vl.mesh);const Bn=qw(_e.skinMesh),nn=new Float32Array(Bn.data.restPositions.length),Ln=new Float32Array(Bn.data.restNormals.length);Bn.skinToWorld(nn,Ln);const Kn=new rg(Bn.data,nn,Ln),Wn=await jl.create(Bn.data,nn,Ln),tc=new sg(Kn,Bn.data);Ke.add(tc.mesh);const Le=new Ww,cs=new rg(Le.data,Le.posedPositions,Le.posedNormals),Jr=await jl.create(Le.data,Le.posedPositions,Le.posedNormals),ra=new sg(cs,Le.data);ra.mesh.visible=!1;Ke.add(ra.mesh);const Zr=w1({scene:Ke,camera:ls,domElement:Is.domElement,orbitControls:Cs,sim:Kn});function hu(){return j.bodyMode==="procedural"?cs:Kn}function uu(){return j.bodyMode==="procedural"?Jr:Wn}function Ks(){return j.bodyMode==="vrm_soft"?Kn:j.bodyMode==="procedural"?cs:_e.collider}function ss(){return j.bodyMode==="procedural"?Le.parts:_e.parts}const ju=new ki({color:11569754,roughness:.85,vertexColors:!0}),Qn=new ki({color:7111324,roughness:.88,metalness:.02,side:Vn}),pg={value:.7};Qn.onBeforeCompile=i=>{i.uniforms.uClothSheen=pg,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float aStrain;
varying float vStrain;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStrain = aStrain;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vStrain;
uniform float uClothSheen;`).replace("#include <color_fragment>",`#include <color_fragment>
      {
        float strainN = clamp(vStrain / 0.30, 0.0, 1.0);
        diffuseColor.a *= 1.0 - strainN * 0.45 * uClothSheen;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.3 + vec3(0.04), strainN * uClothSheen * 0.55);
      }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor, 0.22, clamp(vStrain / 0.25, 0.0, 1.0) * uClothSheen);`)};Qn.customProgramCacheKey=()=>"cloth-sheen-v1";const j={pose:{shoulderL:.15,shoulderL_fwd:.25,elbowL:.45,shoulderL_rot:0,elbowL_rot:0,shoulderR:0,shoulderR_fwd:0,elbowR:0,shoulderR_rot:0,elbowR_rot:0,hipL:0,hipL_abd:0,kneeL:0,hipL_rot:0,hipR:0,hipR_abd:0,kneeR:0,hipR_rot:0,spine:0},pattern:"crisscross",knot:"none",part:"forearmL",turns:3,from:.2,to:.8,interference:.002,turnPos:[],turnTight:[],crossFlip:!1,ropeRadius:.005,clothPreset:"none",clothDenier:40,clothSheen:.7,tightness:.9,friction:.75,skinSoftness:.7,showTension:!1,showPressure:!1,pressureMapMode:"off",showJointHandles:!0,bodyMode:"vrm_soft",tissueTool:"drag",tissueView:"clay",tissueRadius:.068,tissueStiffness:1,tissueDamping:.22,tissueBulge:.75,tissueCreep:1,torsoBust:1.05,torsoWaist:1,torsoHips:1.05,torsoThigh:1,gpuCompute:Wn!==null,gpuStatus:Wn?`WebGPU Compute · ${Wn.adapterName}`:`${zl.webgl2?"WebGL2":"WebGL"} GPU Shader · ${zl.webglRenderer}`,targetFps:Wn?"120":"60",fpsReadout:"-- fps",pathEditorOn:!1,pathAddMode:!1,customPathName:"",pathNameField:"",nodePartLabel:"",nodeT:0,nodeThetaDeg:0,nodeLift:0,nodeTight:1,spanSlack:1.05,spanTie:!1,spanCinch:1},cn=[],Hl=new ET,jr=new LT;Ke.add(jr.object);jr.syncParts(_e.parts);let je=[],mn=null,ec=!1,Gp=0,ts=null,$s=null;const mg=new URLSearchParams(location.search).has("clothdebug");let bl="",Ro=null;const Gl={distance:0,nx:0,ny:1,nz:0,vx:0,vy:0,vz:0};function wl(i){const t=Ks();let e=1/0,n=-1/0,s=0,r=0;const o=new Array(17).fill(0);for(let a=0;a<i.vertexCount;a++){if(!t.query(i.pos[a*3],i.pos[a*3+1],i.pos[a*3+2],0,.5,Gl)){r++;continue}const l=Gl.distance;l<e&&(e=l),l>n&&(n=l),Math.abs(l)>.02&&(s++,i.vertexCount===952&&o[Math.floor(a%476/28)]++)}return`verts ${i.vertexCount} thick ${(i.thickness*1e3).toFixed(2)}mm min ${(e*1e3).toFixed(1)} max ${(n*1e3).toFixed(1)}mm far ${s} noHit ${r} rowsFar[${o.join(",")}]`}function du(){if($s&&(Ke.remove($s.mesh),$s.dispose(),$s=null),ts=null,j.clothPreset==="none")return;let i;if(j.clothPreset==="stockings"){const t=Ks().renderMesh;t&&(i=new rT(t.positions,t.normals,t.indices))}if(ts=new Zc(Ks(),ss(),{preset:j.clothPreset,denier:j.clothDenier,renderSurface:i}),mg&&(bl=wl(ts),j.clothPreset==="stockings")){const t=new Zc(Ks(),ss(),{preset:j.clothPreset,denier:j.clothDenier,renderSurface:i,calmSteps:0}),e=new Zc(_e.collider,_e.parts,{preset:j.clothPreset,denier:j.clothDenier});bl+=`
NODRAPE: ${wl(t)}
MESHCOL: ${wl(e)}`;const n=ss().find(s=>s.name==="thighL");if(n){const s=Ks(),r=new D,o=[];for(let a=0;a<7;a++){const l=a/7*Math.PI*2,c=n.radiusA+(n.radiusB-n.radiusA)*.16;r.set(c*Math.cos(l),.16*n.length,c*Math.sin(l)).applyMatrix4(n.matrix);const u=s.query(r.x,r.y,r.z,.00114,.06,Gl)?(Gl.distance*1e3).toFixed(0):"M";let d="M";if(i){const f={distance:0,nx:0,ny:1,nz:0};i.query(r.x,r.y,r.z,.2,f)&&(d=(f.distance*1e3).toFixed(0))}o.push(`${u}/${d}`)}bl+=`
RING0 col/rs(mm): ${o.join(" ")}`}}j.clothPreset==="stockings"?(Qn.color.setHex(2038295),Qn.roughness=.55,Qn.transparent=!0,Qn.opacity=Fe.clamp(.35+j.clothDenier*.0045,0,.95)):(Qn.color.setHex(7111324),Qn.roughness=.88,Qn.transparent=!1,Qn.opacity=1),Qn.needsUpdate=!0,$s=new Qw(ts,Qn),Ke.add($s.mesh)}function gg(){for(const t of[Kn,cs])t.config.stiffness=j.tissueStiffness,t.config.damping=j.tissueDamping,t.config.bulgeStrength=j.tissueBulge,t.config.creepRate=j.tissueCreep;Zr.setMode(j.tissueTool),Zr.setRadius(j.tissueRadius),tc.setMode(j.tissueView),ra.setMode(j.tissueView);const i=uu();j.gpuCompute&&!i&&(j.gpuCompute=!1),j.gpuStatus=j.gpuCompute&&i?`WebGPU Compute · ${i.adapterName}`:`${zl.webgl2?"WebGL2":"WebGL"} GPU Shader · ${zl.webglRenderer}`,qn.updateDisplay()}function fu(){const i=j.bodyMode,t=i==="vrm_soft",e=i==="vrm",n=i==="procedural";_e.root.visible=!n,Vl.mesh.visible=e,tc.mesh.visible=t,ra.mesh.visible=n;const s=t||n;Zr.setSim(hu()),Zr.setEnabled(s),er.setVisible(!n&&j.showJointHandles&&!ec),jr.syncParts(ss()),t?(Bn.skinToWorld(nn,Ln),Kn.setRestSurface(nn,Ln),Kn.reset(),Wn?.syncRestSurface(Bn.data,nn,Ln),Wn?.reset(nn)):n&&(cs.reset(),Jr?.reset(Le.posedPositions)),gg(),du(),Ur()}function A1(){for(const{rope:i}of cn)i.setTightness(j.tightness),i.setFriction(j.friction),i.setSkinCompliance(j.skinSoftness*1e-4)}function R1(){ju.color.setHex(j.showTension||j.showPressure?16777215:11569754),Ge.setTensionVisible(j.showTension),Ge.setPressureVisible(j.showPressure||j.pressureMapMode!=="off"),jr.setVisible(j.pressureMapMode!=="off"),pg.value=j.clothSheen,er.setVisible(j.bodyMode==="vrm"&&j.showJointHandles&&!ec)}function _g(){for(const{rope:i,tube:t}of cn)i.dispose(),t.dispose(),Ke.remove(t.mesh);cn.length=0,je=[],Hl.reset(),mn&&(mn=null,Tl(!1))}function Qu(){if(j.bodyMode!=="procedural"&&Wl(!1),j.turnPos.length>0||j.turnTight.length>0){const r=Math.max(1,Math.round(j.turns));if(j.turnPos.length!==r&&(j.turnPos=Array.from({length:r},(o,a)=>j.from+(j.to-j.from)*((a+.5)/r))),j.turnTight.length!==r){const o=j.turnTight;j.turnTight=Array.from({length:r},(a,l)=>o[l]??1)}}const i=j.pattern==="torso_harness"||j.pattern==="arms_torso",t=new ug(Ks(),ss(),j,{radius:j.ropeRadius,segmentLength:i?.015:.01,friction:j.friction,skinCompliance:j.skinSoftness*1e-4,tightness:j.tightness,cinchDuration:.6,particleMass:.002,bindAnchors:!0}),e=new ig(t.particleCount,t.radius,ju);if(Ke.add(e.mesh),cn.push({rope:t,tube:e}),j.pattern==="figure8_wrists"&&!je.some(r=>r.id===Zi.id)&&je.push(Zs(_e.parts,Zi.id,Zi.partA,Zi.atA,Zi.partB,Zi.atB,1)),j.pattern==="futomomo"){const r=xT(j.part.endsWith("R")?"R":"L");je.some(o=>o.id===r.id)||je.push(Zs(_e.parts,r.id,r.partA,r.atA,r.partB,r.atB,.9))}j.pattern==="figure8_shins"&&!je.some(r=>r.id===ji.id)&&je.push(Zs(_e.parts,ji.id,ji.partA,ji.atA,ji.partB,ji.atB,1));const n=r=>{for(const o of r)je.some(a=>a.id===o.id)||je.push(o)};j.pattern==="takatekote"&&n(gT(_e.parts,1)),j.pattern==="ebi"&&n(_T(_e.parts,.7));const s=r=>je.some(o=>o.id===r);if(s(Zi.id)&&s(ji.id)&&!s("hogtie-connector-l"))for(const r of mT(_e.parts,.9))s(r.id)||je.push(r)}function Ur(){_g(),Qu()}function Ho(i,t){if(t&&(t.rope.dispose(),t.tube.dispose(),Ke.remove(t.tube.mesh),t.tieIds)){const l=t.tieIds;je=je.filter(c=>!l.includes(c.id))}const e=n1(ss(),i,j.ropeRadius,.01),n=new ug(Ks(),ss(),{part:i.nodes[0].part,pattern:"helix",turns:1,from:0,to:1,interference:i.interference,knot:i.knot??"none"},{radius:j.ropeRadius,segmentLength:.01,friction:j.friction,skinCompliance:j.skinSoftness*1e-4,tightness:j.tightness,cinchDuration:.6,particleMass:.002,bindAnchors:!0,preGenerated:e}),s=new ig(n.particleCount,n.radius,ju);Ke.add(s.mesh);const r=t?t.tieIds?.[0]?.split(":")[1]??String(++Gp):String(++Gp),o=[];for(let l=0;l<i.nodes.length-1;l++){const c=i.nodes[l],h=i.nodes[l+1];if(c.part===h.part)continue;const u=Ql(i,l);if(!u.tie)continue;const d=`pathspan:${r}:${l}`;je.push(Zs(_e.parts,d,c.part,c.t,h.part,h.t,u.cinch)),o.push(d)}if(t)return t.rope=n,t.tube=s,t.path=Rs(i),t.tieIds=o,t.peakEma=void 0,s.mesh.visible=!t.editing,t;const a={rope:n,tube:s,path:Rs(i),tieIds:o};return cn.push(a),a}function xg(){const i=j.part;return{version:1,name:Ae[Js].pathEditor.newPathName,interference:j.interference??.002,knot:"none",nodes:[{part:i,t:j.from,theta:0,lift:0,tight:1},{part:i,t:(j.from+j.to)/2,theta:Math.PI*2,lift:0,tight:1},{part:i,t:j.to,theta:Math.PI*4,lift:0,tight:1}]}}function yg(i){return Ae[Js].pathEditor.hint.replace("{name}",i)}function Tl(i){ec=i,j.pathEditorOn=i,i?(mn=[...cn].reverse().find(t=>t.path)??null,mn||(mn=Ho(xg())),mn.editing=!0,mn.tube.mesh.visible=!1,gn.setPath(mn.path),gn.setAddMode(j.pathAddMode),gn.setVisible(!0),er.setVisible(!1),Ge.setEditorHint(yg(mn.path.name))):(mn&&(mn.editing=!1,mn.tube.mesh.visible=!0),mn=null,gn.setVisible(!1),gn.setPath(null),er.setVisible(j.bodyMode==="vrm"&&j.showJointHandles),Ge.setEditorHint(null)),qn.updateDisplay()}const oa=QT();let Js=oa;function Wl(i){const t=ag[j.pattern];if(t.fixedPart?j.part=t.fixedPart:t.allowedParts&&!t.allowedParts.includes(j.part)&&(j.part=t.allowedParts[0]),qn.setPartConstraints(t.fixedPart?[t.fixedPart]:t.allowedParts??null,!!t.fixedPart),i&&(t.turns!==void 0&&(j.turns=t.turns),t.from!==void 0&&(j.from=t.from),t.to!==void 0&&(j.to=t.to),t.pose||t.poseFor)){for(const e of Object.keys(j.pose))j.pose[e]=0;Object.assign(j.pose,lg(t,j.part)),Object.assign(ei,j.pose),_e.setPose(ei),_e.update(),j.bodyMode==="vrm_soft"&&(Bn.skinToWorld(nn,Ln),Kn.setRestSurface(nn,Ln),Kn.reset(),Wn?.syncRestSurface(Bn.data,nn,Ln),Wn?.reset(nn))}qn.updateDisplay()}const qn=l1(j,_e.parts.map(i=>i.name),{onPatternChange:()=>{Ge.setActivePreset(null),Wl(!0),Ur()},onRebuild:()=>{Ge.setActivePreset(null),Ur()},onAddRope:()=>{Ge.setActivePreset(null),Qu()},onNewCustomPath:()=>{Ge.setActivePreset(null),Ho(xg()),Tl(!0)},onBuildCustomPath:i=>{Ge.setActivePreset(null),Ho(Rs(i))},onDecomposeCopy:()=>{Ge.setActivePreset(null);try{const i=r1(ss(),j,j.ropeRadius,.01);i.name=`${Ae[Js].patterns[j.pattern]??j.pattern} ${Ae[Js].pathEditor.copySuffix}`,qn.addCustomPath(i),Ho(i),Tl(!0)}catch{}},onTogglePathEditor:i=>Tl(i),onPathAddMode:i=>gn.setAddMode(i),onPathUndo:()=>gn.undo(),onPathRedo:()=>gn.redo(),onPathDeleteNode:()=>gn.deleteSelectedNode(),onPathInsertMidpoint:()=>gn.insertMidpoint(),onPathAddTurn:()=>gn.addTurn(),onPathReverseSegment:()=>gn.reverseSegment(),onPathNodeEdit:i=>gn.setSelectedNode(i),onPathSpanEdit:i=>gn.setSelectedSpan(i),onPathSaveRequest:()=>{const i=gn.getPath();i&&(j.pathNameField.trim()&&(i.name=j.pathNameField.trim()),qn.addCustomPath(i))},onClearRopes:()=>{Ge.setActivePreset(null),_g()},onClothChange:()=>{Ge.setActivePreset(null),du()},onMeasureRom:()=>{const i=IT(_e,ei,{ties:je}),t=n=>n.capped?"≥90°":`${n.degrees}°${n.blocker?` ⛔ ${n.blocker.replace(/^tie:/,"")}`:""}`,e=[];for(const[n,s]of Object.entries(i))s.plus.capped&&s.minus.capped||e.push(`${n}: +${t(s.plus)} / −${t(s.minus)}`);Ge.setRomReport(e.length>0?e.slice(0,10):[Ae[Js].romNone])},onValidate:()=>{const i=Ae[Js],t=ng(_e.parts),e=bT({ropes:cn.map(o=>{const a=o.rope.contactDepths();let l=0;for(let c=0;c<a.length;c++)l=Math.max(l,a[c]);return{peakPressurePa:o.peakEma??0,maxDepthMm:l*1e3,knot:o.rope.knotReport()}}),ties:je.map(o=>({id:o.id,violationMm:pT(_e.parts,o)*1e3})),selfCollision:t.length>0?{a:t[0].a,b:t[0].b,depthMm:t[0].depth*1e3}:null,pressureZone:Hl.worst()}),n=(o,a)=>Object.entries(a).reduce((l,[c,h])=>l.replace(`{${c}}`,String(h)),o),s=o=>{const a=o.severity==="ok"?"✓":o.severity==="note"?"•":"⚠",l=o.values;switch(o.code){case"pressure":return`${a} ${n(i.report.pressure,{peak:l.peakKpa,band:i.report.pressureBands[String(l.band)]??String(l.band)})}`;case"pressure-zone":return`${a} ${n(i.report.pressureZone,{part:i.parts[String(l.part)]??String(l.part),peak:l.peakKpa,dose:l.doseKpaS})}`;case"knot-locked":return`${a} ${n(i.report.knotLocked,{kind:i.knots[String(l.kind)]??String(l.kind),latched:l.latched,locking:l.locking})}`;case"knot-friction":return`${a} ${n(i.report.knotFriction,{kind:i.knots[String(l.kind)]??String(l.kind),slip:l.maxSlipMm})}`;case"knot-slipping":return`${a} ${n(i.report.knotSlipping,{kind:i.knots[String(l.kind)]??String(l.kind),slip:l.maxSlipMm})}`;case"knot-none":return`${a} ${i.report.knotNone}`;case"penetration":return`${a} ${n(i.report.penetration,{mm:l.maxMm})}`;case"tie":return`${a} ${n(i.report.tie,{mm:l.worstMm,count:l.count})}`;case"self-collision":return`${a} ${n(i.report.selfCollision,{a:i.parts[String(l.a)]??String(l.a),b:i.parts[String(l.b)]??String(l.b),mm:l.depthMm})}`;case"no-ropes":return`${a} ${i.report.noRopes}`;default:return a}},r=e.overall==="ok"?i.report.overallOk:e.overall==="note"?i.report.overallNote:i.report.overallWarn;Ge.setValidationReport([r,...e.findings.map(s)])},onDemoCorset:()=>{Ge.setActivePreset(null),j.clothPreset="corset_band",j.pattern="torso_harness",j.part="torso",j.turns=3,j.from=.15,j.to=.58,j.tightness=.9,du(),Ur(),qn.updateDisplay()},onSimParamChange:A1,onDisplayChange:R1,onBodyModeChange:fu,onTissueParamChange:gg,onTorsoShapeChange:()=>{Le.rebuild({bust:j.torsoBust,waist:j.torsoWaist,hips:j.torsoHips,thigh:j.torsoThigh}),cs.setRestSurface(Le.posedPositions,Le.posedNormals),cs.reset(),Jr?.syncRestSurface(Le.data,Le.posedPositions,Le.posedNormals),Jr?.reset(Le.posedPositions),j.bodyMode==="procedural"&&Ur()},onJiggleImpulse:()=>{j.bodyMode==="vrm"&&(j.bodyMode="vrm_soft",fu());const i=uu();j.gpuCompute&&i&&i.isHealthy?i.queueImpulse(.45,-.32,.38):hu().applyImpulse(.45,-.32,.38)},onResetTissue:()=>{hu().reset();const i=j.bodyMode==="procedural"?Le.posedPositions:nn;uu()?.reset(i)}},oa),Ge=u1(oa,j.showTension,{onLangChange:i=>{Js=i,t1(i),Ge.setLang(i),qn.setLang(i),er.setLang(i),ec&&mn?.path&&Ge.setEditorHint(yg(mn.path.name))},onSelectPreset:i=>{h1(j,i),Wl(!1),Object.assign(ei,j.pose),_e.setPose(ei),_e.update(),j.bodyMode==="vrm_soft"&&(Bn.skinToWorld(nn,Ln),Kn.setRestSurface(nn,Ln),Kn.reset(),Wn?.syncRestSurface(Bn.data,nn,Ln),Wn?.reset(nn)),Ur(),i==="hogtiePreset"&&(j.pattern="figure8_shins",j.part="shinL",Qu(),j.pattern="figure8_wrists",j.part="forearmL",Wl(!1)),qn.updateDisplay(),Ge.setActivePreset(i)},onResetCamera:()=>{ls.position.set(.9,1.2,2.2),Cs.target.set(0,.95,0),Cs.update()}}),er=x1({scene:Ke,camera:ls,domElement:Is.domElement,orbitControls:Cs,body:_e,pose:j.pose,initialLang:oa,onPoseChange:()=>{Ge.setActivePreset(null),qn.updateDisplay()}}),gn=b1({scene:Ke,camera:ls,domElement:Is.domElement,orbitControls:Cs,getParts:()=>ss(),getRaycastTargets:()=>[_e.root],getRopeRadius:()=>j.ropeRadius,onCommit:i=>{mn&&Ho(i,mn)},onSelectionChange:i=>{qn.setEditorSelection(i,gn.getPath())},initialLang:oa});_e.setPose(j.pose);_e.update();fu();er.setVisible(j.bodyMode!=="procedural"&&j.showJointHandles);window.addEventListener("resize",()=>{ls.aspect=window.innerWidth/window.innerHeight,ls.updateProjectionMatrix(),Is.setSize(window.innerWidth,window.innerHeight)});const P1=new z_,ei={...j.pose},Wp=dT();let Po={...j.pose},Xp="",qp=-1e3,dl=0,C1=0,$p=-1,Yp=-1,ih=0,sh=0,rh=performance.now();function Kp(i,t,e){if(i.config.substeps=j.targetFps==="120"?2:3,j.gpuCompute&&t&&t.isHealthy){if(ih++,t.dispatchStep(e,i.config,Zr.getGpuToolState(),cn.map(n=>n.rope)),t.consumeLatest(i.renderMesh.positions,i.compression,i.bulge,i.creep)){const n=cn.length>0?ih%2===0:ih%6===0;i.commitExternalUpdate(n)}}else j.gpuCompute&&t&&!t.isHealthy&&(j.gpuCompute=!1,j.gpuStatus=`CPU Fallback (${t.errorReason||"WebGPU error"})`,qn.updateDisplay()),Zr.applyActiveForce(),i.applyRopeContacts(cn.map(n=>n.rope)),i.step(e)}function vg(){const i=j.targetFps==="120"?.008333333333333333:T1,t=j.targetFps==="120"?3:4;dl+=Math.min(P1.getDelta(),.05);let e=0;for(;dl>=i&&e<t;){const s=je.map(o=>o.id).join(",")+"|"+Object.values(j.pose).map(o=>o.toFixed(4)).join(",");s!==Xp&&performance.now()-qp>80&&(Po={...j.pose},bp(_e,Po,{ties:je,iterations:30,tolerance:8e-4,limits:Kr}),Xp=s,qp=performance.now()),uT(ei,Po,E1*i,Wp.scales(Po));const r={...ei};if(bp(_e,ei,{ties:je,iterations:5,limits:Kr}),Wp.observe(r,ei,Po),j.bodyMode==="procedural"){Le.setPose(ei),Le.update();const o=Le.surfaceVersion;o!==$p&&(cs.setRestSurface(Le.posedPositions,Le.posedNormals),Jr?.syncRestSurface(Le.data,Le.posedPositions,Le.posedNormals),$p=o),Kp(cs,Jr,i)}else if(j.bodyMode==="vrm_soft"){_e.setPose(ei),_e.updatePartsOnly();const o=_e.poseVersion;o!==Yp&&(Bn.skinToWorld(nn,Ln),Kn.setRestSurface(nn,Ln),Wn?.syncRestSurface(Bn.data,nn,Ln),Yp=o),Kp(Kn,Wn,i)}else _e.setPose(ei),_e.update();for(const o of cn)o.editing||o.rope.step(i);ts&&(ts.step(i),cn.length>0&&oT(cn.map(o=>o.rope),ts,2)),dl-=i,e++}e===t&&(dl=0),sh++;const n=performance.now();if(n-rh>=500){const s=Math.round(sh*1e3/(n-rh));j.fpsReadout=`${s} fps (${j.targetFps} Hz target)`,qn.updateGpuStatusDisplay(),sh=0,rh=n}if(j.bodyMode==="procedural"?ra.update():j.bodyMode==="vrm_soft"?tc.update():(Vl.applyIndentation(cn.map(s=>s.rope)),Vl.update()),++C1%6===0){const r=ng(_e.parts).filter(o=>o.depth>.004)[0];Ge.setCollisionWarning(r?{a:r.a,b:r.b,depthMm:r.depth*1e3}:null),Ge.setKnotStatus(cn.map(o=>o.rope.knotReport()).find(o=>o)??null);for(const o of cn){const a=Array.from(o.rope.contactPressures()).sort((h,u)=>u-h),l=a.slice(0,Math.min(3,a.length)),c=l.length>0?l.reduce((h,u)=>h+u,0)/l.length:0;o.peakEma=o.peakEma===void 0?c:Math.max(o.peakEma*.9,c)}for(const o of cn){if(o.editing)continue;const a=Math.max(500,2*(o.peakEma??0));for(const l of o.rope.pressureSamples())Hl.record(l.part,l.t,l.theta,Math.min(l.pressurePa,a),.1)}j.pressureMapMode!=="off"&&jr.update(Hl,j.pressureMapMode)}$s?.update();for(const{rope:s,tube:r}of cn)j.showPressure?r.update(s.positions(),s.edgePressures(),9800):j.showTension?r.update(s.positions(),s.edgeTensions()):r.update(s.positions(),null);Cs.update(),er.update(),gn.update(),jr.updateMatrices(),mg&&ts&&(Ro||(Ro=document.createElement("div"),Ro.style.cssText="position:fixed;left:8px;top:8px;z-index:99;background:rgba(0,0,0,.85);color:#0f0;font:12px monospace;padding:8px;white-space:pre-wrap;max-width:90vw",document.body.appendChild(Ro)),Ro.textContent=`mode ${j.bodyMode} fps ${j.targetFps}
BUILD: ${bl}
NOW: ${wl(ts)}`),Is.render(Ke,ls),requestAnimationFrame(vg)}vg();
