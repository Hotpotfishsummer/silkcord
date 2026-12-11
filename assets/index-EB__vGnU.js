(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const aa="187",Vr={ROTATE:0,DOLLY:1,PAN:2},Or={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ng=0,dd=1,Fg=2,Tl=1,lm=2,Fo=3,Mi=0,Fn=1,$n=2,Hr=0,zo=1,fd=2,pd=3,md=4,Ug=5,Br=100,Bg=101,Og=102,kg=103,zg=104,Vg=200,Hg=201,Gg=202,Wg=203,cm=204,hm=205,Xg=206,qg=207,$g=208,Yg=209,Kg=210,Jg=211,Zg=212,jg=213,Qg=214,_h=0,xh=1,yh=2,Ko=3,vh=4,Mh=5,Sh=6,bh=7,um=0,t0=1,e0=2,cs=0,dm=1,fm=2,pm=3,Tu=4,mm=5,gm=6,_m=7,Bl="attached",n0="detached",xm=300,qr=301,Jo=302,pc=303,mc=304,$r=1e3,Ui=1001,Ol=1002,tn=1003,ym=1004,Uo=1005,yn=1006,El=1007,Bi=1008,Yn=1009,vm=1010,Mm=1011,Zo=1012,Eu=1013,Vi=1014,oi=1015,Hi=1016,Au=1017,Ru=1018,Yr=1020,Sm=35902,bm=35899,wm=1021,Tm=1022,yi=1023,Fs=1026,Is=1027,Pu=1028,Cu=1029,er=1030,Lu=1031,Iu=1033,Al=33776,Rl=33777,Pl=33778,Cl=33779,wh=35840,Th=35841,Eh=35842,Ah=35843,Rh=36196,Ph=37492,Ch=37496,Lh=37488,Ih=37489,kl=37490,Dh=37491,Nh=37808,Fh=37809,Uh=37810,Bh=37811,Oh=37812,kh=37813,zh=37814,Vh=37815,Hh=37816,Gh=37817,Wh=37818,Xh=37819,qh=37820,$h=37821,Yh=36492,Kh=36494,Jh=36495,Zh=36283,jh=36284,zl=36285,Qh=36286,jo=2300,Qo=2301,gc=2302,gd=2303,_d=2400,xd=2401,yd=2402,i0=2500,s0=0,Em=1,tu=2,r0=3200,eu=0,o0=1,Ls="",xn="srgb",Zn="srgb-linear",Vl="linear",Se="srgb",_c=7680,a0=519,l0=512,c0=513,h0=514,Am=515,u0=516,d0=517,Rm=518,Pm=519,Cm=35044,ci=35048,vd="300 es",vi=2e3,ta=2001;function f0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function p0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function m0(){const i=ea("canvas");return i.style.display="block",i}const Md={};function Hl(...i){const t="THREE."+i.shift();console.log(t,...i)}function Lm(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Zt(...i){i=Lm(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=Lm(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gr(...i){const t=i.join(" ");t in Md||(Md[t]=!0,Zt(...i))}function g0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const _0={[_h]:_h,[yh]:Sh,[vh]:vh,[Ko]:Mh,[xh]:xh,[Sh]:yh,[bh]:bh,[Mh]:Ko};class Bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sd=1234567;const Vo=Math.PI/180,Kr=180/Math.PI;function Xi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function Du(i,t){return(i%t+t)%t}function x0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function y0(i,t,e){return i!==t?(e-i)/(t-i):0}function Ho(i,t,e){return(1-e)*i+e*t}function v0(i,t,e,n){return Ho(i,t,1-Math.exp(-e*n))}function M0(i,t=1){return t-Math.abs(Du(i,t*2)-t)}function S0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function b0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function w0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function T0(i,t){return i+Math.random()*(t-i)}function E0(i){return i*(.5-Math.random())}function A0(i){i!==void 0&&(Sd=i);let t=Sd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function R0(i){return i*Vo}function P0(i){return i*Kr}function C0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function L0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Im(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I0(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*u,a*c);break;default:Zt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function nc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nu(i,t){if(t.constructor===Float32Array)return i;const e=nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Fu(i,t){if(t.constructor===Float32Array)return i;const e=nc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const Fe={DEG2RAD:Vo,RAD2DEG:Kr,generateUUID:Xi,clamp:re,euclideanModulo:Du,mapLinear:x0,inverseLerp:y0,lerp:Ho,damp:v0,pingpong:M0,smoothstep:S0,smootherstep:b0,randInt:w0,randFloat:T0,randFloatSpread:E0,seededRandom:A0,degToRad:R0,radToDeg:P0,isPowerOfTwo:C0,ceilPowerOfTwo:L0,floorPowerOfTwo:Im,setQuaternionFromProperEuler:I0,normalize:Fu,denormalize:Nu};class jt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class te{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(h!==_||l!==d||c!==f||u!==m){let g=l*d+c*f+u*m+h*_;g<0&&(d=-d,f=-f,m=-m,_=-_,g=-g);let p=1-a;if(g<.9995){const y=Math.acos(g),v=Math.sin(y);p=Math.sin(p*y)/v,a=Math.sin(a*y)/v,l=l*p+d*a,c=c*p+f*a,u=u*p+m*a,h=h*p+_*a}else{l=l*p+d*a,c=c*p+f*a,u=u*p+m*a,h=h*p+_*a;const y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+u*h+l*f-c*d,t[e+1]=l*m+u*d+c*h-a*f,t[e+2]=c*m+u*f+a*d-l*h,t[e+3]=u*m-a*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const xc=new F,bd=new te;class ae{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],y=s[1],v=s[4],M=s[7],b=s[2],E=s[5],x=s[8];return r[0]=o*_+a*y+l*b,r[3]=o*g+a*v+l*E,r[6]=o*p+a*M+l*x,r[1]=c*_+u*y+h*b,r[4]=c*g+u*v+h*E,r[7]=c*p+u*M+h*x,r[2]=d*_+f*y+m*b,r[5]=d*g+f*v+m*E,r[8]=d*p+f*M+m*x,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=e*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yc.makeScale(t,e)),this}rotate(t){return Gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return Gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yc=new ae,wd=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){const i={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ls?Vl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zn]:{primaries:t,whitePoint:n,transfer:Vl,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}const fe=D0();function hs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let lr;class N0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lr===void 0&&(lr=ea("canvas")),lr.width=t.width,lr.height=t.height;const s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ea("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let F0=0;class Uu{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vc(s[o].image)):r.push(vc(s[o]))}else r=vc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function vc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?N0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Zt("Texture: Unable to serialize Texture."),{})}let U0=0;const Mc=new F;class dn extends Bs{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,n=Ui,s=Ui,r=yn,o=Bi,a=yi,l=Yn,c=dn.DEFAULT_ANISOTROPY,u=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Xi(),this.name="",this.source=new Uu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $r:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $r:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=xm;dn.DEFAULT_ANISOTROPY=1;class Pe{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,M=(f+1)/2,b=(p+1)/2,E=(u+d)/4,x=(h+_)/4,S=(m+g)/4;return v>M&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=x/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class B0 extends Bs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uu(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends B0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Dm extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class O0 extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class Vt{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,u,h,d,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,_,g)}set(t,e,n,s,r,o,a,l,c,u,h,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),o=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=o*u,f=o*h,m=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,m=c*u,_=c*h;e[0]=d+_*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=f*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,m=c*u,_=c*h;e[0]=d-_*a,e[4]=-o*h,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*u,f=o*h,m=a*u,_=a*h;e[0]=l*u,e[4]=m*c-f,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*u,e[4]=_-d*h,e[8]=m*h+f,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*h+m,e[10]=d-_*h}else if(t.order==="XZY"){const d=o*l,f=o*c,m=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=o*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(k0,t,z0)}lookAt(t,e,n){const s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),vs.crossVectors(n,Gn),vs.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),vs.crossVectors(n,Gn)),vs.normalize(),_a.crossVectors(Gn,vs),s[0]=vs.x,s[4]=_a.x,s[8]=Gn.x,s[1]=vs.y,s[5]=_a.y,s[9]=Gn.y,s[2]=vs.z,s[6]=_a.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],y=n[3],v=n[7],M=n[11],b=n[15],E=s[0],x=s[4],S=s[8],w=s[12],T=s[1],A=s[5],P=s[9],L=s[13],C=s[2],R=s[6],D=s[10],N=s[14],O=s[3],B=s[7],V=s[11],G=s[15];return r[0]=o*E+a*T+l*C+c*O,r[4]=o*x+a*A+l*R+c*B,r[8]=o*S+a*P+l*D+c*V,r[12]=o*w+a*L+l*N+c*G,r[1]=u*E+h*T+d*C+f*O,r[5]=u*x+h*A+d*R+f*B,r[9]=u*S+h*P+d*D+f*V,r[13]=u*w+h*L+d*N+f*G,r[2]=m*E+_*T+g*C+p*O,r[6]=m*x+_*A+g*R+p*B,r[10]=m*S+_*P+g*D+p*V,r[14]=m*w+_*L+g*N+p*G,r[3]=y*E+v*T+M*C+b*O,r[7]=y*x+v*A+M*R+b*B,r[11]=y*S+v*P+M*D+b*V,r[15]=y*w+v*L+M*N+b*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15],y=l*f-c*d,v=a*f-c*h,M=a*d-l*h,b=o*f-c*u,E=o*d-l*u,x=o*h-a*u;return e*(_*y-g*v+p*M)-n*(m*y-g*b+p*E)+s*(m*v-_*b+p*x)-r*(m*M-_*E+g*x)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],y=e*a-n*o,v=e*l-s*o,M=e*c-r*o,b=n*l-s*a,E=n*c-r*a,x=s*c-r*l,S=u*_-h*m,w=u*g-d*m,T=u*p-f*m,A=h*g-d*_,P=h*p-f*_,L=d*p-f*g,C=y*L-v*P+M*A+b*T-E*w+x*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=(a*L-l*P+c*A)*R,t[1]=(s*P-n*L-r*A)*R,t[2]=(_*x-g*E+p*b)*R,t[3]=(d*E-h*x-f*b)*R,t[4]=(l*T-o*L-c*w)*R,t[5]=(e*L-s*T+r*w)*R,t[6]=(g*M-m*x-p*v)*R,t[7]=(u*x-d*M+f*v)*R,t[8]=(o*P-a*T+c*S)*R,t[9]=(n*T-e*P-r*S)*R,t[10]=(m*E-_*M+p*y)*R,t[11]=(h*M-u*E-f*y)*R,t[12]=(a*w-o*A-l*S)*R,t[13]=(e*A-n*w+s*S)*R,t[14]=(_*v-m*b-g*y)*R,t[15]=(u*b-h*v+d*y)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,_=o*u,g=o*h,p=a*h,y=l*c,v=l*u,M=l*h,b=n.x,E=n.y,x=n.z;return s[0]=(1-(_+p))*b,s[1]=(f+M)*b,s[2]=(m-v)*b,s[3]=0,s[4]=(f-M)*E,s[5]=(1-(d+p))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(m+v)*x,s[9]=(g-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=cr.set(s[0],s[1],s[2]).length();const a=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fi.copy(this);const c=1/o,u=1/a,h=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=u,fi.elements[5]*=u,fi.elements[6]*=u,fi.elements[8]*=h,fi.elements[9]*=h,fi.elements[10]*=h,e.setFromRotationMatrix(fi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=vi,l=!1){const c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===vi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ta)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vi,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===vi)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===ta)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const cr=new F,fi=new Vt,k0=new F(0,0,0),z0=new F(1,1,1),vs=new F,_a=new F,Gn=new F,Ed=new Vt,Ad=new te;class us{constructor(t=0,e=0,n=0,s=us.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ed,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}us.DEFAULT_ORDER="XYZ";class Bu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let V0=0;const Rd=new F,hr=new te,Zi=new Vt,xa=new F,fo=new F,H0=new F,G0=new te,Pd=new F(1,0,0),Cd=new F(0,1,0),Ld=new F(0,0,1),Id={type:"added"},W0={type:"removed"},ur={type:"childadded",child:null},Sc={type:"childremoved",child:null};class Ie extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new F,e=new us,n=new te,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new ae}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Pd,t)}rotateY(t){return this.rotateOnAxis(Cd,t)}rotateZ(t){return this.rotateOnAxis(Ld,t)}translateOnAxis(t,e){return Rd.copy(t).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pd,t)}translateY(t){return this.translateOnAxis(Cd,t)}translateZ(t){return this.translateOnAxis(Ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xa.copy(t):xa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(fo,xa,this.up):Zi.lookAt(xa,fo,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Zi),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Id),ur.child=t,this.dispatchEvent(ur),ur.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(W0),Sc.child=t,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Id),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,t,H0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,G0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ie.DEFAULT_UP=new F(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ai extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}const X0={type:"move"};class bc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(X0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ai;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Nm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},ya={h:0,s:0,l:0};function wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ne{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Du(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wc(o,r,t+1/3),this.g=wc(o,r,t),this.b=wc(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=xn){function n(r){r!==void 0&&parseFloat(r)<1&&Zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){const n=Nm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=Wr(t.r),this.g=Wr(t.g),this.b=Wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return fe.workingToColorSpace(Tn.copy(this),t),Math.round(re(Tn.r*255,0,255))*65536+Math.round(re(Tn.g*255,0,255))*256+Math.round(re(Tn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Tn.copy(this),e);const n=Tn.r,s=Tn.g,r=Tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=xn){fe.workingToColorSpace(Tn.copy(this),t);const e=Tn.r,n=Tn.g,s=Tn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ms),this.setHSL(Ms.h+t,Ms.s+e,Ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ms),t.getHSL(ya);const n=Ho(Ms.h,ya.h,e),s=Ho(Ms.s,ya.s,e),r=Ho(Ms.l,ya.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new ne;ne.NAMES=Nm;class q0 extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new us,this.environmentIntensity=1,this.environmentRotation=new us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const pi=new F,ji=new F,Tc=new F,Qi=new F,dr=new F,fr=new F,Dd=new F,Ec=new F,Ac=new F,Rc=new F,Pc=new Pe,Cc=new Pe,Lc=new Pe;class Ge{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pi.subVectors(t,e),s.cross(pi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pi.subVectors(s,e),ji.subVectors(n,e),Tc.subVectors(t,e);const o=pi.dot(pi),a=pi.dot(ji),l=pi.dot(Tc),c=ji.dot(ji),u=ji.dot(Tc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pc.setScalar(0),Cc.setScalar(0),Lc.setScalar(0),Pc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Lc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pc,r.x),o.addScaledVector(Cc,r.y),o.addScaledVector(Lc,r.z),o}static isFrontFacing(t,e,n,s){return pi.subVectors(n,e),ji.subVectors(t,e),pi.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),pi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ge.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ge.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ge.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ge.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ge.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;dr.subVectors(s,n),fr.subVectors(r,n),Ec.subVectors(t,n);const l=dr.dot(Ec),c=fr.dot(Ec);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,s);const u=dr.dot(Ac),h=fr.dot(Ac);if(u>=0&&h<=u)return e.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(dr,o);Rc.subVectors(t,r);const f=dr.dot(Rc),m=fr.dot(Rc);if(m>=0&&f<=m)return e.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(fr,a);const g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Dd.subVectors(r,s),a=(h-u)/(h-u+(f-m)),e.copy(s).addScaledVector(Dd,a);const p=1/(g+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(dr,o).addScaledVector(fr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class an{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(po),Ma.subVectors(this.max,po),pr.subVectors(t.a,po),mr.subVectors(t.b,po),gr.subVectors(t.c,po),Ss.subVectors(mr,pr),bs.subVectors(gr,mr),Hs.subVectors(pr,gr);let e=[0,-Ss.z,Ss.y,0,-bs.z,bs.y,0,-Hs.z,Hs.y,Ss.z,0,-Ss.x,bs.z,0,-bs.x,Hs.z,0,-Hs.x,-Ss.y,Ss.x,0,-bs.y,bs.x,0,-Hs.y,Hs.x,0];return!Ic(e,pr,mr,gr,Ma)||(e=[1,0,0,0,1,0,0,0,1],!Ic(e,pr,mr,gr,Ma))?!1:(Sa.crossVectors(Ss,bs),e=[Sa.x,Sa.y,Sa.z],Ic(e,pr,mr,gr,Ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ts=[new F,new F,new F,new F,new F,new F,new F,new F],mi=new F,va=new an,pr=new F,mr=new F,gr=new F,Ss=new F,bs=new F,Hs=new F,po=new F,Ma=new F,Sa=new F,Gs=new F;function Ic(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);const a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=t.dot(Gs),c=e.dot(Gs),u=n.dot(Gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const $e=new F,ba=new jt;let $0=0;class he extends Bs{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cm,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?nc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nu(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.array)}}class Fm extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Um extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class vn extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Y0=new an,mo=new F,Dc=new F;class qi{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Y0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mo.subVectors(t,this.center);const e=mo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mo.copy(t.center).add(Dc)),this.expandByPoint(mo.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let K0=0;const ti=new Vt,Nc=new Ie,_r=new F,Wn=new an,go=new an,cn=new F;class ze extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(f0(t)?Um:Fm)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vn(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];go.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Wn.min,go.min),Wn.expandByPoint(cn),cn.addVectors(Wn.max,go.max),Wn.expandByPoint(cn)):(Wn.expandByPoint(go.min),Wn.expandByPoint(go.max))}Wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)cn.fromBufferAttribute(a,c),l&&(_r.fromBufferAttribute(t,c),cn.add(_r)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)a[w]=new F,l[w]=new F;const u=new F,h=new F,d=new F,f=new jt,m=new jt,_=new jt,g=new F,p=new F;function y(w,T,A){c[w]=c[T]=c[A]=1,u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,A),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,T),_.fromBufferAttribute(r,A),h.sub(u),d.sub(u),m.sub(f),_.sub(f);const P=1/(m.x*_.y-_.x*m.y);isFinite(P)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(P),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(P),a[w].add(g),a[T].add(g),a[A].add(g),l[w].add(p),l[T].add(p),l[A].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,T=v.length;w<T;++w){const A=v[w],P=A.start,L=A.count;for(let C=P,R=P+L;C<R;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const M=new F,b=new F,E=new F,x=new F;function S(w){E.fromBufferAttribute(s,w),x.copy(E);const T=a[w];M.copy(T),M.sub(E.multiplyScalar(E.dot(T))).normalize(),b.crossVectors(x,T);const P=b.dot(l[w])<0?-1:1;o.setXYZW(w,M.x,M.y,M.z,P)}for(let w=0,T=n.count;w<T;++w)c[w]&&S(w);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,h=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new he(d,u,h)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class J0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cm,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Nd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const Ln=new F;class Ou{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?nc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Hl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new he(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ou(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Hl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nu(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fu(t,this.data.array)}}const Fc=new F,Z0=new F,j0=new ae;class qn{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Fc.subVectors(n,e).cross(Z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||j0.getNormalMatrix(t),s=this.coplanarPoint(Fc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Q0=0;class ki extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=zo,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cm,this.blendDst=hm,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=a0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_c,this.stencilZFail=_c,this.stencilZPass=_c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new jt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const es=new F,Uc=new F,wa=new F,Ta=new F;class or{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=es.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,e),es.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uc.copy(t).add(e).multiplyScalar(.5),wa.copy(e).sub(t).normalize(),Ta.copy(this.origin).sub(Uc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(wa),a=Ta.dot(this.direction),l=-Ta.dot(wa),c=Ta.lengthSq(),u=Math.abs(1-o*o);let h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){const _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Uc).addScaledVector(wa,d),f}intersectSphere(t,e){if(t.radius<0)return null;es.subVectors(t.center,this.origin);const n=es.dot(this.direction),s=es.dot(es)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,e,n,s,r){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,f=t.z-o.z,m=e.x-o.x,_=e.y-o.y,g=e.z-o.z,p=n.x-o.x,y=n.y-o.y,v=n.z-o.z,M=Math.abs(l),b=Math.abs(c),E=Math.abs(u);let x,S,w,T,A,P,L,C,R,D,N,O;if(M>=b&&M>=E?(w=l,P=h,R=m,O=p,l>=0?(x=c,S=u,T=d,A=f,L=_,C=g,D=y,N=v):(x=u,S=c,T=f,A=d,L=g,C=_,D=v,N=y)):b>=E?(w=c,P=d,R=_,O=y,c>=0?(x=u,S=l,T=f,A=h,L=g,C=m,D=v,N=p):(x=l,S=u,T=h,A=f,L=m,C=g,D=p,N=v)):(w=u,P=f,R=g,O=v,u>=0?(x=l,S=c,T=h,A=d,L=m,C=_,D=p,N=y):(x=c,S=l,T=d,A=h,L=_,C=m,D=y,N=p)),w===0)return null;const B=x/w,V=S/w,G=1/w,X=T-B*P,j=A-V*P,H=L-B*R,K=C-V*R,ot=D-B*O,vt=N-V*O,dt=ot*K-vt*H,ut=X*vt-j*ot,Dt=H*j-K*X;if(s){if(dt<0||ut<0||Dt<0)return null}else if((dt<0||ut<0||Dt<0)&&(dt>0||ut>0||Dt>0))return null;const Pt=dt+ut+Dt;if(Pt===0)return null;const Gt=G*(dt*P+ut*R+Dt*O);return(Pt>0?Gt<0:Gt>0)?null:this.at(Gt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kn extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=um,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fd=new Vt,Ws=new or,Ea=new qi,Ud=new F,Aa=new F,Ra=new F,Pa=new F,Bc=new F,Ca=new F,Bd=new F,La=new F;class Ue extends Ie{constructor(t=new ze,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ca.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Bc.fromBufferAttribute(h,t),o?Ca.addScaledVector(Bc,u):Ca.addScaledVector(Bc.sub(e),u))}e.add(Ca)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(Ea.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Ea,Ud)===null||Ws.origin.distanceToSquared(Ud)>(t.far-t.near)**2))&&(Fd.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(Fd),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,b=v;M<b;M+=3){const E=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);s=Ia(this,p,t,n,c,u,h,E,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const y=a.getX(g),v=a.getX(g+1),M=a.getX(g+2);s=Ia(this,o,t,n,c,u,h,y,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=y,b=v;M<b;M+=3){const E=M,x=M+1,S=M+2;s=Ia(this,p,t,n,c,u,h,E,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const y=g,v=g+1,M=g+2;s=Ia(this,o,t,n,c,u,h,y,v,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function t_(i,t,e,n,s,r,o,a){let l;if(t.side===Fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Mi,a),l===null)return null;La.copy(a),La.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(La);return c<e.near||c>e.far?null:{distance:c,point:La.clone(),object:i}}function Ia(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Aa),i.getVertexPosition(l,Ra),i.getVertexPosition(c,Pa);const u=t_(i,t,e,n,Aa,Ra,Pa,Bd);if(u){const h=new F;Ge.getBarycoord(Bd,Aa,Ra,Pa,h),s&&(u.uv=Ge.getInterpolatedAttribute(s,a,l,c,h,new jt)),r&&(u.uv1=Ge.getInterpolatedAttribute(r,a,l,c,h,new jt)),o&&(u.normal=Ge.getInterpolatedAttribute(o,a,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new F,materialIndex:0};Ge.getNormal(Aa,Ra,Pa,d.normal),u.face=d,u.barycoord=h}return u}const _o=new Pe,Od=new Pe,kd=new Pe,e_=new Pe,zd=new Vt,Da=new F,Oc=new qi,Vd=new Vt,kc=new or;class n_ extends Ue{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Bl,this.bindMatrix=new Vt,this.bindMatrixInverse=new Vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new an),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Da),this.boundingBox.expandByPoint(Da)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Da),this.boundingSphere.expandByPoint(Da)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oc.copy(this.boundingSphere),Oc.applyMatrix4(s),t.ray.intersectsSphere(Oc)!==!1&&(Vd.copy(s).invert(),kc.copy(t.ray).applyMatrix4(Vd),!(this.boundingBox!==null&&kc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,kc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Pe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Bl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===n0?this.bindMatrixInverse.copy(this.bindMatrix).invert():Zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Od.fromBufferAttribute(s.attributes.skinIndex,t),kd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(_o.copy(e),e.set(0,0,0,0)):(_o.set(e.x,e.y,e.z,1),e.set(0,0,0)),_o.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const o=kd.getComponent(r);if(o!==0){const a=Od.getComponent(r);zd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(e_.copy(_o).applyMatrix4(zd),o)}}return e.isVector4&&(e.w=_o.w),e.applyMatrix4(this.bindMatrixInverse)}}class Bm extends Ie{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ku extends dn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=tn,u=tn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Hd=new Vt,i_=new Vt;class zu{constructor(t=[],e=[]){this.uuid=Xi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Vt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Vt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){const a=t[r]?t[r].matrixWorld:i_;Hd.multiplyMatrices(a,e[r]),Hd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new zu(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new ku(e,t,t,yi,oi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const r=t.bones[n];let o=e[r];o===void 0&&(Zt("Skeleton: No bone found with UUID:",r),o=new Bm),this.bones.push(o),this.boneInverses.push(new Vt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){const o=e[s];t.bones.push(o.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}class Gl extends he{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xr=new Vt,Gd=new Vt,Na=[],Wd=new an,s_=new Vt,xo=new Ue,yo=new qi;class r_ extends Ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new an),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),Wd.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(Wd)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),yo.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(yo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(xo.geometry=this.geometry,xo.material=this.material,xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),t.ray.intersectsSphere(yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),Gd.multiplyMatrices(n,xr),xo.matrixWorld=Gd,xo.raycast(t,Na);for(let o=0,a=Na.length;o<a;o++){const l=Na[o];l.instanceId=r,l.object=this,e.push(l)}Na.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ku(new Float32Array(s*this.count),s,this.count,Pu,oi));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Xs=new qi,o_=new jt(.5,.5),Fa=new F;class na{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],y=r[12],v=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-o,f-u,p-m,b-y).normalize(),s[1].setComponents(c+o,f+u,p+m,b+y).normalize(),s[2].setComponents(c+a,f+h,p+_,b+v).normalize(),s[3].setComponents(c-a,f-h,p-_,b-v).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,p-g,b-M).normalize();else if(s[4].setComponents(c-l,f-d,p-g,b-M).normalize(),e===vi)s[5].setComponents(c+l,f+d,p+g,b+M).normalize();else if(e===ta)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);const e=o_.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Fa.x=s.normal.x>0?t.max.x:t.min.x,Fa.y=s.normal.y>0?t.max.y:t.min.y,Fa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Xd=new Vt;class Vu{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];Xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new na),n[s].setFromProjectionMatrix(Xd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new na),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Vu().copy(this)}}class Hu extends ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Wl=new F,Xl=new F,qd=new Vt,vo=new or,Ua=new qi,zc=new F,$d=new F;class ic extends Ie{constructor(t=new ze,e=new Hu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wl.fromBufferAttribute(e,s-1),Xl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wl.distanceTo(Xl);t.setAttribute("lineDistance",new vn(n,1))}else Zt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;qd.copy(s).invert(),vo.copy(t.ray).applyMatrix4(qd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){const p=u.getX(_),y=u.getX(_+1),v=Ba(this,t,vo,l,p,y,_);v&&e.push(v)}if(this.isLineLoop){const _=u.getX(m-1),g=u.getX(f),p=Ba(this,t,vo,l,_,g,m-1);p&&e.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){const p=Ba(this,t,vo,l,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Ba(this,t,vo,l,m-1,f,m-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ba(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Wl.fromBufferAttribute(a,s),Xl.fromBufferAttribute(a,r),e.distanceSqToSegment(Wl,Xl,zc,$d)>n)return;zc.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(zc);if(!(c<t.near||c>t.far))return{distance:c,point:$d.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Yd=new F,Kd=new F;class a_ extends ic{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Yd.fromBufferAttribute(e,s),Kd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yd.distanceTo(Kd);t.setAttribute("lineDistance",new vn(n,1))}else Zt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class l_ extends ic{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Om extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Jd=new Vt,nu=new or,Oa=new qi,ka=new F;class c_ extends Ie{constructor(t=new ze,e=new Om){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,t.ray.intersectsSphere(Oa)===!1)return;Jd.copy(s).invert(),nu.copy(t.ray).applyMatrix4(Jd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){const g=c.getX(m);ka.fromBufferAttribute(h,g),Zd(ka,g,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,_=f;m<_;m++)ka.fromBufferAttribute(h,m),Zd(ka,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zd(i,t,e,n,s,r,o){const a=nu.distanceSqToPoint(i);if(a<e){const l=new F;nu.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class km extends dn{constructor(t=[],e=qr,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jr extends dn{constructor(t,e,n=Vi,s,r,o,a=tn,l=tn,c,u=Fs,h=1){if(u!==Fs&&u!==Is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class zm extends Jr{constructor(t,e=Vi,n=qr,s,r,o=tn,a=tn,l,c=Fs){const u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Vm extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class la extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new vn(c,3)),this.setAttribute("normal",new vn(u,3)),this.setAttribute("uv",new vn(h,2));function m(_,g,p,y,v,M,b,E,x,S,w){const T=M/x,A=b/S,P=M/2,L=b/2,C=E/2,R=x+1,D=S+1;let N=0,O=0;const B=new F;for(let V=0;V<D;V++){const G=V*A-L;for(let X=0;X<R;X++){const j=X*T-P;B[_]=j*y,B[g]=G*v,B[p]=C,c.push(B.x,B.y,B.z),B[_]=0,B[g]=0,B[p]=E>0?1:-1,u.push(B.x,B.y,B.z),h.push(X/x),h.push(1-V/S),N+=1}}for(let V=0;V<S;V++)for(let G=0;G<x;G++){const X=d+G+R*V,j=d+G+R*(V+1),H=d+(G+1)+R*(V+1),K=d+(G+1)+R*V;l.push(X,j,K),l.push(j,H,K),O+=6}a.addGroup(f,O,w),f+=O,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new la(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class ca extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const y=p*d-o;for(let v=0;v<c;v++){const M=v*h-r;m.push(M,-y,0),_.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){const v=y+c*p,M=y+c*(p+1),b=y+1+c*(p+1),E=y+1+c*p;f.push(v,M,E),f.push(M,b,E)}this.setIndex(f),this.setAttribute("position",new vn(m,3)),this.setAttribute("normal",new vn(_,3)),this.setAttribute("uv",new vn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ca(t.width,t.height,t.widthSegments,t.heightSegments)}}class Gu extends ze{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const d=(e-t)/s,f=new F,m=new jt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const p=r+g/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,u.push(m.x,m.y)}h+=d}for(let _=0;_<s;_++){const g=_*(n+1);for(let p=0;p<n;p++){const y=p+g,v=y,M=y+n+1,b=y+n+2,E=y+1;a.push(v,M,E),a.push(M,b,E)}}this.setIndex(a),this.setAttribute("position",new vn(l,3)),this.setAttribute("normal",new vn(c,3)),this.setAttribute("uv",new vn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class nr extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new F,d=new F,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const y=[],v=p/n,M=o+v*a,b=t*Math.cos(M),E=Math.sqrt(t*t-b*b);let x=0;p===0&&o===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){const w=S/e,T=s+w*r;h.x=-E*Math.cos(T),h.y=b,h.z=E*Math.sin(T),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(w+x,1-v),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const v=u[p][y+1],M=u[p][y],b=u[p+1][y],E=u[p+1][y+1];(p!==0||o>0)&&f.push(v,M,E),(p!==n-1||l<Math.PI)&&f.push(M,b,E)}this.setIndex(f),this.setAttribute("position",new vn(m,3)),this.setAttribute("normal",new vn(_,3)),this.setAttribute("uv",new vn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Zr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(jd(s))s.isRenderTargetTexture?(Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(jd(s[0])){const r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Dn(i){const t={};for(let e=0;e<i.length;e++){const n=Zr(i[e]);for(const s in n)t[s]=n[s]}return t}function jd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function h_(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hm(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const u_={clone:Zr,merge:Dn};var d_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ir extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d_,this.fragmentShader=f_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Zr(t.uniforms),this.uniformsGroups=h_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new jt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class p_ extends ir{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Gi extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bi extends Gi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new jt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Gr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Gr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class m_ extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class g_ extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Rs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function __(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Qd(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function x_(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}class so{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class y_ extends so{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_d,endingEnd:_d}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case xd:r=t,a=2*e-n;break;case yd:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xd:o=t,l=2*n-e;break;case yd:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}const c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*_+.5*m,M=f*g-f*_;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+y*o[c+b]+v*o[l+b]+M*o[h+b];return r}}class v_ extends so{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}}class M_ extends so{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class S_ extends so{interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){const m=(n-e)/(s-e),_=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*m;return r}const d=a*2,f=t-1;for(let m=0;m!==a;++m){const _=o[c+m],g=o[l+m],p=f*d+m*2,y=h[p],v=h[p+1],M=t*d+m*2,b=u[M],E=u[M+1],x=w_(n,e,y,b,s);r[m]=Gm(x,_,v,E,g)}return r}}function Gm(i,t,e,n,s){const r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function b_(i,t,e,n,s){const r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function w_(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){const a=Gm(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;const l=b_(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class wi{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Rs(e,this.TimeBufferType),this.values=Rs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Rs(t.times,Array),values:Rs(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Bo(t.settings)&&(n.settings={inTangents:Rs(t.settings.inTangents,Array),outTangents:Rs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new M_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new v_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new y_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){const e=new S_(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jo:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case gc:e=this.InterpolantFactoryMethodSmooth;break;case gd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return gc;case this.InterpolantFactoryMethodBezier:return gd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Bo(this.settings)&&(tf(this.settings.inTangents,t),tf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Bo(this.settings)&&(ef(this.settings.inTangents,t),ef(this.settings.outTangents,t))}return this}trim(t,e){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&p0(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===gc,r=t.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{const h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){const _=e[h+m];if(_!==e[d+m]||_!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];const h=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ef(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Qo;class ro extends wi{constructor(t,e,n){super(t,e,n)}}ro.prototype.ValueTypeName="bool";ro.prototype.ValueBufferType=Array;ro.prototype.DefaultInterpolation=jo;ro.prototype.InterpolantFactoryMethodLinear=void 0;ro.prototype.InterpolantFactoryMethodSmooth=void 0;class Wm extends wi{constructor(t,e,n,s){super(t,e,n,s)}}Wm.prototype.ValueTypeName="color";class ia extends wi{constructor(t,e,n,s){super(t,e,n,s)}}ia.prototype.ValueTypeName="number";class T_ extends so{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e);let c=t*a;for(let u=c+a;c!==u;c+=4)te.slerpFlat(r,0,o,c-a,o,c,l);return r}}class sa extends wi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new T_(this.times,this.values,this.getValueSize(),t)}}sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;class oo extends wi{constructor(t,e,n){super(t,e,n)}}oo.prototype.ValueTypeName="string";oo.prototype.ValueBufferType=Array;oo.prototype.DefaultInterpolation=jo;oo.prototype.InterpolantFactoryMethodLinear=void 0;oo.prototype.InterpolantFactoryMethodSmooth=void 0;class ql extends wi{constructor(t,e,n,s){super(t,e,n,s)}}ql.prototype.ValueTypeName="vector";class E_{constructor(t="",e=-1,n=[],s=i0){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Xi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(R_(n[o]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(wi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=__(l);l=Qd(l,1,u),c=Qd(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ia(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function A_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ia;case"vector":case"vector2":case"vector3":case"vector4":return ql;case"color":return Wm;case"quaternion":return sa;case"bool":case"boolean":return ro;case"string":return oo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function R_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=A_(i.type);if(i.times===void 0){const n=[],s=[];x_(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Bo(i.settings)&&(e.settings={inTangents:Rs(i.settings.inTangents,Float32Array),outTangents:Rs(i.settings.outTangents,Float32Array)}),e}const ls={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(nf(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!nf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function nf(i){try{const t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class P_{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const C_=new P_;class ao{constructor(t){this.manager=t!==void 0?t:C_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}ao.DEFAULT_MATERIAL_NAME="__DEFAULT";const ns={};class L_ extends Error{constructor(t,e){super(t),this.response=e}}class Xm extends ao{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=ls.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(ns[t]!==void 0){ns[t].push({onLoad:e,onProgress:n,onError:s});return}ns[t]=[],ns[t].push({onLoad:e,onProgress:n,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Zt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=ns[t],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let _=0;const g=new ReadableStream({start(p){y();function y(){h.read().then(({done:v,value:M})=>{if(v)p.close();else{_+=M.byteLength;const b=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let E=0,x=u.length;E<x;E++){const S=u[E];S.onProgress&&S.onProgress(b)}p.enqueue(M),y()}},v=>{p.error(v)})}}});return new Response(g)}else throw new L_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{ls.add(`file:${t}`,c);const u=ns[t];delete ns[t];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=ns[t];if(u===void 0)throw this.manager.itemError(t),c;delete ns[t];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const yr=new WeakMap;class I_ extends ao{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ls.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=yr.get(o);h===void 0&&(h=[],yr.set(o,h)),h.push({onLoad:e,onError:s})}return o}const a=ea("img");function l(){u(),e&&e(this);const h=yr.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}yr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),ls.remove(`image:${t}`);const d=yr.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(h)}yr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ls.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}}class D_ extends ao{constructor(t){super(t)}load(t,e,n,s){const r=new dn,o=new I_(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class sc extends Ie{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class N_ extends sc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Vc=new Vt,sf=new F,rf=new F;class Wu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new na,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vc,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ta||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const za=new F,Va=new te,Ti=new F;class qm extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(za,Va,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Va,Ti.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(za,Va,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Va,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ws=new F,of=new jt,af=new jt;class Vn extends qm{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,of,af),e.subVectors(af,of)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class F_ extends Wu{constructor(){super(new Vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Kr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class U_ extends sc{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new F_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}}class B_ extends Wu{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}}class O_ extends sc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new B_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}}class Xu extends qm{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class k_ extends Wu{constructor(){super(new Xu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qu extends sc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new k_}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Go{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const Hc=new WeakMap;class z_ extends ao{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Zt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Zt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=ls.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{Hc.has(o)===!0?(s&&s(Hc.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}const a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ls.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),Hc.set(l,c),ls.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});ls.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const vr=-90,Mr=1;class iu extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Vn(vr,Mr,t,e);s.layers=this.layers,this.add(s);const r=new Vn(vr,Mr,t,e);r.layers=this.layers,this.add(r);const o=new Vn(vr,Mr,t,e);o.layers=this.layers,this.add(o);const a=new Vn(vr,Mr,t,e);a.layers=this.layers,this.add(a);const l=new Vn(vr,Mr,t,e);l.layers=this.layers,this.add(l);const c=new Vn(vr,Mr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class V_ extends Vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const $u="\\[\\]\\.:\\/",H_=new RegExp("["+$u+"]","g"),Yu="[^"+$u+"]",G_="[^"+$u.replace("\\.","")+"]",W_=/((?:WC+[\/:])*)/.source.replace("WC",Yu),X_=/(WCOD+)?/.source.replace("WCOD",G_),q_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),$_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),Y_=new RegExp("^"+W_+X_+q_+$_+"$"),K_=["material","materials","bones","map"];class J_{constructor(t,e,n){const s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class be{constructor(t,e,n){this.path=e,this.parsedPath=n||be.parseTrackName(e),this.node=be.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new be.Composite(t,e,n):new be(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(H_,"")}static parseTrackName(t){const e=Y_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);K_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=be.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const o=t[s];if(o===void 0){const c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}be.Composite=J_;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const lf=new Vt;class Ku{constructor(t,e,n=0,s=1/0){this.ray=new or(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Bu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lf),this}intersectObject(t,e=!0,n=[]){return su(t,this,n,e),n.sort(cf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)su(t[s],this,n,e);return n.sort(cf),n}}function cf(i,t){return i.distance-t.distance}function su(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)su(r[o],t,e,!0)}}class Z_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Zt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}class hf{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const uf=new F,Ha=new F,Sr=new F,br=new F,Gc=new F,j_=new F,Q_=new F;class ds{constructor(t=new F,e=new F){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){uf.subVectors(t,this.start),Ha.subVectors(this.end,this.start);const n=Ha.dot(Ha);if(n===0)return 0;let r=Ha.dot(uf)/n;return e&&(r=re(r,0,1)),r}closestPointToPoint(t,e,n){const s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=j_,n=Q_){const s=10000000000000001e-32;let r,o;const a=this.start,l=t.start,c=this.end,u=t.end;Sr.subVectors(c,a),br.subVectors(u,l),Gc.subVectors(a,l);const h=Sr.dot(Sr),d=br.dot(br),f=br.dot(Gc);if(h<=s&&d<=s)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(h<=s)r=0,o=f/d,o=re(o,0,1);else{const m=Sr.dot(Gc);if(d<=s)o=0,r=re(-m/h,0,1);else{const _=Sr.dot(br),g=h*d-_*_;g!==0?r=re((_*f-m*d)/g,0,1):r=0,o=(_*r+f)/d,o<0?(o=0,r=re(-m/h,0,1)):o>1&&(o=1,r=re((_-m)/h,0,1))}}return e.copy(a).addScaledVector(Sr,r),n.copy(l).addScaledVector(br,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class tx extends Bs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function df(i,t,e,n){const s=ex(n);switch(e){case wm:return i*t;case Pu:return i*t/s.components*s.byteLength;case Cu:return i*t/s.components*s.byteLength;case er:return i*t*2/s.components*s.byteLength;case Lu:return i*t*2/s.components*s.byteLength;case Tm:return i*t*3/s.components*s.byteLength;case yi:return i*t*4/s.components*s.byteLength;case Iu:return i*t*4/s.components*s.byteLength;case Al:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pl:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Th:case Ah:return Math.max(i,16)*Math.max(t,8)/4;case wh:case Eh:return Math.max(i,8)*Math.max(t,8)/2;case Rh:case Ph:case Lh:case Ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ch:case kl:case Dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case kh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Vh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Xh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case $h:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yh:case Kh:case Jh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zh:case jh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zl:case Qh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ex(i){switch(i){case Yn:case vm:return{byteLength:1,components:1};case Zo:case Mm:case Hi:return{byteLength:2,components:1};case Au:case Ru:return{byteLength:2,components:4};case Vi:case Eu:case oi:return{byteLength:4,components:1};case Sm:case bm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:aa}}));typeof window<"u"&&(window.__THREE__?Zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=aa);function $m(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function nx(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sx=`#ifdef USE_ALPHAHASH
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
#endif`,rx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ox=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ax=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cx=`#ifdef USE_AOMAP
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
#endif`,hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ux=`#ifdef USE_BATCHING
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
#endif`,dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ex=`#define PI 3.141592653589793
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
} // validated`,Ax=`vec3 transformedNormal = objectNormal;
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
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ox=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gx=`#ifdef USE_GRADIENTMAP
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
}`,Wx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qx=`PhysicalMaterial material;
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
#endif`,ty=`uniform sampler2D dfgLUT;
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
}`,ey=`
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ay=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dy=`#if defined( USE_POINTS_UV )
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
#endif`,fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,py=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,my=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gy=`#if defined( USE_MORPHCOLORS )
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
#endif`,_y=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`#ifdef USE_MORPHTARGETS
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
#endif`,yy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,My=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ty=`#ifdef USE_NORMALMAP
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
#endif`,Ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ry=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Py=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ly=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ny=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,By=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vy=`float getShadowMask() {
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
}`,Hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xy=`#ifdef USE_SKINNING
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
#endif`,qy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ky=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iv=`uniform sampler2D t2D;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform float backgroundBlurriness;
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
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
}`,cv=`#if DEPTH_PACKING == 3200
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
}`,hv=`#define DISTANCE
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
}`,uv=`#define DISTANCE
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,xv=`#define LAMBERT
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
}`,yv=`#define LAMBERT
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
}`,vv=`#define MATCAP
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
}`,Mv=`#define MATCAP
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
}`,Sv=`#define NORMAL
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
}`,bv=`#define NORMAL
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
}`,wv=`#define PHONG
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
}`,Tv=`#define PHONG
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
}`,Ev=`#define STANDARD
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
}`,Av=`#define STANDARD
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
}`,Rv=`#define TOON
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
}`,Pv=`#define TOON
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
}`,Cv=`uniform float size;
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Dv=`uniform vec3 color;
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
}`,Nv=`uniform float rotation;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:ix,alphahash_pars_fragment:sx,alphamap_fragment:rx,alphamap_pars_fragment:ox,alphatest_fragment:ax,alphatest_pars_fragment:lx,aomap_fragment:cx,aomap_pars_fragment:hx,batching_pars_vertex:ux,batching_vertex:dx,begin_vertex:fx,beginnormal_vertex:px,bsdfs:mx,iridescence_fragment:gx,bumpmap_pars_fragment:_x,clipping_planes_fragment:xx,clipping_planes_pars_fragment:yx,clipping_planes_pars_vertex:vx,clipping_planes_vertex:Mx,color_fragment:Sx,color_pars_fragment:bx,color_pars_vertex:wx,color_vertex:Tx,common:Ex,defaultnormal_vertex:Ax,displacementmap_pars_vertex:Rx,displacementmap_vertex:Px,emissivemap_fragment:Cx,emissivemap_pars_fragment:Lx,colorspace_fragment:Ix,colorspace_pars_fragment:Dx,envmap_fragment:Nx,envmap_common_pars_fragment:Fx,envmap_pars_fragment:Ux,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Yx,envmap_vertex:Ox,fog_vertex:kx,fog_pars_vertex:zx,fog_fragment:Vx,fog_pars_fragment:Hx,gradientmap_pars_fragment:Gx,lightmap_pars_fragment:Wx,lights_lambert_fragment:Xx,lights_lambert_pars_fragment:qx,lights_pars_begin:$x,lights_toon_fragment:Kx,lights_toon_pars_fragment:Jx,lights_phong_fragment:Zx,lights_phong_pars_fragment:jx,lights_physical_fragment:Qx,lights_physical_pars_fragment:ty,lights_fragment_begin:ey,lights_fragment_maps:ny,lights_fragment_end:iy,lightprobes_pars_fragment:sy,logdepthbuf_fragment:ry,logdepthbuf_pars_fragment:oy,logdepthbuf_pars_vertex:ay,logdepthbuf_vertex:ly,map_fragment:cy,map_pars_fragment:hy,map_particle_fragment:uy,map_particle_pars_fragment:dy,metalnessmap_fragment:fy,metalnessmap_pars_fragment:py,morphinstance_vertex:my,morphcolor_vertex:gy,morphnormal_vertex:_y,morphtarget_pars_vertex:xy,morphtarget_vertex:yy,normal_fragment_begin:vy,normal_fragment_maps:My,normal_pars_fragment:Sy,normal_pars_vertex:by,normal_vertex:wy,normalmap_pars_fragment:Ty,clearcoat_normal_fragment_begin:Ey,clearcoat_normal_fragment_maps:Ay,clearcoat_pars_fragment:Ry,iridescence_pars_fragment:Py,opaque_fragment:Cy,packing:Ly,premultiplied_alpha_fragment:Iy,project_vertex:Dy,dithering_fragment:Ny,dithering_pars_fragment:Fy,roughnessmap_fragment:Uy,roughnessmap_pars_fragment:By,shadowmap_pars_fragment:Oy,shadowmap_pars_vertex:ky,shadowmap_vertex:zy,shadowmask_pars_fragment:Vy,skinbase_vertex:Hy,skinning_pars_vertex:Gy,skinning_vertex:Wy,skinnormal_vertex:Xy,specularmap_fragment:qy,specularmap_pars_fragment:$y,tonemapping_fragment:Yy,tonemapping_pars_fragment:Ky,transmission_fragment:Jy,transmission_pars_fragment:Zy,uv_pars_fragment:jy,uv_pars_vertex:Qy,uv_vertex:tv,worldpos_vertex:ev,background_vert:nv,background_frag:iv,backgroundCube_vert:sv,backgroundCube_frag:rv,cube_vert:ov,cube_frag:av,depth_vert:lv,depth_frag:cv,distance_vert:hv,distance_frag:uv,equirect_vert:dv,equirect_frag:fv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:_v,meshlambert_vert:xv,meshlambert_frag:yv,meshmatcap_vert:vv,meshmatcap_frag:Mv,meshnormal_vert:Sv,meshnormal_frag:bv,meshphong_vert:wv,meshphong_frag:Tv,meshphysical_vert:Ev,meshphysical_frag:Av,meshtoon_vert:Rv,meshtoon_frag:Pv,points_vert:Cv,points_frag:Lv,shadow_vert:Iv,shadow_frag:Dv,sprite_vert:Nv,sprite_frag:Fv},Ut={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Fi={basic:{uniforms:Dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Dn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Dn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Dn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ne(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Dn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Dn([Ut.points,Ut.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Dn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Dn([Ut.common,Ut.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Dn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Dn([Ut.sprite,Ut.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Dn([Ut.common,Ut.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Dn([Ut.lights,Ut.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Fi.physical={uniforms:Dn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};const Ga={r:0,b:0,g:0},Uv=new Vt,Ym=new ae;Ym.set(-1,0,0,0,1,0,0,0,1);function Bv(i,t,e,n,s,r){const o=new ne(0);let a=s===!0?0:1,l,c,u=null,h=0,d=null;function f(y){let v=y.isScene===!0?y.background:null;if(v&&v.isTexture){const M=y.backgroundBlurriness>0;v=t.get(v,M)}return v}function m(y){let v=!1;const M=f(y);M===null?g(o,a):M&&M.isColor&&(g(M,1),v=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,v){const M=f(v);M&&M.isCubeTexture?(c===void 0&&(c=new Ue(new la(1,1,1),new ir({name:"BackgroundCubeMaterial",uniforms:Zr(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ym),c.material.toneMapped=fe.getTransfer(M.colorSpace)!==Se,(u!==M||h!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ue(new ca(2,2),new ir({name:"BackgroundMaterial",uniforms:Zr(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=fe.getTransfer(M.colorSpace)!==Se,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,v){y.getRGB(Ga,Hm(i)),e.buffers.color.setClear(Ga.r,Ga.g,Ga.b,v,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),a=v,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,g(o,a)},render:m,addToRenderList:_,dispose:p}}function Ov(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(A,P,L,C,R){let D=!1;const N=h(A,C,L,P);r!==N&&(r=N,c(r.object)),D=f(A,C,L,R),D&&m(A,C,L,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,M(A,P,L,C),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function h(A,P,L,C){const R=C.wireframe===!0;let D=n[P.id];D===void 0&&(D={},n[P.id]=D);const N=A.isInstancedMesh===!0?A.id:0;let O=D[N];O===void 0&&(O={},D[N]=O);let B=O[L.id];B===void 0&&(B={},O[L.id]=B);let V=B[R];return V===void 0&&(V=d(l()),B[R]=V),V}function d(A){const P=[],L=[],C=[];for(let R=0;R<e;R++)P[R]=0,L[R]=0,C[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:C,object:A,attributes:{},index:null}}function f(A,P,L,C){const R=r.attributes,D=P.attributes;let N=0;const O=L.getAttributes();for(const B in O)if(O[B].location>=0){const G=R[B];let X=D[B];if(X===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),G===void 0||G.attribute!==X||X&&G.data!==X.data)return!0;N++}return r.attributesNum!==N||r.index!==C}function m(A,P,L,C){const R={},D=P.attributes;let N=0;const O=L.getAttributes();for(const B in O)if(O[B].location>=0){let G=D[B];G===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(G=A.instanceColor));const X={};X.attribute=G,G&&G.data&&(X.data=G.data),R[B]=X,N++}r.attributes=R,r.attributesNum=N,r.index=C}function _(){const A=r.newAttributes;for(let P=0,L=A.length;P<L;P++)A[P]=0}function g(A){p(A,0)}function p(A,P){const L=r.newAttributes,C=r.enabledAttributes,R=r.attributeDivisors;L[A]=1,C[A]===0&&(i.enableVertexAttribArray(A),C[A]=1),R[A]!==P&&(i.vertexAttribDivisor(A,P),R[A]=P)}function y(){const A=r.newAttributes,P=r.enabledAttributes;for(let L=0,C=P.length;L<C;L++)P[L]!==A[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function v(A,P,L,C,R,D,N){N===!0?i.vertexAttribIPointer(A,P,L,R,D):i.vertexAttribPointer(A,P,L,C,R,D)}function M(A,P,L,C){_();const R=C.attributes,D=L.getAttributes(),N=P.defaultAttributeValues;for(const O in D){const B=D[O];if(B.location>=0){let V=R[O];if(V===void 0&&(O==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),O==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),V!==void 0){const G=V.normalized,X=V.itemSize,j=t.get(V);if(j===void 0)continue;const H=j.buffer,K=j.type,ot=j.bytesPerElement,vt=K===i.INT||K===i.UNSIGNED_INT||V.gpuType===Eu;if(V.isInterleavedBufferAttribute){const dt=V.data,ut=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,Dt=V.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Pt=0;Pt<B.locationSize;Pt++)p(B.location+Pt,dt.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Pt=0;Pt<B.locationSize;Pt++)g(B.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let Pt=0;Pt<B.locationSize;Pt++)v(B.location+Pt,X/B.locationSize,K,G,ut*ot,(Dt+X/B.locationSize*Pt)*ot,vt)}else{if(V.isInstancedBufferAttribute){for(let dt=0;dt<B.locationSize;dt++)p(B.location+dt,V.meshPerAttribute);A.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let dt=0;dt<B.locationSize;dt++)g(B.location+dt);i.bindBuffer(i.ARRAY_BUFFER,H);for(let dt=0;dt<B.locationSize;dt++)v(B.location+dt,X/B.locationSize,K,G,X*ot,X/B.locationSize*dt*ot,vt)}}else if(N!==void 0){const G=N[O];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(B.location,G);break;case 3:i.vertexAttrib3fv(B.location,G);break;case 4:i.vertexAttrib4fv(B.location,G);break;default:i.vertexAttrib1fv(B.location,G)}}}}y()}function b(){w();for(const A in n){const P=n[A];for(const L in P){const C=P[L];for(const R in C){const D=C[R];for(const N in D)u(D[N].object),delete D[N];delete C[R]}}delete n[A]}}function E(A){if(n[A.id]===void 0)return;const P=n[A.id];for(const L in P){const C=P[L];for(const R in C){const D=C[R];for(const N in D)u(D[N].object),delete D[N];delete C[R]}}delete n[A.id]}function x(A){for(const P in n){const L=n[P];for(const C in L){const R=L[C];if(R[A.id]===void 0)continue;const D=R[A.id];for(const N in D)u(D[N].object),delete D[N];delete R[A.id]}}}function S(A){for(const P in n){const L=n[P],C=A.isInstancedMesh===!0?A.id:0,R=L[C];if(R!==void 0){for(const D in R){const N=R[D];for(const O in N)u(N[O].object),delete N[O];delete R[D]}delete L[C],Object.keys(L).length===0&&delete n[P]}}}function w(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function kv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function zv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==yi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const S=x===Hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Yn&&x!==oi&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(Zt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:M,maxSamples:b,samples:E}}function Vv(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new qn,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{const y=r?0:n,v=y*4;let M=p.clippingState||null;l.value=M,M=u(m,d,v,f);for(let b=0;b!==v;++b)M[b]=e[b];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,M=f;v!==_;++v,M+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}class Ju extends Oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new km(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new la(5,5,5),r=new ir({name:"CubemapFromEquirect",uniforms:Zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fn,blending:Hr});r.uniforms.tEquirect.value=e;const o=new Ue(s,r),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=yn),new iu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const ff=256,Hv=3,Gv=20,Km=256,Jm=16,Wv=3,Xv=new F,qv=new ne;class $l{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new iu(1,10,null),this._boxMesh=new Ue(new la(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Xv}=r,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(qv));const g=new iu(n,s,u);return g.position.copy(a),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ff,Im(t))}_fromTexture(t,e){t.mapping===qr||t.mapping===Jo?this._setSize(t.image.length===0?ff:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=pf(t,!1,!1),n=Math.log2(t)-Hv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===qr||t.mapping===Jo?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$v(),this._integrationMaterial=Yv());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jm);for(let o=0;o<=n;o++){const a=$l.lodToRoughness(o,n);if(o>n-Wv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{const l=a>0?Math.log2(e)+.5*Math.log2(6/(Km*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kv());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function pf(i,t,e){return new Ju(i,{minFilter:Bi,generateMipmaps:t,type:Hi,colorSpace:Zn,depthBuffer:e})}function ha(i,t,e){return new ir({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Fn,blending:Hr,depthTest:!1,depthWrite:!1})}function $v(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Km}u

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
	`)}function Yv(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jm}},`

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
	`)}function Kv(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gv}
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
	`)}function mf(){return ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gf(){return ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===pc||f===mc)if(t.has(d)){const m=t.get(d).texture;return a(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new Ju(m.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===pc||f===mc,_=f===qr||f===Jo;if(m||_){let g=e.get(d);const p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new $l(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const y=d.image;return m&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new $l(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,f){return f===pc?d.mapping=qr:f===mc&&(d.mapping=Jo),d}function l(d){let f=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&f++;return f===m}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(d){const f=d.target;f.removeEventListener("dispose",u);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Zv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Gr("WebGLRenderer: "+n+" extension not supported."),s}}}function jv(i,t,e,n){const s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(const g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);const _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(m){const _=m.attributes;for(const g in _)t.update(_[g],i.ARRAY_BUFFER)}function h(m){const _=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const y=_!==null?_.array.length:g.array.length/3-1,v=g.count>=65535?Um:Fm,M=new v(Math.ceil(y/3)*6,1),b=M.array;if(_!==null){const x=_.array;p=_.version;for(let S=0,w=0;S<y;S+=3){const T=x[S+0],A=x[S+1],P=x[S+2];b[w++]=T,b[w++]=A,b[w++]=A,b[w++]=P,b[w++]=P,b[w++]=T}}else{p=g.version;for(let x=0,S=0;x<y;x+=3){const w=x+0,T=x+1,A=x+2;b[S++]=w,b[S++]=T,b[S++]=T,b[S++]=A,b[S++]=A,b[S++]=w}}M.version=p;const E=r.get(m);E&&t.remove(E),r.set(m,M)}function d(m){const _=r.get(m);if(_){const g=m.index;g!==null&&_.version<g.version&&h(m)}else h(m);return r.get(m)}function f(){for(const m in s){const _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Qv(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*o,f),e.update(d,n,f))}function u(h,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function tM(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function eM(i,t,e){const n=new WeakMap,s=new Pe;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let w=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;f===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let M=a.attributes.position.count*v,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const E=new Float32Array(M*b*4*h),x=new Dm(E,M,b,h);x.type=oi,x.needsUpdate=!0;const S=v*4;for(let T=0;T<h;T++){const A=g[T],P=p[T],L=y[T],C=M*b*4*T;for(let R=0;R<A.count;R++){const D=R*S;f===!0&&(s.fromBufferAttribute(A,R),E[C+D+0]=s.x,E[C+D+1]=s.y,E[C+D+2]=s.z,E[C+D+3]=0),m===!0&&(s.fromBufferAttribute(P,R),E[C+D+4]=s.x,E[C+D+5]=s.y,E[C+D+6]=s.z,E[C+D+7]=0),_===!0&&(s.fromBufferAttribute(L,R),E[C+D+8]=s.x,E[C+D+9]=s.y,E[C+D+10]=s.z,E[C+D+11]=L.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new jt(M,b)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function nM(i,t,e,n,s){let r=new WeakMap;function o(c){const u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function a(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}const iM={[dm]:"LINEAR_TONE_MAPPING",[fm]:"REINHARD_TONE_MAPPING",[pm]:"CINEON_TONE_MAPPING",[Tu]:"ACES_FILMIC_TONE_MAPPING",[gm]:"AGX_TONE_MAPPING",[_m]:"NEUTRAL_TONE_MAPPING",[mm]:"CUSTOM_TONE_MAPPING"};function sM(i,t,e,n,s,r){const o=new Oi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new ze;u.setAttribute("position",new vn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new vn([0,2,0,0,2,0],2));const h=new p_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ue(u,h),f=new Xu(-1,1,1,-1,0,1);let m=null,_=null,g=!1,p,y=null,v=[],M=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),l!==null&&l.setSize(b,E);for(let x=0;x<v.length;x++){const S=v[x];S.setSize&&S.setSize(b,E)}},this.setEffects=function(b){v=b,M=v.length>0&&v[0].isRenderPass===!0;const E=o.width,x=o.height;v.length>0&&a===null&&(a=new Oi(E,x,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new Oi(E,x,{type:Hi,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&v.some(w=>w.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Jr(E,x),r===!0&&(c.format=Is,c.type=Yr)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let w=0;w<v.length;w++){const T=v[w];T.setSize&&T.setSize(E,x),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,E){if(g||b.toneMapping===cs&&v.length===0)return!1;if(y=E,E!==null){const x=E.width,S=E.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return M===!1&&b.setRenderTarget(o),p=b.toneMapping,b.toneMapping=cs,!0},this.hasRenderPass=function(){return M},this.end=function(b,E){b.toneMapping=p,g=!0;let x=o,S=a;for(let w=0;w<v.length;w++){const T=v[w];T.enabled!==!1&&(T.render(b,S,x,E),T.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(m!==b.outputColorSpace||_!==b.toneMapping){m=b.outputColorSpace,_=b.toneMapping,h.defines={},fe.getTransfer(m)===Se&&(h.defines.SRGB_TRANSFER="");const w=iM[_];w&&(h.defines[w]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(y),b.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const Zm=new dn,jm=new Jr(1,1),Qm=new zm(1),tg=new Dm,eg=new O0,ng=new km,_f=[],xf=[],yf=new Float32Array(16),vf=new Float32Array(9),Mf=new Float32Array(4);function lo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function rc(i,t){let e=xf[t];e===void 0&&(e=new Int32Array(t),xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function oM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function aM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function lM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function cM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),on(e,n)}}function hM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),on(e,n)}}function uM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;yf.set(n),i.uniformMatrix4fv(this.addr,!1,yf),on(e,n)}}function dM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function pM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function mM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function gM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _M(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function xM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function yM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function oc(i){return i.version===0&&(i.compareFunction=Pm,i.needsUpdate=!0),i}function vM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oc(jm):r=Zm,e.setTexture2D(t||r,s)}function MM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||eg,s)}function SM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oc(Qm):r=ng,e.setTextureCube(t||r,s)}function bM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tg,s)}function wM(i){switch(i){case 5126:return rM;case 35664:return oM;case 35665:return aM;case 35666:return lM;case 35674:return cM;case 35675:return hM;case 35676:return uM;case 5124:case 35670:return dM;case 35667:case 35671:return fM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return _M;case 36295:return xM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return vM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return bM}}function TM(i,t){i.uniform1fv(this.addr,t)}function EM(i,t){const e=lo(t,this.size,2);i.uniform2fv(this.addr,e)}function AM(i,t){const e=lo(t,this.size,3);i.uniform3fv(this.addr,e)}function RM(i,t){const e=lo(t,this.size,4);i.uniform4fv(this.addr,e)}function PM(i,t){const e=lo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function CM(i,t){const e=lo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function LM(i,t){const e=lo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function IM(i,t){i.uniform1iv(this.addr,t)}function DM(i,t){i.uniform2iv(this.addr,t)}function NM(i,t){i.uniform3iv(this.addr,t)}function FM(i,t){i.uniform4iv(this.addr,t)}function UM(i,t){i.uniform1uiv(this.addr,t)}function BM(i,t){i.uniform2uiv(this.addr,t)}function OM(i,t){i.uniform3uiv(this.addr,t)}function kM(i,t){i.uniform4uiv(this.addr,t)}function zM(i,t,e){const n=this.cache,s=t.length,r=rc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=oc(jm):o=Zm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function VM(i,t,e){const n=this.cache,s=t.length,r=rc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||eg,r[o])}function HM(i,t,e){const n=this.cache,s=t.length,r=rc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=oc(Qm):o=ng;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function GM(i,t,e){const n=this.cache,s=t.length,r=rc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tg,r[o])}function WM(i){switch(i){case 5126:return TM;case 35664:return EM;case 35665:return AM;case 35666:return RM;case 35674:return PM;case 35675:return CM;case 35676:return LM;case 5124:case 35670:return IM;case 35667:case 35671:return DM;case 35668:case 35672:return NM;case 35669:case 35673:return FM;case 5125:return UM;case 36294:return BM;case 36295:return OM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return HM;case 36289:case 36303:case 36311:case 36292:return GM}}class XM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wM(e.type)}}class qM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=WM(e.type)}}class $M{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Wc=/(\w+)(\])?(\[|\.)?/g;function Sf(i,t){i.seq.push(t),i.map[t.id]=t}function YM(i,t,e){const n=i.name,s=n.length;for(Wc.lastIndex=0;;){const r=Wc.exec(n),o=Wc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Sf(e,c===void 0?new XM(a,i,t):new qM(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new $M(a),Sf(e,h)),e=h}}}class Ll{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);YM(a,l,this)}const s=[],r=[];for(const o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function bf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const KM=37297;let JM=0;function ZM(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const wf=new ae;function jM(i){fe._getMatrix(wf,fe.workingColorSpace,i);const t=`mat3( ${wf.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Vl:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ZM(i.getShaderSource(t),a)}else return r}function QM(i,t){const e=jM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const tS={[dm]:"Linear",[fm]:"Reinhard",[pm]:"Cineon",[Tu]:"ACESFilmic",[gm]:"AgX",[_m]:"Neutral",[mm]:"Custom"};function eS(i,t){const e=tS[t];return e===void 0?(Zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wa=new F;function nS(){fe.getLuminanceCoefficients(Wa);const i=Wa.x.toFixed(4),t=Wa.y.toFixed(4),e=Wa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function sS(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rS(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Oo(i){return i!==""}function Ef(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Af(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const oS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(i){return i.replace(oS,aS)}function aS(i,t){const e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ru(e)}const lS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(lS,cS)}function cS(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const hS={[Tl]:"SHADOWMAP_TYPE_PCF",[Fo]:"SHADOWMAP_TYPE_VSM"};function uS(i){return hS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const dS={[Jo]:"ENVMAP_MODE_REFRACTION"};function fS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const pS={[um]:"ENVMAP_BLENDING_MULTIPLY",[t0]:"ENVMAP_BLENDING_MIX",[e0]:"ENVMAP_BLENDING_ADD"};function mS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pS[i.combine]||"ENVMAP_BLENDING_NONE"}function gS(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=uS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=fS(e),h=mS(e),d=iS(e),f=sS(r),m=s.createProgram();let _,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),g.length>0&&(g+=`
`)):(_=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),g=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?ce.tonemapping_pars_fragment:"",e.toneMapping!==cs?eS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,QM("linearToOutputTexel",e.outputColorSpace),nS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),o=ru(o),o=Ef(o,e),o=Af(o,e),a=ru(a),a=Ef(a,e),a=Af(a,e),o=Rf(o),a=Rf(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const y=p+_+o,v=p+g+a,M=bf(s,s.VERTEX_SHADER,y),b=bf(s,s.FRAGMENT_SHADER,v);s.attachShader(m,M),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(T){if(i.debug.checkShaderErrors){const A=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(M)||"",L=s.getShaderInfoLog(b)||"",C=A.trim(),R=P.trim(),D=L.trim();let N=!0,O=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,b);else{const B=Tf(s,M,"vertex"),V=Tf(s,b,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+C+`
`+B+`
`+V)}else C!==""?Zt("WebGLProgram: Program Info Log:",C):(R===""||D==="")&&(O=!1);O&&(T.diagnostics={runnable:N,programLog:C,vertexShader:{log:R,prefix:_},fragmentShader:{log:D,prefix:g}})}s.deleteShader(M),s.deleteShader(b),x=new Ll(s,m),S=rS(s,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(m,KM)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=JM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}let _S=0;class xS{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new yS(t),e.set(t,n)),n}}class yS{constructor(t){this.id=_S++,this.code=t,this.usedTimes=0}}function vS(i){return i===er||i===kl||i===zl}function MS(i,t,e,n,s,r){const o=new Bu,a=new xS,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,S,w,T,A,P){const L=T.fog,C=A.geometry,R=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||R,D),O=d[x.type];let B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));const V=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,G=V!==void 0?V.length:0;let X=0;C.morphAttributes.position!==void 0&&(X=1),C.morphAttributes.normal!==void 0&&(X=2),C.morphAttributes.color!==void 0&&(X=3);let j,H,K,ot;if(O){const Ct=Fi[O];j=Ct.vertexShader,H=Ct.fragmentShader}else{j=x.vertexShader,H=x.fragmentShader;const Ct=a.getVertexShaderStage(x),pe=a.getFragmentShaderStage(x);a.update(x,Ct,pe),K=Ct.id,ot=pe.id}const vt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),ut=A.isInstancedMesh===!0,Dt=A.isBatchedMesh===!0,Pt=!!x.map,Gt=!!x.matcap,Yt=!!N,Ot=Yt&&N.isPMREMTexture===!0,Kt=!!x.aoMap,it=!!x.lightMap,at=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,xt=!!x.displacementMap,Mt=!!x.emissiveMap,$=!!x.metalnessMap,mt=!!x.roughnessMap,_t=x.anisotropy>0,z=x.clearcoat>0,Nt=x.diffuseRoughness>0,Et=x.dispersion>0,zt=x.retroreflectivity>0,ft=x.iridescence>0,Qt=x.sheen>0,Tt=x.transmission>0,Lt=_t&&!!x.anisotropyMap,k=z&&!!x.clearcoatMap,I=z&&!!x.clearcoatNormalMap,Y=z&&!!x.clearcoatRoughnessMap,ht=Nt&&!!x.diffuseRoughnessMap,lt=ft&&!!x.iridescenceMap,bt=ft&&!!x.iridescenceThicknessMap,wt=Qt&&!!x.sheenColorMap,et=Qt&&!!x.sheenRoughnessMap,nt=!!x.specularMap,St=!!x.specularColorMap,W=!!x.specularIntensityMap,ct=Tt&&!!x.transmissionMap,st=Tt&&!!x.thicknessMap,Rt=!!x.gradientMap,yt=!!x.alphaMap,gt=x.alphaTest>0,qt=!!x.alphaHash,ie=!!x.extensions;let At=cs;x.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(At=i.toneMapping);const Jt=Ot?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,se={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:j,fragmentShader:H,defines:x.defines,customVertexShaderID:K,customFragmentShaderID:ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:Dt,batchingColor:Dt&&A._colorsTexture!==null,instancing:ut,instancingColor:ut&&A.instanceColor!==null,instancingMorph:ut&&A.morphTexture!==null,outputColorSpace:vt===null?i.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:Gt,envMap:Yt,envMapMode:Yt&&N.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?Jt.length-1:null,envMapSize:Ot?Jt[0].width:null,aoMap:Kt,lightMap:it,bumpMap:at,normalMap:pt,displacementMap:xt,emissiveMap:Mt,normalMapObjectSpace:pt&&x.normalMapType===o0,normalMapTangentSpace:pt&&x.normalMapType===eu,packedNormalMap:pt&&x.normalMapType===eu&&vS(x.normalMap.format),metalnessMap:$,roughnessMap:mt,anisotropy:_t,anisotropyMap:Lt,clearcoat:z,clearcoatMap:k,clearcoatNormalMap:I,clearcoatRoughnessMap:Y,diffuseRoughness:Nt,diffuseRoughnessMap:ht,dispersion:Et,retroreflection:zt,iridescence:ft,iridescenceMap:lt,iridescenceThicknessMap:bt,sheen:Qt,sheenColorMap:wt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:St,specularIntensityMap:W,transmission:Tt,transmissionMap:ct,thicknessMap:st,gradientMap:Rt,opaque:x.transparent===!1&&x.blending===zo&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:gt,alphaHash:qt,combine:x.combine,mapUv:Pt&&f(x.map.channel),aoMapUv:Kt&&f(x.aoMap.channel),lightMapUv:it&&f(x.lightMap.channel),bumpMapUv:at&&f(x.bumpMap.channel),normalMapUv:pt&&f(x.normalMap.channel),displacementMapUv:xt&&f(x.displacementMap.channel),emissiveMapUv:Mt&&f(x.emissiveMap.channel),metalnessMapUv:$&&f(x.metalnessMap.channel),roughnessMapUv:mt&&f(x.roughnessMap.channel),anisotropyMapUv:Lt&&f(x.anisotropyMap.channel),clearcoatMapUv:k&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:I&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(x.sheenRoughnessMap.channel),specularMapUv:nt&&f(x.specularMap.channel),specularColorMapUv:St&&f(x.specularColorMap.channel),specularIntensityMapUv:W&&f(x.specularIntensityMap.channel),transmissionMapUv:ct&&f(x.transmissionMap.channel),thicknessMapUv:st&&f(x.thicknessMap.channel),alphaMapUv:yt&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(pt||_t),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!C.attributes.uv&&(Pt||yt),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:dt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:X,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:Mt&&x.emissiveMap.isVideoTexture===!0&&fe.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$n,flipSided:x.side===Fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||Dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return se.vertexUv1s=l.has(1),se.vertexUv2s=l.has(2),se.vertexUv3s=l.has(3),l.clear(),se}function _(x){const S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(const w in x.defines)S.push(w),S.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(g(S,x),p(S,x),S.push(i.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function p(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){const S=d[x.type];let w;if(S){const T=Fi[S];w=u_.clone(T.uniforms)}else w=x.uniforms;return w}function v(x,S){let w=u.get(S);return w!==void 0?++w.usedTimes:(w=new gS(i,S,x,s),c.push(w),u.set(S,w)),w}function M(x){if(--x.usedTimes===0){const S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:y,acquireProgram:v,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:E}}function SS(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lf(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,m,_,g,p){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:p},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=g,y.group=p),t++,y}function l(d,f,m,_,g,p,y){y.reversedDepth===!0&&(g=-g);const v=a(d,f,m,_,g,p);m.transmission>0?n.push(v):m.transparent===!0?s.push(v):e.push(v)}function c(d,f,m,_,g,p){const y=a(d,f,m,_,g,p);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):e.unshift(y)}function u(d,f){e.length>1&&e.sort(d||bS),n.length>1&&n.sort(f||Cf),s.length>1&&s.sort(f||Cf)}function h(){for(let d=t,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function wS(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Lf,i.set(n,[o])):s>=r.length?(o=new Lf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function TS(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new ne};break;case"SpotLight":e={position:new F,direction:new F,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function ES(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let AS=0;function RS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function PS(i){const t=new TS,e=ES(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new Vt,o=new Vt;function a(c){let u=0,h=0,d=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,y=0,v=0,M=0,b=0,E=0,x=0,S=0,w=0,T=0;c.sort(RS);for(let P=0,L=c.length;P<L;P++){const C=c[P],R=C.color,D=C.intensity,N=C.distance;let O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===er?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=R.r*D,h+=R.g*D,d+=R.b*D;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],D);T++}else if(C.isSunLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,G=e.get(C);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=G,n.sunShadowMap[m]=O;const X=V.getViewportCount();for(let j=0;j<X;j++)n.sunShadowMatrix[_+j]=V.getMatrix(j),n.sunShadowCascade[_+j]=V._cascadeData[j];_+=X,m++}n.sun[f]=B,f++}else if(C.isDirectionalLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,G=e.get(C);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=C.shadow.matrix,b++}n.directional[g]=B,g++}else if(C.isSpotLight){const B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(R).multiplyScalar(D),B.distance=N,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[y]=B;const V=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,V.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[y]=V.matrix,C.castShadow){const G=e.get(C);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=O,x++}y++}else if(C.isRectAreaLight){const B=t.get(C);B.color.copy(R).multiplyScalar(D),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[v]=B,v++}else if(C.isPointLight){const B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const V=C.shadow,G=e.get(C);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,G.shadowCameraNear=V.camera.near,G.shadowCameraFar=V.camera.far,n.pointShadow[p]=G,n.pointShadowMap[p]=O,n.pointShadowMatrix[p]=C.shadow.matrix,E++}n.point[p]=B,p++}else if(C.isHemisphereLight){const B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(D),B.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[M]=B,M++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const A=n.hash;(A.sunLength!==f||A.directionalLength!==g||A.pointLength!==p||A.spotLength!==y||A.rectAreaLength!==v||A.hemiLength!==M||A.numSunShadows!==m||A.numDirectionalShadows!==b||A.numPointShadows!==E||A.numSpotShadows!==x||A.numSpotMaps!==S||A.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=v,n.point.length=p,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,A.sunLength=f,A.directionalLength=g,A.pointLength=p,A.spotLength=y,A.rectAreaLength=v,A.hemiLength=M,A.numSunShadows=m,A.numDirectionalShadows=b,A.numPointShadows=E,A.numSpotShadows=x,A.numSpotMaps=S,A.numLightProbes=T,n.version=AS++)}function l(c,u){let h=0,d=0,f=0,m=0,_=0,g=0;const p=u.matrixWorldInverse;for(let y=0,v=c.length;y<v;y++){const M=c[y];if(M.isSunLight){const b=n.sun[h];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),h++}else if(M.isDirectionalLight){const b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),d++}else if(M.isSpotLight){const b=n.spot[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const b=n.rectArea[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const b=n.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function If(i){const t=new PS(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}const u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function CS(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new If(i),t.set(s,[a])):r>=o.length?(a=new If(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const LS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IS=`uniform sampler2D shadow_pass;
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
}`,DS=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],NS=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Df=new Vt,Mo=new F,Xc=new F;function FS(i,t,e){let n=new na;const s=new jt,r=new jt,o=new Pe,a=new m_,l=new g_,c={},u=e.maxTextureSize,h={[Mi]:Fn,[Fn]:Mi,[$n]:$n},d=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:LS,fragmentShader:IS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new ze;m.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ue(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tl;let p=this.type;this.render=function(E,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===lm&&(Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tl);const w=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Hr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=p!==this.type;L&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(R=>R.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,R=E.length;C<R;C++){const D=E[C],N=D.shadow;if(N===void 0){Zt("WebGLShadowMap:",D,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const O=N.getFrameExtents();s.multiply(O),r.copy(N.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/O.x),s.x=r.x*O.x,N.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/O.y),s.y=r.y*O.y,N.mapSize.y=r.y));const B=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=B,N.map===null||L===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Fo){if(D.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Oi(s.x,s.y,{format:er,type:Hi,minFilter:yn,magFilter:yn,generateMipmaps:!1}),N.map.texture.name=D.name+".shadowMap",N.map.depthTexture=new Jr(s.x,s.y,oi),N.map.depthTexture.name=D.name+".shadowMapDepth",N.map.depthTexture.format=Fs,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=tn,N.map.depthTexture.magFilter=tn}else D.isPointLight?(N.map=new Ju(s.x),N.map.depthTexture=new zm(s.x,Vi)):(N.map=new Oi(s.x,s.y),N.map.depthTexture=new Jr(s.x,s.y,Vi)),N.map.depthTexture.name=D.name+".shadowMap",N.map.depthTexture.format=Fs,this.type===Tl?(N.map.depthTexture.compareFunction=B?Rm:Am,N.map.depthTexture.minFilter=yn,N.map.depthTexture.magFilter=yn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=tn,N.map.depthTexture.magFilter=tn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);const V=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();D.isPointLight!==!0&&N.updateMatrices(D,S);const G=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:S.layers;for(let X=0;X<V;X++){const j=N.getCamera(X);if(D.isPointLight){const H=N.camera,K=N.matrix,ot=D.distance||H.far;ot!==H.far&&(H.far=ot,H.updateProjectionMatrix()),Mo.setFromMatrixPosition(D.matrixWorld),H.position.copy(Mo),Xc.copy(H.position),Xc.add(DS[X]),H.up.copy(NS[X]),H.lookAt(Xc),H.updateMatrixWorld(),K.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Df.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Df,H.coordinateSystem,H.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,X),i.clear();else{X===0&&(i.setRenderTarget(N.map),i.clear());const H=N.getViewport(X);o.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),P.viewport(o)}n=N.getFrustum(X),M(x,S,j,D,G,this.type)}N.isPointLightShadow!==!0&&this.type===Fo&&y(N,S),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,T,A)};function y(E,x){const S=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Oi(s.x,s.y,{format:er,type:Hi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,S,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function v(E,x,S,w){let T=null;const A=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)T=A;else if(T=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const P=T.uuid,L=x.uuid;let C=c[P];C===void 0&&(C={},c[P]=C);let R=C[L];R===void 0&&(R=T.clone(),C[L]=R,x.addEventListener("dispose",b)),T=R}if(T.visible=x.visible,T.wireframe=x.wireframe,w===Fo?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:h[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const P=i.properties.get(T);P.light=S}return T}function M(E,x,S,w,T,A){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===Fo)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const C=t.update(E),R=E.material;if(Array.isArray(R)){const D=C.groups;for(let N=0,O=D.length;N<O;N++){const B=D[N],V=R[B.materialIndex];if(V&&V.visible){const G=v(E,V,w,A);E.onBeforeShadow(i,E,x,S,C,G,B),i.renderBufferDirect(S,null,C,G,E,B),E.onAfterShadow(i,E,x,S,C,G,B)}}}else if(R.visible){const D=v(E,R,w,A);E.onBeforeShadow(i,E,x,S,C,D,null),i.renderBufferDirect(S,null,C,D,E,null),E.onAfterShadow(i,E,x,S,C,D,null)}}const L=E.children;for(let C=0,R=L.length;C<R;C++)M(L[C],x,S,w,T,A)}function b(E){E.target.removeEventListener("dispose",b);for(const S in c){const w=c[S],T=E.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function US(i,t){function e(){let W=!1;const ct=new Pe;let st=null;const Rt=new Pe(0,0,0,0);return{setMask:function(yt){st!==yt&&!W&&(i.colorMask(yt,yt,yt,yt),st=yt)},setLocked:function(yt){W=yt},setClear:function(yt,gt,qt,ie,At){At===!0&&(yt*=ie,gt*=ie,qt*=ie),ct.set(yt,gt,qt,ie),Rt.equals(ct)===!1&&(i.clearColor(yt,gt,qt,ie),Rt.copy(ct))},reset:function(){W=!1,st=null,Rt.set(-1,0,0,0)}}}function n(){let W=!1,ct=!1,st=null,Rt=null,yt=null;return{setReversed:function(gt){if(ct!==gt){const qt=t.get("EXT_clip_control");gt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),ct=gt;const ie=yt;yt=null,this.setClear(ie)}},getReversed:function(){return ct},setTest:function(gt){gt?dt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(gt){st!==gt&&!W&&(i.depthMask(gt),st=gt)},setFunc:function(gt){if(ct&&(gt=_0[gt]),Rt!==gt){switch(gt){case _h:i.depthFunc(i.NEVER);break;case xh:i.depthFunc(i.ALWAYS);break;case yh:i.depthFunc(i.LESS);break;case Ko:i.depthFunc(i.LEQUAL);break;case vh:i.depthFunc(i.EQUAL);break;case Mh:i.depthFunc(i.GEQUAL);break;case Sh:i.depthFunc(i.GREATER);break;case bh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=gt}},setLocked:function(gt){W=gt},setClear:function(gt){yt!==gt&&(yt=gt,ct&&(gt=1-gt),i.clearDepth(gt))},reset:function(){W=!1,st=null,Rt=null,yt=null,ct=!1}}}function s(){let W=!1,ct=null,st=null,Rt=null,yt=null,gt=null,qt=null,ie=null,At=null;return{setTest:function(Jt){W||(Jt?dt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(Jt){ct!==Jt&&!W&&(i.stencilMask(Jt),ct=Jt)},setFunc:function(Jt,se,Ct){(st!==Jt||Rt!==se||yt!==Ct)&&(i.stencilFunc(Jt,se,Ct),st=Jt,Rt=se,yt=Ct)},setOp:function(Jt,se,Ct){(gt!==Jt||qt!==se||ie!==Ct)&&(i.stencilOp(Jt,se,Ct),gt=Jt,qt=se,ie=Ct)},setLocked:function(Jt){W=Jt},setClear:function(Jt){At!==Jt&&(i.clearStencil(Jt),At=Jt)},reset:function(){W=!1,ct=null,st=null,Rt=null,yt=null,gt=null,qt=null,ie=null,At=null}}}const r=new e,o=new n,a=new s;let l={};const c=new WeakMap;let u={},h={},d={},f=new WeakMap,m=[],_=null,g=!1,p=null,y=null,v=null,M=null,b=null,E=null,x=null,S=new ne(0,0,0),w=0,T=!1,A=null,P=null,L=null,C=null,R=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,O=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=O>=2);let V=null,G={};const X=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),H=new Pe().fromArray(X),K=new Pe().fromArray(j);function ot(W,ct,st,Rt){const yt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(W,gt),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<st;qt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(ct+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return gt}const vt={};vt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Ko),at(!1),pt(dd),dt(i.CULL_FACE),Kt(Hr);function dt(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function ut(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function Dt(W,ct){return d[W]!==ct?(i.bindFramebuffer(W,ct),d[W]=ct,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ct),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Pt(W,ct){let st=m,Rt=!1;if(W){st=f.get(ct),st===void 0&&(st=[],f.set(ct,st));const yt=W.textures;if(st.length!==yt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,qt=yt.length;gt<qt;gt++)st[gt]=i.COLOR_ATTACHMENT0+gt;st.length=yt.length,Rt=!0}}else st[0]!==i.BACK&&(st[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(st)}function Gt(W){return _!==W?(i.useProgram(W),_=W,!0):!1}const Yt={[Br]:i.FUNC_ADD,[Bg]:i.FUNC_SUBTRACT,[Og]:i.FUNC_REVERSE_SUBTRACT};Yt[kg]=i.MIN,Yt[zg]=i.MAX;const Ot={[Vg]:i.ZERO,[Hg]:i.ONE,[Gg]:i.SRC_COLOR,[cm]:i.SRC_ALPHA,[Kg]:i.SRC_ALPHA_SATURATE,[$g]:i.DST_COLOR,[Xg]:i.DST_ALPHA,[Wg]:i.ONE_MINUS_SRC_COLOR,[hm]:i.ONE_MINUS_SRC_ALPHA,[Yg]:i.ONE_MINUS_DST_COLOR,[qg]:i.ONE_MINUS_DST_ALPHA,[Jg]:i.CONSTANT_COLOR,[Zg]:i.ONE_MINUS_CONSTANT_COLOR,[jg]:i.CONSTANT_ALPHA,[Qg]:i.ONE_MINUS_CONSTANT_ALPHA};function Kt(W,ct,st,Rt,yt,gt,qt,ie,At,Jt){if(W===Hr){g===!0&&(ut(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),W!==Ug){if(W!==p||Jt!==T){if((y!==Br||b!==Br)&&(i.blendEquation(i.FUNC_ADD),y=Br,b=Br),Jt)switch(W){case zo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fd:i.blendFunc(i.ONE,i.ONE);break;case pd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case md:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",W);break}else switch(W){case zo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case pd:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case md:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",W);break}v=null,M=null,E=null,x=null,S.set(0,0,0),w=0,p=W,T=Jt}return}yt=yt||ct,gt=gt||st,qt=qt||Rt,(ct!==y||yt!==b)&&(i.blendEquationSeparate(Yt[ct],Yt[yt]),y=ct,b=yt),(st!==v||Rt!==M||gt!==E||qt!==x)&&(i.blendFuncSeparate(Ot[st],Ot[Rt],Ot[gt],Ot[qt]),v=st,M=Rt,E=gt,x=qt),(ie.equals(S)===!1||At!==w)&&(i.blendColor(ie.r,ie.g,ie.b,At),S.copy(ie),w=At),p=W,T=!1}function it(W,ct){W.side===$n?ut(i.CULL_FACE):dt(i.CULL_FACE);let st=W.side===Fn;ct&&(st=!st),at(st),W.blending===zo&&W.transparent===!1?Kt(Hr):Kt(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);const Rt=W.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Mt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(W){A!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),A=W)}function pt(W){W!==Ng?(dt(i.CULL_FACE),W!==P&&(W===dd?i.cullFace(i.BACK):W===Fg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),P=W}function xt(W){W!==L&&(N&&i.lineWidth(W),L=W)}function Mt(W,ct,st){W?(dt(i.POLYGON_OFFSET_FILL),(C!==ct||R!==st)&&(C=ct,R=st,o.getReversed()&&(ct=-ct,st=-st),i.polygonOffset(ct,st))):ut(i.POLYGON_OFFSET_FILL)}function $(W){W?dt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function mt(W){W===void 0&&(W=i.TEXTURE0+D-1),V!==W&&(i.activeTexture(W),V=W)}function _t(W,ct,st){st===void 0&&(V===null?st=i.TEXTURE0+D-1:st=V);let Rt=G[st];Rt===void 0&&(Rt={type:void 0,texture:void 0},G[st]=Rt),(Rt.type!==W||Rt.texture!==ct)&&(V!==st&&(i.activeTexture(st),V=st),i.bindTexture(W,ct||vt[W]),Rt.type=W,Rt.texture=ct)}function z(){const W=G[V];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Nt(){try{i.compressedTexImage2D(...arguments)}catch(W){ee("WebGLState:",W)}}function Et(){try{i.compressedTexImage3D(...arguments)}catch(W){ee("WebGLState:",W)}}function zt(){try{i.texSubImage2D(...arguments)}catch(W){ee("WebGLState:",W)}}function ft(){try{i.texSubImage3D(...arguments)}catch(W){ee("WebGLState:",W)}}function Qt(){try{i.compressedTexSubImage2D(...arguments)}catch(W){ee("WebGLState:",W)}}function Tt(){try{i.compressedTexSubImage3D(...arguments)}catch(W){ee("WebGLState:",W)}}function Lt(){try{i.texStorage2D(...arguments)}catch(W){ee("WebGLState:",W)}}function k(){try{i.texStorage3D(...arguments)}catch(W){ee("WebGLState:",W)}}function I(){try{i.texImage2D(...arguments)}catch(W){ee("WebGLState:",W)}}function Y(){try{i.texImage3D(...arguments)}catch(W){ee("WebGLState:",W)}}function ht(W){return h[W]!==void 0?h[W]:i.getParameter(W)}function lt(W,ct){h[W]!==ct&&(i.pixelStorei(W,ct),h[W]=ct)}function bt(W){H.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),H.copy(W))}function wt(W){K.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),K.copy(W))}function et(W,ct){let st=c.get(ct);st===void 0&&(st=new WeakMap,c.set(ct,st));let Rt=st.get(W);Rt===void 0&&(Rt=i.getUniformBlockIndex(ct,W.name),i.uniformBlockBinding(ct,Rt,Rt),st.set(W,Rt))}function nt(W,ct,st){const yt=c.get(ct).get(W);l[yt]!==st&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,st),l[yt]=st)}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},V=null,G={},d={},l={},f=new WeakMap,m=[],_=null,g=!1,p=null,y=null,v=null,M=null,b=null,E=null,x=null,S=new ne(0,0,0),w=0,T=!1,A=null,P=null,L=null,C=null,R=null,H.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:ut,bindFramebuffer:Dt,drawBuffers:Pt,useProgram:Gt,setBlending:Kt,setMaterial:it,setFlipSided:at,setCullFace:pt,setLineWidth:xt,setPolygonOffset:Mt,setScissorTest:$,activeTexture:mt,bindTexture:_t,unbindTexture:z,compressedTexImage2D:Nt,compressedTexImage3D:Et,texImage2D:I,texImage3D:Y,pixelStorei:lt,getParameter:ht,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:Lt,texStorage3D:k,texSubImage2D:zt,texSubImage3D:ft,compressedTexSubImage2D:Qt,compressedTexSubImage3D:Tt,scissor:bt,viewport:wt,reset:St}}function BS(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,u=new WeakMap,h=new Set;let d;const f=new WeakMap,m=new Set,_=new FinalizationRegistry(k=>m.delete(k));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(k,I){return g?new OffscreenCanvas(k,I):ea("canvas")}function y(k,I,Y){let ht=1;const lt=Lt(k);if((lt.width>Y||lt.height>Y)&&(ht=Y/Math.max(lt.width,lt.height)),ht<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const bt=Math.floor(ht*lt.width),wt=Math.floor(ht*lt.height);d===void 0&&(d=p(bt,wt));const et=I?p(bt,wt):d;return et.width=bt,et.height=wt,et.getContext("2d").drawImage(k,0,0,bt,wt),Zt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+bt+"x"+wt+")."),et}else return"data"in k&&Zt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),k;return k}function v(k){return k.generateMipmaps}function M(k){i.generateMipmap(k)}function b(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(k,I,Y,ht,lt,bt=!1){if(k!==null){if(i[k]!==void 0)return i[k];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let wt;ht&&(wt=t.get("EXT_texture_norm16"),wt||Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=I;if(I===i.RED&&(Y===i.FLOAT&&(et=i.R32F),Y===i.HALF_FLOAT&&(et=i.R16F),Y===i.UNSIGNED_BYTE&&(et=i.R8),Y===i.UNSIGNED_SHORT&&wt&&(et=wt.R16_EXT),Y===i.SHORT&&wt&&(et=wt.R16_SNORM_EXT)),I===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.R8UI),Y===i.UNSIGNED_SHORT&&(et=i.R16UI),Y===i.UNSIGNED_INT&&(et=i.R32UI),Y===i.BYTE&&(et=i.R8I),Y===i.SHORT&&(et=i.R16I),Y===i.INT&&(et=i.R32I)),I===i.RG&&(Y===i.FLOAT&&(et=i.RG32F),Y===i.HALF_FLOAT&&(et=i.RG16F),Y===i.UNSIGNED_BYTE&&(et=i.RG8),Y===i.UNSIGNED_SHORT&&wt&&(et=wt.RG16_EXT),Y===i.SHORT&&wt&&(et=wt.RG16_SNORM_EXT)),I===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RG8UI),Y===i.UNSIGNED_SHORT&&(et=i.RG16UI),Y===i.UNSIGNED_INT&&(et=i.RG32UI),Y===i.BYTE&&(et=i.RG8I),Y===i.SHORT&&(et=i.RG16I),Y===i.INT&&(et=i.RG32I)),I===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Y===i.UNSIGNED_INT&&(et=i.RGB32UI),Y===i.BYTE&&(et=i.RGB8I),Y===i.SHORT&&(et=i.RGB16I),Y===i.INT&&(et=i.RGB32I)),I===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Y===i.UNSIGNED_INT&&(et=i.RGBA32UI),Y===i.BYTE&&(et=i.RGBA8I),Y===i.SHORT&&(et=i.RGBA16I),Y===i.INT&&(et=i.RGBA32I)),I===i.RGB&&(Y===i.UNSIGNED_SHORT&&wt&&(et=wt.RGB16_EXT),Y===i.SHORT&&wt&&(et=wt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),I===i.RGBA){const nt=bt?Vl:fe.getTransfer(lt);Y===i.FLOAT&&(et=i.RGBA32F),Y===i.HALF_FLOAT&&(et=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(et=nt===Se?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&wt&&(et=wt.RGBA16_EXT),Y===i.SHORT&&wt&&(et=wt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(k,I){let Y;return k?I===null||I===Vi||I===Yr?Y=i.DEPTH24_STENCIL8:I===oi?Y=i.DEPTH32F_STENCIL8:I===Zo&&(Y=i.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Vi||I===Yr?Y=i.DEPTH_COMPONENT24:I===oi?Y=i.DEPTH_COMPONENT32F:I===Zo&&(Y=i.DEPTH_COMPONENT16),Y}function S(k,I){return v(k)===!0||k.isFramebufferTexture&&k.minFilter!==tn&&k.minFilter!==yn?Math.log2(Math.max(I.width,I.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?I.mipmaps.length:1}function w(k){const I=new WeakRef(k);n.get(k).__ref=I,m.add(I),_.register(k,I,I)}function T(k){const I=n.get(k).__ref;I!==void 0&&(m.delete(I),_.unregister(I))}function A(k){L(k.target)}function P(k){C(k.target)}function L(k){k.removeEventListener("dispose",A),T(k),D(k),k.isVideoTexture&&u.delete(k),k.isHTMLTexture&&h.delete(k)}function C(k){k.removeEventListener("dispose",P),T(k),O(k)}function R(){for(const k of m){const I=k.deref();I!==void 0&&(I.isRenderTarget===!0?C(I):L(I))}m.clear(),h.clear()}function D(k){const I=n.get(k);if(I.__webglInit===void 0)return;const Y=k.source,ht=f.get(Y);if(ht){const lt=ht[I.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&N(k),Object.keys(ht).length===0&&f.delete(Y)}n.remove(k)}function N(k){const I=n.get(k);i.deleteTexture(I.__webglTexture);const Y=k.source,ht=f.get(Y);delete ht[I.__cacheKey],o.memory.textures--}function O(k){const I=n.get(k);I.__depthDisposeCallback&&I.__depthDisposeCallback();const Y=k.depthTexture;if(Y&&Y.renderTarget===k&&L(Y),k.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(I.__webglFramebuffer[lt]))for(let bt=0;bt<I.__webglFramebuffer[lt].length;bt++)i.deleteFramebuffer(I.__webglFramebuffer[lt][bt]);else i.deleteFramebuffer(I.__webglFramebuffer[lt]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[lt])}else{if(Array.isArray(I.__webglFramebuffer))for(let lt=0;lt<I.__webglFramebuffer.length;lt++)i.deleteFramebuffer(I.__webglFramebuffer[lt]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let lt=0;lt<I.__webglColorRenderbuffer.length;lt++)I.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[lt]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}const ht=k.textures;for(let lt=0,bt=ht.length;lt<bt;lt++){const wt=n.get(ht[lt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(ht[lt])}n.remove(k)}let B=0;function V(){B=0}function G(){return B}function X(k){B=k}function j(){const k=B;return k>=s.maxTextures&&Zt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,k}function H(k){const I=[];return I.push(k.wrapS),I.push(k.wrapT),I.push(k.wrapR||0),I.push(k.magFilter),I.push(k.minFilter),I.push(k.anisotropy),I.push(k.internalFormat),I.push(k.format),I.push(k.type),I.push(k.generateMipmaps),I.push(k.mipmapsAutoUpdate),I.push(k.premultiplyAlpha),I.push(k.flipY),I.push(k.unpackAlignment),I.push(k.colorSpace),I.join()}function K(k,I){const Y=n.get(k);if(k.isVideoTexture&&Qt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&Y.__version!==k.version){const ht=k.image;if(ht===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{it(Y,k,I);return}}else k.isExternalTexture&&(Y.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+I)}function ot(k,I){const Y=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){it(Y,k,I);return}else k.isExternalTexture&&(Y.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+I)}function vt(k,I){const Y=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&Y.__version!==k.version){it(Y,k,I);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+I)}function dt(k,I){const Y=n.get(k);if(k.version>0&&Y.__version!==k.version){at(Y,k,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+I)}const ut={[$r]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[Ol]:i.MIRRORED_REPEAT},Dt={[tn]:i.NEAREST,[ym]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[El]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},Pt={[l0]:i.NEVER,[Pm]:i.ALWAYS,[c0]:i.LESS,[Am]:i.LEQUAL,[h0]:i.EQUAL,[Rm]:i.GEQUAL,[u0]:i.GREATER,[d0]:i.NOTEQUAL};function Gt(k,I){if(I.type===oi&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===yn||I.magFilter===El||I.magFilter===Uo||I.magFilter===Bi||I.minFilter===yn||I.minFilter===El||I.minFilter===Uo||I.minFilter===Bi)&&Zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,ut[I.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ut[I.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ut[I.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Dt[I.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Dt[I.minFilter]),I.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Pt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===tn||I.minFilter!==Uo&&I.minFilter!==Bi||I.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function Yt(k,I){let Y=!1;k.__webglInit===void 0&&(k.__webglInit=!0,I.addEventListener("dispose",A),w(I));const ht=I.source;let lt=f.get(ht);lt===void 0&&(lt={},f.set(ht,lt));const bt=H(I);if(bt!==k.__cacheKey){lt[bt]===void 0&&(lt[bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),lt[bt].usedTimes++;const wt=lt[k.__cacheKey];wt!==void 0&&(lt[k.__cacheKey].usedTimes--,wt.usedTimes===0&&N(I)),k.__cacheKey=bt,k.__webglTexture=lt[bt].texture}return Y}function Ot(k,I,Y){return Math.floor(Math.floor(k/Y)/I)}function Kt(k,I,Y,ht){const bt=k.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,Y,ht,I.data);else{bt.sort((W,ct)=>W.start-ct.start);let wt=0;for(let W=1;W<bt.length;W++){const ct=bt[wt],st=bt[W],Rt=ct.start+ct.count,yt=Ot(st.start,I.width,4),gt=Ot(ct.start,I.width,4);st.start<=Rt+1&&yt===gt&&Ot(st.start+st.count-1,I.width,4)===yt?ct.count=Math.max(ct.count,st.start+st.count-ct.start):(++wt,bt[wt]=st)}bt.length=wt+1;const et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let W=0,ct=bt.length;W<ct;W++){const st=bt[W],Rt=Math.floor(st.start/4),yt=Math.ceil(st.count/4),gt=Rt%I.width,qt=Math.floor(Rt/I.width),ie=yt,At=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,gt,qt,ie,At,Y,ht,I.data)}k.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function it(k,I,Y){let ht=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ht=i.TEXTURE_3D);const lt=Yt(k,I),bt=I.source;e.bindTexture(ht,k.__webglTexture,i.TEXTURE0+Y);const wt=n.get(bt);if(bt.version!==wt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){const At=fe.getPrimaries(fe.workingColorSpace),Jt=I.colorSpace===Ls?null:fe.getPrimaries(I.colorSpace),se=I.colorSpace===Ls||At===Jt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment);let nt=y(I.image,!1,s.maxTextureSize);nt=Tt(I,nt);const St=r.convert(I.format,I.colorSpace),W=r.convert(I.type);let ct=E(I.internalFormat,St,W,I.normalized,I.colorSpace,I.isVideoTexture);Gt(ht,I);let st;const Rt=I.mipmaps,yt=I.isVideoTexture!==!0,gt=wt.__version===void 0||lt===!0,qt=bt.dataReady,ie=S(I,nt);if(I.isDepthTexture)ct=x(I.format===Is,I.type),gt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,ct,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,ct,nt.width,nt.height,0,St,W,null));else if(I.isDataTexture)if(Rt.length>0){yt&&gt&&e.texStorage2D(i.TEXTURE_2D,ie,ct,Rt[0].width,Rt[0].height);for(let At=0,Jt=Rt.length;At<Jt;At++)st=Rt[At],yt?qt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,st.width,st.height,St,W,st.data):e.texImage2D(i.TEXTURE_2D,At,ct,st.width,st.height,0,St,W,st.data);I.generateMipmaps=!1}else yt?(gt&&e.texStorage2D(i.TEXTURE_2D,ie,ct,nt.width,nt.height),qt&&Kt(I,nt,St,W)):e.texImage2D(i.TEXTURE_2D,0,ct,nt.width,nt.height,0,St,W,nt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){yt&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,ct,Rt[0].width,Rt[0].height,nt.depth);for(let At=0,Jt=Rt.length;At<Jt;At++)if(st=Rt[At],I.format!==yi)if(St!==null)if(yt){if(qt)if(I.layerUpdates.size>0){const se=df(st.width,st.height,I.format,I.type);for(const Ct of I.layerUpdates){const pe=st.data.subarray(Ct*se/st.data.BYTES_PER_ELEMENT,(Ct+1)*se/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,Ct,st.width,st.height,1,St,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,st.width,st.height,nt.depth,St,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,ct,st.width,st.height,nt.depth,0,st.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,st.width,st.height,nt.depth,St,W,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,ct,st.width,st.height,nt.depth,0,St,W,st.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{yt&&gt&&e.texStorage2D(i.TEXTURE_2D,ie,ct,Rt[0].width,Rt[0].height);for(let At=0,Jt=Rt.length;At<Jt;At++)st=Rt[At],I.format!==yi?St!==null?yt?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,st.width,st.height,St,st.data):e.compressedTexImage2D(i.TEXTURE_2D,At,ct,st.width,st.height,0,st.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?qt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,st.width,st.height,St,W,st.data):e.texImage2D(i.TEXTURE_2D,At,ct,st.width,st.height,0,St,W,st.data)}else if(I.isDataArrayTexture)if(yt){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,ct,nt.width,nt.height,nt.depth),qt)if(I.layerUpdates.size>0){const At=df(nt.width,nt.height,I.format,I.type);for(const Jt of I.layerUpdates){const se=nt.data.subarray(Jt*At/nt.data.BYTES_PER_ELEMENT,(Jt+1)*At/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Jt,nt.width,nt.height,1,St,W,se)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,St,W,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,nt.width,nt.height,nt.depth,0,St,W,nt.data);else if(I.isData3DTexture)yt?(gt&&e.texStorage3D(i.TEXTURE_3D,ie,ct,nt.width,nt.height,nt.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,St,W,nt.data)):e.texImage3D(i.TEXTURE_3D,0,ct,nt.width,nt.height,nt.depth,0,St,W,nt.data);else if(I.isFramebufferTexture){if(gt)if(yt)e.texStorage2D(i.TEXTURE_2D,ie,ct,nt.width,nt.height);else{let At=nt.width,Jt=nt.height;for(let se=0;se<ie;se++)e.texImage2D(i.TEXTURE_2D,se,ct,At,Jt,0,St,W,null),At>>=1,Jt>>=1}}else if(I.isHTMLTexture){if("texElementImage2D"in i){const At=i.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),nt.parentNode!==At){At.appendChild(nt),h.add(I),At.onpaint=Jt=>{const se=Jt.changedElements;for(const Ct of h)se.includes(Ct.image)&&(Ct.needsUpdate=!0)},At.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{const se=i.RGBA,Ct=i.RGBA,pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,se,Ct,pe,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(yt&&gt){const At=Lt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,ie,ct,At.width,At.height)}for(let At=0,Jt=Rt.length;At<Jt;At++)st=Rt[At],yt?qt&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,St,W,st):e.texImage2D(i.TEXTURE_2D,At,ct,St,W,st);I.generateMipmaps=!1}else if(yt){if(gt){const At=Lt(nt);e.texStorage2D(i.TEXTURE_2D,ie,ct,At.width,At.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,W,nt)}else e.texImage2D(i.TEXTURE_2D,0,ct,St,W,nt);v(I)&&I.mipmapsAutoUpdate===!0&&M(ht),wt.__version=bt.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version}function at(k,I,Y){if(I.image.length!==6)return;const ht=Yt(k,I),lt=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+Y);const bt=n.get(lt);if(lt.version!==bt.__version||ht===!0){e.activeTexture(i.TEXTURE0+Y);const wt=fe.getPrimaries(fe.workingColorSpace),et=I.colorSpace===Ls?null:fe.getPrimaries(I.colorSpace),nt=I.colorSpace===Ls||wt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);const St=I.isCompressedTexture||I.image[0].isCompressedTexture,W=I.image[0]&&I.image[0].isDataTexture,ct=[];for(let Ct=0;Ct<6;Ct++)!St&&!W?ct[Ct]=y(I.image[Ct],!0,s.maxCubemapSize):ct[Ct]=W?I.image[Ct].image:I.image[Ct],ct[Ct]=Tt(I,ct[Ct]);const st=ct[0],Rt=r.convert(I.format,I.colorSpace),yt=r.convert(I.type);let gt=E(I.internalFormat,Rt,yt,I.normalized,I.colorSpace);const qt=I.isVideoTexture!==!0,ie=bt.__version===void 0||ht===!0,At=lt.dataReady;let Jt=S(I,st);Gt(i.TEXTURE_CUBE_MAP,I);let se;if(I.isDepthTexture){if(gt=x(I.format===Is,I.type),ie)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,gt,st.width,st.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,gt,st.width,st.height,0,Rt,yt,null)}else if(St){qt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,gt,st.width,st.height);for(let Ct=0;Ct<6;Ct++){se=ct[Ct].mipmaps;for(let pe=0;pe<se.length;pe++){const Ce=se[pe];I.format!==yi?Rt!==null?qt?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,0,0,Ce.width,Ce.height,Rt,Ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,gt,Ce.width,Ce.height,0,Ce.data):Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,0,0,Ce.width,Ce.height,Rt,yt,Ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe,gt,Ce.width,Ce.height,0,Rt,yt,Ce.data)}}}else{if(se=I.mipmaps,qt&&ie){se.length>0&&Jt++;const Ct=Lt(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Jt,gt,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(W){qt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,ct[Ct].width,ct[Ct].height,Rt,yt,ct[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,gt,ct[Ct].width,ct[Ct].height,0,Rt,yt,ct[Ct].data);for(let pe=0;pe<se.length;pe++){const Pn=se[pe].image[Ct].image;qt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,0,0,Pn.width,Pn.height,Rt,yt,Pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,gt,Pn.width,Pn.height,0,Rt,yt,Pn.data)}}else{qt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,Rt,yt,ct[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,gt,Rt,yt,ct[Ct]);for(let pe=0;pe<se.length;pe++){const Ce=se[pe];qt?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,0,0,Rt,yt,Ce.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,pe+1,gt,Rt,yt,Ce.image[Ct])}}}v(I)&&I.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),bt.__version=lt.version,I.onUpdate&&I.onUpdate(I)}k.__version=I.version}function pt(k,I,Y,ht,lt,bt){const wt=r.convert(Y.format,Y.colorSpace),et=r.convert(Y.type),nt=E(Y.internalFormat,wt,et,Y.normalized,Y.colorSpace),St=n.get(I),W=n.get(Y);if(W.__renderTarget=I,!St.__hasExternalTextures){const ct=Math.max(1,I.width>>bt),st=Math.max(1,I.height>>bt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,bt,nt,ct,st,I.depth,0,wt,et,null):e.texImage2D(lt,bt,nt,ct,st,0,wt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),ft(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,lt,W.__webglTexture,0,zt(I)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,lt,W.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(k,I,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,k),I.depthBuffer){const ht=I.depthTexture,lt=ht&&ht.isDepthTexture?ht.type:null,bt=x(I.stencilBuffer,lt),wt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(I),bt,I.width,I.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(I),bt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,bt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,k)}else{const ht=I.textures;for(let lt=0;lt<ht.length;lt++){const bt=ht[lt],wt=r.convert(bt.format,bt.colorSpace),et=r.convert(bt.type),nt=E(bt.internalFormat,wt,et,bt.normalized,bt.colorSpace);ft(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(I),nt,I.width,I.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(I),nt,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,nt,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(k,I,Y){const ht=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const lt=n.get(I.depthTexture);lt.__renderTarget=I;const bt=ht?I.depthTexture.image[0]:I.depthTexture.image;(!lt.__webglTexture||bt.width!==I.width||bt.height!==I.height)&&(bt.width=I.width,bt.height=I.height,I.depthTexture.needsUpdate=!0),ht?dt(I.depthTexture,0):K(I.depthTexture,0);const wt=lt.__webglTexture,et=zt(I),nt=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,St=I.depthTexture.format===Is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===Fs)ft(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,nt,wt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,St,nt,wt,0);else if(I.depthTexture.format===Is)ft(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,nt,wt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,St,nt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $(k){const I=n.get(k),Y=k.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==k.depthTexture){const ht=k.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ht){const lt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ht.removeEventListener("dispose",lt)};ht.addEventListener("dispose",lt),I.__depthDisposeCallback=lt}I.__boundDepthTexture=ht}if(k.depthTexture&&!I.__autoAllocateDepthBuffer)if(Y)for(let ht=0;ht<6;ht++)Mt(I.__webglFramebuffer[ht],k,ht);else k.texture.mipmaps.length>0?Mt(I.__webglFramebuffer[0],k,0):Mt(I.__webglFramebuffer,k,0);else if(Y){I.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[ht]),I.__webglDepthbuffer[ht]===void 0)I.__webglDepthbuffer[ht]=i.createRenderbuffer(),xt(I.__webglDepthbuffer[ht],k,!1);else{const lt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=I.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,bt)}}else if(k.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),xt(I.__webglDepthbuffer,k,!1);else{const lt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(k,I,Y){const ht=n.get(k);I!==void 0&&pt(ht.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&$(k)}function _t(k){const I=k.texture,Y=n.get(k),ht=n.get(I);k.addEventListener("dispose",P),w(k);const lt=k.textures,bt=k.isWebGLCubeRenderTarget===!0,wt=lt.length>1;if(wt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=I.version,o.memory.textures++),bt){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(I.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let nt=0;nt<I.mipmaps.length;nt++)Y.__webglFramebuffer[et][nt]=i.createFramebuffer()}else Y.__webglFramebuffer[et]=i.createFramebuffer()}else{if(I.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<I.mipmaps.length;et++)Y.__webglFramebuffer[et]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(wt)for(let et=0,nt=lt.length;et<nt;et++){const St=n.get(lt[et]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&ft(k)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<lt.length;et++){const nt=lt[et];Y.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);const St=r.convert(nt.format,nt.colorSpace),W=r.convert(nt.type),ct=E(nt.internalFormat,St,W,nt.normalized,nt.colorSpace,k.isXRRenderTarget===!0),st=zt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,ct,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(Y.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,I);for(let et=0;et<6;et++)if(I.mipmaps.length>0)for(let nt=0;nt<I.mipmaps.length;nt++)pt(Y.__webglFramebuffer[et][nt],k,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else pt(Y.__webglFramebuffer[et],k,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);v(I)?M(i.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let et=0,nt=lt.length;et<nt;et++){const St=lt[et],W=n.get(St);let ct=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ct=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,W.__webglTexture),Gt(ct,St),pt(Y.__webglFramebuffer,k,St,i.COLOR_ATTACHMENT0+et,ct,0),v(St)&&M(ct)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(et=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ht.__webglTexture),Gt(et,I),I.mipmaps.length>0)for(let nt=0;nt<I.mipmaps.length;nt++)pt(Y.__webglFramebuffer[nt],k,I,i.COLOR_ATTACHMENT0,et,nt);else pt(Y.__webglFramebuffer,k,I,i.COLOR_ATTACHMENT0,et,0);v(I)?M(et):I.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}k.depthBuffer&&$(k)}function z(k){const I=k.textures;for(let Y=0,ht=I.length;Y<ht;Y++){const lt=I[Y];if(v(lt)&&lt.mipmapsAutoUpdate===!0){const bt=b(k),wt=n.get(lt).__webglTexture;e.bindTexture(bt,wt),M(bt),e.unbindTexture()}}}const Nt=[];function Et(k){if(k.samples>0){if(ft(k)===!1){const I=k.textures,Y=k.width,ht=k.height;let lt=i.COLOR_BUFFER_BIT;const bt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(k),et=I.length>1;if(et)for(let St=0;St<I.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<I.length;St++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);const W=n.get(I[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,Y,ht,0,0,Y,ht,lt,i.NEAREST),l===!0&&(Nt.length=0,Nt.push(i.COLOR_ATTACHMENT0+St),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Nt.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let St=0;St<I.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);const W=n.get(I[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,W,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){const I=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function zt(k){return Math.min(s.maxSamples,k.samples)}function ft(k){const I=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Qt(k){const I=o.render.frame;u.get(k)!==I&&(u.set(k,I),k.update())}function Tt(k,I){const Y=k.colorSpace,ht=k.format,lt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||Y!==Zn&&Y!==Ls&&(fe.getTransfer(Y)===Se?(ht!==yi||lt!==Yn)&&Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",Y)),I}function Lt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=V,this.getTextureUnits=G,this.setTextureUnits=X,this.setTexture2D=K,this.setTexture2DArray=ot,this.setTexture3D=vt,this.setTextureCube=dt,this.rebindTextures=mt,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ft,this.dispose=R}function OS(i,t){function e(n,s=Ls){let r;const o=fe.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===Au)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ru)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bm)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===vm)return i.BYTE;if(n===Mm)return i.SHORT;if(n===Zo)return i.UNSIGNED_SHORT;if(n===Eu)return i.INT;if(n===Vi)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Hi)return i.HALF_FLOAT;if(n===wm)return i.ALPHA;if(n===Tm)return i.RGB;if(n===yi)return i.RGBA;if(n===Fs)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===Pu)return i.RED;if(n===Cu)return i.RED_INTEGER;if(n===er)return i.RG;if(n===Lu)return i.RG_INTEGER;if(n===Iu)return i.RGBA_INTEGER;if(n===Al||n===Rl||n===Pl||n===Cl)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wh||n===Th||n===Eh||n===Ah)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Th)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ah)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rh||n===Ph||n===Ch||n===Lh||n===Ih||n===kl||n===Dh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rh||n===Ph)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ch)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lh)return r.COMPRESSED_R11_EAC;if(n===Ih)return r.COMPRESSED_SIGNED_R11_EAC;if(n===kl)return r.COMPRESSED_RG11_EAC;if(n===Dh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Nh||n===Fh||n===Uh||n===Bh||n===Oh||n===kh||n===zh||n===Vh||n===Hh||n===Gh||n===Wh||n===Xh||n===qh||n===$h)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qh)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$h)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yh||n===Kh||n===Jh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yh)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zh||n===jh||n===zl||n===Qh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const kS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zS=`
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

}`;class VS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Vm(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ir({vertexShader:kS,fragmentShader:zS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new ca(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class HS extends Bs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null;const _=typeof XRWebGLBinding<"u",g=new VS,p={},y=e.getContextAttributes();let v=null,M=null;const b=[],E=[],x=new jt;let S=null,w=null;const T=new Vn;T.viewport=new Pe;const A=new Vn;A.viewport=new Pe;const P=[T,A],L=new V_;let C=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=b[H];return K===void 0&&(K=new bc,b[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=b[H];return K===void 0&&(K=new bc,b[H]=K),K.getGripSpace()},this.getHand=function(H){let K=b[H];return K===void 0&&(K=new bc,b[H]=K),K.getHandSpace()};function D(H){const K=E.indexOf(H.inputSource);if(K===-1)return;const ot=b[K];ot!==void 0&&(ot.update(H.inputSource,H.frame,c||o),ot.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",O);for(let H=0;H<b.length;H++){const K=E[H];K!==null&&(E[H]=null,b[H].disconnect(K))}C=null,R=null,g.reset();for(const H in p)delete p[H];if(t.setRenderTarget(v),f=null,d=null,h=null,s=null,M=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),w!==null){const H=w.camera;H.fov=w.fov,H.zoom=w.zoom,H.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,vt=null,dt=null;y.depth&&(dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=y.stencil?Is:Fs,vt=y.stencil?Yr:Vi);const ut={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Oi(d.textureWidth,d.textureHeight,{format:yi,type:Yn,depthTexture:new Jr(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Oi(f.framebufferWidth,f.framebufferHeight,{format:yi,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(H){for(let K=0;K<H.removed.length;K++){const ot=H.removed[K],vt=E.indexOf(ot);vt>=0&&(E[vt]=null,b[vt].disconnect(ot))}for(let K=0;K<H.added.length;K++){const ot=H.added[K];let vt=E.indexOf(ot);if(vt===-1){for(let ut=0;ut<b.length;ut++)if(ut>=E.length){E.push(ot),vt=ut;break}else if(E[ut]===null){E[ut]=ot,vt=ut;break}if(vt===-1)break}const dt=b[vt];dt&&dt.connect(ot)}}function B(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let K=H.near,ot=H.far;g.texture!==null&&(g.depthNear>0&&(K=g.depthNear),g.depthFar>0&&(ot=g.depthFar)),L.near=A.near=T.near=K,L.far=A.far=T.far=ot,(C!==L.near||R!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,R=L.far),L.layers.mask=H.layers.mask|6,T.layers.mask=L.layers.mask&-5,A.layers.mask=L.layers.mask&-3;const vt=H.parent,dt=L.cameras;B(L,vt);for(let ut=0;ut<dt.length;ut++)B(dt[ut],vt);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&H.isPerspectiveCamera&&(w={camera:H,fov:H.fov,zoom:H.zoom}),V(H,L,vt)};function V(H,K,ot){ot===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(ot.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Kr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(H){return p[H]};let G=null;function X(H,K){if(u=K.getViewerPose(c||o),m=K,u!==null){const ot=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let vt=!1;ot.length!==L.cameras.length&&(L.cameras.length=0,vt=!0);for(let Pt=0;Pt<ot.length;Pt++){const Gt=ot[Pt];let Yt=null;if(f!==null)Yt=f.getViewport(Gt);else{const Kt=h.getViewSubImage(d,Gt);Yt=Kt.viewport,Pt===0&&(t.setRenderTargetTextures(M,Kt.colorTexture,Kt.depthStencilTexture),t.setRenderTarget(M))}let Ot=P[Pt];Ot===void 0&&(Ot=new Vn,Ot.layers.enable(Pt),Ot.viewport=new Pe,P[Pt]=Ot),Ot.matrix.fromArray(Gt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Gt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Pt===0&&(L.matrix.copy(Ot.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),vt===!0&&L.cameras.push(Ot)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Pt=h.getDepthInformation(ot[0]);Pt&&Pt.isValid&&Pt.texture&&g.init(Pt,s.renderState)}if(dt&&dt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let Pt=0;Pt<ot.length;Pt++){const Gt=ot[Pt].camera;if(Gt){let Yt=p[Gt];Yt||(Yt=new Vm,p[Gt]=Yt);const Ot=h.getCameraImage(Gt);Yt.sourceTexture=Ot}}}}for(let ot=0;ot<b.length;ot++){const vt=E[ot],dt=b[ot];vt!==null&&dt!==void 0&&dt.update(vt,K,c||o)}G&&G(H,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),m=null}const j=new $m;j.setAnimationLoop(X),this.setAnimationLoop=function(H){G=H},this.dispose=function(){}}}const GS=new Vt,ig=new ae;ig.set(-1,0,0,0,1,0,0,0,1);function WS(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Hm(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,y,v,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),v=y.envMap,M=y.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(GS.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ig),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function XS(i,t,e,n){let s={},r={};function o(y,v){const M=v.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,v){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));const b=v.program;n.updateUBOMapping(y,b);const E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){const v=i.createBuffer(),M=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(y){const v=s[y.id],M=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,x=M.length;E<x;E++){const S=M[E];if(Array.isArray(S))for(let w=0,T=S.length;w<T;w++)u(S[w],E,w,b);else u(S,E,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,v,M,b){if(d(y,v,M,b)===!0){const E=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let w=0;w<x.length;w++){const T=x[w],A=_(T,!0);h(T,y.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function h(y,v,M){typeof y=="number"||typeof y=="boolean"?v[M]=y:y.isMatrix3?(v[M]=y.elements[0],v[M+1]=y.elements[1],v[M+2]=y.elements[2],v[M+3]=0,v[M+4]=y.elements[3],v[M+5]=y.elements[4],v[M+6]=y.elements[5],v[M+7]=0,v[M+8]=y.elements[6],v[M+9]=y.elements[7],v[M+10]=y.elements[8],v[M+11]=0):ArrayBuffer.isView(y)?v.set(y.subarray(0,v.length-M),M):y.toArray(v,M)}function d(y,v,M,b){const E=y.value,x=v+"_"+M;if(Array.isArray(E)){b[x]===void 0&&(b[x]=[]);const S=b[x];let w=!1;for(let T=0;T<E.length;T++)f(E[T],S,T)===!0&&(w=!0);return w}return f(E,b,x)}function f(y,v,M){if(v[M]===void 0)return typeof y=="number"||typeof y=="boolean"?v[M]=y:ArrayBuffer.isView(y)?v[M]=y.slice():v[M]=y.clone(),!0;{const b=v[M];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return v[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function m(y){const v=y.uniforms;let M=0;const b=16;for(let x=0,S=v.length;x<S;x++){const w=Array.isArray(v[x])?v[x]:[v[x]];for(let T=0,A=w.length;T<A;T++){const P=w[T],L=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(v[x])||Array.isArray(P.value);let R=M;for(let N=0,O=L.length;N<O;N++){const B=L[N],V=_(B,C),G=M%b,X=G%V.boundary,j=G+X;M+=X,j!==0&&b-j<V.storage&&(M+=b-j),N===0&&(R=M),M+=V.storage}const D=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new D((M-R)/Float32Array.BYTES_PER_ELEMENT),P.__offset=R}}const E=M%b;return E>0&&(M+=b-E),y.__size=M,y.__cache={},this}function _(y,v){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Zt("WebGLRenderer: Unsupported uniform value type.",y),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){const v=y.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:p}}const qS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ei=null;function $S(){return Ei===null&&(Ei=new ku(qS,16,16,er,Hi),Ei.name="DFG_LUT",Ei.minFilter=yn,Ei.magFilter=yn,Ei.wrapS=Ui,Ei.wrapT=Ui,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}class YS{constructor(t={}){const{canvas:e=m0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Yn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=f,g=new Set([Iu,Lu,Cu]),p=new Set([Yn,Vi,Zo,Yr,Au,Ru]),y=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let b=null,E=null;const x=[],S=[];let w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let A=!1,P=null,L=null,C=null,R=null;this._outputColorSpace=xn;let D=0,N=0,O=null,B=-1,V=null;const G=new Pe,X=new Pe;let j=null;const H=new ne(0);let K=0,ot=e.width,vt=e.height,dt=1,ut=null,Dt=null;const Pt=new Pe(0,0,ot,vt),Gt=new Pe(0,0,ot,vt);let Yt=!1;const Ot=new na,Kt=new Vu;let it=!1,at=!1;const pt=new Vt,xt=new F,Mt=new Pe,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function _t(){return O===null?dt:1}let z=n;function Nt(U,q){return e.getContext(U,q)}let Et,zt,ft,Qt,Tt,Lt,k,I,Y,ht,lt,bt,wt,et,nt,St,W,ct,st,Rt,yt,gt,qt;try{const U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${aa}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),z===null){const q="webgl2";if(z=Nt(q,U),z===null)throw Nt(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(U){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),ee("WebGLRenderer: "+U.message),U}function ie(){Et=new Zv(z),Et.init(),yt=new OS(z,Et),zt=new zv(z,Et,t,yt),ft=new US(z,Et),zt.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),L=z.createFramebuffer(),C=z.createFramebuffer(),R=z.createFramebuffer(),Qt=new tM(z),Tt=new SS,Lt=new BS(z,Et,ft,Tt,zt,yt,Qt),k=new Jv(T),I=new nx(z),gt=new Ov(z,I),Y=new jv(z,I,Qt,gt),ht=new nM(z,Y,I,gt,Qt),ct=new eM(z,zt,Lt),nt=new Vv(Tt),lt=new MS(T,k,Et,zt,gt,nt),bt=new WS(T,Tt),wt=new wS,et=new CS(Et),W=new Bv(T,k,ft,ht,m,l),St=new FS(T,ht,zt),qt=new XS(z,Qt,zt,ft),st=new kv(z,Et,Qt),Rt=new Qv(z,Et,Qt),Qt.programs=lt.programs,T.capabilities=zt,T.extensions=Et,T.properties=Tt,T.renderLists=wt,T.shadowMap=St,T.state=ft,T.info=Qt}_!==Yn&&(w=new sM(_,e.width,e.height,a,s,r));const At=new HS(T,z);this.xr=At,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const U=Et.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=Et.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(U){U!==void 0&&(dt=U,this.setSize(ot,vt,!1))},this.getSize=function(U){return U.set(ot,vt)},this.setSize=function(U,q,rt=!0){if(At.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}ot=U,vt=q,e.width=Math.floor(U*dt),e.height=Math.floor(q*dt),rt===!0&&(e.style.width=U+"px",e.style.height=q+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,U,q)},this.getDrawingBufferSize=function(U){return U.set(ot*dt,vt*dt).floor()},this.setDrawingBufferSize=function(U,q,rt){ot=U,vt=q,dt=rt,e.width=Math.floor(U*rt),e.height=Math.floor(q*rt),this.setViewport(0,0,U,q)},this.setEffects=function(U){if(_===Yn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let q=0;q<U.length;q++)if(U[q].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(G)},this.getViewport=function(U){return U.copy(Pt)},this.setViewport=function(U,q,rt,Z){U.isVector4?Pt.set(U.x,U.y,U.z,U.w):Pt.set(U,q,rt,Z),ft.viewport(G.copy(Pt).multiplyScalar(_t()).round())},this.getScissor=function(U){return U.copy(Gt)},this.setScissor=function(U,q,rt,Z){U.isVector4?Gt.set(U.x,U.y,U.z,U.w):Gt.set(U,q,rt,Z),ft.scissor(X.copy(Gt).multiplyScalar(_t()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(U){ft.setScissorTest(Yt=U)},this.setOpaqueSort=function(U){ut=U},this.setTransparentSort=function(U){Dt=U},this.getClearColor=function(U){return U.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(U=!0,q=!0,rt=!0){let Z=0;if(U){let tt=!1;if(O!==null){const Ft=O.texture.format;tt=g.has(Ft)}if(tt){const Ft=O.texture.type,Ht=p.has(Ft),It=W.getClearColor(),Bt=W.getClearAlpha(),$t=It.r,oe=It.g,me=It.b;Ht?(y[0]=$t,y[1]=oe,y[2]=me,y[3]=Bt,z.clearBufferuiv(z.COLOR,0,y)):(v[0]=$t,v[1]=oe,v[2]=me,v[3]=Bt,z.clearBufferiv(z.COLOR,0,v))}else Z|=z.COLOR_BUFFER_BIT}q&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),P=U},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),W.dispose(),wt.dispose(),et.dispose(),Lt.dispose(),Tt.dispose(),k.dispose(),ht.dispose(),Y.dispose(),gt.dispose(),qt.dispose(),lt.dispose(),At.dispose(),At.removeEventListener("sessionstart",fa),At.removeEventListener("sessionend",pa),Ki.stop()};function Jt(U){U.preventDefault(),Hl("WebGLRenderer: Context Lost."),A=!0}function se(){Hl("WebGLRenderer: Context Restored."),A=!1;const U=Qt.autoReset,q=St.enabled,rt=St.autoUpdate,Z=St.needsUpdate,tt=St.type;ie(),Qt.autoReset=U,St.enabled=q,St.autoUpdate=rt,St.needsUpdate=Z,St.type=tt}function Ct(U){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function pe(U){const q=U.target;q.removeEventListener("dispose",pe),Ce(q)}function Ce(U){Pn(U),Tt.remove(U)}function Pn(U){const q=Tt.get(U).programs;q!==void 0&&(q.forEach(function(rt){lt.releaseProgram(rt)}),U.isShaderMaterial&&lt.releaseShaderCache(U))}this.renderBufferDirect=function(U,q,rt,Z,tt,Ft){q===null&&(q=$);const Ht=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,It=Q(U,q,rt,Z,tt);ft.setMaterial(Z,Ht);let Bt=rt.index,$t=1;if(Z.wireframe===!0){if(Bt=Y.getWireframeAttribute(rt),Bt===void 0)return;$t=2}const oe=rt.drawRange,me=rt.attributes.position;let Wt=oe.start*$t,ge=(oe.start+oe.count)*$t;Ft!==null&&(Wt=Math.max(Wt,Ft.start*$t),ge=Math.min(ge,(Ft.start+Ft.count)*$t)),Bt!==null?(Wt=Math.max(Wt,0),ge=Math.min(ge,Bt.count)):me!=null&&(Wt=Math.max(Wt,0),ge=Math.min(ge,me.count));const qe=ge-Wt;if(qe<0||qe===1/0)return;gt.setup(tt,Z,It,rt,Bt);let Ee,Te=st;if(Bt!==null&&(Ee=I.get(Bt),Te=Rt,Te.setIndex(Ee)),tt.isMesh)Z.wireframe===!0?(ft.setLineWidth(Z.wireframeLinewidth*_t()),Te.setMode(z.LINES)):Te.setMode(z.TRIANGLES);else if(tt.isLine){let Sn=Z.linewidth;Sn===void 0&&(Sn=1),ft.setLineWidth(Sn*_t()),tt.isLineSegments?Te.setMode(z.LINES):tt.isLineLoop?Te.setMode(z.LINE_LOOP):Te.setMode(z.LINE_STRIP)}else tt.isPoints?Te.setMode(z.POINTS):tt.isSprite&&Te.setMode(z.TRIANGLES);if(tt.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Te.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Sn=tt._multiDrawStarts,Xt=tt._multiDrawCounts,Cn=tt._multiDrawCount,ye=Bt?I.get(Bt).bytesPerElement:1,zs=Tt.get(Z).currentProgram.getUniforms();for(let bn=0;bn<Cn;bn++)zs.setValue(z,"_gl_DrawID",bn),Te.render(Sn[bn]/ye,Xt[bn])}else if(tt.isInstancedMesh)Te.renderInstances(Wt,qe,tt.count);else if(rt.isInstancedBufferGeometry){const Sn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Xt=Math.min(rt.instanceCount,Sn);Te.renderInstances(Wt,qe,Xt)}else Te.render(Wt,qe)};function $i(U,q,rt,Z){P!==null&&U.isNodeMaterial&&P.setObject(Z,U),it===!0&&nt.setState(U,rt,!1),U.transparent===!0&&U.side===$n&&U.forceSinglePass===!1?(U.side=Fn,U.needsUpdate=!0,xs(U,q,Z),U.side=Mi,U.needsUpdate=!0,xs(U,q,Z),U.side=$n):xs(U,q,Z)}this.compile=function(U,q,rt=null){rt===null&&(rt=U),P!==null&&P.renderStart(U,q,rt),E=et.get(rt),E.init(q),S.push(E),rt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(q.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),U!==rt&&U.traverseVisible(function(tt){tt.isLight&&tt.layers.test(q.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),at=this.localClippingEnabled,it=nt.init(this.clippingPlanes,at),it===!0&&nt.setGlobalState(this.clippingPlanes,q),P!==null&&St.render(E.state.shadowsArray,rt,q);const Z=new Set;return U.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Ft=tt.material;if(Ft)if(Array.isArray(Ft))for(let Ht=0;Ht<Ft.length;Ht++){const It=Ft[Ht];$i(It,rt,q,tt),Z.add(It)}else $i(Ft,rt,q,tt),Z.add(Ft)}),E=S.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(U,q,rt=null){const Z=this.compile(U,q,rt);return new Promise(tt=>{function Ft(){if(Z.forEach(function(Ht){const Bt=Tt.get(Ht).currentProgram;(Bt===void 0||Bt.isReady())&&Z.delete(Ht)}),Z.size===0){tt(U);return}setTimeout(Ft,10)}Et.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let Yi=null;function fc(U){Yi&&Yi(U)}function fa(){Ki.stop()}function pa(){Ki.start()}const Ki=new $m;Ki.setAnimationLoop(fc),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(U){Yi=U,At.setAnimationLoop(U),U===null?Ki.stop():Ki.start()},At.addEventListener("sessionstart",fa),At.addEventListener("sessionend",pa),this.render=function(U,q){if(q!==void 0&&q.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;P!==null&&P.renderStart(U,q);const rt=At.enabled===!0&&At.isPresenting===!0,Z=w!==null&&(O===null||rt)&&w.begin(T,O);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(q),q=At.getCamera()),U.isScene===!0&&U.onBeforeRender(T,U,q,O),E=et.get(U,S.length),E.init(q),E.state.textureUnits=Lt.getTextureUnits(),S.push(E),pt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Kt.setFromArrayCamera(q):Ot.setFromProjectionMatrix(pt,vi,q.reversedDepth),at=this.localClippingEnabled,it=nt.init(this.clippingPlanes,at),b=wt.get(U,x.length),b.init(),x.push(b),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){const Ht=T.xr.getDepthSensingMesh();Ht!==null&&_s(Ht,q,-1/0,T.sortObjects)}_s(U,q,0,T.sortObjects),b.finish(),P!==null&&P.updateLights(E.state.lightsArray),T.sortObjects===!0&&b.sort(ut,Dt),mt=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,mt&&W.addToRenderList(b,U),this.info.autoReset===!0&&this.info.reset(),it===!0&&nt.beginShadows();const tt=E.state.shadowsArray;if(St.render(tt,U,q),it===!0&&nt.endShadows(),(Z&&w.hasRenderPass())===!1){const Ht=b.opaque,It=b.transmissive;if(E.setupLights(),q.isArrayCamera){const Bt=q.cameras;if(It.length>0)for(let $t=0,oe=Bt.length;$t<oe;$t++){const me=Bt[$t];ho(Ht,It,U,me)}mt&&W.render(U);for(let $t=0,oe=Bt.length;$t<oe;$t++){const me=Bt[$t];co(b,U,me,me.viewport)}}else It.length>0&&ho(Ht,It,U,q),mt&&W.render(U),co(b,U,q)}O!==null&&N===0&&(Lt.updateMultisampleRenderTarget(O),Lt.updateRenderTargetMipmap(O)),Z&&w.end(T),U.isScene===!0&&U.onAfterRender(T,U,q),gt.resetDefaultState(),B=-1,V=null,S.pop(),S.length>0?(E=S[S.length-1],Lt.setTextureUnits(E.state.textureUnits),it===!0&&nt.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,P!==null&&P.renderEnd()};function _s(U,q,rt,Z){if(U.visible===!1)return;if(U.layers.test(q.layers)){if(U.isGroup)rt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(q);else if(U.isLight)E.pushLight(U),U.castShadow&&E.pushShadow(U);else if(U.isSprite){const Ht=q.isArrayCamera?Kt:Ot;if(!U.frustumCulled||U.intersectsFrustum(Ht)){Z&&Mt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(pt);const It=ht.update(U),Bt=U.material;Bt.visible&&b.push(U,It,Bt,rt,Mt.z,null,q)}}else if(U.isMesh||U.isLine||U.isPoints){const Ht=q.isArrayCamera?Kt:Ot;if(!U.frustumCulled||U.intersectsFrustum(Ht)){const It=ht.update(U),Bt=U.material;if(Z&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Mt.copy(U.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Mt.copy(It.boundingSphere.center)),Mt.applyMatrix4(U.matrixWorld).applyMatrix4(pt)),Array.isArray(Bt)){const $t=It.groups;for(let oe=0,me=$t.length;oe<me;oe++){const Wt=$t[oe],ge=Bt[Wt.materialIndex];ge&&ge.visible&&b.push(U,It,ge,rt,Mt.z,Wt,q)}}else Bt.visible&&b.push(U,It,Bt,rt,Mt.z,null,q)}}}const Ft=U.children;for(let Ht=0,It=Ft.length;Ht<It;Ht++)_s(Ft[Ht],q,rt,Z)}function co(U,q,rt,Z){const{opaque:tt,transmissive:Ft,transparent:Ht}=U;E.setupLightsView(rt),it===!0&&nt.setGlobalState(T.clippingPlanes,rt),Z&&ft.viewport(G.copy(Z)),tt.length>0&&Os(tt,q,rt),Ft.length>0&&Os(Ft,q,rt),Ht.length>0&&Os(Ht,q,rt),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function ho(U,q,rt,Z){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){const Wt=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new Oi(1,1,{generateMipmaps:!0,type:Wt?Hi:Yn,minFilter:Bi,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}const Ft=E.state.transmissionRenderTarget[Z.id],Ht=Z.viewport||G;Ft.setSize(Ht.z*T.transmissionResolutionScale,Ht.w*T.transmissionResolutionScale);const It=T.getRenderTarget(),Bt=T.getActiveCubeFace(),$t=T.getActiveMipmapLevel();T.setRenderTarget(Ft),T.getClearColor(H),K=T.getClearAlpha(),K<1&&T.setClearColor(16777215,.5),T.clear(),mt&&W.render(rt);const oe=T.toneMapping;T.toneMapping=cs;const me=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),it===!0&&nt.setGlobalState(T.clippingPlanes,Z),Os(U,rt,Z),Lt.updateMultisampleRenderTarget(Ft),Lt.updateRenderTargetMipmap(Ft),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let ge=0,qe=q.length;ge<qe;ge++){const Ee=q[ge],{object:Te,geometry:Sn,material:Xt,group:Cn}=Ee;if(Xt.side===$n&&Te.layers.test(Z.layers)){const ye=Xt.side;Xt.side=Fn,Xt.needsUpdate=!0,uo(Te,rt,Z,Sn,Xt,Cn),Xt.side=ye,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(Lt.updateMultisampleRenderTarget(Ft),Lt.updateRenderTargetMipmap(Ft))}T.setRenderTarget(It,Bt,$t),T.setClearColor(H,K),me!==void 0&&(Z.viewport=me),T.toneMapping=oe}function Os(U,q,rt){const Z=q.isScene===!0?q.overrideMaterial:null;for(let tt=0,Ft=U.length;tt<Ft;tt++){const Ht=U[tt],{object:It,geometry:Bt,group:$t}=Ht;let oe=Ht.material;oe.allowOverride===!0&&Z!==null&&(oe=Z),It.layers.test(rt.layers)&&uo(It,q,rt,Bt,oe,$t)}}function uo(U,q,rt,Z,tt,Ft){P!==null&&tt.isNodeMaterial&&P.setObject(U,tt),U.onBeforeRender(T,q,rt,Z,tt,Ft),U.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),tt.onBeforeRender(T,q,rt,Z,U,Ft),tt.transparent===!0&&tt.side===$n&&tt.forceSinglePass===!1?(tt.side=Fn,tt.needsUpdate=!0,T.renderBufferDirect(rt,q,Z,tt,U,Ft),tt.side=Mi,tt.needsUpdate=!0,T.renderBufferDirect(rt,q,Z,tt,U,Ft),tt.side=$n):T.renderBufferDirect(rt,q,Z,tt,U,Ft),U.onAfterRender(T,q,rt,Z,tt,Ft)}function ks(U){let q=0;for(const rt of U)rt.texture!==null&&q++;return q}function xs(U,q,rt){q.isScene!==!0&&(q=$);const Z=Tt.get(U),tt=E.state.lights,Ft=E.state.shadowsArray,Ht=tt.state.version,It=lt.getParameters(U,tt.state,Ft,q,rt,E.state.lightProbeGridArray),Bt=lt.getProgramCacheKey(It);let $t=Z.programs;Z.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?q.environment:null,Z.fog=q.fog;const oe=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;Z.envMap=k.get(U.envMap||Z.environment,oe),Z.envMapRotation=Z.environment!==null&&U.envMap===null?q.environmentRotation:U.envMapRotation,$t===void 0&&(U.addEventListener("dispose",pe),$t=new Map,Z.programs=$t,Z.programVariants=new Map);let me=$t.get(Bt);if(me!==void 0){if(Z.currentProgram===me&&Z.lightsStateVersion===Ht)return kt(U,It),me}else It.uniforms=lt.getUniforms(U),P!==null&&U.isNodeMaterial&&P.build(U,rt,It),U.onBeforeCompile(It,T),me=lt.acquireProgram(It,Bt),$t.set(Bt,me),Z.uniforms=It.uniforms;const Wt=Z.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Wt.clippingPlanes=nt.uniform),kt(U,It),Z.needsLights=Xe(U),Z.lightsStateVersion=Ht,Z.needsLights&&(Wt.ambientLightColor.value=tt.state.ambient,Wt.lightProbe.value=tt.state.probe,Wt.sunLights.value=tt.state.sun,Wt.sunLightShadows.value=tt.state.sunShadow,Wt.directionalLights.value=tt.state.directional,Wt.directionalLightShadows.value=tt.state.directionalShadow,Wt.spotLights.value=tt.state.spot,Wt.spotLightShadows.value=tt.state.spotShadow,Wt.rectAreaLights.value=tt.state.rectArea,Wt.ltc_1.value=tt.state.rectAreaLTC1,Wt.ltc_2.value=tt.state.rectAreaLTC2,Wt.pointLights.value=tt.state.point,Wt.pointLightShadows.value=tt.state.pointShadow,Wt.hemisphereLights.value=tt.state.hemi,Wt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Wt.sunShadowCascade.value=tt.state.sunShadowCascade,Wt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Wt.spotLightMatrix.value=tt.state.spotLightMatrix,Wt.spotLightMap.value=tt.state.spotLightMap,Wt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Z.numLightProbeGrids=ks(E.state.lightProbeGridArray),Z.currentProgram=me,Z.uniformsList=null,me}function ma(U,q,rt,Z,tt){const Ft=Tt.get(U),Ht=Ft.currentProgram.id+","+Z+","+tt;let It=Ft.programVariants.get(Ht);return It===void 0?(It=xs(U,q,rt),Ft.programVariants.set(Ht,It)):(Ft.currentProgram=It,Ft.uniformsList=null,Ft.outputColorSpace=Z,Ft.toneMapping=tt),It}function ar(U){if(U.uniformsList===null){const q=U.currentProgram.getUniforms();U.uniformsList=Ll.seqWithValue(q.seq,U.uniforms)}return U.uniformsList}function kt(U,q){const rt=Tt.get(U);rt.outputColorSpace=q.outputColorSpace,rt.batching=q.batching,rt.batchingColor=q.batchingColor,rt.instancing=q.instancing,rt.instancingColor=q.instancingColor,rt.instancingMorph=q.instancingMorph,rt.skinning=q.skinning,rt.morphTargets=q.morphTargets,rt.morphNormals=q.morphNormals,rt.morphColors=q.morphColors,rt.morphTargetsCount=q.morphTargetsCount,rt.numClippingPlanes=q.numClippingPlanes,rt.numIntersection=q.numClipIntersection,rt.vertexAlphas=q.vertexAlphas,rt.vertexTangents=q.vertexTangents,rt.toneMapping=q.toneMapping}function Q(U,q,rt,Z,tt){q.isScene!==!0&&(q=$),Lt.resetTextureUnits();const Ft=q.fog,Ht=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?q.environment:null,It=O===null?T.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:fe.workingColorSpace,Bt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,$t=k.get(Z.envMap||Ht,Bt),oe=Z.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,me=!!rt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Wt=!!rt.morphAttributes.position,ge=!!rt.morphAttributes.normal,qe=!!rt.morphAttributes.color;let Ee=cs;Z.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ee=T.toneMapping);const Te=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Sn=Te!==void 0?Te.length:0,Xt=Tt.get(Z),Cn=E.state.lights;if(it===!0&&(at===!0||U!==V)){const Ne=U===V&&Z.id===B;nt.setState(Z,U,Ne)}let ye=!1,zs=!1;Z.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==Cn.state.version||tt.isBatchedMesh&&Xt.batching===!1||!tt.isBatchedMesh&&Xt.batching===!0||tt.isBatchedMesh&&Xt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Xt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Xt.instancing===!1||!tt.isInstancedMesh&&Xt.instancing===!0||tt.isSkinnedMesh&&Xt.skinning===!1||!tt.isSkinnedMesh&&Xt.skinning===!0||tt.isInstancedMesh&&Xt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Xt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Xt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Xt.instancingMorph===!1&&tt.morphTexture!==null||Xt.envMap!==$t||Z.fog===!0&&Xt.fog!==Ft||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==nt.numPlanes||Xt.numIntersection!==nt.numIntersection)||Xt.vertexAlphas!==oe||Xt.vertexTangents!==me||Xt.morphTargets!==Wt||Xt.morphNormals!==ge||Xt.morphColors!==qe||Xt.morphTargetsCount!==Sn||Xt.numLightProbeGrids!==ks(E.state.lightProbeGridArray)?ye=!0:(Xt.outputColorSpace!==It||Xt.toneMapping!==Ee)&&(zs=!0):(ye=!0,Xt.__version=Z.version);let bn=Xt.currentProgram;(ye===!0||zs===!0)&&(bn=zs===!0?ma(Z,q,tt,It,Ee):xs(Z,q,tt),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,bn,Xt));let ga=!1,ys=!1,Vs=!1;const xe=bn.getUniforms(),fn=Xt.uniforms;if(ft.useProgram(bn.program)&&(ga=!0,ys=!0,Vs=!0),Z.id!==B&&(B=Z.id,ys=!0),ga||V!==U){ft.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),xe.setValue(z,"projectionMatrix",U.projectionMatrix),xe.setValue(z,"viewMatrix",U.matrixWorldInverse);const ln=xe.map.cameraPosition;ln!==void 0&&ln.setValue(z,xt.setFromMatrixPosition(U.matrixWorld)),zt.logarithmicDepthBuffer&&xe.setValue(z,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&xe.setValue(z,"isOrthographic",U.isOrthographicCamera===!0),V!==U&&(V=U,ys=!0,Vs=!0)}if(Xt.needsLights&&(Cn.state.sunShadowMap.length>0&&xe.setValue(z,"sunShadowMap",Cn.state.sunShadowMap,Lt),Cn.state.directionalShadowMap.length>0&&xe.setValue(z,"directionalShadowMap",Cn.state.directionalShadowMap,Lt),Cn.state.spotShadowMap.length>0&&xe.setValue(z,"spotShadowMap",Cn.state.spotShadowMap,Lt),Cn.state.pointShadowMap.length>0&&xe.setValue(z,"pointShadowMap",Cn.state.pointShadowMap,Lt)),tt.isSkinnedMesh){xe.setOptional(z,tt,"bindMatrix"),xe.setOptional(z,tt,"bindMatrixInverse");const Ne=tt.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),xe.setValue(z,"boneTexture",Ne.boneTexture,Lt))}tt.isBatchedMesh&&(xe.setOptional(z,tt,"batchingTexture"),xe.setValue(z,"batchingTexture",tt._matricesTexture,Lt),xe.setOptional(z,tt,"batchingIdTexture"),xe.setValue(z,"batchingIdTexture",tt._indirectTexture,Lt),xe.setOptional(z,tt,"batchingColorTexture"),tt._colorsTexture!==null&&xe.setValue(z,"batchingColorTexture",tt._colorsTexture,Lt));const di=rt.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&ct.update(tt,rt,bn),(ys||Xt.receiveShadow!==tt.receiveShadow)&&(Xt.receiveShadow=tt.receiveShadow,xe.setValue(z,"receiveShadow",tt.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&q.environment!==null&&(fn.envMapIntensity.value=q.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=$S()),ys){if(xe.setValue(z,"toneMappingExposure",T.toneMappingExposure),Xt.needsLights&&Me(fn,Vs),Ft&&Z.fog===!0&&bt.refreshFogUniforms(fn,Ft),bt.refreshMaterialUniforms(fn,Z,dt,vt,E.state.transmissionRenderTarget[U.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){const Ne=M;let ln=0;for(const Ji of E.state.lightProbeGridArray)Ji.texture!==null&&(Ne.textures[ln]=Ji.texture,Ne.min[ln]=Ji.boundingBox.min,Ne.max[ln]=Ji.boundingBox.max,Ne.resolution[ln]=Ji.resolution,ln++);for(const Ji in Ne)Ne[Ji].length=ln;fn.probesSH.value=Ne.textures,fn.probesMin.value=Ne.min,fn.probesMax.value=Ne.max,fn.probesResolution.value=Ne.resolution}Ll.upload(z,ar(Xt),fn,Lt)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ll.upload(z,ar(Xt),fn,Lt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&xe.setValue(z,"center",tt.center),xe.setValue(z,"modelViewMatrix",tt.modelViewMatrix),xe.setValue(z,"normalMatrix",tt.normalMatrix),xe.setValue(z,"modelMatrix",tt.matrixWorld),Z.uniformsGroups!==void 0){const Ne=Z.uniformsGroups;for(let ln=0,Ji=Ne.length;ln<Ji;ln++){const ud=Ne[ln];qt.update(ud,bn),qt.bind(ud,bn)}}return bn}function Me(U,q){U.ambientLightColor.needsUpdate=q,U.lightProbe.needsUpdate=q,U.sunLights.needsUpdate=q,U.sunLightShadows.needsUpdate=q,U.directionalLights.needsUpdate=q,U.directionalLightShadows.needsUpdate=q,U.pointLights.needsUpdate=q,U.pointLightShadows.needsUpdate=q,U.spotLights.needsUpdate=q,U.spotLightShadows.needsUpdate=q,U.rectAreaLights.needsUpdate=q,U.hemisphereLights.needsUpdate=q}function Xe(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(U,q,rt){const Z=Tt.get(U);Z.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Tt.get(U.texture).__webglTexture=q,Tt.get(U.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:rt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,q){const rt=Tt.get(U);rt.__webglFramebuffer=q,rt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(U,q=0,rt=0){O=U,D=q,N=rt;let Z=null,tt=!1,Ft=!1;if(U){const It=Tt.get(U);if(It.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(z.FRAMEBUFFER,It.__webglFramebuffer),G.copy(U.viewport),X.copy(U.scissor),j=U.scissorTest,ft.viewport(G),ft.scissor(X),ft.setScissorTest(j),B=-1;return}else if(It.__webglFramebuffer===void 0)Lt.setupRenderTarget(U);else if(It.__hasExternalTextures)Lt.rebindTextures(U,Tt.get(U.texture).__webglTexture,Tt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const oe=U.depthTexture;if(It.__boundDepthTexture!==oe){if(oe!==null&&Tt.has(oe)&&(U.width!==oe.image.width||U.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(U)}}const Bt=U.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Ft=!0);const $t=Tt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray($t[q])?Z=$t[q][rt]:Z=$t[q],tt=!0):U.samples>0&&Lt.useMultisampledRTT(U)===!1?Z=Tt.get(U).__webglMultisampledFramebuffer:Array.isArray($t)?Z=$t[rt]:Z=$t,G.copy(U.viewport),X.copy(U.scissor),j=U.scissorTest}else G.copy(Pt).multiplyScalar(dt).floor(),X.copy(Gt).multiplyScalar(dt).floor(),j=Yt;if(rt!==0&&(Z=L),ft.bindFramebuffer(z.FRAMEBUFFER,Z)&&ft.drawBuffers(U,Z),ft.viewport(G),ft.scissor(X),ft.setScissorTest(j),tt){const It=Tt.get(U.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,It.__webglTexture,rt)}else if(Ft){const It=q;for(let Bt=0;Bt<U.textures.length;Bt++){const $t=Tt.get(U.textures[Bt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Bt,$t.__webglTexture,rt,It)}}else if(U!==null&&rt!==0){const It=Tt.get(U.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,It.__webglTexture,rt)}B=-1};function Mn(U){const q=Tt.get(U);return(q.__readFormat!==U.format||q.__readType!==U.type)&&(q.__readFormat=U.format,q.__readType=U.type,q.__formatReadable=zt.textureFormatReadable(U.format),q.__typeReadable=zt.textureTypeReadable(U.type)),q}this.readRenderTargetPixels=function(U,q,rt,Z,tt,Ft,Ht,It=0){if(!(U&&U.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Tt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht],Array.isArray(Bt)&&(Bt=Bt[0])),Bt){ft.bindFramebuffer(z.FRAMEBUFFER,Bt);try{const $t=U.textures[It],oe=$t.format,me=$t.type;U.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+It);const Wt=Mn($t);if(Wt.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=U.width-Z&&rt>=0&&rt<=U.height-tt&&z.readPixels(q,rt,Z,tt,yt.convert(oe),yt.convert(me),Ft)}finally{const $t=O!==null?Tt.get(O).__webglFramebuffer:null;ft.bindFramebuffer(z.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(U,q,rt,Z,tt,Ft,Ht,It=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Tt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht],Array.isArray(Bt)&&(Bt=Bt[0])),Bt)if(q>=0&&q<=U.width-Z&&rt>=0&&rt<=U.height-tt){ft.bindFramebuffer(z.FRAMEBUFFER,Bt);const $t=U.textures[It],oe=$t.format,me=$t.type;U.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+It);const Wt=Mn($t);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ge),z.bufferData(z.PIXEL_PACK_BUFFER,Ft.byteLength,z.STREAM_READ),z.readPixels(q,rt,Z,tt,yt.convert(oe),yt.convert(me),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const qe=O!==null?Tt.get(O).__webglFramebuffer:null;ft.bindFramebuffer(z.FRAMEBUFFER,qe);const Ee=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await g0(z,Ee,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ge),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ft),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ge),z.deleteSync(Ee),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,q=null,rt=0){const Z=Math.pow(2,-rt),tt=Math.floor(U.image.width*Z),Ft=Math.floor(U.image.height*Z),Ht=q!==null?q.x:0,It=q!==null?q.y:0;Lt.setTexture2D(U,0),z.copyTexSubImage2D(z.TEXTURE_2D,rt,0,0,Ht,It,tt,Ft),ft.unbindTexture()},this.copyTextureToTexture=function(U,q,rt=null,Z=null,tt=0,Ft=0){let Ht,It,Bt,$t,oe,me,Wt,ge,qe;const Ee=U.isCompressedTexture?U.mipmaps[Ft]:U.image;if(rt!==null)Ht=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,Bt=rt.isBox3?rt.max.z-rt.min.z:1,$t=rt.min.x,oe=rt.min.y,me=rt.isBox3?rt.min.z:0;else{const xe=Math.pow(2,-tt);Ht=Math.floor(Ee.width*xe),It=Math.floor(Ee.height*xe),U.isDataArrayTexture?Bt=Ee.depth:U.isData3DTexture?Bt=Math.floor(Ee.depth*xe):Bt=1,$t=0,oe=0,me=0}Z!==null?(Wt=Z.x,ge=Z.y,qe=Z.z):(Wt=0,ge=0,qe=0);const Te=yt.convert(q.format),Sn=yt.convert(q.type);let Xt;q.isData3DTexture?(Lt.setTexture3D(q,0),Xt=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Lt.setTexture2DArray(q,0),Xt=z.TEXTURE_2D_ARRAY):(Lt.setTexture2D(q,0),Xt=z.TEXTURE_2D),ft.activeTexture(z.TEXTURE0),ft.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),ft.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),ft.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);const Cn=ft.getParameter(z.UNPACK_ROW_LENGTH),ye=ft.getParameter(z.UNPACK_IMAGE_HEIGHT),zs=ft.getParameter(z.UNPACK_SKIP_PIXELS),bn=ft.getParameter(z.UNPACK_SKIP_ROWS),ga=ft.getParameter(z.UNPACK_SKIP_IMAGES);ft.pixelStorei(z.UNPACK_ROW_LENGTH,Ee.width),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ee.height),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,$t),ft.pixelStorei(z.UNPACK_SKIP_ROWS,oe),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,me);const ys=U.isDataArrayTexture||U.isData3DTexture,Vs=q.isDataArrayTexture||q.isData3DTexture;if(U.isDepthTexture){const xe=Tt.get(U),fn=Tt.get(q),di=Tt.get(xe.__renderTarget),Ne=Tt.get(fn.__renderTarget);ft.bindFramebuffer(z.READ_FRAMEBUFFER,di.__webglFramebuffer),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let ln=0;ln<Bt;ln++)ys&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.get(U).__webglTexture,tt,me+ln),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Tt.get(q).__webglTexture,Ft,qe+ln)),z.blitFramebuffer($t,oe,$t+Ht,oe+It,Wt,ge,Wt+Ht,ge+It,z.DEPTH_BUFFER_BIT,z.NEAREST);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(tt!==0||U.isRenderTargetTexture||Tt.has(U)){const xe=Tt.get(U),fn=Tt.get(q);ft.bindFramebuffer(z.READ_FRAMEBUFFER,C),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,R);for(let di=0;di<Bt;di++)ys?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xe.__webglTexture,tt,me+di):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xe.__webglTexture,tt),Vs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,fn.__webglTexture,Ft,qe+di):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,fn.__webglTexture,Ft),tt!==0?z.blitFramebuffer($t,oe,$t+Ht,oe+It,Wt,ge,Wt+Ht,ge+It,z.COLOR_BUFFER_BIT,z.NEAREST):Vs?z.copyTexSubImage3D(Xt,Ft,Wt,ge,qe+di,$t,oe,Ht,It):z.copyTexSubImage2D(Xt,Ft,Wt,ge,$t,oe,Ht,It);ft.bindFramebuffer(z.READ_FRAMEBUFFER,null),ft.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Vs?U.isDataTexture||U.isData3DTexture?z.texSubImage3D(Xt,Ft,Wt,ge,qe,Ht,It,Bt,Te,Sn,Ee.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(Xt,Ft,Wt,ge,qe,Ht,It,Bt,Te,Ee.data):z.texSubImage3D(Xt,Ft,Wt,ge,qe,Ht,It,Bt,Te,Sn,Ee):U.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ft,Wt,ge,Ht,It,Te,Sn,Ee.data):U.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ft,Wt,ge,Ee.width,Ee.height,Te,Ee.data):z.texSubImage2D(z.TEXTURE_2D,Ft,Wt,ge,Ht,It,Te,Sn,Ee);ft.pixelStorei(z.UNPACK_ROW_LENGTH,Cn),ft.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ye),ft.pixelStorei(z.UNPACK_SKIP_PIXELS,zs),ft.pixelStorei(z.UNPACK_SKIP_ROWS,bn),ft.pixelStorei(z.UNPACK_SKIP_IMAGES,ga),Ft===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&z.generateMipmap(Xt),ft.unbindTexture()},this.initRenderTarget=function(U){Tt.get(U).__webglFramebuffer===void 0&&Lt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Lt.setTextureCube(U,0):U.isData3DTexture?Lt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Lt.setTexture2DArray(U,0):Lt.setTexture2D(U,0),ft.unbindTexture()},this.resetState=function(){D=0,N=0,O=null,ft.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}const Nf={type:"change"},Zu={type:"start"},sg={type:"end"},Xa=new or,Ff=new qn,KS=Math.cos(70*Fe.DEG2RAD),Je=new F,On=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qc=1e-6;class JS extends tx{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vr.ROTATE,MIDDLE:Vr.DOLLY,RIGHT:Vr.PAN},this.touches={ONE:Or.ROTATE,TWO:Or.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new te,this._lastTargetPosition=new F,this._quat=new te().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new hf,this._sphericalDelta=new hf,this._scale=1,this._panOffset=new F,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new F,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jS.bind(this),this._onPointerDown=ZS.bind(this),this._onPointerUp=QS.bind(this),this._onContextMenu=ob.bind(this),this._onMouseWheel=nb.bind(this),this._onKeyDown=ib.bind(this),this._onTouchStart=sb.bind(this),this._onTouchMove=rb.bind(this),this._onMouseDown=tb.bind(this),this._onMouseMove=eb.bind(this),this._interceptControlDown=ab.bind(this),this._interceptControlUp=lb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nf),this.update(),this.state=ve.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=On:n>Math.PI&&(n-=On),s<-Math.PI?s+=On:s>Math.PI&&(s-=On),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Je.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Xa.origin.copy(this.object.position),Xa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xa.direction))<KS?this.object.lookAt(this.target):(Ff.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xa.intersectPlane(Ff,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>qc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qc||this._lastTargetPosition.distanceToSquared(this.target)>qc?(this.dispatchEvent(Nf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?On/60*this.autoRotateSpeed*t:On/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Je.copy(s).sub(this.target);let r=Je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(On*this._rotateDelta.x/e.clientHeight),this._rotateUp(On*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(On*this._rotateDelta.x/e.clientHeight),this._rotateUp(On*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function ZS(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function jS(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function QS(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sg),this.state=ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function tb(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ve.DOLLY;break;case Vr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}break;case Vr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Zu)}function eb(i){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function nb(i){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(i.preventDefault(),this.dispatchEvent(Zu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(sg))}function ib(i){this.enabled!==!1&&this._handleKeyDown(i)}function sb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Or.ROTATE:if(this.enableRotate===!1){this.state=ve.NONE;break}this._handleTouchStartRotate(i),this.state=ve.TOUCH_ROTATE;break;case Or.PAN:if(this.enablePan===!1){this.state=ve.NONE;break}this._handleTouchStartPan(i),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case Or.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ve.TOUCH_DOLLY_PAN;break;case Or.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(Zu)}function rb(i){switch(this._trackPointer(i),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ve.NONE}}function ob(i){this.enabled!==!1&&i.preventDefault()}function ab(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Uf(i,t){if(t===s0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===tu||t===Em){let e=i.getIndex();if(e===null){const r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=e.count-2,s=[];if(t===tu)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function cb(i){const t=new Map,e=new Map,n=i.clone();return rg(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=t.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return e.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function rg(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)rg(i.children[n],t.children[n],e)}class hb extends ao{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new mb(e)}),this.register(function(e){return new gb(e)}),this.register(function(e){return new _b(e)}),this.register(function(e){return new Eb(e)}),this.register(function(e){return new Ab(e)}),this.register(function(e){return new Rb(e)}),this.register(function(e){return new yb(e)}),this.register(function(e){return new vb(e)}),this.register(function(e){return new Mb(e)}),this.register(function(e){return new Sb(e)}),this.register(function(e){return new pb(e)}),this.register(function(e){return new bb(e)}),this.register(function(e){return new xb(e)}),this.register(function(e){return new Tb(e)}),this.register(function(e){return new wb(e)}),this.register(function(e){return new db(e)}),this.register(function(e){return new Bf(e,ue.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new Bf(e,ue.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Pb(e)})}load(t,e,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Go.extractUrlBase(t);o=Go.resolveURL(c,this.path)}else o=Go.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){s?s(c):console.error(c),r.manager.itemError(t),r.manager.itemEnd(t)},l=new Xm(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{r.parse(c,o,function(u){e(u),r.manager.itemEnd(t)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===og){try{o[ue.KHR_BINARY_GLTF]=new Cb(t)}catch(h){s&&s(h);return}r=JSON.parse(o[ue.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Gb(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ue.KHR_MATERIALS_UNLIT:o[h]=new fb;break;case ue.KHR_DRACO_MESH_COMPRESSION:o[h]=new Lb(r,this.dracoLoader);break;case ue.KHR_TEXTURE_TRANSFORM:o[h]=new Ib;break;case ue.KHR_MESH_QUANTIZATION:o[h]=new Db;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){const n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}}function ub(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Be(i,t,e){const n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}const ue={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class db{constructor(t){this.parser=t,this.name=ue.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let s=e.cache.get(n);if(s)return s;const r=e.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let c;const u=new ne(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Zn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new qu(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new O_(u),c.distance=h;break;case"spot":c=new U_(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class fb{constructor(){this.name=ue.KHR_MATERIALS_UNLIT}getMaterialType(){return Kn}extendParams(t,e,n){const s=[];t.color=new ne(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],Zn),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,xn))}return Promise.all(s)}}class pb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class mb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Be(this.parser,t,this.name)!==null?bi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new jt(r,r)}return Promise.all(s)}}class gb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Be(this.parser,t,this.name)!==null?bi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class _b{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Be(this.parser,t,this.name)!==null?bi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class xb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Be(this.parser,t,this.name)!==null?bi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class yb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_SHEEN}getMaterialType(t){return Be(this.parser,t,this.name)!==null?bi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];if(e.sheenColor=new ne(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],Zn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,xn)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class vb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Be(this.parser,t,this.name)!==null?bi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class Mb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_VOLUME}getMaterialType(t){return Be(this.parser,t,this.name)!==null?bi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return e.attenuationColor=new ne().setRGB(r[0],r[1],r[2],Zn),Promise.all(s)}}class Sb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_IOR}getMaterialType(t){return Be(this.parser,t,this.name)!==null?bi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}}class bb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Be(this.parser,t,this.name)!==null?bi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return e.specularColor=new ne().setRGB(r[0],r[1],r[2],Zn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,xn)),Promise.all(s)}}class wb{constructor(t){this.parser=t,this.name=ue.EXT_MATERIALS_BUMP}getMaterialType(t){return Be(this.parser,t,this.name)!==null?bi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}}class Tb{constructor(t){this.parser=t,this.name=ue.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Be(this.parser,t,this.name)!==null?bi:null}extendMaterialParams(t,e){const n=Be(this.parser,t,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class Eb{constructor(t){this.parser=t,this.name=ue.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}}class Ab{constructor(t){this.parser=t,this.name=ue.EXT_TEXTURE_WEBP}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class Rb{constructor(t){this.parser=t,this.name=ue.EXT_TEXTURE_AVIF}loadTexture(t){const e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;const o=r.extensions[e],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(t,o.source,l)}}class Bf{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}}class Pb{constructor(t){this.name=ue.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=e.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==si.TRIANGLES&&c.mode!==si.TRIANGLE_STRIP&&c.mode!==si.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(const m of h){const _=new Vt,g=new F,p=new te,y=new F(1,1,1),v=new r_(m.geometry,m.material,d);for(let b=0;b<d;b++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,b),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,b),l.SCALE&&y.fromBufferAttribute(l.SCALE,b),v.setMatrixAt(b,_.compose(g,p,y));let M=null;for(const b in l)if(b==="_COLOR_0"){const E=l[b];v.instanceColor=new Gl(E.array,E.itemSize,E.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(M===null){const x=v.geometry;M=new ze,M.name=x.name;for(const S in x.attributes)M.setAttribute(S,x.attributes[S]);for(const S in x.morphAttributes)M.morphAttributes[S]=x.morphAttributes[S];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(const S of x.groups)M.addGroup(S.start,S.count,S.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),v.geometry=M}const E=l[b];M.setAttribute(b,new Gl(E.array,E.itemSize,E.normalized))}Ie.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const og="glTF",So=12,Of={JSON:1313821514,BIN:5130562};class Cb{constructor(t){this.name=ue.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,So),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==og)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-So,r=new DataView(t,So);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===Of.JSON){const c=new Uint8Array(t,So+o,a);this.content=n.decode(c)}else if(l===Of.BIN){const c=So+o;this.body=t.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Lb{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ue.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},l={},c={};for(const u in o){const h=ou[u]||u.toLowerCase();a[h]=o[u]}for(const u in t.attributes){const h=ou[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[t.attributes[u]],f=Xr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(const m in f.attributes){const _=f.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}h(f)},a,c,Zn,d)})})}}class Ib{constructor(){this.name=ue.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){const n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}}class Db{constructor(){this.name=ue.KHR_MESH_QUANTIZATION}}class ag extends so{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-e,h=(n-e)/u,d=h*h,f=d*h,m=t*c,_=m-c,g=-2*f+3*d,p=f-d,y=1-g,v=p-d+h;for(let M=0;M!==a;M++){const b=o[_+M+a],E=o[_+M+l]*u,x=o[m+M+a],S=o[m+M]*u;r[M]=y*b+v*E+g*x+p*S}return r}}const Nb=new te;class Fb extends ag{interpolate_(t,e,n,s){const r=super.interpolate_(t,e,n,s);return Nb.fromArray(r).normalize().toArray(r),r}}const si={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Xr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kf={9728:tn,9729:yn,9984:ym,9985:El,9986:Uo,9987:Bi},zf={33071:Ui,33648:Ol,10497:$r},$c={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ou={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ub={CUBICSPLINE:void 0,LINEAR:Qo,STEP:jo},Yc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Bb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Gi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),i.DefaultMaterial}function qs(i,t,e){for(const n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Di(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Ob(i,t,e){let n=!1,s=!1,r=!1;for(let c=0,u=t.length;c<u;c++){const h=t[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,u=t.length;c<u;c++){const h=t[c];if(n){const d=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){const d=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){const d=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function kb(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function zb(i){let t;const e=i.extensions&&i.extensions[ue.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Kc(e.attributes):t=i.indices+":"+Kc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+Kc(i.targets[n]);return t}function Kc(i){let t="";const e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function au(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Vb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Hb=new Vt;class Gb{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new ub,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new D_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new z_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return qs(r,a,s),Di(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){const o=e[s].joints;for(let a=0,l=o.length;a<l;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){const o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const s=t(e[n]);if(s)return s}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let s=0;s<e.length;s++){const r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[ue.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Go.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){const e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){const o=$c[s.type],a=Xr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new he(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=$c[s.type],c=Xr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let _,g;if(f&&f!==h){const p=Math.floor(d/f),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let v=e.cache.get(y);v||(_=new c(a,p*f,s.count*f/u),v=new J0(_,f/u),e.cache.add(y,v)),g=new Ou(v,l,d%f/u,m)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),g=new he(_,l,m);if(s.sparse!==void 0){const p=$c.SCALAR,y=Xr[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,b=new y(o[1],v,s.sparse.count*p),E=new c(o[2],M,s.sparse.count*l);a!==null&&(g=new he(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let x=0,S=b.length;x<S;x++){const w=b[x];if(g.setX(w,E[x*l]),l>=2&&g.setY(w,E[x*l+1]),l>=3&&g.setZ(w,E[x*l+2]),l>=4&&g.setW(w,E[x*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){const s=this,r=this.json,o=r.textures[t],a=r.images[e],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return u.magFilter=kf[d.magFilter]||yn,u.minFilter=kf[d.minFilter]||Bi,u.wrapS=zf[d.wrapS]||$r,u.wrapT=zf[d.wrapT]||$r,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==tn&&u.minFilter!==yn,s.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const o=s.images[t],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1,u;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)u=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,m){e.parse(d,f,m)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");u=Promise.resolve(l).then(function(d){return new Promise(function(f,m){let _=f;e.isImageBitmapLoader===!0&&(_=function(g){const p=new dn(g);p.needsUpdate=!0,f(p)}),e.load(Go.resolveURL(d,r.path),_,void 0,m)})})}const h=u.then(function(d){return c===!0&&a.revokeObjectURL(l),Di(d,o),d.userData.mimeType=o.mimeType||Vb(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=h,h}assignTexture(t,e,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ue.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ue.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[ue.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Om,ki.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Hu,ki.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Gi}loadMaterial(t){const e=this,n=this.json,s=this.extensions,r=n.materials[t];let o;const a={},l=r.extensions||{},c=[];if(l[ue.KHR_MATERIALS_UNLIT]){const h=s[ue.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,e))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new ne(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Zn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",h.baseColorTexture,xn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=$n);const u=r.alphaMode||Yc.OPAQUE;if(u===Yc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Yc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Kn&&(c.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new jt(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Kn&&(c.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Kn){const h=r.emissiveFactor;a.emissive=new ne().setRGB(h[0],h[1],h[2],Zn)}return r.emissiveTexture!==void 0&&o!==Kn&&c.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,xn)),Promise.all(c).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Di(h,r),e.associations.set(h,{materials:t}),r.extensions&&qs(s,h,r),h})}createUniqueName(t){const e=be.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ue.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return Vf(l,a,e)})}const o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],u=zb(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[ue.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Vf(new ze,c,e),c.mode===si.TRIANGLE_STRIP?d=d.then(f=>Uf(f,Em)):c.mode===si.TRIANGLE_FAN&&(d=d.then(f=>Uf(f,tu))),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(t){const e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const u=o[l].material===void 0?Bb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,m=u.length;f<m;f++){const _=u[f],g=o[f];let p;const y=c[f];if(g.mode===si.TRIANGLES||g.mode===si.TRIANGLE_STRIP||g.mode===si.TRIANGLE_FAN||g.mode===void 0){const v=r.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");v&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),p=v&&M?new n_(_,y):new Ue(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights()}else if(g.mode===si.LINES)p=new a_(_,y);else if(g.mode===si.LINE_STRIP)p=new ic(_,y);else if(g.mode===si.LINE_LOOP)p=new l_(_,y);else if(g.mode===si.POINTS)p=new c_(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&kb(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),Di(p,r),g.extensions&&qs(s,p,g),e.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)e.associations.set(h[f],{meshes:t,primitives:f});if(h.length===1)return r.extensions&&qs(s,h[0],r),h[0];const d=new ai;r.extensions&&qs(s,d,r),e.associations.set(d,{meshes:t});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Vn(Fe.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new Xu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Di(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){const h=o[c];if(h){a.push(h);const d=new Vt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new zu(a,l)})}loadAnimation(t){const e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const f=s.channels[h],m=s.samplers[f.sampler],_=f.target,g=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,y=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],m=h[2],_=h[3],g=h[4],p=[];for(let v=0,M=d.length;v<M;v++){const b=d[v],E=f[v],x=m[v],S=_[v],w=g[v];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();const T=n._createAnimationTracks(b,E,x,S,w);if(T)for(let A=0;A<T.length;A++)p.push(T[A])}const y=new E_(r,void 0,p);return Di(y,s),y})}createNodeMesh(t){const e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(t){const e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Hb)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){const f=u.userData.pivot,m=h[0];u.pivot=new F().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(t){const e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Bm:c.length>1?u=new ai:c.length===1?u=c[0]:u=new Ie,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Di(u,r),r.extensions&&qs(n,u,r),r.matrix!==void 0){const h=new Vt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],s=this,r=new ai;n.name&&(r.name=s.createUniqueName(n.name)),Di(r,n),n.extensions&&qs(e,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++){const d=l[u];d.parent!==null?r.add(cb(d)):r.add(d)}const c=u=>{const h=new Map;for(const[d,f]of s.associations)(d instanceof ki||d instanceof dn)&&h.set(d,f);return u.traverse(d=>{const f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(t,e,n,s,r){const o=[],a=t.name?t.name:t.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ts[r.path]===Ts.weights?(c(t),t.isGroup&&t.children.forEach(c)):l.push(a);let u;switch(Ts[r.path]){case Ts.weights:u=ia;break;case Ts.rotation:u=sa;break;case Ts.translation:case Ts.scale:u=ql;break;default:n.itemSize===1?u=ia:u=ql;break}const h=s.interpolation!==void 0?Ub[s.interpolation]:Qo,d=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){const _=new u(l[f]+"."+Ts[r.path],e.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=au(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const s=this instanceof sa?Fb:ag;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Wb(i,t,e){const n=t.attributes,s=new an;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),a.normalized){const u=au(Xr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const a=new F,l=new F;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=e.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const _=au(Xr[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new qi;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Vf(i,t,e){const n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=ou[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){const o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return fe.workingColorSpace!==Zn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${fe.workingColorSpace}" not supported.`),Di(i,t),Wb(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Ob(i,t.targets,e):i})}const lg=0,Xb=1,qb=2,Hf=2,Jc=1.25,Gf=1,Jn=32,Ye=Jn/4,cg=65535,Il=Math.pow(2,-24),ju=Symbol("SKIP_GENERATION"),hg={strategy:lg,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[ju]:!1};function ke(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function lu(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){const s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Wf(i,t,e){for(let n=0;n<3;n++){const s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Zc(i){const t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function We(i,t){return t[i+15]===cg}function hn(i,t){return t[i+6]}function An(i,t){return t[i+14]}function en(i){return i+Ye}function nn(i,t){const e=t[i+6];return i+e*Ye}function Qu(i,t){return t[i+7]}function jc(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,h=1/0,d=1/0,f=1/0,m=-1/0,_=-1/0,g=-1/0;const p=i.offset||0;for(let y=(t-p)*6,v=(t+e-p)*6;y<v;y+=6){const M=i[y+0],b=i[y+1],E=M-b,x=M+b;E<r&&(r=E),x>l&&(l=x),M<h&&(h=M),M>m&&(m=M);const S=i[y+2],w=i[y+3],T=S-w,A=S+w;T<o&&(o=T),A>c&&(c=A),S<d&&(d=S),S>_&&(_=S);const P=i[y+4],L=i[y+5],C=P-L,R=P+L;C<a&&(a=C),R>u&&(u=R),P<f&&(f=P),P>g&&(g=P)}n[0]=r,n[1]=o,n[2]=a,n[3]=l,n[4]=c,n[5]=u,s[0]=h,s[1]=d,s[2]=f,s[3]=m,s[4]=_,s[5]=g}const Ni=8,td=8,Qc=new Int32Array(Ni),Ai=new Float32Array(Ni*6),wr=new Float32Array(Ni*6),gi=new Float32Array(6),qa=new Float32Array(6),Es=new Int32Array(td),Xf=new Float32Array(td*6);function $b(i,t,e,n){for(let s=0;s<3;s++){const r=t[i+2*s],o=t[i+2*s+1],a=r-o,l=r+o;a<e[n+s]&&(e[n+s]=a),l>e[n+s+3]&&(e[n+s+3]=l)}}function qf(i,t){const e=i[t+3]-i[t],n=i[t+4]-i[t+1],s=i[t+5]-i[t+2];return 2*(e*n+n*s+s*e)}function Yb(i,t,e,n,s,r){let o=-1,a=0;if(r===lg)o=lu(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===Xb)o=lu(i),o!==-1&&(a=Kb(e,n,s,o));else if(r===qb){const l=Zc(i);let c=Jc*s;const u=e.offset||0,h=(n-u)*6,d=(n+s-u)*6;for(let f=0;f<3;f++){const m=t[f],p=(t[f+3]-m)/Ni;if(s<td){for(let y=0;y<s;y++){const v=h+y*6,M=e[v+2*f];let b=y;for(;b>0&&e[Es[b-1]+2*f]>M;)Es[b]=Es[b-1],b--;Es[b]=v}for(let y=0;y<3;y++)gi[y]=1/0,gi[y+3]=-1/0,qa[y]=1/0,qa[y+3]=-1/0;for(let y=s-1;y>=0;y--)Wf(Es[y],e,qa),Xf.set(qa,y*6);for(let y=0;y<s-1;y++){Wf(Es[y],e,gi);const v=e[Es[y+1]+2*f];if(e[Es[y]+2*f]===v)continue;const M=y+1,b=s-M,E=Zc(gi)/l,x=qf(Xf,M*6)/l,S=Gf+Jc*(E*M+x*b);S<c&&(o=f,c=S,a=v)}}else{for(let M=0;M<Ni;M++){Qc[M]=0;for(let b=0;b<3;b++)Ai[M*6+b]=1/0,Ai[M*6+b+3]=-1/0}for(let M=h;M<d;M+=6){let x=~~((e[M+2*f]-m)/p);x>=Ni&&(x=Ni-1),Qc[x]++,$b(M,e,Ai,x*6)}const y=(Ni-1)*6;for(let M=0;M<6;M++)wr[y+M]=Ai[y+M];for(let M=Ni-2;M>=0;M--){const b=M*6,E=b+6;for(let x=0;x<3;x++)wr[b+x]=Math.min(Ai[b+x],wr[E+x]),wr[b+x+3]=Math.max(Ai[b+x+3],wr[E+x+3])}let v=0;for(let M=0;M<Ni-1;M++){const b=M*6,E=Qc[M];if(E!==0)for(let A=0;A<3;A++)v===0?(gi[A]=Ai[b+A],gi[A+3]=Ai[b+A+3]):(gi[A]=Math.min(gi[A],Ai[b+A]),gi[A+3]=Math.max(gi[A+3],Ai[b+A+3]));v+=E;let x=0,S=0;v!==0&&(x=Zc(gi)/l);const w=s-v;w!==0&&(S=qf(wr,b+6)/l);const T=Gf+Jc*(x*v+S*w);T<c&&(o=f,c=T,a=m+p+M*p)}}}}else typeof r=="function"?{axis:o,pos:a}=r(i,t,e,n,s,e.offset):console.warn(`BVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function Kb(i,t,e,n){let s=0;const r=i.offset;for(let o=t,a=t+e;o<a;o++)s+=i[(o-r)*6+n*2];return s/e}function Jb(i,t,e,n,s,r){let o=n,a=n+s-1;const l=r.pos,c=r.axis*2,u=e.offset||0;for(;;){for(;o<=a&&e[(o-u)*6+c]<l;)o++;for(;o<=a&&e[(a-u)*6+c]>=l;)a--;if(o<a){for(let h=0;h<t;h++){let d=i[o*t+h];i[o*t+h]=i[a*t+h],i[a*t+h]=d}for(let h=0;h<6;h++){const d=o-u,f=a-u,m=e[d*6+h];e[d*6+h]=e[f*6+h],e[f*6+h]=m}o++,a--}else return o}}const Zb=Math.pow(2,32),Tr=new Float32Array(6),$a=new Float32Array(6);function jb(i,t,e,n,s,r){const{maxDepth:o,verbose:a,targetLeafSize:l,_strictLeafSize:c=1/0,strategy:u,onProgress:h,useSharedArrayBuffer:d=!1}=s,f=i.primitiveBuffer,m=i.primitiveBufferStride,_=d?SharedArrayBuffer:ArrayBuffer,g=new _(Jn*Math.max(1,2*Math.ceil(n)-1)),p=new Float32Array(g),y=new Uint32Array(g),v=new Uint16Array(g);let M=0,b=!1;return jc(t,e,n,Tr,$a),S(e,n,0),g.slice(0,M*Jn);function E(w){h&&h((w-r.offset)/r.count)}function x(w,T,A){const P=w*2;y[w+6]=T,v[P+14]=A,v[P+15]=cg,E(T+A)}function S(w,T,A){const P=M++,L=P*Ye;p.set(Tr,L),!b&&A>=o&&(b=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));const C=T>c;if(T<=l&&!C||A>=o){x(L,w,T);return}const R=Yb(Tr,$a,t,w,T,u);let D=R.axis===-1?-1:Jb(f,m,t,w,T,R);if(R.axis===-1||D===w||D===w+T){if(!C){x(L,w,T);return}R.axis=Math.max(0,lu(Tr)),D=w+Math.max(1,Math.floor(T/2))}y[L+7]=R.axis;const N=D-w;jc(t,w,N,Tr,$a),S(w,N,A+1);const O=M-P;if(O>Zb)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");y[L+6]=O;const B=T-N;jc(t,D,B,Tr,$a),S(D,B,A+1)}}function Qb(i,t){const e=i.getRootRanges(t.range),n=e[0],s=e[e.length-1],r={offset:n.offset,count:s.offset+s.count-n.offset},o=new Float32Array(6*r.count);o.offset=r.offset,i.computePrimitiveBounds(r.offset,r.count,o),i._roots=e.map(a=>jb(i,o,a.offset,a.count,t,r))}class ed{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){const t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}}class tw{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;const t=[];let e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}}const we=new tw;let Ds,kr;const Er=[],Ya=new ed(()=>new an);function ew(i,t,e,n,s,r){Ds=Ya.getPrimitive(),kr=Ya.getPrimitive(),Er.push(Ds,kr),we.setBuffer(i._roots[t]);const o=cu(0,i.geometry,e,n,s,r);we.clearBuffer(),Ya.releasePrimitive(Ds),Ya.releasePrimitive(kr),Er.pop(),Er.pop();const a=Er.length;return a>0&&(kr=Er[a-1],Ds=Er[a-2]),o}function cu(i,t,e,n,s=null,r=0,o=0){const{float32Array:a,uint16Array:l,uint32Array:c}=we;let u=i*2;if(We(u,l)){const d=hn(i,c),f=An(u,l);return ke(i,a,Ds),n(d,f,!1,o,r+i/Ye,Ds)}else{let T=function(P){const{uint16Array:L,uint32Array:C}=we;let R=P*2;for(;!We(R,L);)P=en(P),R=P*2;return hn(P,C)},A=function(P){const{uint16Array:L,uint32Array:C}=we;let R=P*2;for(;!We(R,L);)P=nn(P,C),R=P*2;return hn(P,C)+An(R,L)};const d=en(i),f=nn(i,c);let m=d,_=f,g,p,y,v;if(s&&(y=Ds,v=kr,ke(m,a,y),ke(_,a,v),g=s(y),p=s(v),p<g)){m=f,_=d;const P=g;g=p,p=P,y=v}y||(y=Ds,ke(m,a,y));const M=We(m*2,l),b=e(y,M,g,o+1,r+m/Ye);let E;if(b===Hf){const P=T(m),C=A(m)-P;E=n(P,C,!0,o+1,r+m/Ye,y)}else E=b&&cu(m,t,e,n,s,r,o+1);if(E)return!0;v=kr,ke(_,a,v);const x=We(_*2,l),S=e(v,x,p,o+1,r+_/Ye);let w;if(S===Hf){const P=T(_),C=A(_)-P;w=n(P,C,!0,o+1,r+_/Ye,v)}else w=S&&cu(_,t,e,n,s,r,o+1);return!!w}}const Wo=new we.constructor,Yl=new we.constructor,Ps=new ed(()=>new an),Ar=new an,Rr=new an,th=new an,eh=new an;let nh=!1;function nw(i,t,e,n){if(nh)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");nh=!0;const s=i._roots,r=t._roots;let o,a=0,l=0;const c=new Vt().copy(e).invert();for(let u=0,h=s.length;u<h;u++){Wo.setBuffer(s[u]),l=0;const d=Ps.getPrimitive();ke(0,Wo.float32Array,d),d.applyMatrix4(c);for(let f=0,m=r.length;f<m&&(Yl.setBuffer(r[f]),o=_i(0,0,e,c,n,a,l,0,0,d),Yl.clearBuffer(),l+=r[f].byteLength/Jn,!o);f++);if(Ps.releasePrimitive(d),Wo.clearBuffer(),a+=s[u].byteLength/Jn,o)break}return nh=!1,o}function _i(i,t,e,n,s,r=0,o=0,a=0,l=0,c=null,u=!1){let h,d;u?(h=Yl,d=Wo):(h=Wo,d=Yl);const f=h.float32Array,m=h.uint32Array,_=h.uint16Array,g=d.float32Array,p=d.uint32Array,y=d.uint16Array,v=i*2,M=t*2,b=We(v,_),E=We(M,y);let x=!1;if(E&&b)u?x=s(hn(t,p),An(t*2,y),hn(i,m),An(i*2,_),l,o+t/Ye,a,r+i/Ye):x=s(hn(i,m),An(i*2,_),hn(t,p),An(t*2,y),a,r+i/Ye,l,o+t/Ye);else if(E){const S=Ps.getPrimitive();ke(t,g,S),S.applyMatrix4(e);const w=en(i),T=nn(i,m);ke(w,f,Ar),ke(T,f,Rr);const A=S.intersectsBox(Ar),P=S.intersectsBox(Rr);x=A&&_i(t,w,n,e,s,o,r,l,a+1,S,!u)||P&&_i(t,T,n,e,s,o,r,l,a+1,S,!u),Ps.releasePrimitive(S)}else{const S=en(t),w=nn(t,p);ke(S,g,th),ke(w,g,eh);const T=c.intersectsBox(th),A=c.intersectsBox(eh);if(T&&A)x=_i(i,S,e,n,s,r,o,a,l+1,c,u)||_i(i,w,e,n,s,r,o,a,l+1,c,u);else if(T)if(b)x=_i(i,S,e,n,s,r,o,a,l+1,c,u);else{const P=Ps.getPrimitive();P.copy(th).applyMatrix4(e);const L=en(i),C=nn(i,m);ke(L,f,Ar),ke(C,f,Rr);const R=P.intersectsBox(Ar),D=P.intersectsBox(Rr);x=R&&_i(S,L,n,e,s,o,r,l,a+1,P,!u)||D&&_i(S,C,n,e,s,o,r,l,a+1,P,!u),Ps.releasePrimitive(P)}else if(A)if(b)x=_i(i,w,e,n,s,r,o,a,l+1,c,u);else{const P=Ps.getPrimitive();P.copy(eh).applyMatrix4(e);const L=en(i),C=nn(i,m);ke(L,f,Ar),ke(C,f,Rr);const R=P.intersectsBox(Ar),D=P.intersectsBox(Rr);x=R&&_i(w,L,n,e,s,o,r,l,a+1,P,!u)||D&&_i(w,C,n,e,s,o,r,l,a+1,P,!u),Ps.releasePrimitive(P)}}return x}const ih=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(r,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=r._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=r=>{let o=r*2;for(;!We(o,e);)r=en(r),o=r*2;return hn(r,t)},this.getRangeEnd=r=>{let o=r*2;for(;!We(o,e);)r=nn(r,t),o=r*2;return hn(r,t)+An(o,e)};const s=(r,o,a)=>{const l=o*2,c=We(l,e);if(!r(a,c,o)&&!c){const h=en(o),d=nn(o,t);s(r,h,a+1),s(r,d,a+1)}};this.traverseBuffer=r=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{s(r,0,0)}finally{n=!1}},this.traverse=r=>{this.traverseBuffer((o,a,l)=>{if(a){const c=l*2,u=t[l+6],h=e[c+14];return r(o,a,new Float32Array(i,l*4,6),u,h)}else{const c=Qu(l,t);return r(o,a,new Float32Array(i,l*4,6),c)}})}}},iw="0.10.0",$f=new an,Pr=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=iw);class sw{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...hg,...t},Qb(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,s){let r=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0;for(let h=t,d=t+e;h<d;h++){this.writePrimitiveBounds(h,Pr,0);const[f,m,_,g,p,y]=Pr;f<r&&(r=f),g>l&&(l=g),m<o&&(o=m),p>c&&(c=p),_<a&&(a=_),y>u&&(u=y)}return n[s+0]=r,n[s+1]=o,n[s+2]=a,n[s+3]=l,n[s+4]=c,n[s+5]=u,n}computePrimitiveBounds(t,e,n){const s=n.offset||0;for(let r=t,o=t+e;r<o;r++){this.writePrimitiveBounds(r,Pr,0);const[a,l,c,u,h,d]=Pr,f=(a+u)/2,m=(l+h)/2,_=(c+d)/2,g=(u-a)/2,p=(h-l)/2,y=(d-c)/2,v=(r-s)*6;n[v+0]=f,n[v+1]=g+(Math.abs(f)+g)*Il,n[v+2]=m,n[v+3]=p+(Math.abs(m)+p)*Il,n[v+4]=_,n[v+5]=y+(Math.abs(_)+y)*Il}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){const n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,s=e.length;n<s;n++)e[n]+=t}else{const n=this._roots;for(let s=0;s<n.length;s++){const r=n[s],o=new Uint32Array(r),a=new Uint16Array(r),l=r.byteLength/Jn;for(let c=0;c<l;c++){const u=Ye*c,h=2*u;We(h,a)&&(o[u+6]+=t)}}}}traverse(t,e=0){ih.setBVH(this,e),ih.traverse(t),ih.reset()}refit(){const t=this._roots;for(let e=0,n=t.length;e<n;e++){const s=t[e],r=new Uint32Array(s),o=new Uint16Array(s),a=new Float32Array(s),l=s.byteLength/Jn;for(let c=l-1;c>=0;c--){const u=c*Ye,h=u*2;if(We(h,o)){const f=hn(u,r),m=An(h,o);this.writePrimitiveRangeBounds(f,m,Pr,0),a.set(Pr,u)}else{const f=en(u),m=nn(u,r);for(let _=0;_<3;_++){const g=a[f+_],p=a[f+_+3],y=a[m+_],v=a[m+_+3];a[u+_]=g<y?g:y,a[u+_+3]=p>v?p:v}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{ke(0,new Float32Array(n),$f),t.union($f)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:s,intersectsPrimitive:r,scratchPrimitive:o,iterate:a}=t;if(s&&r){const h=s;s=(d,f,m,_,g)=>h(d,f,m,_,g)?!0:a(d,f,this,r,m,_,o)}else s||(r?s=(h,d,f,m)=>a(h,d,this,r,f,m,o):s=(h,d,f)=>f);let l=!1,c=0;const u=this._roots;for(let h=0,d=u.length;h<d;h++){const f=u[h];if(l=ew(this,h,n,s,e,c),l)break;c+=f.byteLength/Jn}return l}bvhcast(t,e,n){let{intersectsRanges:s}=n;return nw(this,t,e,s)}}function rw(){return typeof SharedArrayBuffer<"u"}function nd(i){return i.index?i.index.count:i.attributes.position.count}function ac(i){return nd(i)/3}function ow(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function aw(i,t){if(!i.index){const e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=ow(e,n);i.setIndex(new he(s,1));for(let r=0;r<e;r++)s[r]=r}}function lw(i,t,e){const n=nd(i)/e,s=t||i.drawRange,r=s.start/e,o=(s.start+s.count)/e,a=Math.max(0,r),l=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(l)}}function cw(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Yf(i,t,e){const n=lw(i,t,e),s=cw(i,e);if(!s.length)return[n];const r=[],o=n.offset,a=n.offset+n.count,l=nd(i)/e,c=[];for(const d of s){const{offset:f,count:m}=d,_=f,g=isFinite(m)?m:l-f,p=f+g;_<a&&p>o&&(c.push({pos:Math.max(o,_),isStart:!0}),c.push({pos:Math.min(a,p),isStart:!1}))}c.sort((d,f)=>d.pos!==f.pos?d.pos-f.pos:d.type==="end"?-1:1);let u=0,h=null;for(const d of c){const f=d.pos;u!==0&&f!==h&&r.push({offset:h,count:f-h}),u+=d.isStart?1:-1,h=f}return r}function hw(i,t){const e=i[i.length-1],n=e.offset+e.count>2**16,s=i.reduce((c,u)=>c+u.count,0),r=n?4:2,o=t?new SharedArrayBuffer(s*r):new ArrayBuffer(s*r),a=n?new Uint32Array(o):new Uint16Array(o);let l=0;for(let c=0;c<i.length;c++){const{offset:u,count:h}=i[c];for(let d=0;d<h;d++)a[l+d]=u+d;l+=h}return a}class uw extends sw{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!rw())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...hg,...e},e[ju]||this.init(e)}init(t){const{geometry:e,primitiveStride:n}=this;if(t.indirect){const s=Yf(e,t.range,n),r=hw(s,t.useSharedArrayBuffer);this._indirectBuffer=r}else aw(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new an))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Yf(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}}class fs{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){const l=t[r][e];n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){const a=e[r],l=t.dot(a);n=l<n?l:n,s=l>s?l:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}}fs.prototype.setFromBox=(function(){const i=new F;return function(e,n){const s=n.min,r=n.max;let o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){i.x=s.x*l+r.x*(1-l),i.y=s.y*c+r.y*(1-c),i.z=s.z*u+r.z*(1-u);const h=e.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();const dw=(function(){const i=new F,t=new F,e=new F;return function(s,r,o){const a=s.start,l=i,c=r.start,u=t;e.subVectors(a,c),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);const h=e.dot(u),d=u.dot(l),f=u.dot(u),m=e.dot(l),g=l.dot(l)*f-d*d;let p,y;g!==0?p=(h*d-m*f)/g:p=0,y=(h+p*d)/f,o.x=p,o.y=y}})(),id=(function(){const i=new jt,t=new F,e=new F;return function(s,r,o,a){dw(s,r,i);let l=i.x,c=i.y;if(l>=0&&l<=1&&c>=0&&c<=1){s.at(l,o),r.at(c,a);return}else if(l>=0&&l<=1){c<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=s.start:u=s.end;let h;c<0?h=r.start:h=r.end;const d=t,f=e;if(s.closestPointToPoint(h,!0,t),r.closestPointToPoint(u,!0,e),d.distanceToSquared(h)<=f.distanceToSquared(u)){o.copy(d),a.copy(h);return}else{o.copy(u),a.copy(f);return}}}})(),fw=(function(){const i=new F,t=new F,e=new qn,n=new ds;return function(r,o){const{radius:a,center:l}=r,{a:c,b:u,c:h}=o;if(n.start=c,n.end=u,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a||(n.start=c,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(l,!0,i).distanceTo(l)<=a))return!0;const _=o.getPlane(e);if(Math.abs(_.distanceToPoint(l))<=a){const p=_.projectPoint(l,t);if(o.containsPoint(p))return!0}return!1}})(),pw=["x","y","z"],as=1e-15,Kf=as*as;function ei(i){return Math.abs(i)<as}class Si extends Ge{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new F),this.satBounds=new Array(4).fill().map(()=>new fs),this.points=[this.a,this.b,this.c],this.plane=new qn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new ds,this.needsUpdate=!0}intersectsSphere(t){return fw(t,this)}update(){const t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],l=o[0];this.getNormal(a),l.setFromPoints(a,s);const c=r[1],u=o[1];c.subVectors(t,e),u.setFromPoints(c,s);const h=r[2],d=o[2];h.subVectors(e,n),d.setFromPoints(h,s);const f=r[3],m=o[3];f.subVectors(n,t),m.setFromPoints(f,s);const _=c.length(),g=h.length(),p=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,_<as?g<as||p<as?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):g<as?p<as?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<as&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}}Si.prototype.closestPointToSegment=(function(){const i=new F,t=new F,e=new ds;return function(s,r=null,o=null){this.needsUpdate&&this.update();const{start:a,end:l}=s,c=this.points;let u,h=1/0;const d=this.plane.distanceToPoint(a),f=this.plane.distanceToPoint(l);if(d*f<0&&this.plane.intersectLine(s,i)!==null&&this.containsPoint(i))return r&&r.copy(i),o&&o.copy(i),0;for(let m=0;m<3;m++){const _=(m+1)%3;e.start.copy(c[m]),e.end.copy(c[_]),id(e,s,i,t),u=i.distanceToSquared(t),u<h&&(h=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(l,i),u=l.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(l)),Math.sqrt(h)}})();Si.prototype.intersectsTriangle=(function(){const i=new Si,t=new fs,e=new fs,n=new F,s=new F,r=new F,o=new F,a=new ds,l=new ds,c=new F,u=new jt,h=new jt;function d(v,M,b,E){const x=n;!v.isDegenerateIntoPoint&&!v.isDegenerateIntoSegment?x.copy(v.plane.normal):x.copy(M.plane.normal);const S=v.satBounds,w=v.satAxes;for(let P=1;P<4;P++){const L=S[P],C=w[P];if(t.setFromPoints(C,M.points),L.isSeparated(t)||(o.copy(x).cross(C),t.setFromPoints(o,v.points),e.setFromPoints(o,M.points),t.isSeparated(e)))return!1}const T=M.satBounds,A=M.satAxes;for(let P=1;P<4;P++){const L=T[P],C=A[P];if(t.setFromPoints(C,v.points),L.isSeparated(t)||(o.crossVectors(x,C),t.setFromPoints(o,v.points),e.setFromPoints(o,M.points),t.isSeparated(e)))return!1}return b&&(E||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function f(v,M,b,E,x,S,w,T,A,P,L){let C=w/(w-T);P.x=E+(x-E)*C,L.start.subVectors(M,v).multiplyScalar(C).add(v),C=w/(w-A),P.y=E+(S-E)*C,L.end.subVectors(b,v).multiplyScalar(C).add(v)}function m(v,M,b,E,x,S,w,T,A,P,L){if(x>0)f(v.c,v.a,v.b,E,M,b,A,w,T,P,L);else if(S>0)f(v.b,v.a,v.c,b,M,E,T,w,A,P,L);else if(T*A>0||w!=0)f(v.a,v.b,v.c,M,b,E,w,T,A,P,L);else if(T!=0)f(v.b,v.a,v.c,b,M,E,T,w,A,P,L);else if(A!=0)f(v.c,v.a,v.b,E,M,b,A,w,T,P,L);else return!0;return!1}function _(v,M,b,E){const x=M.degenerateSegment,S=v.plane.distanceToPoint(x.start),w=v.plane.distanceToPoint(x.end);return ei(S)?ei(w)?d(v,M,b,E):(b&&(b.start.copy(x.start),b.end.copy(x.start)),v.containsPoint(x.start)):ei(w)?(b&&(b.start.copy(x.end),b.end.copy(x.end)),v.containsPoint(x.end)):v.plane.intersectLine(x,n)!=null?(b&&(b.start.copy(n),b.end.copy(n)),v.containsPoint(n)):!1}function g(v,M,b){const E=M.a;return ei(v.plane.distanceToPoint(E))&&v.containsPoint(E)?(b&&(b.start.copy(E),b.end.copy(E)),!0):!1}function p(v,M,b){const E=v.degenerateSegment,x=M.a;return E.closestPointToPoint(x,!0,n),x.distanceToSquared(n)<Kf?(b&&(b.start.copy(x),b.end.copy(x)),!0):!1}function y(v,M,b,E){if(v.isDegenerateIntoSegment)if(M.isDegenerateIntoSegment){const x=v.degenerateSegment,S=M.degenerateSegment,w=s,T=r;x.delta(w),S.delta(T);const A=n.subVectors(S.start,x.start),P=w.x*T.y-w.y*T.x;if(ei(P))return!1;const L=(A.x*T.y-A.y*T.x)/P,C=-(w.x*A.y-w.y*A.x)/P;if(L<0||L>1||C<0||C>1)return!1;const R=x.start.z+w.z*L,D=S.start.z+T.z*C;return ei(R-D)?(b&&(b.start.copy(x.start).addScaledVector(w,L),b.end.copy(x.start).addScaledVector(w,L)),!0):!1}else return M.isDegenerateIntoPoint?p(v,M,b):_(M,v,b,E);else{if(v.isDegenerateIntoPoint)return M.isDegenerateIntoPoint?M.a.distanceToSquared(v.a)<Kf?(b&&(b.start.copy(v.a),b.end.copy(v.a)),!0):!1:M.isDegenerateIntoSegment?p(M,v,b):g(M,v,b);if(M.isDegenerateIntoPoint)return g(v,M,b);if(M.isDegenerateIntoSegment)return _(v,M,b,E)}}return function(M,b=null,E=!1){this.needsUpdate&&this.update(),M.isExtendedTriangle?M.needsUpdate&&M.update():(i.copy(M),i.update(),M=i);const x=y(this,M,b,E);if(x!==void 0)return x;const S=this.plane,w=M.plane;let T=w.distanceToPoint(this.a),A=w.distanceToPoint(this.b),P=w.distanceToPoint(this.c);ei(T)&&(T=0),ei(A)&&(A=0),ei(P)&&(P=0);const L=T*A,C=T*P;if(L>0&&C>0)return!1;let R=S.distanceToPoint(M.a),D=S.distanceToPoint(M.b),N=S.distanceToPoint(M.c);ei(R)&&(R=0),ei(D)&&(D=0),ei(N)&&(N=0);const O=R*D,B=R*N;if(O>0&&B>0)return!1;s.copy(S.normal),r.copy(w.normal);const V=s.cross(r);let G=0,X=Math.abs(V.x);const j=Math.abs(V.y);j>X&&(X=j,G=1),Math.abs(V.z)>X&&(G=2);const K=pw[G],ot=this.a[K],vt=this.b[K],dt=this.c[K],ut=M.a[K],Dt=M.b[K],Pt=M.c[K];if(m(this,ot,vt,dt,L,C,T,A,P,u,a))return d(this,M,b,E);if(m(M,ut,Dt,Pt,O,B,R,D,N,h,l))return d(this,M,b,E);if(u.y<u.x){const Gt=u.y;u.y=u.x,u.x=Gt,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(h.y<h.x){const Gt=h.y;h.y=h.x,h.x=Gt,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<h.x||h.y<u.x?!1:(b&&(h.x>u.x?b.start.copy(l.start):b.start.copy(a.start),h.y<u.y?b.end.copy(l.end):b.end.copy(a.end)),!0)}})();Si.prototype.distanceToPoint=(function(){const i=new F;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Si.prototype.distanceToTriangle=(function(){const i=new F,t=new F,e=["a","b","c"],n=new ds,s=new ds;return function(o,a=null,l=null){const c=a||l?n:null;if(this.intersectsTriangle(o,c,!0))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let h=0;h<3;h++){let d;const f=e[h],m=o[f];this.closestPointToPoint(m,i),d=m.distanceToSquared(i),d<u&&(u=d,a&&a.copy(i),l&&l.copy(m));const _=this[f];o.closestPointToPoint(_,i),d=_.distanceToSquared(i),d<u&&(u=d,a&&a.copy(_),l&&l.copy(i))}for(let h=0;h<3;h++){const d=e[h],f=e[(h+1)%3];n.set(this[d],this[f]);for(let m=0;m<3;m++){const _=e[m],g=e[(m+1)%3];s.set(o[_],o[g]),id(n,s,i,t);const p=i.distanceToSquared(t);p<u&&(u=p,a&&a.copy(i),l&&l.copy(t))}}return Math.sqrt(u)}})();class Bn{constructor(t,e,n){this.isOrientedBox=!0,this.min=new F,this.max=new F,this.matrix=new Vt,this.invMatrix=new Vt,this.points=new Array(8).fill().map(()=>new F),this.satAxes=new Array(3).fill().map(()=>new F),this.satBounds=new Array(3).fill().map(()=>new fs),this.alignedSatBounds=new Array(3).fill().map(()=>new fs),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}}Bn.prototype.update=(function(){return function(){const t=this.matrix,e=this.min,n=this.max,s=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){const d=1*c|2*u|4*h,f=s[d];f.x=c?n.x:e.x,f.y=u?n.y:e.y,f.z=h?n.z:e.z,f.applyMatrix4(t)}const r=this.satBounds,o=this.satAxes,a=s[0];for(let c=0;c<3;c++){const u=o[c],h=r[c],d=1<<c,f=s[d];u.subVectors(a,f),h.setFromPoints(u,s)}const l=this.alignedSatBounds;l[0].setFromPointsField(s,"x"),l[1].setFromPointsField(s,"y"),l[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Bn.prototype.intersectsBox=(function(){const i=new fs;return function(e){this.needsUpdate&&this.update();const n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let l=0;l<3;l++){const c=o[l],u=r[l];if(i.setFromBox(c,e),u.isSeparated(i))return!1}return!0}})();Bn.prototype.intersectsTriangle=(function(){const i=new Si,t=new Array(3),e=new fs,n=new fs,s=new F;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);const a=this.satBounds,l=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let d=0;d<3;d++){const f=a[d],m=l[d];if(e.setFromPoints(m,t),f.isSeparated(e))return!1}const c=o.satBounds,u=o.satAxes,h=this.points;for(let d=0;d<3;d++){const f=c[d],m=u[d];if(e.setFromPoints(m,h),f.isSeparated(e))return!1}for(let d=0;d<3;d++){const f=l[d];for(let m=0;m<4;m++){const _=u[m];if(s.crossVectors(f,_),e.setFromPoints(s,t),n.setFromPoints(s,h),e.isSeparated(n))return!1}}return!0}})();Bn.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Bn.prototype.distanceToPoint=(function(){const i=new F;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Bn.prototype.distanceToBox=(function(){const i=["x","y","z"],t=new Array(12).fill().map(()=>new ds),e=new Array(12).fill().map(()=>new ds),n=new F,s=new F;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.clampPoint(n,s),l&&l.copy(n),c&&c.copy(s)),0;const u=a*a,h=o.min,d=o.max,f=this.points;let m=1/0;for(let g=0;g<8;g++){const p=f[g];s.copy(p).clamp(h,d);const y=p.distanceToSquared(s);if(y<m&&(m=y,l&&l.copy(p),c&&c.copy(s),y<u))return Math.sqrt(y)}let _=0;for(let g=0;g<3;g++)for(let p=0;p<=1;p++)for(let y=0;y<=1;y++){const v=(g+1)%3,M=(g+2)%3,b=p<<v|y<<M,E=1<<g|p<<v|y<<M,x=f[b],S=f[E];t[_].set(x,S);const T=i[g],A=i[v],P=i[M],L=e[_],C=L.start,R=L.end;C[T]=h[T],C[A]=p?h[A]:d[A],C[P]=y?h[P]:d[P],R[T]=d[T],R[A]=p?h[A]:d[A],R[P]=y?h[P]:d[P],_++}for(let g=0;g<=1;g++)for(let p=0;p<=1;p++)for(let y=0;y<=1;y++){s.x=g?d.x:h.x,s.y=p?d.y:h.y,s.z=y?d.z:h.z,this.closestPointToPoint(s,n);const v=s.distanceToSquared(n);if(v<m&&(m=v,l&&l.copy(n),c&&c.copy(s),v<u))return Math.sqrt(v)}for(let g=0;g<12;g++){const p=t[g];for(let y=0;y<12;y++){const v=e[y];id(p,v,n,s);const M=n.distanceToSquared(s);if(M<m&&(m=M,l&&l.copy(n),c&&c.copy(s),M<u))return Math.sqrt(M)}}return Math.sqrt(m)}})();class mw extends ed{constructor(){super(()=>new Si)}}const li=new mw,bo=new F,sh=new F;function gw(i,t,e={},n=0,s=1/0){const r=n*n,o=s*s;let a=1/0,l=null;if(i.shapecast({boundsTraverseOrder:u=>(bo.copy(t).clamp(u.min,u.max),bo.distanceToSquared(t)),intersectsBounds:(u,h,d)=>d<a&&d<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(t,bo);const d=t.distanceToSquared(bo);return d<a&&(sh.copy(bo),a=d,l=h),d<r}}),a===1/0)return null;const c=Math.sqrt(a);return e.point?e.point.copy(sh):e.point=sh.clone(),e.distance=c,e.faceIndex=l,e}const Ka=parseInt(aa)>=169,_w=parseInt(aa)<=161,$s=new F,Ys=new F,Ks=new F,Ja=new jt,Za=new jt,ja=new jt,Jf=new F,Zf=new F,jf=new F,wo=new F;function xw(i,t,e,n,s,r,o,a){let l;if(r===Fn?l=i.intersectTriangle(n,e,t,!0,s):l=i.intersectTriangle(t,e,n,r!==$n,s),l===null)return null;const c=i.origin.distanceTo(s);return c<o||c>a?null:{distance:c,point:s.clone()}}function Qf(i,t,e,n,s,r,o,a,l,c,u){$s.fromBufferAttribute(t,r),Ys.fromBufferAttribute(t,o),Ks.fromBufferAttribute(t,a);const h=xw(i,$s,Ys,Ks,wo,l,c,u);if(h){if(n){Ja.fromBufferAttribute(n,r),Za.fromBufferAttribute(n,o),ja.fromBufferAttribute(n,a),h.uv=new jt;const f=Ge.getInterpolation(wo,$s,Ys,Ks,Ja,Za,ja,h.uv);Ka||(h.uv=f)}if(s){Ja.fromBufferAttribute(s,r),Za.fromBufferAttribute(s,o),ja.fromBufferAttribute(s,a),h.uv1=new jt;const f=Ge.getInterpolation(wo,$s,Ys,Ks,Ja,Za,ja,h.uv1);Ka||(h.uv1=f),_w&&(h.uv2=h.uv1)}if(e){Jf.fromBufferAttribute(e,r),Zf.fromBufferAttribute(e,o),jf.fromBufferAttribute(e,a),h.normal=new F;const f=Ge.getInterpolation(wo,$s,Ys,Ks,Jf,Zf,jf,h.normal);h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1),Ka||(h.normal=f)}const d={a:r,b:o,c:a,normal:new F,materialIndex:0};if(Ge.getNormal($s,Ys,Ks,d.normal),h.face=d,h.faceIndex=r,Ka){const f=new F;Ge.getBarycoord(wo,$s,Ys,Ks,f),h.barycoord=f}}return h}function tp(i){return i&&i.isMaterial?i.side:i}function lc(i,t,e,n,s,r,o){const a=n*3;let l=a+0,c=a+1,u=a+2;const{index:h,groups:d}=i;i.index&&(l=h.getX(l),c=h.getX(c),u=h.getX(u));const{position:f,normal:m,uv:_,uv1:g}=i.attributes;if(Array.isArray(t)){const p=n*3;for(let y=0,v=d.length;y<v;y++){const{start:M,count:b,materialIndex:E}=d[y];if(p>=M&&p<M+b){const x=tp(t[E]),S=Qf(e,f,m,_,g,l,c,u,x,r,o);if(S)if(S.faceIndex=n,S.face.materialIndex=E,s)s.push(S);else return S}}}else{const p=tp(t),y=Qf(e,f,m,_,g,l,c,u,p,r,o);if(y)if(y.faceIndex=n,y.face.materialIndex=0,s)s.push(y);else return y}return null}function un(i,t,e,n){const s=i.a,r=i.b,o=i.c;let a=t,l=t+1,c=t+2;e&&(a=e.getX(a),l=e.getX(l),c=e.getX(c)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(l),r.y=n.getY(l),r.z=n.getZ(l),o.x=n.getX(c),o.y=n.getY(c),o.z=n.getZ(c)}function yw(i,t,e,n,s,r,o,a){const{geometry:l,_indirectBuffer:c}=i;for(let u=n,h=n+s;u<h;u++)lc(l,t,e,u,r,o,a)}function vw(i,t,e,n,s,r,o){const{geometry:a,_indirectBuffer:l}=i;let c=1/0,u=null;for(let h=n,d=n+s;h<d;h++){let f;f=lc(a,t,e,h,null,r,o),f&&f.distance<c&&(u=f,c=f.distance)}return u}function Mw(i,t,e,n,s,r,o){const{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let d;if(d=u,un(o,d*3,l,c),o.needsUpdate=!0,n(o,d,s,r))return!0}return!1}function Sw(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,l,c=0;const u=i._roots;for(let d=0,f=u.length;d<f;d++)r=u[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(d,f,m=!1){const _=d*2;if(We(_,a)){const g=hn(d,o),p=An(_,a);let y=1/0,v=1/0,M=1/0,b=-1/0,E=-1/0,x=-1/0;for(let S=3*g,w=3*(g+p);S<w;S++){let T=n[S];const A=s.getX(T),P=s.getY(T),L=s.getZ(T);A<y&&(y=A),A>b&&(b=A),P<v&&(v=P),P>E&&(E=P),L<M&&(M=L),L>x&&(x=L)}return l[d+0]!==y||l[d+1]!==v||l[d+2]!==M||l[d+3]!==b||l[d+4]!==E||l[d+5]!==x?(l[d+0]=y,l[d+1]=v,l[d+2]=M,l[d+3]=b,l[d+4]=E,l[d+5]=x,!0):!1}else{const g=en(d),p=nn(d,o);let y=m,v=!1,M=!1;if(t){if(!y){const T=g/Ye+f/Jn,A=p/Ye+f/Jn;v=t.has(T),M=t.has(A),y=!v&&!M}}else v=!0,M=!0;const b=y||v,E=y||M;let x=!1;b&&(x=h(g,f,y));let S=!1;E&&(S=h(p,f,y));const w=x||S;if(w)for(let T=0;T<3;T++){const A=g+T,P=p+T,L=l[A],C=l[A+3],R=l[P],D=l[P+3];l[d+T]=L<R?L:R,l[d+T+3]=C>D?C:D}return w}}}function ui(i,t,e,n,s){let r,o,a,l,c,u;const h=1/e.direction.x,d=1/e.direction.y,f=1/e.direction.z,m=e.origin.x,_=e.origin.y,g=e.origin.z;let p=t[i],y=t[i+3],v=t[i+1],M=t[i+3+1],b=t[i+2],E=t[i+3+2];return h>=0?(r=(p-m)*h,o=(y-m)*h):(r=(y-m)*h,o=(p-m)*h),d>=0?(a=(v-_)*d,l=(M-_)*d):(a=(M-_)*d,l=(v-_)*d),r>l||a>o||((a>r||isNaN(r))&&(r=a),(l<o||isNaN(o))&&(o=l),f>=0?(c=(b-g)*f,u=(E-g)*f):(c=(E-g)*f,u=(b-g)*f),r>u||c>o)?!1:((c>r||r!==r)&&(r=c),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function bw(i,t,e,n,s,r,o,a){const{geometry:l,_indirectBuffer:c}=i;for(let u=n,h=n+s;u<h;u++){let d=c?c[u]:u;lc(l,t,e,d,r,o,a)}}function ww(i,t,e,n,s,r,o){const{geometry:a,_indirectBuffer:l}=i;let c=1/0,u=null;for(let h=n,d=n+s;h<d;h++){let f;f=lc(a,t,e,l?l[h]:h,null,r,o),f&&f.distance<c&&(u=f,c=f.distance)}return u}function Tw(i,t,e,n,s,r,o){const{geometry:a}=e,{index:l}=a,c=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let d;if(d=e.resolveTriangleIndex(u),un(o,d*3,l,c),o.needsUpdate=!0,n(o,d,s,r))return!0}return!1}function Ew(i,t,e,n,s,r,o){we.setBuffer(i._roots[t]),ui(0,we.float32Array,n,r,o)&&hu(0,i,e,n,s,r,o),we.clearBuffer()}function hu(i,t,e,n,s,r,o){const{float32Array:a,uint16Array:l,uint32Array:c}=we,u=i*2;if(We(u,l)){const d=hn(i,c),f=An(u,l);yw(t,e,n,d,f,s,r,o)}else{const d=en(i);ui(d,a,n,r,o)&&hu(d,t,e,n,s,r,o);const f=nn(i,c);ui(f,a,n,r,o)&&hu(f,t,e,n,s,r,o)}}const Aw=["x","y","z"];function Rw(i,t,e,n,s,r){we.setBuffer(i._roots[t]);let o=null;return ui(0,we.float32Array,n,s,r)&&(o=uu(0,i,e,n,s,r)),we.clearBuffer(),o}function uu(i,t,e,n,s,r){const{float32Array:o,uint16Array:a,uint32Array:l}=we;let c=i*2;if(We(c,a)){const h=hn(i,l),d=An(c,a);return vw(t,e,n,h,d,s,r)}else{const h=Qu(i,l),d=Aw[h],m=n.direction[d]>=0;let _,g;m?(_=en(i),g=nn(i,l)):(_=nn(i,l),g=en(i));const y=ui(_,o,n,s,r)?uu(_,t,e,n,s,r):null;if(y){const b=y.point[d];if(m?b<=o[g+h]:b>=o[g+h+3])return y}const M=ui(g,o,n,s,r)?uu(g,t,e,n,s,r):null;return y&&M?y.distance<=M.distance?y:M:y||M||null}}const Qa=new an,Cr=new Si,Lr=new Si,To=new Vt,ep=new Bn,tl=new Bn;function Pw(i,t,e,n){we.setBuffer(i._roots[t]);const s=du(0,i,e,n);return we.clearBuffer(),s}function du(i,t,e,n,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=we;let l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),ep.set(e.boundingBox.min,e.boundingBox.max,n),s=ep),We(l,o)){const u=t.geometry,h=u.index,d=u.attributes.position,f=e.index,m=e.attributes.position,_=hn(i,a),g=An(l,o);if(To.copy(n).invert(),e.boundsTree)return ke(i,r,tl),tl.matrix.copy(To),tl.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>tl.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let v=_*3,M=(g+_)*3;v<M;v+=3)if(un(Lr,v,h,d),Lr.needsUpdate=!0,y.intersectsTriangle(Lr))return!0;return!1}});{const p=ac(e);for(let y=_*3,v=(g+_)*3;y<v;y+=3){un(Cr,y,h,d),Cr.a.applyMatrix4(To),Cr.b.applyMatrix4(To),Cr.c.applyMatrix4(To),Cr.needsUpdate=!0;for(let M=0,b=p*3;M<b;M+=3)if(un(Lr,M,f,m),Lr.needsUpdate=!0,Cr.intersectsTriangle(Lr))return!0}}}else{const u=en(i),h=nn(i,a);return ke(u,r,Qa),!!(s.intersectsBox(Qa)&&du(u,t,e,n,s)||(ke(h,r,Qa),s.intersectsBox(Qa)&&du(h,t,e,n,s)))}}const el=new Vt,rh=new Bn,Eo=new Bn,Cw=new F,Lw=new F,Iw=new F,Dw=new F;function Nw(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),rh.set(t.boundingBox.min,t.boundingBox.max,e),rh.needsUpdate=!0;const a=i.geometry,l=a.attributes.position,c=a.index,u=t.attributes.position,h=t.index,d=li.getPrimitive(),f=li.getPrimitive();let m=Cw,_=Lw,g=null,p=null;s&&(g=Iw,p=Dw);let y=1/0,v=null,M=null;return el.copy(e).invert(),Eo.matrix.copy(el),i.shapecast({boundsTraverseOrder:b=>rh.distanceToBox(b),intersectsBounds:(b,E,x)=>x<y&&x<o?(E&&(Eo.min.copy(b.min),Eo.max.copy(b.max),Eo.needsUpdate=!0),!0):!1,intersectsRange:(b,E)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:S=>Eo.distanceToBox(S),intersectsBounds:(S,w,T)=>T<y&&T<o,intersectsRange:(S,w)=>{for(let T=S,A=S+w;T<A;T++){un(f,3*T,h,u),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let P=b,L=b+E;P<L;P++){un(d,3*P,c,l),d.needsUpdate=!0;const C=d.distanceToTriangle(f,m,g);if(C<y&&(_.copy(m),p&&p.copy(g),y=C,v=P,M=T),C<r)return!0}}}});{const x=ac(t);for(let S=0,w=x;S<w;S++){un(f,3*S,h,u),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let T=b,A=b+E;T<A;T++){un(d,3*T,c,l),d.needsUpdate=!0;const P=d.distanceToTriangle(f,m,g);if(P<y&&(_.copy(m),p&&p.copy(g),y=P,v=T,M=S),P<r)return!0}}}}}),li.releasePrimitive(d),li.releasePrimitive(f),y===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=y,n.faceIndex=v,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(el),_.applyMatrix4(el),s.distance=_.sub(s.point).length(),s.faceIndex=M),n)}function Fw(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));const e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position;let r,o,a,l,c=0;const u=i._roots;for(let d=0,f=u.length;d<f;d++)r=u[d],o=new Uint32Array(r),a=new Uint16Array(r),l=new Float32Array(r),h(0,c),c+=r.byteLength;function h(d,f,m=!1){const _=d*2;if(We(_,a)){const g=hn(d,o),p=An(_,a);let y=1/0,v=1/0,M=1/0,b=-1/0,E=-1/0,x=-1/0;for(let S=g,w=g+p;S<w;S++){const T=3*i.resolveTriangleIndex(S);for(let A=0;A<3;A++){let P=T+A;P=n?n[P]:P;const L=s.getX(P),C=s.getY(P),R=s.getZ(P);L<y&&(y=L),L>b&&(b=L),C<v&&(v=C),C>E&&(E=C),R<M&&(M=R),R>x&&(x=R)}}return l[d+0]!==y||l[d+1]!==v||l[d+2]!==M||l[d+3]!==b||l[d+4]!==E||l[d+5]!==x?(l[d+0]=y,l[d+1]=v,l[d+2]=M,l[d+3]=b,l[d+4]=E,l[d+5]=x,!0):!1}else{const g=en(d),p=nn(d,o);let y=m,v=!1,M=!1;if(t){if(!y){const T=g/Ye+f/Jn,A=p/Ye+f/Jn;v=t.has(T),M=t.has(A),y=!v&&!M}}else v=!0,M=!0;const b=y||v,E=y||M;let x=!1;b&&(x=h(g,f,y));let S=!1;E&&(S=h(p,f,y));const w=x||S;if(w)for(let T=0;T<3;T++){const A=g+T,P=p+T,L=l[A],C=l[A+3],R=l[P],D=l[P+3];l[d+T]=L<R?L:R,l[d+T+3]=C>D?C:D}return w}}}function Uw(i,t,e,n,s,r,o){we.setBuffer(i._roots[t]),ui(0,we.float32Array,n,r,o)&&fu(0,i,e,n,s,r,o),we.clearBuffer()}function fu(i,t,e,n,s,r,o){const{float32Array:a,uint16Array:l,uint32Array:c}=we,u=i*2;if(We(u,l)){const d=hn(i,c),f=An(u,l);bw(t,e,n,d,f,s,r,o)}else{const d=en(i);ui(d,a,n,r,o)&&fu(d,t,e,n,s,r,o);const f=nn(i,c);ui(f,a,n,r,o)&&fu(f,t,e,n,s,r,o)}}const Bw=["x","y","z"];function Ow(i,t,e,n,s,r){we.setBuffer(i._roots[t]);let o=null;return ui(0,we.float32Array,n,s,r)&&(o=pu(0,i,e,n,s,r)),we.clearBuffer(),o}function pu(i,t,e,n,s,r){const{float32Array:o,uint16Array:a,uint32Array:l}=we;let c=i*2;if(We(c,a)){const h=hn(i,l),d=An(c,a);return ww(t,e,n,h,d,s,r)}else{const h=Qu(i,l),d=Bw[h],m=n.direction[d]>=0;let _,g;m?(_=en(i),g=nn(i,l)):(_=nn(i,l),g=en(i));const y=ui(_,o,n,s,r)?pu(_,t,e,n,s,r):null;if(y){const b=y.point[d];if(m?b<=o[g+h]:b>=o[g+h+3])return y}const M=ui(g,o,n,s,r)?pu(g,t,e,n,s,r):null;return y&&M?y.distance<=M.distance?y:M:y||M||null}}const nl=new an,Ir=new Si,Dr=new Si,Ao=new Vt,np=new Bn,il=new Bn;function kw(i,t,e,n){we.setBuffer(i._roots[t]);const s=mu(0,i,e,n);return we.clearBuffer(),s}function mu(i,t,e,n,s=null){const{float32Array:r,uint16Array:o,uint32Array:a}=we;let l=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),np.set(e.boundingBox.min,e.boundingBox.max,n),s=np),We(l,o)){const u=t.geometry,h=u.index,d=u.attributes.position,f=e.index,m=e.attributes.position,_=hn(i,a),g=An(l,o);if(Ao.copy(n).invert(),e.boundsTree)return ke(i,r,il),il.matrix.copy(Ao),il.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:y=>il.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(n),y.b.applyMatrix4(n),y.c.applyMatrix4(n),y.needsUpdate=!0;for(let v=_,M=g+_;v<M;v++)if(un(Dr,3*t.resolveTriangleIndex(v),h,d),Dr.needsUpdate=!0,y.intersectsTriangle(Dr))return!0;return!1}});{const p=ac(e);for(let y=_,v=g+_;y<v;y++){const M=t.resolveTriangleIndex(y);un(Ir,3*M,h,d),Ir.a.applyMatrix4(Ao),Ir.b.applyMatrix4(Ao),Ir.c.applyMatrix4(Ao),Ir.needsUpdate=!0;for(let b=0,E=p*3;b<E;b+=3)if(un(Dr,b,f,m),Dr.needsUpdate=!0,Ir.intersectsTriangle(Dr))return!0}}}else{const u=en(i),h=nn(i,a);return ke(u,r,nl),!!(s.intersectsBox(nl)&&mu(u,t,e,n,s)||(ke(h,r,nl),s.intersectsBox(nl)&&mu(h,t,e,n,s)))}}const sl=new Vt,oh=new Bn,Ro=new Bn,zw=new F,Vw=new F,Hw=new F,Gw=new F;function Ww(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),oh.set(t.boundingBox.min,t.boundingBox.max,e),oh.needsUpdate=!0;const a=i.geometry,l=a.attributes.position,c=a.index,u=t.attributes.position,h=t.index,d=li.getPrimitive(),f=li.getPrimitive();let m=zw,_=Vw,g=null,p=null;s&&(g=Hw,p=Gw);let y=1/0,v=null,M=null;return sl.copy(e).invert(),Ro.matrix.copy(sl),i.shapecast({boundsTraverseOrder:b=>oh.distanceToBox(b),intersectsBounds:(b,E,x)=>x<y&&x<o?(E&&(Ro.min.copy(b.min),Ro.max.copy(b.max),Ro.needsUpdate=!0),!0):!1,intersectsRange:(b,E)=>{if(t.boundsTree){const x=t.boundsTree;return x.shapecast({boundsTraverseOrder:S=>Ro.distanceToBox(S),intersectsBounds:(S,w,T)=>T<y&&T<o,intersectsRange:(S,w)=>{for(let T=S,A=S+w;T<A;T++){const P=x.resolveTriangleIndex(T);un(f,3*P,h,u),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let L=b,C=b+E;L<C;L++){const R=i.resolveTriangleIndex(L);un(d,3*R,c,l),d.needsUpdate=!0;const D=d.distanceToTriangle(f,m,g);if(D<y&&(_.copy(m),p&&p.copy(g),y=D,v=L,M=T),D<r)return!0}}}})}else{const x=ac(t);for(let S=0,w=x;S<w;S++){un(f,3*S,h,u),f.a.applyMatrix4(e),f.b.applyMatrix4(e),f.c.applyMatrix4(e),f.needsUpdate=!0;for(let T=b,A=b+E;T<A;T++){const P=i.resolveTriangleIndex(T);un(d,3*P,c,l),d.needsUpdate=!0;const L=d.distanceToTriangle(f,m,g);if(L<y&&(_.copy(m),p&&p.copy(g),y=L,v=T,M=S),L<r)return!0}}}}}),li.releasePrimitive(d),li.releasePrimitive(f),y===1/0?null:(n.point?n.point.copy(_):n.point=_.clone(),n.distance=y,n.faceIndex=v,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(sl),_.applyMatrix4(sl),s.distance=_.sub(s.point).length(),s.faceIndex=M),n)}function ip(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}const rl=new Bn,ol=new or,sp=new F,rp=new Vt,op=new F,ah=["getX","getY","getZ"];class jr extends uw{static serialize(t,e={}){e={cloneBuffers:!0,...e};const n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=s.map(l=>l.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=r?r.slice():null):(a.roots=s,a.index=o?o.array:null,a.indirectBuffer=r),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};const{index:s,roots:r,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),l(r));const a=new jr(e,{...n,[ju]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){const c=e.getIndex();if(c===null){const u=new he(t.index,1,!1);e.setIndex(u)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a;function l(c){for(let u=0;u<c.length;u++){const h=c[u],d=new Uint32Array(h),f=new Uint16Array(h);for(let m=0,_=h.byteLength/Jn;m<_;m++){const g=Ye*m,p=2*g;We(p,f)||(d[g+6]=d[g+6]/Ye-m)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,c=(r?r[t]:t)*3;let u=c+0,h=c+1,d=c+2;a&&(u=a[u],h=a[h],d=a[d]);for(let f=0;f<3;f++){const m=o[ah[f]](u),_=o[ah[f]](h),g=o[ah[f]](d);let p=m;_<p&&(p=_),g<p&&(p=g);let y=m;_>y&&(y=_),g>y&&(y=g),e[n+f]=p,e[n+f+3]=y}return e}computePrimitiveBounds(t,e,n){const s=this.geometry,r=this._indirectBuffer,o=s.attributes.position,a=s.index?s.index.array:null,l=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");const c=o.array,u=o.offset||0;let h=3;o.isInterleavedBufferAttribute&&(h=o.data.stride);const d=["getX","getY","getZ"],f=n.offset;for(let m=t,_=t+e;m<_;m++){const p=(r?r[m]:m)*3,y=(m-f)*6;let v=p+0,M=p+1,b=p+2;a&&(v=a[v],M=a[M],b=a[b]),l||(v=v*h+u,M=M*h+u,b=b*h+u);for(let E=0;E<3;E++){let x,S,w;l?(x=o[d[E]](v),S=o[d[E]](M),w=o[d[E]](b)):(x=c[v+E],S=c[M+E],w=c[b+E]);let T=x;S<T&&(T=S),w<T&&(T=w);let A=x;S>A&&(A=S),w>A&&(A=w);const P=(A-T)/2,L=E*2;n[y+L+0]=T+P,n[y+L+1]=P+(Math.abs(T)+P)*Il}}return n}raycastObject3D(t,e,n=[]){const{material:s}=t;if(s===void 0)return;rp.copy(t.matrixWorld).invert(),ol.copy(e.ray).applyMatrix4(rp),op.setFromMatrixScale(t.matrixWorld),sp.copy(ol.direction).multiply(op);const r=sp.length(),o=e.near/r,a=e.far/r;if(e.firstHitOnly===!0){let l=this.raycastFirst(ol,s,o,a);l=ip(l,t,e),l&&n.push(l)}else{const l=this.raycast(ol,s,o,a);for(let c=0,u=l.length;c<u;c++){const h=ip(l[c],t,e);h&&n.push(h)}}return n}refit(t=null){return(this.indirect?Fw:Sw)(this,t)}raycast(t,e=Mi,n=0,s=1/0){const r=this._roots,o=[],a=this.indirect?Uw:Ew;for(let l=0,c=r.length;l<c;l++)a(this,l,e,t,o,n,s);return o}raycastFirst(t,e=Mi,n=0,s=1/0){const r=this._roots;let o=null;const a=this.indirect?Ow:Rw;for(let l=0,c=r.length;l<c;l++){const u=a(this,l,e,t,n,s);u!=null&&(o==null||u.distance<o.distance)&&(o=u)}return o}intersectsGeometry(t,e){let n=!1;const s=this._roots,r=this.indirect?kw:Pw;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){const e=li.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?Tw:Mw});return li.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n;const o=li.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=li.getPrimitive(),u=t.geometry.index,h=t.geometry.attributes.position;if(r){if(!(t instanceof jr))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');const d=(f,m,_,g,p,y,v,M)=>{for(let b=_,E=_+g;b<E;b++){const x=t.resolveTriangleIndex(b);un(c,x*3,u,h),c.a.applyMatrix4(e),c.b.applyMatrix4(e),c.c.applyMatrix4(e),c.needsUpdate=!0;for(let S=f,w=f+m;S<w;S++){const T=this.resolveTriangleIndex(S);if(un(o,T*3,a,l),o.needsUpdate=!0,r(o,c,T,x,p,y,v,M))return!0}}return!1};if(s){const f=s;s=function(m,_,g,p,y,v,M,b){return f(m,_,g,p,y,v,M,b)?!0:d(m,_,g,p,y,v,M,b)}}else s=d}return super.bvhcast(t,e,{intersectsRanges:s})}intersectsBox(t,e){return rl.set(t.min,t.max,e),rl.needsUpdate=!0,this.shapecast({intersectsBounds:n=>rl.intersectsBox(n),intersectsTriangle:n=>rl.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?Ww:Nw)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return gw(this,t,e,n,s)}}const ap=new F,lp=new F,cp=new F,al=new F,ll=new F,cl=new F,hl=new F,hp=new F,Xw={point:new F,distance:0,faceIndex:0};class qw{renderMesh;mesh;vertCount;restPos;restNorm;skinIndices;skinWeights;indices;worldPos;prevWorldPos;worldNorm;vertexSoftness;vertexMaxIndent;geometry;bvh;bindToWorld=new Vt;dirty=!0;constructor(t,e){this.mesh=t;const n=t.geometry,s=n.getAttribute("position"),r=n.getAttribute("normal"),o=n.getIndex(),a=n.getAttribute("skinIndex"),l=n.getAttribute("skinWeight");if(this.vertCount=s.count,this.restPos=Float32Array.from(s.array),this.restNorm=Float32Array.from(r.array),this.skinIndices=a.array,this.skinWeights=l.array,o)this.indices=Uint32Array.from(o.array);else{this.indices=new Uint32Array(this.vertCount);for(let c=0;c<this.vertCount;c++)this.indices[c]=c}if(this.worldPos=new Float32Array(this.vertCount*3),this.prevWorldPos=new Float32Array(this.vertCount*3),this.worldNorm=new Float32Array(this.vertCount*3),this.vertexSoftness=new Float32Array(this.vertCount).fill(1),this.vertexMaxIndent=new Float32Array(this.vertCount).fill(.004),e){const c=t.skeleton.bones;for(let u=0;u<this.vertCount;u++){const h=u*4;let d=0,f=0,m=0;for(let _=0;_<4;_++){const g=this.skinWeights[h+_];if(g===0)continue;const p=c[this.skinIndices[h+_]],y=p?e.get(p.name):void 0;d+=g*(y?.softness??1),f+=g*(y?.maxIndent??.0035),m+=g}m>1e-6&&(this.vertexSoftness[u]=d/m,this.vertexMaxIndent[u]=f/m)}}this.renderMesh={positions:new Float32Array(this.vertCount*3),normals:new Float32Array(this.vertCount*3),indices:this.indices},this.geometry=new ze,this.geometry.setAttribute("position",new he(this.worldPos,3)),this.geometry.setIndex(new he(this.indices,1)),this.syncSkin(!0),this.prevWorldPos.set(this.worldPos),this.bvh=new jr(this.geometry,{indirect:!1})}markDirty(){this.dirty=!0}refreshRenderMesh(){this.renderMesh.positions.set(this.worldPos),this.renderMesh.normals.set(this.worldNorm)}beginStep(){this.dirty&&(this.syncSkin(!1),this.bvh.refit(),this.dirty=!1)}endStep(){this.prevWorldPos.set(this.worldPos)}query(t,e,n,s,r,o){hp.set(t,e,n);const a=this.bvh.closestPointToPoint(hp,Xw,0,s+Math.max(.015,r+.004));if(!a)return!1;const l=a.faceIndex*3,c=this.indices[l],u=this.indices[l+1],h=this.indices[l+2],d=c*3,f=u*3,m=h*3;ap.set(this.worldPos[d],this.worldPos[d+1],this.worldPos[d+2]),lp.set(this.worldPos[f],this.worldPos[f+1],this.worldPos[f+2]),cp.set(this.worldPos[m],this.worldPos[m+1],this.worldPos[m+2]),Ge.getBarycoord(a.point,ap,lp,cp,hl);const _=hl.x,g=hl.y,p=hl.z;al.set(this.worldNorm[d],this.worldNorm[d+1],this.worldNorm[d+2]),ll.set(this.worldNorm[f],this.worldNorm[f+1],this.worldNorm[f+2]),cl.set(this.worldNorm[m],this.worldNorm[m+1],this.worldNorm[m+2]);let y=al.x*_+ll.x*g+cl.x*p,v=al.y*_+ll.y*g+cl.y*p,M=al.z*_+ll.z*g+cl.z*p;const b=Math.hypot(y,v,M)||1;y/=b,v/=b,M/=b;const E=t-a.point.x,x=e-a.point.y,S=n-a.point.z,w=E*y+x*v+S*M-s;if(w>=r)return!1;o.distance=w,o.nx=y,o.ny=v,o.nz=M;const T=this.prevWorldPos[d]*_+this.prevWorldPos[f]*g+this.prevWorldPos[m]*p,A=this.prevWorldPos[d+1]*_+this.prevWorldPos[f+1]*g+this.prevWorldPos[m+1]*p,P=this.prevWorldPos[d+2]*_+this.prevWorldPos[f+2]*g+this.prevWorldPos[m+2]*p;return o.vx=a.point.x-T,o.vy=a.point.y-A,o.vz=a.point.z-P,o.softness=this.vertexSoftness[c]*_+this.vertexSoftness[u]*g+this.vertexSoftness[h]*p,o.maxIndent=this.vertexMaxIndent[c]*_+this.vertexMaxIndent[u]*g+this.vertexMaxIndent[h]*p,!0}syncSkin(t){this.mesh.updateWorldMatrix(!0,!1),this.mesh.skeleton.update();const e=this.mesh.skeleton.boneMatrices;if(!e)return;const n=this.mesh.bindMatrix.elements;this.bindToWorld.multiplyMatrices(this.mesh.matrixWorld,this.mesh.bindMatrixInverse);const s=this.bindToWorld.elements,r=this.mesh.bindMode===Bl,o=this.vertCount;for(let a=0;a<o;a++){const l=a*3,c=a*4,u=this.restPos[l],h=this.restPos[l+1],d=this.restPos[l+2],f=n[0]*u+n[4]*h+n[8]*d+n[12],m=n[1]*u+n[5]*h+n[9]*d+n[13],_=n[2]*u+n[6]*h+n[10]*d+n[14],g=this.restNorm[l],p=this.restNorm[l+1],y=this.restNorm[l+2],v=n[0]*g+n[4]*p+n[8]*y,M=n[1]*g+n[5]*p+n[9]*y,b=n[2]*g+n[6]*p+n[10]*y;let E=0,x=0,S=0,w=0,T=0,A=0;for(let L=0;L<4;L++){const C=this.skinWeights[c+L];if(C===0)continue;const R=this.skinIndices[c+L]*16;E+=C*(e[R]*f+e[R+4]*m+e[R+8]*_+e[R+12]),x+=C*(e[R+1]*f+e[R+5]*m+e[R+9]*_+e[R+13]),S+=C*(e[R+2]*f+e[R+6]*m+e[R+10]*_+e[R+14]),w+=C*(e[R]*v+e[R+4]*M+e[R+8]*b),T+=C*(e[R+1]*v+e[R+5]*M+e[R+9]*b),A+=C*(e[R+2]*v+e[R+6]*M+e[R+10]*b)}if(r)this.worldPos[l]=E,this.worldPos[l+1]=x,this.worldPos[l+2]=S;else{this.worldPos[l]=s[0]*E+s[4]*x+s[8]*S+s[12],this.worldPos[l+1]=s[1]*E+s[5]*x+s[9]*S+s[13],this.worldPos[l+2]=s[2]*E+s[6]*x+s[10]*S+s[14];const L=s[0]*w+s[4]*T+s[8]*A,C=s[1]*w+s[5]*T+s[9]*A,R=s[2]*w+s[6]*T+s[10]*A;w=L,T=C,A=R}const P=Math.hypot(w,T,A)||1;this.worldNorm[l]=w/P,this.worldNorm[l+1]=T/P,this.worldNorm[l+2]=A/P}t&&this.refreshRenderMesh()}}const $w=[{name:"torso",startBone:"J_Bip_C_Hips",endBone:"J_Bip_C_UpperChest",radiusA:.115,radiusB:.11},{name:"upperArmL",startBone:"J_Bip_L_UpperArm",endBone:"J_Bip_L_LowerArm",radiusA:.042,radiusB:.034},{name:"forearmL",startBone:"J_Bip_L_LowerArm",endBone:"J_Bip_L_Hand",radiusA:.033,radiusB:.023},{name:"upperArmR",startBone:"J_Bip_R_UpperArm",endBone:"J_Bip_R_LowerArm",radiusA:.042,radiusB:.034},{name:"forearmR",startBone:"J_Bip_R_LowerArm",endBone:"J_Bip_R_Hand",radiusA:.033,radiusB:.023},{name:"thighL",startBone:"J_Bip_L_UpperLeg",endBone:"J_Bip_L_LowerLeg",radiusA:.072,radiusB:.05},{name:"shinL",startBone:"J_Bip_L_LowerLeg",endBone:"J_Bip_L_Foot",radiusA:.048,radiusB:.032},{name:"thighR",startBone:"J_Bip_R_UpperLeg",endBone:"J_Bip_R_LowerLeg",radiusA:.072,radiusB:.05},{name:"shinR",startBone:"J_Bip_R_LowerLeg",endBone:"J_Bip_R_Foot",radiusA:.048,radiusB:.032}],Qr={shoulderL:{min:-.55,max:2.65},shoulderL_fwd:{min:-1.05,max:2.9},elbowL:{min:0,max:2.62},shoulderR:{min:-.55,max:2.65},shoulderR_fwd:{min:-1.05,max:2.9},elbowR:{min:0,max:2.62},hipL:{min:-2.1,max:.5},kneeL:{min:0,max:2.5},hipR:{min:-2.1,max:.5},kneeR:{min:0,max:2.5},hipL_abd:{min:-.52,max:.79},hipR_abd:{min:-.52,max:.79},shoulderL_rot:{min:-1.55,max:1.55},shoulderR_rot:{min:-1.55,max:1.55},elbowL_rot:{min:-1.5,max:1.5},elbowR_rot:{min:-1.5,max:1.5},hipL_rot:{min:-.9,max:.7},hipR_rot:{min:-.9,max:.7},spine:{min:-.35,max:1.1}};function Yw(i){const t=Dl.find(e=>e.key===i&&e.twist);return t?{boneName:t.boneName,axis:t.axis,sign:t.sign}:null}const Kw={min:-1.6,max:1.6};function ul(i,t){const e=Qr[i]??Kw;return Math.max(e.min,Math.min(e.max,t))}const Dl=[{key:"shoulderL",boneName:"J_Bip_L_UpperArm",axis:"z",sign:-1,restOffset:1.25},{key:"shoulderL_fwd",boneName:"J_Bip_L_UpperArm",axis:"y",sign:-1,restOffset:0},{key:"elbowL",boneName:"J_Bip_L_LowerArm",axis:"y",sign:-1,restOffset:0},{key:"shoulderR",boneName:"J_Bip_R_UpperArm",axis:"z",sign:1,restOffset:-1.25},{key:"shoulderR_fwd",boneName:"J_Bip_R_UpperArm",axis:"y",sign:1,restOffset:0},{key:"elbowR",boneName:"J_Bip_R_LowerArm",axis:"y",sign:1,restOffset:0},{key:"hipL",boneName:"J_Bip_L_UpperLeg",axis:"x",sign:-1,restOffset:0},{key:"hipL_abd",boneName:"J_Bip_L_UpperLeg",axis:"z",sign:-1,restOffset:0},{key:"kneeL",boneName:"J_Bip_L_LowerLeg",axis:"x",sign:-1,restOffset:0},{key:"hipR",boneName:"J_Bip_R_UpperLeg",axis:"x",sign:-1,restOffset:0},{key:"hipR_abd",boneName:"J_Bip_R_UpperLeg",axis:"z",sign:1,restOffset:0},{key:"kneeR",boneName:"J_Bip_R_LowerLeg",axis:"x",sign:-1,restOffset:0},{key:"shoulderL_rot",boneName:"J_Bip_L_UpperArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"shoulderR_rot",boneName:"J_Bip_R_UpperArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"elbowL_rot",boneName:"J_Bip_L_LowerArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"elbowR_rot",boneName:"J_Bip_R_LowerArm",axis:"x",sign:-1,restOffset:0,twist:!0},{key:"hipL_rot",boneName:"J_Bip_L_UpperLeg",axis:"y",sign:1,restOffset:0,twist:!0},{key:"hipR_rot",boneName:"J_Bip_R_UpperLeg",axis:"y",sign:-1,restOffset:0,twist:!0},{key:"spine",boneName:"J_Bip_C_Spine",axis:"x",sign:-1,restOffset:0}],Po=new F,dl=new F,Ri=new F,Co=new F,up=new F,fl=new F,dp=new Vt,Jw=new Map([["J_Bip_C_Hips",{softness:1.5,maxIndent:.005}],["J_Bip_C_Spine",{softness:1.6,maxIndent:.005}],["J_Bip_C_Chest",{softness:1.4,maxIndent:.0045}],["J_Bip_C_UpperChest",{softness:1.1,maxIndent:.0035}],["J_Bip_L_UpperLeg",{softness:1.5,maxIndent:.005}],["J_Bip_R_UpperLeg",{softness:1.5,maxIndent:.005}],["J_Bip_L_LowerLeg",{softness:.7,maxIndent:.0025}],["J_Bip_R_LowerLeg",{softness:.7,maxIndent:.0025}],["J_Bip_L_Foot",{softness:.25,maxIndent:.0012}],["J_Bip_R_Foot",{softness:.25,maxIndent:.0012}],["J_Bip_L_UpperArm",{softness:1,maxIndent:.0032}],["J_Bip_R_UpperArm",{softness:1,maxIndent:.0032}],["J_Bip_L_LowerArm",{softness:.55,maxIndent:.002}],["J_Bip_R_LowerArm",{softness:.55,maxIndent:.002}],["J_Bip_L_Hand",{softness:.25,maxIndent:.0012}],["J_Bip_R_Hand",{softness:.25,maxIndent:.0012}]]);function fp(i){return(Array.isArray(i.material)?i.material[0]:i.material)?.name??""}class sd{root;skinMesh;parts=[];mesh;collider;bones=new Map;restQuats=new Map;partRefs=[];pose={};poseDirty=!0;skinVersion=0;constructor(t,e){this.root=t,this.skinMesh=e,t.traverse(r=>{if(r.isBone){const o=r;this.bones.set(o.name,o),this.restQuats.set(o.name,o.quaternion.clone())}});const n=new Gi({color:15262428,roughness:.58,metalness:.02}),s=new Gi({color:12762294,roughness:.65,metalness:.02});t.traverse(r=>{if(!r.isSkinnedMesh)return;const o=r,a=fp(o);o===e||a.includes("HAIR")?o.visible=!1:a.includes("Face_00_SKIN")?(o.material=n,o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1):a.includes("EyeHighlight")?o.visible=!1:(o.material=s,o.castShadow=!0,o.receiveShadow=!0,o.frustumCulled=!1)}),this.collider=new qw(e,Jw),this.mesh=this.collider.renderMesh;for(const r of $w){const o=this.bones.get(r.startBone),a=this.bones.get(r.endBone);if(!o||!a)throw new Error(`Missing bone for part "${r.name}": ${r.startBone} -> ${r.endBone}`);const l={name:r.name,matrix:new Vt,length:.22,radiusA:r.radiusA,radiusB:r.radiusB};this.parts.push(l),this.partRefs.push({part:l,start:o,end:a})}this.update()}static async load(t="/silkcord/public/models/fem_vroid.vrm"){const s=(await new hb().loadAsync(t)).scene;s.rotation.y=Math.PI,s.updateMatrixWorld(!0);let r=null;if(s.traverse(o=>{if(o.isSkinnedMesh){const a=o;fp(a).includes("Body_00_SKIN")&&(r=a)}}),!r)throw new Error(`Could not find Body_00_SKIN SkinnedMesh in ${t}`);return new sd(s,r)}setPose(t){for(const e of Object.keys(t)){const n=ul(e,t[e]);this.pose[e]!==n&&(this.pose[e]=n,this.poseDirty=!0)}}get poseVersion(){return this.skinVersion}update(){this.applyPoseToParts(),this.collider.beginStep(),this.collider.refreshRenderMesh()}updatePartsOnly(){this.applyPoseToParts()}applyPoseToParts(){if(this.poseDirty){const t=new Map,e=new Map,n={x:new F(1,0,0),y:new F(0,1,0),z:new F(0,0,1)};for(const s of Dl){const r=(this.pose[s.key]??0)*s.sign+s.restOffset;if(s.twist){const o=e.get(s.boneName)??new te;o.multiply(new te().setFromAxisAngle(n[s.axis],r)),e.set(s.boneName,o)}else t.has(s.boneName)||t.set(s.boneName,{x:0,y:0,z:0}),t.get(s.boneName)[s.axis]+=r}for(const s of new Set([...t.keys(),...e.keys()])){const r=this.bones.get(s),o=this.restQuats.get(s);if(!r||!o)continue;const a=t.get(s)??{x:0,y:0,z:0},l=new te().setFromEuler(new us(a.x,a.y,a.z,"ZYX"));r.quaternion.copy(o).multiply(l);const c=e.get(s);c&&r.quaternion.multiply(c)}this.root.updateMatrixWorld(!0),this.collider.markDirty(),this.poseDirty=!1,this.skinVersion++}for(const{part:t,start:e,end:n}of this.partRefs){Po.setFromMatrixPosition(e.matrixWorld),dl.setFromMatrixPosition(n.matrixWorld),Ri.subVectors(dl,Po);const s=Ri.length();t.length=s,s>1e-6?Ri.divideScalar(s):Ri.set(0,1,0),fl.setFromMatrixColumn(e.matrixWorld,2).normalize(),Math.abs(fl.dot(Ri))>.95&&fl.set(1,0,0),Co.crossVectors(Ri,fl).normalize(),up.crossVectors(Co,Ri).normalize(),dp.makeBasis(Co,Ri,up),t.matrix.copy(dp).setPosition(Po)}}part(t){const e=this.parts.find(n=>n.name===t);if(!e)throw new Error(`unknown body part "${t}"`);return e}getBoneWorldPosition(t,e){const n=this.bones.get(t);if(!n)throw new Error(`unknown bone "${t}"`);return e.setFromMatrixPosition(n.matrixWorld)}getBoneWorldQuaternion(t,e){const n=this.bones.get(t);if(!n)throw new Error(`unknown bone "${t}"`);return n.getWorldQuaternion(e)}solveJointTarget(t,e,n,s){const r=this.bones.get(t),o=this.bones.get(e),a=this.restQuats.get(t);if(!r||!o||!a||!r.parent)return;const l=Dl.filter(w=>w.boneName===t&&!w.twist);if(l.length===0)return;const c=Po.setFromMatrixPosition(r.matrixWorld),u=dl.setFromMatrixPosition(o.matrixWorld),h=Ri.subVectors(n,c),d=Co.subVectors(u,c);if(h.lengthSq()<1e-8||d.lengthSq()<1e-8)return;const f=new te;r.getWorldQuaternion(f);const m=d.clone().applyQuaternion(f.invert()).normalize(),_=new te;r.parent.getWorldQuaternion(_);const g=_.multiply(a),p=h.clone().applyQuaternion(g.invert()).normalize(),y=w=>{let T=(w+Math.PI)%(2*Math.PI);return T<0&&(T+=2*Math.PI),T-Math.PI};if(l.length===1){const w=l[0],T=w.axis==="x"?new F(1,0,0):w.axis==="y"?new F(0,1,0):new F(0,0,1),A=m.clone().addScaledVector(T,-m.dot(T)),P=p.clone().addScaledVector(T,-p.dot(T));if(A.lengthSq()<1e-6||P.lengthSq()<1e-6)return;A.normalize(),P.normalize();const L=T.dot(new F().crossVectors(A,P)),C=A.dot(P),R=Math.atan2(L,C),D=y((R-w.restOffset)/w.sign);s[w.key]=ul(w.key,D);return}const v=w=>w==="x"?new F(1,0,0):w==="y"?new F(0,1,0):new F(0,0,1),M=[...l].sort((w,T)=>w.axis.localeCompare(T.axis)),b=new Map;for(const w of M)b.set(w.key,(s[w.key]??0)*w.sign+w.restOffset);const E=()=>{const w=m.clone();for(const T of M)w.applyAxisAngle(v(T.axis),b.get(T.key));return w},x=w=>{const T=v(w.axis);for(const A of M)A.axis>w.axis&&T.applyAxisAngle(v(A.axis),b.get(A.key));return T},S=[...M].reverse();for(let w=0;w<4;w++)for(const T of S){const A=E(),P=x(T),L=A.clone().addScaledVector(P,-A.dot(P)),C=p.clone().addScaledVector(P,-p.dot(P));if(L.lengthSq()<1e-6||C.lengthSq()<1e-6)continue;L.normalize(),C.normalize();const R=Math.atan2(P.dot(new F().crossVectors(L,C)),L.dot(C)),D=b.get(T.key),N=ul(T.key,y((D+R-T.restOffset)/T.sign));b.set(T.key,N*T.sign+T.restOffset),s[T.key]=N}}solveKeyPoint(t,e,n,s,r){const o=this.bones.get(e),a=this.bones.get(n),l=this.restQuats.get(e);if(!o||!a||!l||!o.parent)return;const c=Dl.filter(T=>T.boneName===e&&!T.twist),u=c.find(T=>T.key===t);if(!u)return;const h=Po.setFromMatrixPosition(o.matrixWorld),d=dl.setFromMatrixPosition(a.matrixWorld),f=Ri.subVectors(s,h),m=Co.subVectors(d,h);if(f.lengthSq()<1e-8||m.lengthSq()<1e-8)return;const _=new te;o.getWorldQuaternion(_);const g=m.clone().applyQuaternion(_.invert()).normalize(),p=new te;o.parent.getWorldQuaternion(p);const y=p.multiply(l),v=f.clone().applyQuaternion(y.invert()).normalize(),M=T=>{let A=(T+Math.PI)%(2*Math.PI);return A<0&&(A+=2*Math.PI),A-Math.PI},b=T=>T==="x"?new F(1,0,0):T==="y"?new F(0,1,0):new F(0,0,1),E=[...c].sort((T,A)=>T.axis.localeCompare(A.axis)),x=new Map;for(const T of E)x.set(T.key,(r[T.key]??0)*T.sign+T.restOffset);const S=()=>{const T=g.clone();for(const A of E)T.applyAxisAngle(b(A.axis),x.get(A.key));return T},w=b(u.axis);for(const T of E)T.axis>u.axis&&w.applyAxisAngle(b(T.axis),x.get(T.key));for(let T=0;T<4;T++){const A=S(),P=A.clone().addScaledVector(w,-A.dot(w)),L=v.clone().addScaledVector(w,-v.dot(w));if(P.lengthSq()<1e-6||L.lengthSq()<1e-6)break;P.normalize(),L.normalize();const C=Math.atan2(w.dot(new F().crossVectors(P,L)),P.dot(L)),R=x.get(t),D=ul(t,M((R+C-u.restOffset)/u.sign));x.set(t,D*u.sign+u.restOffset),r[t]=D}}}const ug={bust:1.05,waist:1,hips:1.05,thigh:1,softnessScale:1};function le(i,t,e){return i<t?t:i>e?e:i}function Le(i,t,e){const n=le((e-i)/(t-i),0,1);return n*n*(3-2*n)}function de(i,t,e){const n=(i-t)/e;return Math.exp(-.5*n*n)}function Ve(i,t){let e=i-t;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function Zw(i,t,e,n){const o=.805+i*.65,a=Math.sin(t),l=Math.cos(t),c=Ve(t,0),u=Ve(t,Math.PI),h=Ve(t,Math.PI*.5),d=Ve(t,-Math.PI*.5),f=de(i,.19,.13),m=de(i,.45,.125),_=de(i,.72,.14),g=de(i,.89,.07),p=Le(.86,1,i),y=Le(0,.12,i),v=Le(0,.085,i);let M=.116+.062*e.hips*f-.025*(2-e.waist)*m+.026*_+.044*g;M=M*(1-.65*p)*(.19+.81*y);let b=.09+.026*e.hips*f-.016*(2-e.waist)*m+.02*_;b=b*(1-.48*p)*(.44+.56*v);const E=.013*de(i,.38,.15)-.011*de(i,.76,.15)-.008*de(i,.15,.12),x=.9+.07*m+.08*(1-y),S=Math.sign(a)*Math.pow(Math.abs(a),x),w=Math.sign(l)*Math.pow(Math.abs(l),x);let T=M*S,A=b*w+E;const P=Ve(t,.44),L=Ve(t,-.44),C=de(i,.665,.068)*(1+.25*Le(.73,.61,i)),R=Math.exp(-.5*(P/.31)**2)+Math.exp(-.5*(L/.31)**2),D=R*C,N=.048*e.bust*D;A+=N*Math.max(0,l),T+=N*.2*a;const O=de(i,.575,.022)*R;A-=.006*e.bust*O;const B=Ve(t,Math.PI-.46),V=Ve(t,-Math.PI+.46),G=de(i,.175,.095),j=(Math.exp(-.5*(B/.36)**2)+Math.exp(-.5*(V/.36)**2))*G,H=.052*e.hips*j;A-=H*Math.max(0,-l),T+=H*.16*a;const K=de(i,.15,.11)*Math.exp(-.5*(u/.11)**2);A+=.017*e.hips*K;const ot=de(i,.105,.042)*Math.exp(-.5*(c/.34)**2);A+=.014*(.7+.3*e.hips)*ot;const vt=1-Le(.01,.095,i),dt=Ve(t,.3),ut=Ve(t,-.3),Dt=vt*(Math.exp(-.5*(dt/.28)**2)+Math.exp(-.5*(ut/.28)**2)),Pt=vt*(Math.exp(-.5*(c/.12)**2)+.7*Math.exp(-.5*(u/.14)**2)),Gt=-.008*Dt+.006*Pt,Yt=Ve(t,.68),Ot=Ve(t,-.68),Kt=de(i,.095,.032)*(Math.exp(-.5*(Yt/.22)**2)+Math.exp(-.5*(Ot/.22)**2));A-=.006*Kt;const it=de(i,.29,.105)*Math.exp(-.5*(c/.52)**2);A+=.014*e.waist*it;const at=de(i,.35,.018)*Math.exp(-.5*(c/.08)**2);A-=.004*at;const pt=Le(.2,.3,i)*(1-Le(.84,.96,i))*Math.exp(-.5*(u/.14)**2);A+=.012*pt;const xt=de(i,.67,.09)*Math.exp(-.5*(c/.13)**2);A-=.009*xt;const Mt=Ve(t,.55),$=Ve(t,-.55),mt=de(i,.895,.022)*(Math.exp(-.5*(Mt/.38)**2)+Math.exp(-.5*($/.38)**2));A+=.005*mt;const _t=de(i,.35,.13)*(Math.exp(-.5*(h/.42)**2)+Math.exp(-.5*(d/.42)**2));n.set(T,o+Gt,A);const z=Le(.015,.06,i)*(1-Le(.91,.98,i)),Nt=le(1-.82*pt-.72*xt-.75*mt-.68*p,.12,1);let Et=.007+.025*D*e.bust+.025*j*e.hips+.014*it*e.waist+.012*_t*e.waist+.01*ot+.009*Dt;Et=le(Et*Nt*e.softnessScale,.002,.038);let zt=(.22+.74*D+.72*j+.5*it+.42*_t+.34*ot+.32*Dt)*Nt*z;return zt=le(zt,0,1),{thickness:Et,softness:zt}}function jw(i,t,e){const r=1.445+i*.29000000000000004,o=Math.sin(t),a=Math.cos(t),l=Ve(t,0),c=Le(.24,.42,i),u=Le(.76,1,i),h=Math.sqrt(Math.max(.01,1-u*u)),d=.052-.004*de(i,.14,.1),f=.054-.004*de(i,.14,.1),m=(.076+.006*de(i,.66,.14)-.016*de(i,.34,.08))*h,_=(.094+.008*de(i,.62,.16))*h,g=d*(1-c)+m*c,p=f*(1-c)+_*c,y=.016*de(i,.39,.055)*Math.exp(-.5*(l/.45)**2),v=.013*de(i,.57,.048)*Math.exp(-.5*(l/.18)**2),M=.005*de(i,.67,.03)*Math.exp(-.5*(l/.55)**2),b=-.004*de(i,.62,.025)*(Math.exp(-.5*(Ve(t,.3)/.16)**2)+Math.exp(-.5*(Ve(t,-.3)/.16)**2)),E=.01*c-.004*(1-c),x=g*o,S=p*a+E+y+v+M+b;return e.set(x,r,S),{thickness:.003,softness:.04*(1-u)*Le(.02,.15,i)}}function pp(i,t,e,n,s){const r=Math.sin(e),o=Math.cos(e),a=Ve(e,0),l=Ve(e,Math.PI),c=Ve(e,-i*Math.PI*.5),u=i*(.094*(.65+.35*n.hips)),h=.48,d=.91;if(t<=d){const v=.875-t/d*.79,M=u-i*.012*(t/d),b=-.006*(1-t/d)-.008*de(t,.68,.12),E=le(t/h,0,1),x=le((t-h)/(d-h),0,1),S=t>h;let w;if(!S)w=(.084*(1-E)+.052*E)*n.thigh;else{const H=.013*de(x,.34,.22);w=(.052*(1-x)+.033*x)*(.7+.3*n.thigh)+H}const T=S?0:de(E,.44,.28)*Math.exp(-.5*(a/.72)**2),A=S?0:de(E,.32,.26)*Math.exp(-.5*(l/.72)**2),P=S?0:de(E,.18,.22)*Math.exp(-.5*(c/.65)**2),L=S?de(x,.33,.2)*Math.exp(-.5*(l/.68)**2):0,C=de(t,h,.038)*Math.exp(-.5*(a/.45)**2),R=w*.95+.006*P,D=w*1.04+.008*T+.01*A+.012*L+.005*C,N=M+R*r,O=b+D*o;s.set(N,v,O);const B=Le(.02,.1,t),V=S?Math.exp(-.5*(a/.4)**2):0,G=1-Le(.84,.91,t);let X,j;return S?(X=le((.005+.01*L)*(1-.65*V)*n.softnessScale,.002,.016),j=le((.16+.42*L)*(1-.72*V)*G,0,.65)):(X=le((.012+.012*A+.011*P+.008*T)*(1-.45*E)*n.softnessScale,.003,.028),j=le((.4+.42*A+.36*P+.28*T)*(1-.42*E)*B,0,1)),{thickness:X,softness:j,isShin:S,localT:S?x:E}}const f=(t-d)/(1-d),m=u-i*.012,_=.085*(1-f*.94),g=.065*Le(.15,.95,f),p=.034*(1-.25*f),y=(.036+.048*Math.sin(f*Math.PI*.85))*(1-.22*Le(.75,1,f));return s.set(m+p*r,_,-.004+g+y*o),{thickness:.002,softness:0,isShin:!0,localT:1}}function mp(i,t,e,n,s){const r=Math.sin(e),o=Math.cos(e),a=Ve(e,Math.PI),l=i*.168,c=1.355,u=-.012,h=.46,d=.86,m=t*.56,_=.21,g=l+i*m*_,p=c-m*Math.sqrt(1-_*_),y=u+.012*Le(h,1,t),v=t>h,M=le(t/h,0,1),b=le((t-h)/(d-h),0,1);let E,x;if(t<=h){const C=.011*de(M,.14,.16),R=(.044*(1-M)+.034*M)*(.82+.18*n.thigh)+C;E=R*.96,x=R*1.04}else if(t<=d){const C=.004*de(b,.25,.2),R=(.034*(1-b)+.023*b)*(.85+.15*n.thigh)+C;E=R*.92,x=R*1.08}else{const C=(t-d)/(1-d),R=Math.sqrt(Math.max(.05,1-Math.pow(Le(.55,1,C),2)));E=.015*R,x=(.033+.008*de(C,.35,.22))*R}const S=E*r,w=x*o;s.set(g+S,p,y+w);const T=v?0:Math.exp(-.5*(a/.85)**2),A=Le(.04,.14,t)*(1-Le(.76,.86,t));let P=.003,L=0;return v?t<=d&&(P=le(.005*(1-.5*b)*n.softnessScale,.002,.009),L=le(.18*(1-.65*b)*A,0,.35)):(P=le((.008+.006*T)*n.softnessScale,.003,.016),L=le((.28+.26*T)*A,0,.65)),{thickness:P,softness:L,isForearm:v,localT:v?Math.min(1,b):M}}function Qw(i,t){const e=new Float32Array(i.length);for(let n=0;n<t.length;n+=3){const s=t[n]*3,r=t[n+1]*3,o=t[n+2]*3,a=i[r]-i[s],l=i[r+1]-i[s+1],c=i[r+2]-i[s+2],u=i[o]-i[s],h=i[o+1]-i[s+1],d=i[o+2]-i[s+2],f=l*d-c*h,m=c*u-a*d,_=a*h-l*u;e[s]+=f,e[s+1]+=m,e[s+2]+=_,e[r]+=f,e[r+1]+=m,e[r+2]+=_,e[o]+=f,e[o+1]+=m,e[o+2]+=_}for(let n=0;n<e.length;n+=3){const s=Math.hypot(e[n],e[n+1],e[n+2])||1;e[n]/=s,e[n+1]/=s,e[n+2]/=s}return e}function t1(i,t){const e=i.length/3,n=new Set,s=Array.from({length:e},()=>[]),r=(d,f)=>{const m=d<f?d:f,_=d<f?f:d,g=m*e+_;n.has(g)||(n.add(g),s[m].push(_),s[_].push(m))};for(let d=0;d<t.length;d+=3){const f=t[d],m=t[d+1],_=t[d+2];r(f,m),r(m,_),r(_,f)}const o=new Uint32Array(n.size*2),a=new Float32Array(n.size);let l=0;for(const d of n){const f=Math.floor(d/e),m=d-f*e;o[l*2]=f,o[l*2+1]=m;const _=i[m*3]-i[f*3],g=i[m*3+1]-i[f*3+1],p=i[m*3+2]-i[f*3+2];a[l]=Math.hypot(_,g,p),l++}const c=new Uint32Array(e+1);let u=0;for(let d=0;d<e;d++)c[d]=u,u+=s[d].length;c[e]=u;const h=new Uint32Array(u);for(let d=0;d<e;d++){const f=c[d],m=s[d];for(let _=0;_<m.length;_++)h[f+_]=m[_]}return{edges:o,edgeRestLengths:a,neighborOffsets:c,neighbors:h}}function gp(i=ug){const t=[],e=[],n=[],s=[],r=[],o=[],a=new F,l=(g,p,y,v)=>{const M=t.length/3;for(let C=0;C<=g;C++){const R=C/g;for(let D=0;D<p;D++){const N=D/p*Math.PI*2,O=v(R,N,a);t.push(a.x,a.y,a.z),e.push(O.thickness),n.push(O.softness),s.push(O.region),r.push(O.axialT)}}for(let C=0;C<g;C++){const R=M+C*p,D=M+(C+1)*p;for(let N=0;N<p;N++){const O=(N+1)%p,B=R+N,V=R+O,G=D+O,X=D+N;y?o.push(B,G,V,B,X,G):o.push(B,V,G,B,G,X)}}let b=0,E=0,x=0;for(let C=0;C<p;C++){const R=(M+C)*3;b+=t[R],E+=t[R+1],x+=t[R+2]}const S=t.length/3;t.push(b/p,E/p,x/p),e.push(.004),n.push(0),s.push(s[M]),r.push(0);for(let C=0;C<p;C++){const R=(C+1)%p;y?o.push(S,M+C,M+R):o.push(S,M+R,M+C)}let w=0,T=0,A=0;const P=M+g*p;for(let C=0;C<p;C++){const R=(P+C)*3;w+=t[R],T+=t[R+1],A+=t[R+2]}const L=t.length/3;t.push(w/p,T/p,A/p),e.push(.002),n.push(0),s.push(s[P]),r.push(1);for(let C=0;C<p;C++){const R=(C+1)%p;y?o.push(L,P+R,P+C):o.push(L,P+C,P+R)}};l(84,92,!1,(g,p,y)=>{const{thickness:v,softness:M}=Zw(g,p,i,y);return{thickness:v,softness:M,region:0,axialT:g}}),l(30,36,!1,(g,p,y)=>{const{thickness:v,softness:M}=jw(g,p,y);return{thickness:v,softness:M,region:1,axialT:g}}),l(54,40,!0,(g,p,y)=>{const v=pp(1,g,p,i,y);return{thickness:v.thickness,softness:v.softness,region:v.isShin?3:2,axialT:v.localT}}),l(54,40,!0,(g,p,y)=>{const v=pp(-1,g,p,i,y);return{thickness:v.thickness,softness:v.softness,region:v.isShin?5:4,axialT:v.localT}}),l(44,32,!0,(g,p,y)=>{const v=mp(1,g,p,i,y);return{thickness:v.thickness,softness:v.softness,region:v.isForearm?7:6,axialT:v.localT}}),l(44,32,!0,(g,p,y)=>{const v=mp(-1,g,p,i,y);return{thickness:v.thickness,softness:v.softness,region:v.isForearm?9:8,axialT:v.localT}});const c=new Float32Array(t),u=new Uint32Array(o),h=Qw(c,u),{edges:d,edgeRestLengths:f,neighborOffsets:m,neighbors:_}=t1(c,u);return{restPositions:c,restNormals:h,indices:u,thickness:new Float32Array(e),softness:new Float32Array(n),region:new Uint8Array(s),axialT:new Float32Array(r),edges:d,edgeRestLengths:f,neighborOffsets:m,neighbors:_}}const Oe=new F,pn=new F,Lo=new te,Pi=new te,Ze=new F(1,0,0),Ci=new F(0,0,1);class e1{parts=[];mesh;data;params;posedPositions;posedNormals;pose={};poseDirty=!0;versionCounter=0;constructor(t={}){this.params={...ug,...t},this.data=gp(this.params);const e=this.data.restPositions.length;this.posedPositions=new Float32Array(e),this.posedNormals=new Float32Array(e),this.mesh={positions:new Float32Array(e),normals:new Float32Array(e),indices:this.data.indices};const n=[["torso",.56,.135*this.params.hips,.125*this.params.bust],["upperArmL",.26,.044,.034],["forearmL",.24,.034,.023],["upperArmR",.26,.044,.034],["forearmR",.24,.034,.023],["thighL",.42,.084*this.params.thigh,.052*this.params.thigh],["shinL",.37,.052,.033],["thighR",.42,.084*this.params.thigh,.052*this.params.thigh],["shinR",.37,.052,.033]];for(const[s,r,o,a]of n)this.parts.push({name:s,matrix:new Vt,length:r,radiusA:o,radiusB:a});this.update()}get surfaceVersion(){return this.versionCounter}rebuild(t){this.params={...this.params,...t};const e=gp(this.params);this.data.restPositions.set(e.restPositions),this.data.restNormals.set(e.restNormals),this.data.thickness.set(e.thickness),this.data.softness.set(e.softness),this.data.edgeRestLengths.set(e.edgeRestLengths),this.parts[0].radiusA=.135*this.params.hips,this.parts[0].radiusB=.125*this.params.bust,this.parts[5].radiusA=.084*this.params.thigh,this.parts[5].radiusB=.052*this.params.thigh,this.parts[7].radiusA=.084*this.params.thigh,this.parts[7].radiusB=.052*this.params.thigh,this.poseDirty=!0,this.update()}setPose(t){for(const e of Object.keys(t))this.pose[e]!==t[e]&&(this.pose[e]=t[e],this.poseDirty=!0)}updatePartsOnly(){this.computePartMatrices()}update(){if(!this.poseDirty)return;this.poseDirty=!1,this.versionCounter++;const t=le(this.pose.spine??0,-.35,.85),e=le(this.pose.hipL??0,-1.6,.5),n=le(this.pose.hipR??0,-1.6,.5),s=le(this.pose.hipL_abd??0,-.35,.75),r=le(this.pose.hipR_abd??0,-.35,.75),o=le(this.pose.kneeL??0,0,2.3),a=le(this.pose.kneeR??0,0,2.3),l=le(this.pose.shoulderL??0,-.45,2.4),c=le(this.pose.shoulderL_fwd??0,-.9,2.4),u=le(this.pose.elbowL??0,0,2.4),h=le(this.pose.shoulderR??0,-.45,2.4),d=le(this.pose.shoulderR_fwd??0,-.9,2.4),f=le(this.pose.elbowR??0,0,2.4),m=.094*(.65+.35*this.params.hips),_=.92,g=.875,p=.455,y=.168,v=1.355,M=-.012,b=.258,E=.21,x=b*E,S=v-b*Math.sqrt(1-E*E),w=new te().setFromAxisAngle(Ze,t),T=new te().setFromAxisAngle(Ze,e).multiply(new te().setFromAxisAngle(Ci,s)),A=new te().setFromAxisAngle(Ze,n).multiply(new te().setFromAxisAngle(Ci,-r)),P=new te().setFromAxisAngle(Ze,o),L=new te().setFromAxisAngle(Ze,a),C=new te().setFromAxisAngle(Ci,l).multiply(new te().setFromAxisAngle(Ze,-c)),R=new te().setFromAxisAngle(Ci,-h).multiply(new te().setFromAxisAngle(Ze,-d)),D=new te().setFromAxisAngle(Ze,-u),N=new te().setFromAxisAngle(Ze,-f),O=this.data.restPositions,B=this.data.restNormals,V=this.data.region,G=O.length/3,X=(j,H,K,ot,vt,dt)=>{j.x-=K,j.y-=ot,j.z-=vt,j.applyQuaternion(dt),j.x+=K,j.y+=ot,j.z+=vt,H.applyQuaternion(dt)};for(let j=0;j<G;j++){const H=j*3;Oe.set(O[H],O[H+1],O[H+2]),pn.set(B[H],B[H+1],B[H+2]);const K=V[j];if(K===0){if(Math.abs(t)>1e-5&&Oe.y>_){const ot=Le(_,1.32,Oe.y);Pi.copy(Lo).slerp(w,ot),X(Oe,pn,0,_,0,Pi)}}else if(K===1)Math.abs(t)>1e-5&&X(Oe,pn,0,_,0,w);else if(K===2||K===3){if(K===3&&Math.abs(o)>1e-5&&X(Oe,pn,m-.006,p,-.004,P),Math.abs(e)>1e-5||Math.abs(s)>1e-5){const ot=K===3?1:Le(g,g-.1,Oe.y);Pi.copy(Lo).slerp(T,ot),X(Oe,pn,m,g,-.006,Pi)}}else if(K===4||K===5){if(K===5&&Math.abs(a)>1e-5&&X(Oe,pn,-m+.006,p,-.004,L),Math.abs(n)>1e-5||Math.abs(r)>1e-5){const ot=K===5?1:Le(g,g-.1,Oe.y);Pi.copy(Lo).slerp(A,ot),X(Oe,pn,-m,g,-.006,Pi)}}else if(K===6||K===7){if(K===7&&Math.abs(u)>1e-5&&X(Oe,pn,y+x,S,M,D),Math.abs(l)>1e-5||Math.abs(c)>1e-5){const ot=K===7?1:Le(v,v-.06,Oe.y);Pi.copy(Lo).slerp(C,ot),X(Oe,pn,y,v,M,Pi)}Math.abs(t)>1e-5&&X(Oe,pn,0,_,0,w)}else if(K===8||K===9){if(K===9&&Math.abs(f)>1e-5&&X(Oe,pn,-y-x,S,M,N),Math.abs(h)>1e-5||Math.abs(d)>1e-5){const ot=K===9?1:Le(v,v-.06,Oe.y);Pi.copy(Lo).slerp(R,ot),X(Oe,pn,-y,v,M,Pi)}Math.abs(t)>1e-5&&X(Oe,pn,0,_,0,w)}pn.normalize(),this.posedPositions[H]=Oe.x,this.posedPositions[H+1]=Oe.y,this.posedPositions[H+2]=Oe.z,this.posedNormals[H]=pn.x,this.posedNormals[H+1]=pn.y,this.posedNormals[H+2]=pn.z}this.mesh.positions.set(this.posedPositions),this.mesh.normals.set(this.posedNormals),this.computePartMatrices()}computePartMatrices(){const t=le(this.pose.spine??0,-.35,.85),e=le(this.pose.hipL??0,-1.6,.5),n=le(this.pose.hipR??0,-1.6,.5),s=le(this.pose.hipL_abd??0,-.35,.75),r=le(this.pose.hipR_abd??0,-.35,.75),o=le(this.pose.kneeL??0,0,2.3),a=le(this.pose.kneeR??0,0,2.3),l=le(this.pose.shoulderL??0,-.45,2.4),c=le(this.pose.shoulderL_fwd??0,-.9,2.4),u=le(this.pose.elbowL??0,0,2.4),h=le(this.pose.shoulderR??0,-.45,2.4),d=le(this.pose.shoulderR_fwd??0,-.9,2.4),f=le(this.pose.elbowR??0,0,2.4),m=.094*(.65+.35*this.params.hips),_=.92,g=.168,p=1.355,y=-.012,v=new te().setFromAxisAngle(Ze,Math.PI),M=new F(1,1,1),b=new te().setFromAxisAngle(Ze,t);this.parts[0].matrix.compose(new F(0,.86,0),b,M);const E=new te().setFromAxisAngle(Ci,.21).multiply(v),x=new te().setFromAxisAngle(Ci,l).multiply(new te().setFromAxisAngle(Ze,-c)),S=b.clone().multiply(x).multiply(E),w=new F(g,p-_,y).applyQuaternion(b);w.y+=_,this.parts[1].matrix.compose(w,S,M);const T=new F(0,.26,0).applyQuaternion(S).add(w),A=S.clone().multiply(new te().setFromAxisAngle(Ze,u));this.parts[2].matrix.compose(T,A,M);const P=new te().setFromAxisAngle(Ci,-.21).multiply(v),L=new te().setFromAxisAngle(Ci,-h).multiply(new te().setFromAxisAngle(Ze,-d)),C=b.clone().multiply(L).multiply(P),R=new F(-g,p-_,y).applyQuaternion(b);R.y+=_,this.parts[3].matrix.compose(R,C,M);const D=new F(0,.26,0).applyQuaternion(C).add(R),N=C.clone().multiply(new te().setFromAxisAngle(Ze,f));this.parts[4].matrix.compose(D,N,M);const O=new te().setFromAxisAngle(Ze,e).multiply(new te().setFromAxisAngle(Ci,s)).multiply(v),B=new F(m,.875,-.006);this.parts[5].matrix.compose(B,O,M);const V=new F(0,.42,0).applyQuaternion(O).add(B),G=O.clone().multiply(new te().setFromAxisAngle(Ze,-o));this.parts[6].matrix.compose(V,G,M);const X=new te().setFromAxisAngle(Ze,n).multiply(new te().setFromAxisAngle(Ci,-r)).multiply(v),j=new F(-m,.875,-.006);this.parts[7].matrix.compose(j,X,M);const H=new F(0,.42,0).applyQuaternion(X).add(j),K=X.clone().multiply(new te().setFromAxisAngle(Ze,-a));this.parts[8].matrix.compose(H,K,M)}}function Xn(i,t,e){return i<t?t:i>e?e:i}function n1(i,t,e){const n=Xn((e-i)/(t-i),0,1);return n*n*(3-2*n)}function i1(i){const t=i.geometry,e=t.getAttribute("position"),n=t.getAttribute("normal"),s=t.getIndex(),r=t.getAttribute("skinIndex"),o=t.getAttribute("skinWeight"),a=e.count,l=e.array,c=n.array,u=r.array,h=o.array,d=s?s.array:Array.from({length:a},(at,pt)=>pt),f=new Map,m=new Uint32Array(a),_=[],g=[],p=[],y=[];for(let at=0;at<a;at++){const pt=at*3,xt=l[pt],Mt=l[pt+1],$=l[pt+2],mt=`${Math.round(xt*1e5)}_${Math.round(Mt*1e5)}_${Math.round($*1e5)}`;let _t=f.get(mt);if(_t===void 0){_t=_.length/3,f.set(mt,_t),_.push(xt,Mt,$),g.push(c[pt],c[pt+1],c[pt+2]);const z=at*4;p.push(u[z],u[z+1],u[z+2],u[z+3]),y.push(h[z],h[z+1],h[z+2],h[z+3])}else{const z=_t*3;g[z]+=c[pt],g[z+1]+=c[pt+1],g[z+2]+=c[pt+2]}m[at]=_t}const v=_.length/3;for(let at=0;at<v;at++){const pt=at*3,xt=Math.hypot(g[pt],g[pt+1],g[pt+2])||1;g[pt]/=xt,g[pt+1]/=xt,g[pt+2]/=xt}const M=Math.floor(d.length/3),b=[..._],E=[...g],x=[...p],S=[...y],w=new Map,T=[],A=.55,P=(at,pt,xt,Mt)=>{const $=[],mt=(Et,zt)=>{if(zt<=1e-6)return;const ft=$.find(Qt=>Qt.bone===Et);ft?ft.w+=zt:$.push({bone:Et,w:zt})};for(let Et=0;Et<4;Et++)mt(x[at*4+Et],S[at*4+Et]*.5),mt(x[pt*4+Et],S[pt*4+Et]*.5);$.sort((Et,zt)=>zt.w-Et.w);const _t=$.slice(0,4);let z=0;for(const Et of _t)z+=Et.w;const Nt=z>1e-6?1/z:1;for(let Et=0;Et<4;Et++)xt.push(_t[Et]?.bone??0),Mt.push(_t[Et]?_t[Et].w*Nt:0)},L=(at,pt)=>{const xt=at<pt?at:pt,Mt=at<pt?pt:at,$=`${xt}_${Mt}`,mt=w.get($);if(mt!==void 0)return mt;const _t=xt*3,z=Mt*3,Nt=b[_t],Et=b[_t+1],zt=b[_t+2],ft=b[z],Qt=b[z+1],Tt=b[z+2],Lt=E[_t],k=E[_t+1],I=E[_t+2],Y=E[z],ht=E[z+1],lt=E[z+2],bt=.5*(Nt+ft),wt=.5*(Et+Qt),et=.5*(zt+Tt),nt=(bt-Nt)*Lt+(wt-Et)*k+(et-zt)*I,St=(bt-ft)*Y+(wt-Qt)*ht+(et-Tt)*lt,W=bt-nt*Lt,ct=wt-nt*k,st=et-nt*I,Rt=bt-St*Y,yt=wt-St*ht,gt=et-St*lt,qt=.5*(W+Rt),ie=.5*(ct+yt),At=.5*(st+gt),Jt=bt+A*(qt-bt),se=wt+A*(ie-wt),Ct=et+A*(At-et);let pe=Lt+Y,Ce=k+ht,Pn=I+lt;const $i=Math.hypot(pe,Ce,Pn)||1;pe/=$i,Ce/=$i,Pn/=$i;const Yi=b.length/3;return b.push(Jt,se,Ct),E.push(pe,Ce,Pn),P(xt,Mt,x,S),w.set($,Yi),Yi};for(let at=0;at<M;at++){const pt=m[d[at*3]],xt=m[d[at*3+1]],Mt=m[d[at*3+2]];if(pt===xt||xt===Mt||Mt===pt)continue;const $=L(pt,xt),mt=L(xt,Mt),_t=L(Mt,pt);T.push(pt,$,_t),T.push($,xt,mt),T.push(_t,mt,Mt),T.push($,mt,_t)}const C=b.length/3,R=new Float32Array(b),D=new Float32Array(E),N=new Uint32Array(T),O=new Uint16Array(x),B=new Float32Array(S),V=new Set,G=Array.from({length:C},()=>[]),X=(at,pt)=>{const xt=at<pt?at:pt,Mt=at<pt?pt:at,$=xt*C+Mt;V.has($)||(V.add($),G[xt].push(Mt),G[Mt].push(xt))};for(let at=0;at<N.length;at+=3)X(N[at],N[at+1]),X(N[at+1],N[at+2]),X(N[at+2],N[at]);const j=new Uint32Array(V.size*2),H=new Float32Array(V.size);let K=0;for(const at of V){const pt=Math.floor(at/C),xt=at-pt*C;j[K*2]=pt,j[K*2+1]=xt,H[K]=Math.hypot(R[xt*3]-R[pt*3],R[xt*3+1]-R[pt*3+1],R[xt*3+2]-R[pt*3+2]),K++}const ot=new Uint32Array(C+1);let vt=0;for(let at=0;at<C;at++)ot[at]=vt,vt+=G[at].length;ot[C]=vt;const dt=new Uint32Array(vt);for(let at=0;at<C;at++){const pt=ot[at],xt=G[at];for(let Mt=0;Mt<xt.length;Mt++)dt[pt+Mt]=xt[Mt]}const ut=new Float32Array(C),Dt=new Float32Array(C),Pt=new Uint8Array(C),Gt=new Float32Array(C),Yt=i.skeleton.bones;for(let at=0;at<C;at++){const pt=at*3,xt=at*4,Mt=R[pt],$=R[pt+1],mt=D[pt],_t=D[pt+2];let z=-1,Nt="";for(let Tt=0;Tt<4;Tt++){const Lt=B[xt+Tt];Lt>z&&(z=Lt,Nt=Yt[O[xt+Tt]]?.name??"")}const Et=_t>.35&&Math.abs(Mt)<.032&&$>.92&&$<1.45,zt=_t<-.55&&Math.abs(Mt)<.022&&$>1.1&&$<1.38;let ft=.004,Qt=0;if(Nt.includes("Bust")){const Tt=Xn(-_t,0,1);ft=.016+.018*Tt,Qt=.72+.28*Tt}else if(Nt.includes("Neck")||Nt.includes("Head")||Nt.includes("Hand")||Nt.includes("Foot")||Nt.includes("Toes")||Nt.includes("Shoulder"))ft=.002,Qt=0;else if(Nt.includes("UpperChest")||Nt.includes("Chest")){const Tt=Xn(-_t,0,1)*n1(.02,.09,Math.abs(Mt));ft=.007+.024*Tt,Qt=.25+.72*Tt}else if(Nt.includes("Spine")){const Tt=Xn(-_t,0,1),Lt=Math.abs(mt);ft=.008+.015*Tt+.012*Lt,Qt=.35+.5*Tt+.35*Lt}else if(Nt.includes("Hips")){const Tt=Xn(_t,0,1),Lt=Xn(-_t,0,1);ft=.009+.024*Tt+.014*Lt,Qt=.38+.58*Tt+.36*Lt}else if(Nt.includes("UpperLeg")){const Tt=Xn(_t,0,1),Lt=Xn(-Math.sign(Mt)*mt,0,1);ft=.009+.015*Tt+.012*Lt,Qt=.38+.45*Tt+.36*Lt}else if(Nt.includes("LowerLeg")){const Tt=Xn(_t,0,1),Lt=Xn(-_t,0,1);ft=.004+.011*Tt*(1-.65*Lt),Qt=.14+.45*Tt*(1-.7*Lt)}else if(Nt.includes("UpperArm")){const Tt=Xn(_t,0,1);ft=.006+.009*Tt,Qt=.24+.34*Tt}else Nt.includes("LowerArm")&&(ft=.004,Qt=.14);Et?(ft=Math.min(ft,.003),Qt*=.15):zt&&(ft=Math.min(ft,.0045),Qt*=.25),ut[at]=Xn(ft,.002,.036),Dt[at]=Xn(Qt,0,1),Pt[at]=0}const Ot={restPositions:R,restNormals:D,indices:N,thickness:ut,softness:Dt,region:Pt,axialT:Gt,edges:j,edgeRestLengths:H,neighborOffsets:ot,neighbors:dt},Kt=new Vt;return{data:Ot,skinToWorld:(at,pt)=>{i.updateWorldMatrix(!0,!1),i.skeleton.update();const xt=i.skeleton.boneMatrices;if(!xt)return;const Mt=i.bindMatrix.elements;Kt.multiplyMatrices(i.matrixWorld,i.bindMatrixInverse);const $=Kt.elements,mt=i.bindMode===Bl;for(let _t=0;_t<C;_t++){const z=_t*3,Nt=_t*4,Et=R[z],zt=R[z+1],ft=R[z+2],Qt=Mt[0]*Et+Mt[4]*zt+Mt[8]*ft+Mt[12],Tt=Mt[1]*Et+Mt[5]*zt+Mt[9]*ft+Mt[13],Lt=Mt[2]*Et+Mt[6]*zt+Mt[10]*ft+Mt[14],k=D[z],I=D[z+1],Y=D[z+2],ht=Mt[0]*k+Mt[4]*I+Mt[8]*Y,lt=Mt[1]*k+Mt[5]*I+Mt[9]*Y,bt=Mt[2]*k+Mt[6]*I+Mt[10]*Y;let wt=0,et=0,nt=0,St=0,W=0,ct=0;for(let Rt=0;Rt<4;Rt++){const yt=B[Nt+Rt];if(yt===0)continue;const gt=O[Nt+Rt]*16;wt+=yt*(xt[gt]*Qt+xt[gt+4]*Tt+xt[gt+8]*Lt+xt[gt+12]),et+=yt*(xt[gt+1]*Qt+xt[gt+5]*Tt+xt[gt+9]*Lt+xt[gt+13]),nt+=yt*(xt[gt+2]*Qt+xt[gt+6]*Tt+xt[gt+10]*Lt+xt[gt+14]),St+=yt*(xt[gt]*ht+xt[gt+4]*lt+xt[gt+8]*bt),W+=yt*(xt[gt+1]*ht+xt[gt+5]*lt+xt[gt+9]*bt),ct+=yt*(xt[gt+2]*ht+xt[gt+6]*lt+xt[gt+10]*bt)}if(mt)at[z]=wt,at[z+1]=et,at[z+2]=nt;else{at[z]=$[0]*wt+$[4]*et+$[8]*nt+$[12],at[z+1]=$[1]*wt+$[5]*et+$[9]*nt+$[13],at[z+2]=$[2]*wt+$[6]*et+$[10]*nt+$[14];const Rt=$[0]*St+$[4]*W+$[8]*ct,yt=$[1]*St+$[5]*W+$[9]*ct,gt=$[2]*St+$[6]*W+$[10]*ct;St=Rt,W=yt,ct=gt}const st=Math.hypot(St,W,ct)||1;pt[z]=St/st,pt[z+1]=W/st,pt[z+2]=ct/st}},baseVertCount:v,baseTriCount:M}}function De(i,t){return i.radiusA+(i.radiusB-i.radiusA)*t}function rd(i,t){return i<t?`${i}|${t}`:`${t}|${i}`}const s1=new Set(["head|torso","torso|upperArmL","torso|upperArmR","torso|thighL","torso|thighR","forearmL|upperArmL","forearmR|upperArmR","shinL|thighL","shinR|thighR"].map(i=>{const[t,e]=i.split("|");return rd(t,e)})),r1=new Set(["forearmL|forearmR","thighL|thighR","shinL|shinR","forearmL|thighL","forearmL|thighR","forearmR|thighL","forearmR|thighR","forearmL|shinL","forearmL|shinR","forearmR|shinL","forearmR|shinR","shinL|thighR","shinR|thighL","forearmL|upperArmR","forearmR|upperArmL"].map(i=>{const[t,e]=i.split("|");return rd(t,e)}));function dg(i,t){const e=rd(i,t);return s1.has(e)?"ignore":r1.has(e)?"touch":"collide"}const o1=new F,a1=new F,l1=new F;function ra(i,t,e){t.setFromMatrixPosition(i.matrix),e.set(0,i.length,0).applyMatrix4(i.matrix)}function fg(i,t,e,n,s,r,o){const a=o1.subVectors(t,i),l=a1.subVectors(n,e),c=l1.subVectors(i,e),u=a.dot(a),h=l.dot(l),d=l.dot(c),f=1e-9;let m,_;if(u<=f&&h<=f)m=0,_=0;else if(u<=f)m=0,_=Fe.clamp(d/h,0,1);else{const g=a.dot(c);if(h<=f)_=0,m=Fe.clamp(-g/u,0,1);else{const p=a.dot(l),y=u*h-p*p;m=y>f?Fe.clamp((p*d-g*h)/y,0,1):0,_=(p*m+d)/h,_<0?(_=0,m=Fe.clamp(-g/u,0,1)):_>1&&(_=1,m=Fe.clamp((p-g)/u,0,1))}}return s.copy(i).addScaledVector(a,m),r.copy(e).addScaledVector(l,_),o[0]=m,o[1]=_,s.distanceToSquared(r)}function pg(i,t={}){const e=t.radiusScale??.92,n=t.touchAllowance??.02,s=t.collideAllowance??.006,r=[],o=new F,a=new F,l=new F,c=new F,u=new F,h=new F,d=[0,0];for(let f=0;f<i.length;f++)for(let m=f+1;m<i.length;m++){const _=i[f],g=i[m],p=dg(_.name,g.name);if(p==="ignore")continue;ra(_,o,a),ra(g,l,c);const y=Math.sqrt(fg(o,a,l,c,u,h,d)),v=De(_,d[0])*e,M=De(g,d[1])*e,b=v+M-y,E=p==="touch"?n:s;b>E&&r.push({a:_.name,b:g.name,mode:p,depth:b-E,rawDepth:b,pointA:u.clone(),pointB:h.clone()})}return r.sort((f,m)=>m.depth-f.depth),r}class c1{mesh;body;geometry=new ze;affected;accumNorm;constructor(t,e){this.body=t;const n=t.positions.length/3;this.affected=new Uint8Array(n),this.accumNorm=new Float32Array(t.positions.length),this.geometry.setAttribute("position",new he(t.positions,3).setUsage(ci)),this.geometry.setAttribute("normal",new he(t.normals,3).setUsage(ci)),this.geometry.setIndex(new he(t.indices,1)),this.mesh=new Ue(this.geometry,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}applyIndentation(t){let e=1/0,n=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0,l=0,c=0;for(const _ of t){const g=_.contactDepths(),p=_.positions(),y=_.radius*3.4;for(let v=0;v<g.length;v++){if(g[v]<=1e-5)continue;const M=p[v*3],b=p[v*3+1],E=p[v*3+2];M<e&&(e=M),b<n&&(n=b),E<s&&(s=E),M>r&&(r=M),b>o&&(o=b),E>a&&(a=E),y>l&&(l=y),c++}}if(c===0)return;e-=l,n-=l,s-=l,r+=l,o+=l,a+=l;const u=this.body.positions,h=this.body.normals,d=u.length/3;this.affected.fill(0);let f=!1;for(let _=0;_<d;_++){const g=_*3,p=u[g],y=u[g+1],v=u[g+2];if(p<e||p>r||y<n||y>o||v<s||v>a)continue;let M=0,b=0;for(const x of t){const S=x.contactDepths(),w=x.positions(),T=x.radius*1.75,A=x.radius*3.4,P=T*T,L=A*A;for(let C=0;C<S.length;C++){const R=S[C];if(R<=1e-5)continue;const D=C*3,N=p-w[D],O=y-w[D+1],B=v-w[D+2],V=N*N+O*O+B*B;if(!(V>=L))if(V<P){const G=1-V/P,X=R*G*G;X>M&&(M=X)}else{const G=(Math.sqrt(V)-T)/(A-T),X=Math.sin(G*Math.PI),j=R*.22*X*X;j>b&&(b=j)}}}const E=M>0?-M+b*.35:b;Math.abs(E)>1e-6&&(u[g]=p+h[g]*E,u[g+1]=y+h[g+1]*E,u[g+2]=v+h[g+2]*E,this.affected[_]=1,f=!0)}if(!f)return;const m=this.body.indices;this.accumNorm.fill(0);for(let _=0;_<m.length;_+=3){const g=m[_],p=m[_+1],y=m[_+2];if(!this.affected[g]&&!this.affected[p]&&!this.affected[y])continue;const v=g*3,M=p*3,b=y*3,E=u[M]-u[v],x=u[M+1]-u[v+1],S=u[M+2]-u[v+2],w=u[b]-u[v],T=u[b+1]-u[v+1],A=u[b+2]-u[v+2],P=x*A-S*T,L=S*w-E*A,C=E*T-x*w;this.affected[g]&&(this.accumNorm[v]+=P,this.accumNorm[v+1]+=L,this.accumNorm[v+2]+=C),this.affected[p]&&(this.accumNorm[M]+=P,this.accumNorm[M+1]+=L,this.accumNorm[M+2]+=C),this.affected[y]&&(this.accumNorm[b]+=P,this.accumNorm[b+1]+=L,this.accumNorm[b+2]+=C)}for(let _=0;_<d;_++){if(!this.affected[_])continue;const g=_*3,p=this.accumNorm[g],y=this.accumNorm[g+1],v=this.accumNorm[g+2],M=Math.hypot(p,y,v);M>1e-8&&(h[g]=p/M,h[g+1]=y/M,h[g+2]=v/M)}}update(){this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0}}class h1{mesh;cloth;geometry=new ze;constructor(t,e){this.cloth=t,this.geometry.setAttribute("position",new he(t.pos,3).setUsage(ci)),this.geometry.setAttribute("normal",new he(t.norm,3).setUsage(ci)),this.geometry.setAttribute("uv",new he(t.uvs,2)),this.geometry.setAttribute("aStrain",new he(t.strain,1).setUsage(ci)),this.geometry.setIndex(new he(t.indices,1)),this.mesh=new Ue(this.geometry,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}update(){this.cloth.recomputeNormals(),this.cloth.computeStrain(),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.geometry.attributes.aStrain.needsUpdate=!0}dispose(){this.geometry.dispose()}}function u1(){const i=new YS({antialias:!0,powerPreference:"high-performance",stencil:!1,depth:!0});return i.setPixelRatio(Math.min(window.devicePixelRatio,2)),i.setSize(window.innerWidth,window.innerHeight),i.shadowMap.enabled=!0,i.shadowMap.type=lm,i.toneMapping=Tu,i}async function d1(i){const t=i.getContext(),e=typeof WebGL2RenderingContext<"u"&&t instanceof WebGL2RenderingContext;let n="WebGL";const s=t.getExtension("WEBGL_debug_renderer_info");if(s){const l=t.getParameter(s.UNMASKED_RENDERER_WEBGL);typeof l=="string"&&l.length>0&&(n=l)}let r=!1,o="unavailable";const a=navigator;if(a.gpu)try{let l=null;for(const c of[{powerPreference:"high-performance"},void 0,{powerPreference:"low-power"}])if(l=await a.gpu.requestAdapter(c),l)break;if(l){r=!0;const c=l.info;o=c?.description||c?.device||c?.vendor||"WebGPU High-Performance Adapter"}}catch{r=!1}return{webglRenderer:n,webgl2:e,webgpuAvailable:r,webgpuAdapter:o}}const f1=7200,p1=2e3;class m1{recording=!1;startedAtMs=0;meta={};samples=[];events=[];truncated=!1;start(t){this.recording=!0,this.startedAtMs=performance.now(),this.meta={...t,startedAt:new Date().toISOString()},this.samples=[],this.events=[],this.truncated=!1,this.event("record-start")}now(){return Math.round((performance.now()-this.startedAtMs)/10)/100}sample(t){if(this.recording){if(this.samples.length>=f1){this.truncated=!0;return}this.samples.push({t:this.now(),...t})}}event(t,e){if(this.recording){if(this.events.length>=p1){this.truncated=!0;return}this.events.push({t:this.now(),kind:t,...e?{data:e}:{}})}}mark(){this.event("mark")}stopAndDownload(){this.event("record-stop"),this.recording=!1;const t=this.samples.map(c=>c.fps).filter(c=>typeof c=="number").sort((c,u)=>c-u),e={durationSec:this.now(),sampleCount:this.samples.length,eventCount:this.events.length,truncated:this.truncated};t.length>0&&(e.fpsMin=t[0],e.fpsP5=t[Math.floor(t.length*.05)],e.fpsMedian=t[Math.floor(t.length/2)]);const n={format:"silkcord-diag/1",meta:this.meta,summary:e,events:this.events,samples:this.samples},r=`silkcord-diag-${new Date().toISOString().replace(/[-:]/g,"").replace("T","-").slice(0,15)}.json`,o=new Blob([JSON.stringify(n,null,1)],{type:"application/json"}),a=URL.createObjectURL(o),l=document.createElement("a");return l.href=a,l.download=r,l.click(),setTimeout(()=>URL.revokeObjectURL(a),5e3),r}}const Io=8;class mg{mesh;particleCount;radius;geometry=new ze;positions;normals;colors;tangent=new F;normal=new F;binormal=new F;previousTangent=new F;rotation=new te;constructor(t,e,n){this.particleCount=t,this.radius=e;const s=Io+1;this.positions=new Float32Array(t*s*3),this.normals=new Float32Array(t*s*3),this.colors=new Float32Array(t*s*3).fill(1);const r=new Float32Array(t*s*2),o=[];for(let a=0;a<t;a++)for(let l=0;l<s;l++)r[(a*s+l)*2]=l/Io,r[(a*s+l)*2+1]=a;for(let a=0;a+1<t;a++)for(let l=0;l<Io;l++){const c=a*s+l,u=c+1,h=c+s,d=h+1;o.push(c,u,h,u,d,h)}this.geometry.setAttribute("position",new he(this.positions,3).setUsage(ci)),this.geometry.setAttribute("normal",new he(this.normals,3).setUsage(ci)),this.geometry.setAttribute("color",new he(this.colors,3).setUsage(ci)),this.geometry.setAttribute("uv",new he(r,2)),this.geometry.setIndex(o),this.mesh=new Ue(this.geometry,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0}update(t,e,n=.08){const s=Io+1,r=this.particleCount;for(let o=0;o<r;o++){const a=Math.max(o-1,0)*3,l=Math.min(o+1,r-1)*3;if(this.tangent.set(t[l]-t[a],t[l+1]-t[a+1],t[l+2]-t[a+2]),this.tangent.lengthSq()<1e-10){const _=o>0?(o-1)*3:o*3,g=o+1<r?(o+1)*3:o*3;this.tangent.set(t[g]-t[_],t[g+1]-t[_+1],t[g+2]-t[_+2])}this.tangent.lengthSq()<1e-10?this.tangent.copy(o>0?this.previousTangent:this.tangent.set(0,1,0)):this.tangent.normalize(),o===0?(this.normal.set(1,0,0),Math.abs(this.tangent.x)>.9&&this.normal.set(0,1,0),this.normal.addScaledVector(this.tangent,-this.normal.dot(this.tangent)).normalize()):(this.rotation.setFromUnitVectors(this.previousTangent,this.tangent),this.normal.applyQuaternion(this.rotation),this.normal.addScaledVector(this.tangent,-this.normal.dot(this.tangent)),this.normal.lengthSq()<1e-10&&(this.normal.set(1,0,0),Math.abs(this.tangent.x)>.9&&this.normal.set(0,1,0),this.normal.addScaledVector(this.tangent,-this.normal.dot(this.tangent))),this.normal.normalize()),this.previousTangent.copy(this.tangent),this.binormal.crossVectors(this.tangent,this.normal);const c=t[o*3],u=t[o*3+1],h=t[o*3+2];let d=1,f=1,m=1;if(e){const _=o>0?e[o-1]:e[0]??0,g=o<e.length?e[o]:e[e.length-1]??0,p=Math.min(1,Math.max(0,.5*(_+g)/n));if(p<.5){const y=p*2;d=.2*(1-y)+.3*y,f=.5*(1-y)+.95*y,m=1*(1-y)+.25*y}else{const y=(p-.5)*2;d=.3*(1-y)+1*y,f=.95*(1-y)+.2*y,m=.25*(1-y)+.1*y}}for(let _=0;_<s;_++){const g=_/Io*Math.PI*2,p=Math.cos(g),y=Math.sin(g),v=p*this.normal.x+y*this.binormal.x,M=p*this.normal.y+y*this.binormal.y,b=p*this.normal.z+y*this.binormal.z,E=(o*s+_)*3;this.normals[E]=v,this.normals[E+1]=M,this.normals[E+2]=b,this.positions[E]=c+v*this.radius,this.positions[E+1]=u+M*this.radius,this.positions[E+2]=h+b*this.radius,this.colors[E]=d,this.colors[E+1]=f,this.colors[E+2]=m}}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0}dispose(){this.geometry.dispose()}}const g1={clay:0,softness:1,crease:2};class gg{mesh;sim;data;geometry=new ze;tissueAttr;vertCount;modeUniform={value:0};constructor(t,e){this.sim=t,this.data=e,this.vertCount=t.renderMesh.positions.length/3,this.tissueAttr=new Float32Array(this.vertCount*4),this.geometry.setAttribute("position",new he(t.renderMesh.positions,3).setUsage(ci)),this.geometry.setAttribute("normal",new he(t.renderMesh.normals,3).setUsage(ci)),this.geometry.setAttribute("aTissue",new he(this.tissueAttr,4).setUsage(ci)),this.geometry.setIndex(new he(t.renderMesh.indices,1));const n=new Gi({color:16777215,roughness:.52,metalness:.02}),s=this.modeUniform;n.onBeforeCompile=r=>{r.uniforms.uTissueMode=s,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
}`)},n.customProgramCacheKey=()=>"silkcord-soft-tissue-gpu-v1",this.mesh=new Ue(this.geometry,n),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.packAttributes()}setMode(t){this.modeUniform.value=g1[t]}update(){this.packAttributes(),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.normal.needsUpdate=!0,this.geometry.attributes.aTissue.needsUpdate=!0}packAttributes(){const t=this.tissueAttr,e=this.sim.compression,n=this.sim.bulge,s=this.sim.creep,r=this.data.softness,o=this.vertCount;for(let a=0;a<o;a++){const l=a*4;t[l]=e[a],t[l+1]=n[a],t[l+2]=s[a],t[l+3]=r[a]}}dispose(){this.geometry.dispose(),this.mesh.material.dispose()}}function _1(i){const t=Fe.clamp(i,5,200);return{stretchCompliance:32e-6*Math.pow(20/t,.55),bendCompliance:.03,friction:.55,thickness:7e-4+t*11e-6,restScale:.99-t*18e-5}}const lh=.01,As={thickness:.0025,stretchCompliance:1e-5,bendCompliance:.02,friction:.65,substeps:8,iterations:3,damping:.9,gravity:-9.81};class x1{vertexCount;thickness;pos;prevPos;vel;invMass;norm;indices;uvs;strain;strainCount;calmVel;clearance;anchorRelease;foldWeight;hasFoldWeights;foldRelease;facetWeight;triFacet=new Int32Array(0);foldPair;foldParts=[];foldActivation;rsHit={distance:0,nx:0,ny:1,nz:0};collider;options;edgeA;edgeB;edgeRest;lambdaStretch;triRestMax;bendA;bendB;bendRest;lambdaBend;anchorPart;anchorLocal;anchorTarget;anchorParts=[];bindCompliance;bindDeadzone;calmLocal;calmBlend;calmSpeed;bindEnabled;calmReady=!1;stepCount=0;prevPartMatrices=new Float32Array(0);kinematicCarry;carryDelta=new Vt;carryInv=new Vt;cActive;cPx;cPy;cPz;cNx;cNy;cNz;cVx;cVy;cVz;hit={distance:0,nx:0,ny:0,nz:0,vx:0,vy:0,vz:0};constructor(t,e,n){this.collider=t;const s=n.preset==="stockings"?_1(n.denier??80):null;this.thickness=n.thickness??s?.thickness??As.thickness,this.options={thickness:this.thickness,stretchCompliance:n.stretchCompliance??s?.stretchCompliance??As.stretchCompliance,bendCompliance:n.bendCompliance??s?.bendCompliance??As.bendCompliance,friction:n.friction??s?.friction??As.friction,substeps:n.substeps??As.substeps,iterations:n.iterations??As.iterations,damping:n.damping??As.damping,gravity:n.gravity??As.gravity};const r=[];if(n.preset==="stockings")for(const M of["L","R"]){const b=e.find(A=>A.name===`thigh${M}`),E=e.find(A=>A.name===`shin${M}`);if(!b||!E)throw new Error("Stockings require thigh/shin BodyParts");const x=28,S=16,w=[0,.045,.09,.135,.18,.226,.281,.368,.5,.632,.719,.774,.82,.865,.91,.955,1],T=A=>{const P=Math.min(Math.max(A,0),1)*S,L=Math.min(Math.floor(P),S-1),C=P-L;return w[L]*(1-C)+w[L+1]*C};r.push({cols:x,rows:S,point:(A,P,L)=>{const C=T(A/S),R=C<.5?b:E,D=C<.5?.16+C/.5*.8:.02+(C-.5)/.5*.9,N=P/x*Math.PI*2,O=De(R,D);L.set(O*Math.cos(N),D*R.length,O*Math.sin(N)).applyMatrix4(R.matrix)},restScale:()=>s.restScale,partAt:A=>T(A/S)<.5?b:E,conform:!0,allowanceAt:A=>.0012*Math.exp(-(((A-7.5)/1.3)**2)),foldWeightAt:A=>Math.exp(-(((A-9)/2.2)**2)),foldReleaseAt:A=>Math.exp(-(((A-8.5)/1.2)**2)),facetWeightAt:A=>A<8.5?0:Math.exp(-(((A-12)/3.5)**2)),foldParts:[b,E]})}else{const M=e.find(T=>T.name==="torso");if(!M)throw new Error("Cloth requires torso BodyPart");const b=n.preset==="corset_band",E=b?36:40,x=b?9:11,S=b?.12:-.58,w=b?.62:.08;r.push({cols:E,rows:x,point:(T,A,P)=>{const L=T/x,C=S+(w-S)*L,R=De(M,Fe.clamp(C,0,1)),D=b?R*1.26:R*(1.35+(1-L)*.45),N=b?R*.94:R*(1+(1-L)*.45);P.set(D*Math.cos(A/E*Math.PI*2),C*M.length,N*Math.sin(A/E*Math.PI*2)).applyMatrix4(M.matrix)},restScale:T=>!b&&T>=x-1?.94:.985,partAt:()=>M})}const o=r.reduce((M,b)=>M+b.cols*(b.rows+1),0);this.vertexCount=o,this.anchorPart=new Int32Array(o).fill(-1),this.anchorLocal=new Float32Array(o*3),this.anchorTarget=new Float32Array(o*3),this.calmLocal=new Float32Array(o*3),this.calmBlend=n.calmBlend??.06,this.calmSpeed=n.calmSpeed??.02,this.bindCompliance=n.bindCompliance??5e-6,this.bindDeadzone=n.bindDeadzone??.004;const a=n.bindAnchors??n.preset==="stockings";this.bindEnabled=a,this.kinematicCarry=n.kinematicCarry??!0,this.pos=new Float32Array(o*3),this.prevPos=new Float32Array(o*3),this.vel=new Float32Array(o*3),this.invMass=new Float32Array(o).fill(1/.005),this.norm=new Float32Array(o*3),this.uvs=new Float32Array(o*2),this.strain=new Float32Array(o),this.strainCount=new Int32Array(o),this.calmVel=new Float32Array(o*3),this.clearance=new Float32Array(o),this.anchorRelease=new Uint8Array(o),this.foldWeight=new Float32Array(o),this.foldRelease=new Float32Array(o),this.facetWeight=new Float32Array(o),this.hasFoldWeights=r.some(M=>M.foldWeightAt!==void 0),this.foldPair=new Int8Array(o).fill(-1);for(const M of r)M.foldParts&&this.foldParts.push(M.foldParts);this.foldActivation=new Float32Array(this.foldParts.length),this.cActive=new Uint8Array(o),this.cPx=new Float32Array(o),this.cPy=new Float32Array(o),this.cPz=new Float32Array(o),this.cNx=new Float32Array(o),this.cNy=new Float32Array(o),this.cNz=new Float32Array(o),this.cVx=new Float32Array(o),this.cVy=new Float32Array(o),this.cVz=new Float32Array(o),this.collider.beginStep();const l=new F,c=this.thickness+.002,u=.0025;{let M=0;const b=new Vt,E=new F,x=new F,S=new F,w=new F;for(const T of r)for(let A=0;A<=T.rows;A++)for(let P=0;P<T.cols;P++){T.point(A,P,l);let L=0,C=!1,R=0,D=0,N=T.conform?u:0;if(this.collider.query(l.x,l.y,l.z,this.thickness,.06,this.hit))if(R=this.hit.nx,D=this.hit.nz,T.conform){const B=T.partAt(A),V=B.name.startsWith("shin")&&(A>=10?this.hit.nz<.2:this.hit.nz<-.2);E.copy(l).applyMatrix4(b.copy(B.matrix).invert()),x.set(0,E.y,0).applyMatrix4(B.matrix),S.subVectors(l,x);const G=S.length();let X=!1;if(V&&G>1e-6){S.divideScalar(G);const H=dt=>(w.copy(x).addScaledVector(S,dt),this.collider.query(w.x,w.y,w.z,0,.08,this.hit)?this.hit.distance:1);let K=0,ot=G;const vt=G*2.3+.01;if(H(G)<0)for(K=G,ot=Math.min(G*1.4+.01,vt);ot<vt&&H(ot)<0;)K=ot,ot=Math.min(ot*1.4+.01,vt);if(H(ot)>=0&&H(K)<0){for(let ut=0;ut<12;ut++){const Dt=(K+ot)/2;H(Dt)<0?K=Dt:ot=Dt}const dt=(K+ot)/2;w.copy(x).addScaledVector(S,dt),this.collider.query(w.x,w.y,w.z,0,.08,this.hit)&&dt<=G+.055&&this.hit.nx*S.x+this.hit.ny*S.y+this.hit.nz*S.z>.35&&(X=!0,R=this.hit.nx,D=this.hit.nz,l.copy(w))}}if(!X){T.point(A,P,l),this.collider.query(l.x,l.y,l.z,this.thickness,.06,this.hit),R=this.hit.nx,D=this.hit.nz;const H=-(this.hit.distance+this.thickness);l.x+=this.hit.nx*H,l.y+=this.hit.ny*H,l.z+=this.hit.nz*H}if(T.allowanceAt){const H=Math.min(Math.max((this.hit.nz-.1)/.6,0),1);N+=T.allowanceAt(A)*H}const j=this.thickness+5e-4+N;l.x+=this.hit.nx*j,l.y+=this.hit.ny*j,l.z+=this.hit.nz*j,C=!0}else{const B=c-(this.hit.distance+this.thickness);B>0&&(l.x+=this.hit.nx*B,l.y+=this.hit.ny*B,l.z+=this.hit.nz*B)}if(C&&n.renderSurface&&n.renderSurface.query(l.x,l.y,l.z,.03,this.rsHit)&&this.rsHit.nx*this.hit.nx+this.rsHit.ny*this.hit.ny+this.rsHit.nz*this.hit.nz>.3&&this.rsHit.distance<.0012){const G=Math.min(.0012-this.rsHit.distance,.004);l.x+=this.rsHit.nx*G,l.y+=this.rsHit.ny*G,l.z+=this.rsHit.nz*G,L=G+5e-4}const O=M++;this.clearance[O]=N+L,this.foldWeight[O]=T.foldWeightAt?T.foldWeightAt(A)*Math.pow(Math.abs(R),2.5):0,this.foldPair[O]=T.foldParts?this.foldParts.indexOf(T.foldParts):-1,this.foldRelease[O]=T.foldReleaseAt?T.foldReleaseAt(A)*Math.min(Math.max((-D-.55)/.45,0),1):0,this.facetWeight[O]=T.facetWeightAt?Math.max(T.facetWeightAt(A)*Math.min(Math.max((-D-.1)/.6,0),1),Math.exp(-(((A-8.5)/1.5)**2))*Math.min(Math.max((D-.3)/.6,0),1)):0,this.pos[O*3]=l.x,this.pos[O*3+1]=l.y,this.pos[O*3+2]=l.z,this.prevPos[O*3]=l.x,this.prevPos[O*3+1]=l.y,this.prevPos[O*3+2]=l.z,this.uvs[O*2]=P/T.cols,this.uvs[O*2+1]=A/T.rows;{const B=T.partAt(A);let V=this.anchorParts.indexOf(B);V<0&&(V=this.anchorParts.length,this.anchorParts.push(B)),this.anchorPart[O]=V,E.copy(l).applyMatrix4(b.copy(B.matrix).invert()),this.anchorLocal[O*3]=E.x,this.anchorLocal[O*3+1]=E.y,this.anchorLocal[O*3+2]=E.z}}}const h=[],d=[],f=[],m=[],_=[],g=[],p=[],y=(M,b,E,x)=>{d.push(M),f.push(b),m.push(E),_.push(x)};{let M=0;r.forEach((b,E)=>{const{cols:x,rows:S}=b;for(let w=0;w<=S;w++)for(let T=0;T<x;T++){const A=(T+1)%x,P=M+w*x+T,L=M+w*x+A;y(P,L,w,E);const C=(T+2)%x;if(g.push(P),p.push(M+w*x+C),w<S){const R=M+(w+1)*x+T,D=M+(w+1)*x+A;h.push(P,L,D,P,D,R),y(P,R,w,E),y(P,D,w,E),y(L,R,w,E),w+2<=S&&(g.push(P),p.push(M+(w+2)*x+T))}}M+=x*(S+1)})}this.indices=new Uint32Array(h);{const M=[];for(let b=0;b<h.length;b+=3)(this.facetWeight[h[b]]+this.facetWeight[h[b+1]]+this.facetWeight[h[b+2]])/3>.25&&M.push(b/3);this.triFacet=new Int32Array(M)}this.triRestMax=new Float32Array(h.length/3);for(let M=0;M<h.length;M+=3){let b=0;for(let E=0;E<3;E++){const x=h[M+E]*3,S=h[M+(E+1)%3]*3,w=Math.hypot(this.pos[S]-this.pos[x],this.pos[S+1]-this.pos[x+1],this.pos[S+2]-this.pos[x+2]);w>b&&(b=w)}this.triRestMax[M/3]=b}this.edgeA=new Int32Array(d),this.edgeB=new Int32Array(f),this.edgeRest=new Float32Array(d.length),this.lambdaStretch=new Float32Array(d.length);for(let M=0;M<d.length;M++){const b=d[M]*3,E=f[M]*3,x=Math.hypot(this.pos[E]-this.pos[b],this.pos[E+1]-this.pos[b+1],this.pos[E+2]-this.pos[b+2]);this.edgeRest[M]=x*r[_[M]].restScale(m[M])}this.bendA=new Int32Array(g),this.bendB=new Int32Array(p),this.bendRest=new Float32Array(g.length),this.lambdaBend=new Float32Array(g.length);for(let M=0;M<g.length;M++){const b=g[M]*3,E=p[M]*3;this.bendRest[M]=Math.hypot(this.pos[E]-this.pos[b],this.pos[E+1]-this.pos[b+1],this.pos[E+2]-this.pos[b+2])}this.prevPartMatrices=new Float32Array(this.anchorParts.length*16),this.anchorParts.forEach((M,b)=>{this.prevPartMatrices.set(M.matrix.elements,b*16)});const v=n.calmSteps??60;if(v>0){for(let x=0;x<v;x++)this.step(1/60);const M=new Vt,b=new F,E=new F;for(let x=0;x<o;x++){const S=this.anchorPart[x];if(S<0)continue;const w=this.anchorParts[S];E.set(this.pos[x*3],this.pos[x*3+1],this.pos[x*3+2]),b.copy(E).applyMatrix4(M.copy(w.matrix).invert()),this.calmLocal[x*3]=b.x,this.calmLocal[x*3+1]=b.y,this.calmLocal[x*3+2]=b.z,this.anchorLocal[x*3]=b.x,this.anchorLocal[x*3+1]=b.y,this.anchorLocal[x*3+2]=b.z}this.prevPos.set(this.pos),this.vel.fill(0)}else this.calmLocal.set(this.anchorLocal);this.calmReady=!0,this.recomputeNormals()}qualityTier=0;setQuality(t){this.qualityTier=Math.max(0,Math.min(3,Math.round(t))),this.options.substeps=[8,6,5,4][this.qualityTier]}get substeps(){return this.options.substeps}step(t=1/60){this.stepCount++;const{substeps:e,iterations:n,gravity:s,stretchCompliance:r,bendCompliance:o,friction:a,damping:l,thickness:c}=this.options;if(this.collider.beginStep(),this.kinematicCarry&&this.prevPartMatrices.length===this.anchorParts.length*16)for(let g=0;g<this.anchorParts.length;g++){const p=this.anchorParts[g].matrix,y=this.carryInv.fromArray(this.prevPartMatrices,g*16);this.carryDelta.copy(p).multiply(y.invert());const v=this.carryDelta.elements;if(Math.abs(v[0]-1)+Math.abs(v[5]-1)+Math.abs(v[10]-1)+Math.abs(v[1])+Math.abs(v[2])+Math.abs(v[4])+Math.abs(v[6])+Math.abs(v[8])+Math.abs(v[9])+Math.abs(v[12])+Math.abs(v[13])+Math.abs(v[14])>1e-7)for(let b=0;b<this.vertexCount;b++){if(this.anchorPart[b]!==g)continue;const E=b*3;for(const x of[this.pos,this.prevPos]){const S=x[E],w=x[E+1],T=x[E+2];x[E]=v[0]*S+v[4]*w+v[8]*T+v[12],x[E+1]=v[1]*S+v[5]*w+v[9]*T+v[13],x[E+2]=v[2]*S+v[6]*w+v[10]*T+v[14]}for(const x of[this.vel,this.calmVel]){const S=x[E],w=x[E+1],T=x[E+2];x[E]=v[0]*S+v[4]*w+v[8]*T,x[E+1]=v[1]*S+v[5]*w+v[9]*T,x[E+2]=v[2]*S+v[6]*w+v[10]*T}if(this.cActive[b]){const x=this.cPx[b],S=this.cPy[b],w=this.cPz[b];this.cPx[b]=v[0]*x+v[4]*S+v[8]*w+v[12],this.cPy[b]=v[1]*x+v[5]*S+v[9]*w+v[13],this.cPz[b]=v[2]*x+v[6]*S+v[10]*w+v[14];const T=this.cNx[b],A=this.cNy[b],P=this.cNz[b];this.cNx[b]=v[0]*T+v[4]*A+v[8]*P,this.cNy[b]=v[1]*T+v[5]*A+v[9]*P,this.cNz[b]=v[2]*T+v[6]*A+v[10]*P}}this.prevPartMatrices.set(p.elements,g*16)}for(let g=0;g<this.foldParts.length;g++){const[p,y]=this.foldParts[g],v=p.matrix.elements,M=y.matrix.elements,b=v[4]*M[4]+v[5]*M[5]+v[6]*M[6],E=Math.acos(Math.min(Math.max(b,-1),1));this.foldActivation[g]=Math.min(Math.max((E-.6)/1,0),1)}const u=this.vertexCount;if(this.bindEnabled)for(let g=0;g<u;g++){const p=this.anchorPart[g];if(p<0)continue;const y=g*3,v=this.anchorParts[p].matrix.elements;let M=this.anchorLocal[y];const b=this.anchorLocal[y+1];let E=this.anchorLocal[y+2];if(this.foldWeight[g]>.02&&this.foldPair[g]>=0){const x=lh*this.foldWeight[g]*this.foldActivation[this.foldPair[g]],S=Math.sqrt(M*M+E*E);if(x>0&&S>1e-6){const w=(S+x)/S;M*=w,E*=w}}this.anchorTarget[y]=v[0]*M+v[4]*b+v[8]*E+v[12],this.anchorTarget[y+1]=v[1]*M+v[5]*b+v[9]*E+v[13],this.anchorTarget[y+2]=v[2]*M+v[6]*b+v[10]*E+v[14]}const h=t/e,d=h*h,f=r/d,m=o/d,_=Math.pow(l,1/e);for(let g=0;g<e;g++){for(let S=0;S<u;S++){if(this.invMass[S]===0)continue;const w=S*3;this.prevPos[w]=this.pos[w],this.prevPos[w+1]=this.pos[w+1],this.prevPos[w+2]=this.pos[w+2],this.vel[w+1]+=s*h,this.pos[w]+=this.vel[w]*h,this.pos[w+1]+=this.vel[w+1]*h,this.pos[w+2]+=this.vel[w+2]*h}this.lambdaStretch.fill(0),this.lambdaBend.fill(0);const p=this.edgeA.length,y=this.bendA.length,v=this.pos,M=this.invMass;for(let S=0;S<n;S++){const w=(g+S&1)===0;for(let T=0;T<p;T++){const A=w?T:p-1-T,P=this.edgeA[A],L=this.edgeB[A],C=M[P],R=M[L],D=C+R;if(D===0)continue;const N=P*3,O=L*3,B=v[O]-v[N],V=v[O+1]-v[N+1],G=v[O+2]-v[N+2],X=Math.sqrt(B*B+V*V+G*G);if(X<1e-9)continue;const H=(-(X-this.edgeRest[A])-f*this.lambdaStretch[A])/(D+f);this.lambdaStretch[A]+=H;const K=H/X;C>0&&(v[N]-=B*K*C,v[N+1]-=V*K*C,v[N+2]-=G*K*C),R>0&&(v[O]+=B*K*R,v[O+1]+=V*K*R,v[O+2]+=G*K*R)}for(let T=0;T<y;T++){const A=w?T:y-1-T,P=this.bendA[A],L=this.bendB[A],C=M[P],R=M[L],D=C+R;if(D===0)continue;const N=P*3,O=L*3,B=v[O]-v[N],V=v[O+1]-v[N+1],G=v[O+2]-v[N+2],X=Math.sqrt(B*B+V*V+G*G);if(X<1e-9)continue;const H=(-(X-this.bendRest[A])-m*this.lambdaBend[A])/(D+m);this.lambdaBend[A]+=H;const K=H/X;C>0&&(v[N]-=B*K*C,v[N+1]-=V*K*C,v[N+2]-=G*K*C),R>0&&(v[O]+=B*K*R,v[O+1]+=V*K*R,v[O+2]+=G*K*R)}}if(this.bindEnabled){this.anchorRelease.fill(0);for(let S=0;S<this.edgeA.length;S++){const w=this.edgeA[S],T=this.edgeB[S],A=w*3,P=T*3,L=this.pos[P]-this.pos[A],C=this.pos[P+1]-this.pos[A+1],R=this.pos[P+2]-this.pos[A+2],D=this.edgeRest[S]*1.8;L*L+C*C+R*R>D*D&&(this.anchorRelease[w]=1,this.anchorRelease[T]=1)}}if(this.bindEnabled){const S=this.bindCompliance/d;for(let w=0;w<u;w++){if(this.anchorRelease[w]||this.foldRelease[w]>.02&&this.foldPair[w]>=0&&this.foldRelease[w]*this.foldActivation[this.foldPair[w]]>.1||this.anchorPart[w]<0)continue;const T=this.invMass[w];if(T===0)continue;const A=w*3,P=this.anchorTarget[A],L=this.anchorTarget[A+1],C=this.anchorTarget[A+2],R=this.pos[A]-P,D=this.pos[A+1]-L,N=this.pos[A+2]-C,O=Math.sqrt(R*R+D*D+N*N);if(O>this.bindDeadzone){const B=T/(T+S)*((O-this.bindDeadzone)/O);this.pos[A]-=R*B,this.pos[A+1]-=D*B,this.pos[A+2]-=N*B}}}const b=g===0,E=g===0||g===e-1;for(let S=0;S<u;S++){if(this.invMass[S]===0)continue;const T=S*3,A=this.pos[T],P=this.pos[T+1],L=this.pos[T+2];let C,R,D,N,O,B,V;const G=[1,2,3,4][this.qualityTier];if(b&&(S+this.stepCount)%G===0||g===Math.floor(e/2)&&(S+this.stepCount)%(G*2)===0||this.foldRelease[S]>.03&&this.foldPair[S]>=0&&this.foldActivation[this.foldPair[S]]>.3)if(this.collider.query(A,P,L,c+this.clearance[S],.008,this.hit))this.cActive[S]=1,this.cPx[S]=A-this.hit.nx*this.hit.distance,this.cPy[S]=P-this.hit.ny*this.hit.distance,this.cPz[S]=L-this.hit.nz*this.hit.distance,this.cNx[S]=this.hit.nx,this.cNy[S]=this.hit.ny,this.cNz[S]=this.hit.nz,this.cVx[S]=this.hit.vx,this.cVy[S]=this.hit.vy,this.cVz[S]=this.hit.vz,C=this.hit.distance,R=this.hit.nx,D=this.hit.ny,N=this.hit.nz,O=this.hit.vx,B=this.hit.vy,V=this.hit.vz;else{this.cActive[S]=0;continue}else{if(!this.cActive[S])continue;R=this.cNx[S],D=this.cNy[S],N=this.cNz[S],C=(A-this.cPx[S])*R+(P-this.cPy[S])*D+(L-this.cPz[S])*N,O=this.cVx[S],B=this.cVy[S],V=this.cVz[S],C<-.0025&&this.collider.query(A,P,L,c+this.clearance[S],.008,this.hit)&&(this.cPx[S]=A-this.hit.nx*this.hit.distance,this.cPy[S]=P-this.hit.ny*this.hit.distance,this.cPz[S]=L-this.hit.nz*this.hit.distance,this.cNx[S]=this.hit.nx,this.cNy[S]=this.hit.ny,this.cNz[S]=this.hit.nz,this.cVx[S]=this.hit.vx,this.cVy[S]=this.hit.vy,this.cVz[S]=this.hit.vz,C=this.hit.distance,R=this.hit.nx,D=this.hit.ny,N=this.hit.nz,O=this.hit.vx,B=this.hit.vy,V=this.hit.vz)}if(C>=.001)continue;const j=C<0?-C:0,H=A+R*j,K=P+D*j,ot=L+N*j,vt=H-this.prevPos[T]-O/e,dt=K-this.prevPos[T+1]-B/e,ut=ot-this.prevPos[T+2]-V/e,Dt=vt*R+dt*D+ut*N,Pt=vt-Dt*R,Gt=dt-Dt*D,Yt=ut-Dt*N,Ot=Math.sqrt(Pt*Pt+Gt*Gt+Yt*Yt),Kt=a*(j+4e-4);if(Ot>1e-9&&Kt>0){const pt=Ot<=Kt?1:Kt/Ot;this.pos[T]=H-Pt*pt,this.pos[T+1]=K-Gt*pt,this.pos[T+2]=ot-Yt*pt}else this.pos[T]=H,this.pos[T+1]=K,this.pos[T+2]=ot;const it=(this.pos[T]-this.prevPos[T])*R+(this.pos[T+1]-this.prevPos[T+1])*D+(this.pos[T+2]-this.prevPos[T+2])*N,at=(O*R+B*D+V*N)/e;if(j>.002&&it<at){const pt=it-at;this.prevPos[T]+=R*pt,this.prevPos[T+1]+=D*pt,this.prevPos[T+2]+=N*pt}}for(let S=0;E&&S<p;S++){const w=this.edgeA[S],T=this.edgeB[S],A=this.edgeRest[S],P=w*3,L=T*3,C=this.pos[L]-this.pos[P],R=this.pos[L+1]-this.pos[P+1],D=this.pos[L+2]-this.pos[P+2],N=Math.sqrt(C*C+R*R+D*D);if(N<A*1.25||N<.03)continue;const O=c+(this.clearance[w]+this.clearance[T])/2;for(const B of[.25,.5,.75]){const V=this.pos[P]+C*B,G=this.pos[P+1]+R*B,X=this.pos[P+2]+D*B;if(!this.collider.query(V,G,X,O,0,this.hit)||this.hit.distance>=-.003)continue;const j=-this.hit.distance/((1-B)*(1-B)+B*B);if(this.invMass[w]>0){const H=j*(1-B);this.pos[P]+=this.hit.nx*H,this.pos[P+1]+=this.hit.ny*H,this.pos[P+2]+=this.hit.nz*H,this.prevPos[P]+=this.hit.nx*H,this.prevPos[P+1]+=this.hit.ny*H,this.prevPos[P+2]+=this.hit.nz*H}if(this.invMass[T]>0){const H=j*B;this.pos[L]+=this.hit.nx*H,this.pos[L+1]+=this.hit.ny*H,this.pos[L+2]+=this.hit.nz*H,this.prevPos[L]+=this.hit.nx*H,this.prevPos[L+1]+=this.hit.ny*H,this.prevPos[L+2]+=this.hit.nz*H}}}{const S=this.indices,w=S.length/3;for(let T=0;E&&T<w;T++){const A=S[T*3],P=S[T*3+1],L=S[T*3+2],C=A*3,R=P*3,D=L*3;let N=0;const O=this.pos[R]-this.pos[C],B=this.pos[R+1]-this.pos[C+1],V=this.pos[R+2]-this.pos[C+2];N=Math.sqrt(O*O+B*B+V*V);const G=this.pos[D]-this.pos[R],X=this.pos[D+1]-this.pos[R+1],j=this.pos[D+2]-this.pos[R+2],H=Math.sqrt(G*G+X*X+j*j);H>N&&(N=H);const K=this.pos[C]-this.pos[D],ot=this.pos[C+1]-this.pos[D+1],vt=this.pos[C+2]-this.pos[D+2],dt=Math.sqrt(K*K+ot*ot+vt*vt);if(dt>N&&(N=dt),N<this.triRestMax[T]*1.25||N<.03)continue;const ut=(this.pos[C]+this.pos[R]+this.pos[D])/3,Dt=(this.pos[C+1]+this.pos[R+1]+this.pos[D+1])/3,Pt=(this.pos[C+2]+this.pos[R+2]+this.pos[D+2])/3,Gt=c+(this.clearance[A]+this.clearance[P]+this.clearance[L])/3;if(!this.collider.query(ut,Dt,Pt,Gt,0,this.hit)||this.hit.distance>=-.003)continue;const Yt=-this.hit.distance;for(const Ot of[A,P,L]){if(this.invMass[Ot]===0)continue;const Kt=Ot*3;this.pos[Kt]+=this.hit.nx*Yt,this.pos[Kt+1]+=this.hit.ny*Yt,this.pos[Kt+2]+=this.hit.nz*Yt,this.prevPos[Kt]+=this.hit.nx*Yt,this.prevPos[Kt+1]+=this.hit.ny*Yt,this.prevPos[Kt+2]+=this.hit.nz*Yt}}}if(this.hasFoldWeights){const S=lh;for(let w=0;w<u;w++){const T=this.foldWeight[w];if(T<.02||this.invMass[w]===0)continue;const A=this.foldPair[w]>=0?this.foldActivation[this.foldPair[w]]:0,P=S*T*A;if(P<5e-4)continue;const L=w*3;let C,R,D,N;if(this.cActive[w]){C=this.cNx[w],R=this.cNy[w],D=this.cNz[w];const O=(this.pos[L]-this.cPx[w])*C+(this.pos[L+1]-this.cPy[w])*R+(this.pos[L+2]-this.cPz[w])*D;if(N=P-O,N<=0)continue}else{const O=c+this.clearance[w]+P;if(!this.collider.query(this.pos[L],this.pos[L+1],this.pos[L+2],O,0,this.hit)||this.hit.distance>=0)continue;C=this.hit.nx,R=this.hit.ny,D=this.hit.nz,N=-this.hit.distance}this.pos[L]+=C*N,this.pos[L+1]+=R*N,this.pos[L+2]+=D*N,this.prevPos[L]+=C*N,this.prevPos[L+1]+=R*N,this.prevPos[L+2]+=D*N}}if(this.hasFoldWeights)for(let S=0;S<u;S++){if(this.foldRelease[S]<=.03||this.invMass[S]===0||this.foldPair[S]<0||this.foldActivation[this.foldPair[S]]<=.3)continue;const w=S*3;if(!this.collider.query(this.pos[w],this.pos[w+1],this.pos[w+2],c+this.clearance[S],0,this.hit)||this.hit.distance>=0)continue;const T=this.hit.nx,A=this.hit.ny,P=this.hit.nz,L=-this.hit.distance;this.pos[w]+=T*L,this.pos[w+1]+=A*L,this.pos[w+2]+=P*L,this.prevPos[w]+=T*L,this.prevPos[w+1]+=A*L,this.prevPos[w+2]+=P*L}const x=1/h;for(let S=0;S<u;S++){if(this.invMass[S]===0)continue;const w=S*3;this.vel[w]=(this.pos[w]-this.prevPos[w])*x*_,this.vel[w+1]=(this.pos[w+1]-this.prevPos[w+1])*x*_,this.vel[w+2]=(this.pos[w+2]-this.prevPos[w+2])*x*_}}if(this.triFacet.length>0)for(let g=0;g<this.triFacet.length;g++){if((g+this.stepCount)%[2,2,4,4][this.qualityTier]!==0)continue;const p=this.triFacet[g]*3,y=this.indices[p],v=this.indices[p+1],M=this.indices[p+2],b=this.foldPair[y]>=0?this.foldActivation[this.foldPair[y]]:0;if(b>.5)continue;const E=(this.pos[y*3]+this.pos[v*3]+this.pos[M*3])/3,x=(this.pos[y*3+1]+this.pos[v*3+1]+this.pos[M*3+1])/3,S=(this.pos[y*3+2]+this.pos[v*3+2]+this.pos[M*3+2])/3;if(!this.collider.query(E,x,S,5e-4,0,this.hit)||this.hit.distance>=-2e-4)continue;const T=-this.hit.distance*(1-b);for(const A of[y,v,M]){if(this.invMass[A]===0)continue;const P=A*3;this.pos[P]+=this.hit.nx*T,this.pos[P+1]+=this.hit.ny*T,this.pos[P+2]+=this.hit.nz*T,this.prevPos[P]+=this.hit.nx*T,this.prevPos[P+1]+=this.hit.ny*T,this.prevPos[P+2]+=this.hit.nz*T}}if(this.calmReady&&this.calmBlend>0){const g=this.calmSpeed*10;for(let p=0;p<u;p++){const y=this.anchorPart[p];if(y<0)continue;const v=p*3;this.calmVel[v]+=(this.vel[v]-this.calmVel[v])*.12,this.calmVel[v+1]+=(this.vel[v+1]-this.calmVel[v+1])*.12,this.calmVel[v+2]+=(this.vel[v+2]-this.calmVel[v+2])*.12;const b=1-Math.sqrt(this.calmVel[v]*this.calmVel[v]+this.calmVel[v+1]*this.calmVel[v+1]+this.calmVel[v+2]*this.calmVel[v+2])/g;if(b<=0)continue;const E=this.foldPair[p]>=0?this.foldRelease[p]*this.foldActivation[this.foldPair[p]]:0,x=this.calmBlend*(b>1?1:b)*(E>.03?0:1-Math.min(E,1));if(x<=0)continue;const S=this.anchorParts[y].matrix.elements;let w=this.calmLocal[v];const T=this.calmLocal[v+1];let A=this.calmLocal[v+2];if(this.foldWeight[p]>.02&&this.foldPair[p]>=0){const R=lh*this.foldWeight[p]*this.foldActivation[this.foldPair[p]],D=Math.sqrt(w*w+A*A);if(R>0&&D>1e-6){const N=(D+R)/D;w*=N,A*=N}}const P=S[0]*w+S[4]*T+S[8]*A+S[12],L=S[1]*w+S[5]*T+S[9]*A+S[13],C=S[2]*w+S[6]*T+S[10]*A+S[14];this.pos[v]+=(P-this.pos[v])*x,this.pos[v+1]+=(L-this.pos[v+1])*x,this.pos[v+2]+=(C-this.pos[v+2])*x,this.prevPos[v]+=(P-this.prevPos[v])*x,this.prevPos[v+1]+=(L-this.prevPos[v+1])*x,this.prevPos[v+2]+=(C-this.prevPos[v+2])*x}}this.collider.endStep()}calmDistance(){const t=this.vertexCount;let e=0,n=0;for(let s=0;s<t;s++){const r=this.anchorPart[s];if(r<0)continue;const o=s*3,a=this.anchorParts[r].matrix.elements,l=this.calmLocal[o],c=this.calmLocal[o+1],u=this.calmLocal[o+2],h=a[0]*l+a[4]*c+a[8]*u+a[12],d=a[1]*l+a[5]*c+a[9]*u+a[13],f=a[2]*l+a[6]*c+a[10]*u+a[14];e+=Math.hypot(this.pos[o]-h,this.pos[o+1]-d,this.pos[o+2]-f),n++}return n>0?e/n:0}computeStrain(){const t=this.vertexCount;this.strain.fill(0),this.strainCount.fill(0);const e=this.edgeA.length;for(let n=0;n<e;n++){const s=this.edgeA[n],r=this.edgeB[n],o=this.pos[s*3],a=this.pos[s*3+1],l=this.pos[s*3+2],u=Math.hypot(this.pos[r*3]-o,this.pos[r*3+1]-a,this.pos[r*3+2]-l)/this.edgeRest[n]-1;this.strain[s]+=u,this.strain[r]+=u,this.strainCount[s]++,this.strainCount[r]++}for(let n=0;n<t;n++)this.strainCount[n]>0&&(this.strain[n]/=this.strainCount[n])}recomputeNormals(){this.norm.fill(0);const t=this.indices,e=this.pos;for(let n=0;n<t.length;n+=3){const s=t[n]*3,r=t[n+1]*3,o=t[n+2]*3,a=e[r]-e[s],l=e[r+1]-e[s+1],c=e[r+2]-e[s+2],u=e[o]-e[s],h=e[o+1]-e[s+1],d=e[o+2]-e[s+2],f=l*d-c*h,m=c*u-a*d,_=a*h-l*u;this.norm[s]+=f,this.norm[s+1]+=m,this.norm[s+2]+=_,this.norm[r]+=f,this.norm[r+1]+=m,this.norm[r+2]+=_,this.norm[o]+=f,this.norm[o+1]+=m,this.norm[o+2]+=_}for(let n=0;n<this.vertexCount;n++){const s=n*3,r=Math.hypot(this.norm[s],this.norm[s+1],this.norm[s+2])||1;this.norm[s]/=r,this.norm[s+1]/=r,this.norm[s+2]/=r}}}const _p=new F,y1={point:new F,distance:0,faceIndex:0},xp=new F,yp=new F,vp=new F,Li=new F;class v1{bvh;positions;normals;indices;constructor(t,e,n){this.positions=new Float32Array(t),this.normals=new Float32Array(e),this.indices=new Uint32Array(n);const s=new ze;s.setAttribute("position",new he(this.positions,3)),s.setIndex(new he(this.indices,1)),this.bvh=new jr(s)}query(t,e,n,s,r){_p.set(t,e,n);const o=this.bvh.closestPointToPoint(_p,y1,0,s);if(!o)return!1;const a=o.faceIndex*3,l=this.indices[a]*3,c=this.indices[a+1]*3,u=this.indices[a+2]*3;xp.set(this.positions[l],this.positions[l+1],this.positions[l+2]),yp.set(this.positions[c],this.positions[c+1],this.positions[c+2]),vp.set(this.positions[u],this.positions[u+1],this.positions[u+2]),Ge.getBarycoord(o.point,xp,yp,vp,Li);let h=this.normals[l]*Li.x+this.normals[c]*Li.y+this.normals[u]*Li.z,d=this.normals[l+1]*Li.x+this.normals[c+1]*Li.y+this.normals[u+1]*Li.z,f=this.normals[l+2]*Li.x+this.normals[c+2]*Li.y+this.normals[u+2]*Li.z;const m=Math.hypot(h,d,f)||1;return h/=m,d/=m,f/=m,r.distance=(t-o.point.x)*h+(e-o.point.y)*d+(n-o.point.z)*f,r.nx=h,r.ny=d,r.nz=f,!0}}function M1(i,t,e=2){const n=t.pos,s=t.invMass,r=t.vertexCount;if(!(r===0||i.length===0))for(let o=0;o<e;o++)for(const a of i){const l=a.positions(),c=a.invMasses(),u=a.particleCount,h=a.radius+t.thickness,d=h*h;let f=1/0,m=1/0,_=1/0,g=-1/0,p=-1/0,y=-1/0;for(let v=0;v<u;v++){const M=l[v*3],b=l[v*3+1],E=l[v*3+2];M<f&&(f=M),b<m&&(m=b),E<_&&(_=E),M>g&&(g=M),b>p&&(p=b),E>y&&(y=E)}f-=h,m-=h,_-=h,g+=h,p+=h,y+=h;for(let v=0;v<r;v++){const M=s[v];if(M===0)continue;const b=v*3,E=n[b],x=n[b+1],S=n[b+2];if(!(E<f||E>g||x<m||x>p||S<_||S>y))for(let w=0;w<u;w++){const T=c[w],A=M+T;if(A===0)continue;const P=w*3,L=l[P]-E,C=l[P+1]-x,R=l[P+2]-S,D=L*L+C*C+R*R;if(D>=d||D<1e-12)continue;const N=Math.sqrt(D),O=(h-N)/(N*A);n[b]-=L*O*M,n[b+1]-=C*O*M,n[b+2]-=R*O*M,T>0&&(l[P]+=L*O*T,l[P+1]+=C*O*T,l[P+2]+=R*O*T)}}}}const S1={stiffness:1,damping:.22,gravityScale:.45,bulgeStrength:.75,creepRate:1,creepRecoverySec:4.5,substeps:3},pl=new F,ml=new F,gl=new F,_l=new F,xl=new F,yl=new F,kn=new F,Mp=new F,b1={point:new F,distance:0,faceIndex:0};class _g{renderMesh;config;compression;bulge;creep;data;vertCount;restPos;restNorm;pos;prevPos;prevStepPos;vel;norm;extForce;tmpBulge;activeVerts;bvhGeom;bvh;constructor(t,e,n,s={}){this.data=t,this.config={...S1,...s},this.vertCount=t.restPositions.length/3,this.restPos=new Float32Array(e),this.restNorm=new Float32Array(n),this.pos=new Float32Array(e),this.prevPos=new Float32Array(e),this.prevStepPos=new Float32Array(e),this.vel=new Float32Array(this.vertCount*3),this.norm=new Float32Array(n),this.extForce=new Float32Array(this.vertCount*3),this.compression=new Float32Array(this.vertCount),this.bulge=new Float32Array(this.vertCount),this.creep=new Float32Array(this.vertCount),this.tmpBulge=new Float32Array(this.vertCount);const r=[];for(let o=0;o<this.vertCount;o++)t.softness[o]>.01&&r.push(o);this.activeVerts=new Uint32Array(r),this.renderMesh={positions:this.pos,normals:this.norm,indices:t.indices},this.bvhGeom=new ze,this.bvhGeom.setAttribute("position",new he(this.pos,3)),this.bvhGeom.setIndex(new he(t.indices,1)),this.bvh=new jr(this.bvhGeom,{indirect:!1})}setRestSurface(t,e){this.restPos.set(t),this.restNorm.set(e)}reset(){this.pos.set(this.restPos),this.prevPos.set(this.restPos),this.prevStepPos.set(this.restPos),this.norm.set(this.restNorm),this.vel.fill(0),this.extForce.fill(0),this.compression.fill(0),this.bulge.fill(0),this.creep.fill(0),this.bvh.refit()}applyImpulse(t,e,n){const s=this.data.softness,r=this.data.thickness;for(let o=0;o<this.activeVerts.length;o++){const a=this.activeVerts[o],l=s[a]*Math.min(1.5,r[a]/.018),c=a*3;this.vel[c]+=t*l,this.vel[c+1]+=e*l,this.vel[c+2]+=n*l}}applyDrag(t,e,n,s,r,o,a=.075,l=420){const c=a*a,u=s-t,h=r-e,d=o-n,f=this.data.softness;for(let m=0;m<this.activeVerts.length;m++){const _=this.activeVerts[m],g=_*3,p=this.pos[g]-t,y=this.pos[g+1]-e,v=this.pos[g+2]-n,M=p*p+y*y+v*v;if(M>=c)continue;const b=Math.sqrt(M)/a,E=(1-b)*(1-b)*(1-b)*(1+3*b),x=l*E*(.25+.75*f[_]);this.extForce[g]+=u*x,this.extForce[g+1]+=h*x,this.extForce[g+2]+=d*x}}applyPoke(t,e,n,s,r,o,a=.045,l=14){const c=a*a,u=this.data.softness;for(let h=0;h<this.activeVerts.length;h++){const d=this.activeVerts[h],f=d*3,m=this.pos[f]-t,_=this.pos[f+1]-e,g=this.pos[f+2]-n,p=m*m+_*_+g*g;if(p>=c)continue;const y=Math.sqrt(p)/a,v=(1-y)*(1-y),M=l*v*(.3+.7*u[d]);this.extForce[f]-=s*M,this.extForce[f+1]-=r*M,this.extForce[f+2]-=o*M}}applyRopeContacts(t){if(t.length===0)return;let e=1/0,n=1/0,s=1/0,r=-1/0,o=-1/0,a=-1/0,l=0,c=0;for(const h of t){const d=h.contactDepths(),f=h.positions(),m=h.radius*2.4;for(let _=0;_<d.length;_++){if(d[_]<=1e-5)continue;const g=f[_*3],p=f[_*3+1],y=f[_*3+2];g<e&&(e=g),p<n&&(n=p),y<s&&(s=y),g>r&&(r=g),p>o&&(o=p),y>a&&(a=y),m>l&&(l=m),c++}}if(c===0)return;e-=l,n-=l,s-=l,r+=l,o+=l,a+=l;const u=this.data.softness;for(let h=0;h<this.activeVerts.length;h++){const d=this.activeVerts[h],f=d*3,m=this.restPos[f],_=this.restPos[f+1],g=this.restPos[f+2];if(m<e||m>r||_<n||_>o||g<s||g>a)continue;let p=0;for(const y of t){const v=y.contactDepths(),M=y.positions(),b=y.radius*2.1,E=b*b;for(let x=0;x<v.length;x++){const S=v[x];if(S<=1e-5)continue;const w=x*3,T=m-M[w],A=_-M[w+1],P=g-M[w+2],L=T*T+A*A+P*P;if(L>=E)continue;const C=1-L/E,R=S*C*C;R>p&&(p=R)}}if(p>1e-5){const y=p*2400*(.35+.65*u[d]);this.extForce[f]-=this.restNorm[f]*y,this.extForce[f+1]-=this.restNorm[f+1]*y,this.extForce[f+2]-=this.restNorm[f+2]*y}}}step(t){if(t<=0)return;this.prevStepPos.set(this.pos);const e=Math.max(1,this.config.substeps),n=t/e,s=n*n,r=this.data.softness,o=this.data.thickness,a=this.data.edges,l=this.data.edgeRestLengths,c=this.data.neighborOffsets,u=this.data.neighbors,h=Math.exp(-this.config.damping*9.5*n),d=-9.81*.14*this.config.gravityScale,f=Math.max(.1,this.config.stiffness);for(let p=0;p<this.vertCount;p++)if(r[p]<=.01){const y=p*3;this.pos[y]=this.restPos[y],this.pos[y+1]=this.restPos[y+1],this.pos[y+2]=this.restPos[y+2],this.vel[y]=0,this.vel[y+1]=0,this.vel[y+2]=0}for(let p=0;p<e;p++){for(let x=0;x<this.activeVerts.length;x++){const S=this.activeVerts[x],w=S*3;this.prevPos[w]=this.pos[w],this.prevPos[w+1]=this.pos[w+1],this.prevPos[w+2]=this.pos[w+2];const T=r[S]*r[S]*Math.min(1.5,o[S]/.02),A=(this.vel[w]+this.extForce[w]*n)*h,P=(this.vel[w+1]+(d*T+this.extForce[w+1])*n)*h,L=(this.vel[w+2]+this.extForce[w+2]*n)*h;this.pos[w]+=A*n,this.pos[w+1]+=P*n,this.pos[w+2]+=L*n}this.tmpBulge.fill(0);const y=this.config.bulgeStrength;if(y>0)for(let x=0;x<this.activeVerts.length;x++){const S=this.activeVerts[x],w=S*3,T=(this.pos[w]-this.restPos[w])*this.restNorm[w]+(this.pos[w+1]-this.restPos[w+1])*this.restNorm[w+1]+(this.pos[w+2]-this.restPos[w+2])*this.restNorm[w+2],A=Math.max(0,-T-this.creep[S]);if(A<=1e-4)continue;const P=c[S],L=c[S+1],C=L-P;if(C>0){const R=A*y*.55/C;for(let D=P;D<L;D++){const N=u[D];r[N]>.05&&(this.tmpBulge[N]+=R*r[N])}}}for(let x=0;x<this.activeVerts.length;x++){const S=this.activeVerts[x],w=S*3,T=this.restNorm[w],A=this.restNorm[w+1],P=this.restNorm[w+2],C=Math.min(this.tmpBulge[S],o[S]*.35)-this.creep[S],R=this.restPos[w]+T*C,D=this.restPos[w+1]+A*C,N=this.restPos[w+2]+P*C,O=this.pos[w]-R,B=this.pos[w+1]-D,V=this.pos[w+2]-N,G=O*T+B*A+V*P,X=O-G*T,j=B-G*A,H=V-G*P,K=r[S]*(.45+.55*Math.min(1.4,o[S]/.02)),ot=.0016*K*K/f,vt=.001*K*K/f,dt=1/(1+ot/s),ut=1/(1+vt/s);this.pos[w]-=G*T*dt+X*ut,this.pos[w+1]-=G*A*dt+j*ut,this.pos[w+2]-=G*P*dt+H*ut}const M=45e-5/f/s,b=l.length;for(let x=0;x<b;x++){const S=a[x*2],w=a[x*2+1],T=r[S],A=r[w],P=T+A;if(P<=1e-4)continue;const L=S*3,C=w*3,R=this.pos[C]-this.pos[L],D=this.pos[C+1]-this.pos[L+1],N=this.pos[C+2]-this.pos[L+2],O=Math.hypot(R,D,N);if(O<1e-7)continue;const B=(O-l[x])/(O*(P+M)),V=T*B,G=A*B;this.pos[L]+=R*V,this.pos[L+1]+=D*V,this.pos[L+2]+=N*V,this.pos[C]-=R*G,this.pos[C+1]-=D*G,this.pos[C+2]-=N*G}for(let x=0;x<this.activeVerts.length;x++){const S=this.activeVerts[x],w=S*3,T=this.restNorm[w],A=this.restNorm[w+1],P=this.restNorm[w+2],L=this.pos[w]-this.restPos[w],C=this.pos[w+1]-this.restPos[w+1],R=this.pos[w+2]-this.restPos[w+2],D=L*T+C*A+R*P,N=o[S]*.85;if(D<-N){const O=-N-D;this.pos[w]+=T*O,this.pos[w+1]+=A*O,this.pos[w+2]+=P*O}}const E=1/n;for(let x=0;x<this.activeVerts.length;x++){const S=this.activeVerts[x],w=S*3,T=this.pos[w]-this.restPos[w],A=this.pos[w+1]-this.restPos[w+1],P=this.pos[w+2]-this.restPos[w+2],L=Math.hypot(T,A,P),C=Math.max(.012,o[S]*2.2);if(L>C){const R=C/L;this.pos[w]=this.restPos[w]+T*R,this.pos[w+1]=this.restPos[w+1]+A*R,this.pos[w+2]=this.restPos[w+2]+P*R}this.vel[w]=(this.pos[w]-this.prevPos[w])*E,this.vel[w+1]=(this.pos[w+1]-this.prevPos[w+1])*E,this.vel[w+2]=(this.pos[w+2]-this.prevPos[w+2])*E}}this.extForce.fill(0);const m=this.config.creepRate,_=1-Math.exp(-t*2.2*m),g=Math.exp(-t/Math.max(.3,this.config.creepRecoverySec));for(let p=0;p<this.vertCount;p++){const y=p*3,v=(this.pos[y]-this.restPos[y])*this.restNorm[y]+(this.pos[y+1]-this.restPos[y+1])*this.restNorm[y+1]+(this.pos[y+2]-this.restPos[y+2])*this.restNorm[y+2],M=v<0?-v:0;if(this.compression[p]=M,this.bulge[p]=v>0?v:0,m>0&&r[p]>.05){const E=Math.max(0,M-this.creep[p])>.001?Math.min(o[p]*.42,M*.52):0;E>this.creep[p]?this.creep[p]+=(E-this.creep[p])*_:(this.creep[p]*=g,this.creep[p]<1e-6&&(this.creep[p]=0))}else this.creep[p]=0}this.recomputeNormals(),this.bvh.refit()}commitExternalUpdate(t=!0){this.prevStepPos.set(this.pos),this.recomputeNormals(),t&&this.bvh.refit()}raycast(t){const e=this.bvh.raycastFirst(t,Mi);if(!e||e.faceIndex==null)return null;const n=e.faceIndex*3,s=this.data.indices[n],r=this.data.indices[n+1],o=this.data.indices[n+2],a=s*3,l=r*3,c=o*3;pl.set(this.pos[a],this.pos[a+1],this.pos[a+2]),ml.set(this.pos[l],this.pos[l+1],this.pos[l+2]),gl.set(this.pos[c],this.pos[c+1],this.pos[c+2]),Ge.getBarycoord(e.point,pl,ml,gl,kn);const u=this.norm[a]*kn.x+this.norm[l]*kn.y+this.norm[c]*kn.z,h=this.norm[a+1]*kn.x+this.norm[l+1]*kn.y+this.norm[c+1]*kn.z,d=this.norm[a+2]*kn.x+this.norm[l+2]*kn.y+this.norm[c+2]*kn.z,f=new F(u,h,d).normalize();return{point:e.point.clone(),normal:f,distance:e.distance}}stats(){let t=0,e=0,n=0,s=0,r=0;for(let o=0;o<this.vertCount;o++){const a=o*3,l=Math.hypot(this.pos[a]-this.restPos[a],this.pos[a+1]-this.restPos[a+1],this.pos[a+2]-this.restPos[a+2]);l>t&&(t=l),this.compression[o]>e&&(e=this.compression[o]),this.bulge[o]>n&&(n=this.bulge[o]),this.creep[o]>s&&(s=this.creep[o]),r+=this.vel[a]*this.vel[a]+this.vel[a+1]*this.vel[a+1]+this.vel[a+2]*this.vel[a+2]}return{maxDisplacementMm:t*1e3,maxCompressionMm:e*1e3,maxBulgeMm:n*1e3,maxCreepMm:s*1e3,rmsVelocity:Math.sqrt(r/Math.max(1,this.activeVerts.length))}}beginStep(){}endStep(){}query(t,e,n,s,r,o){Mp.set(t,e,n);const a=this.bvh.closestPointToPoint(Mp,b1,0,s+Math.max(.015,r+.004));if(!a)return!1;const l=a.faceIndex*3,c=this.data.indices[l],u=this.data.indices[l+1],h=this.data.indices[l+2],d=c*3,f=u*3,m=h*3;pl.set(this.pos[d],this.pos[d+1],this.pos[d+2]),ml.set(this.pos[f],this.pos[f+1],this.pos[f+2]),gl.set(this.pos[m],this.pos[m+1],this.pos[m+2]),Ge.getBarycoord(a.point,pl,ml,gl,kn);const _=kn.x,g=kn.y,p=kn.z;_l.set(this.norm[d],this.norm[d+1],this.norm[d+2]),xl.set(this.norm[f],this.norm[f+1],this.norm[f+2]),yl.set(this.norm[m],this.norm[m+1],this.norm[m+2]);let y=_l.x*_+xl.x*g+yl.x*p,v=_l.y*_+xl.y*g+yl.y*p,M=_l.z*_+xl.z*g+yl.z*p;const b=Math.hypot(y,v,M)||1;y/=b,v/=b,M/=b;const E=t-a.point.x,x=e-a.point.y,S=n-a.point.z,w=E*y+x*v+S*M-s;if(w>=r)return!1;o.distance=w,o.nx=y,o.ny=v,o.nz=M;const T=this.prevStepPos[d]*_+this.prevStepPos[f]*g+this.prevStepPos[m]*p,A=this.prevStepPos[d+1]*_+this.prevStepPos[f+1]*g+this.prevStepPos[m+1]*p,P=this.prevStepPos[d+2]*_+this.prevStepPos[f+2]*g+this.prevStepPos[m+2]*p;o.vx=a.point.x-T,o.vy=a.point.y-A,o.vz=a.point.z-P;const L=this.data.softness,C=this.data.thickness;return o.softness=.25+1.55*(L[c]*_+L[u]*g+L[h]*p),o.maxIndent=(C[c]*_+C[u]*g+C[h]*p)*.5,!0}recomputeNormals(){const t=this.pos,e=this.norm,n=this.data.indices;e.fill(0);for(let s=0;s<n.length;s+=3){const r=n[s]*3,o=n[s+1]*3,a=n[s+2]*3,l=t[o]-t[r],c=t[o+1]-t[r+1],u=t[o+2]-t[r+2],h=t[a]-t[r],d=t[a+1]-t[r+1],f=t[a+2]-t[r+2],m=c*f-u*d,_=u*h-l*f,g=l*d-c*h;e[r]+=m,e[r+1]+=_,e[r+2]+=g,e[o]+=m,e[o+1]+=_,e[o+2]+=g,e[a]+=m,e[a+1]+=_,e[a+2]+=g}for(let s=0;s<e.length;s+=3){const r=Math.hypot(e[s],e[s+1],e[s+2]);r>1e-8&&(e[s]/=r,e[s+1]/=r,e[s+2]/=r)}}}const Sp=1,bp=4,Ii=8,w1=64,Js=128,wp=1,ch=1024,T1=`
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

    // NB: 'target' is a reserved keyword in WGSL — naming this anchorPt.
    // (This exact identifier made the module fail to compile on the
    // user's Intel adapter while looking perfectly valid in review.)
    let anchorPt = rp.xyz - rn.xyz * creep;
    let delta = p - anchorPt;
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
`;class cc{vertCount;adapterName;device;integratePipeline;couplePipeline;bindGroup;uniformBuf;restDataBuf;posBuf;velBuf;posScratchBuf;metricsBuf;ropeContactBuf;nbrDataBuf;readSlots;uniformData=new ArrayBuffer(144);uniformU32=new Uint32Array(this.uniformData);uniformF32=new Float32Array(this.uniformData);restDataPacked;posInitPacked;ropePacked=new Float32Array(ch*4);readSeq=0;latestSeq=0;destroyed=!1;failed=!1;failReason="";pendingImpulse=null;latestPosVec4=null;latestMetricsVec4=null;hasFreshData=!1;get isHealthy(){return!this.destroyed&&!this.failed}get errorReason(){return this.failReason}constructor(t,e,n,s,r){this.device=t,this.adapterName=e,this.vertCount=n.restPositions.length/3;const o=this.vertCount*4*4;this.restDataPacked=new Float32Array(this.vertCount*8),this.posInitPacked=new Float32Array(this.vertCount*4),this.packRest(n,s,r);for(let f=0;f<this.vertCount;f++)this.posInitPacked[f*4]=s[f*3],this.posInitPacked[f*4+1]=s[f*3+1],this.posInitPacked[f*4+2]=s[f*3+2],this.posInitPacked[f*4+3]=0;const a=new Uint32Array(n.neighborOffsets.length+n.neighbors.length);a.set(n.neighborOffsets,0),a.set(n.neighbors,n.neighborOffsets.length),this.uniformBuf=t.createBuffer({size:144,usage:w1|Ii}),this.restDataBuf=t.createBuffer({size:o*2,usage:Js|Ii}),this.posBuf=t.createBuffer({size:o,usage:Js|bp|Ii}),this.velBuf=t.createBuffer({size:o,usage:Js|Ii}),this.posScratchBuf=t.createBuffer({size:o,usage:Js|Ii}),this.metricsBuf=t.createBuffer({size:o,usage:Js|bp|Ii}),this.ropeContactBuf=t.createBuffer({size:ch*4*4,usage:Js|Ii}),this.nbrDataBuf=t.createBuffer({size:Math.max(4,a.byteLength),usage:Js|Ii}),this.readSlots=[0,1,2].map(()=>({posBuf:t.createBuffer({size:o,usage:Sp|Ii}),metBuf:t.createBuffer({size:o,usage:Sp|Ii}),busy:!1,seq:0})),t.queue.writeBuffer(this.restDataBuf,0,this.restDataPacked),t.queue.writeBuffer(this.posBuf,0,this.posInitPacked),t.queue.writeBuffer(this.posScratchBuf,0,this.posInitPacked),t.queue.writeBuffer(this.velBuf,0,new Float32Array(this.vertCount*4)),t.queue.writeBuffer(this.nbrDataBuf,0,a);const l=t.createShaderModule({code:T1});l.getCompilationInfo?.().then(f=>{const m=f.messages.filter(_=>_.type==="error");m.length>0&&(this.failed=!0,this.failReason=`WGSL compile error L${m[0].lineNum}: ${m[0].message}`,console.error(`[SoftTissueGpuAccelerator] WGSL compilation failed on ${e}:`,f.messages.map(_=>`${_.type} L${_.lineNum}:${_.linePos} ${_.message}`).join(`
`)))}).catch(()=>{}),t.pushErrorScope?.("validation");const c=t,u=c.createBindGroupLayout({entries:[{binding:0,visibility:4,buffer:{type:"uniform"}},{binding:1,visibility:4,buffer:{type:"read-only-storage"}},{binding:2,visibility:4,buffer:{type:"storage"}},{binding:3,visibility:4,buffer:{type:"storage"}},{binding:4,visibility:4,buffer:{type:"storage"}},{binding:5,visibility:4,buffer:{type:"storage"}},{binding:6,visibility:4,buffer:{type:"read-only-storage"}},{binding:7,visibility:4,buffer:{type:"read-only-storage"}}]}),h=c.createPipelineLayout({bindGroupLayouts:[u]});this.integratePipeline=t.createComputePipeline({layout:h,compute:{module:l,entryPoint:"pass_integrate"}}),this.couplePipeline=t.createComputePipeline({layout:h,compute:{module:l,entryPoint:"pass_couple"}}),t.popErrorScope?.().then(f=>{f&&!this.failReason.startsWith("WGSL compile")&&(this.failed=!0,this.failReason=f.message,console.error("[SoftTissueGpuAccelerator] pipeline validation error:",f.message))}).catch(()=>{}),this.bindGroup=t.createBindGroup({layout:u,entries:[{binding:0,resource:{buffer:this.uniformBuf}},{binding:1,resource:{buffer:this.restDataBuf}},{binding:2,resource:{buffer:this.posBuf}},{binding:3,resource:{buffer:this.velBuf}},{binding:4,resource:{buffer:this.posScratchBuf}},{binding:5,resource:{buffer:this.metricsBuf}},{binding:6,resource:{buffer:this.ropeContactBuf}},{binding:7,resource:{buffer:this.nbrDataBuf}}]}),t.addEventListener?.("uncapturederror",f=>{this.failed=!0,this.failReason.startsWith("WGSL compile")||(this.failReason=f?.error?.message??"WebGPU uncapturederror"),console.error("[SoftTissueGpuAccelerator] WebGPU error, falling back to CPU:",this.failReason)})}static async create(t,e,n){const s=typeof navigator<"u"?navigator:null;if(!s?.gpu)return null;try{let r=null;for(const c of[{powerPreference:"high-performance"},void 0,{powerPreference:"low-power"}])if(r=await s.gpu.requestAdapter(c),r)break;if(!r)return null;const o=await r.requestDevice(),a=r.info,l=a?.description||a?.device||a?.vendor||"WebGPU GPU";return new cc(o,l,t,e,n)}catch{return null}}packRest(t,e,n){const s=this.vertCount;for(let r=0;r<s;r++){const o=r*3,a=r*8;this.restDataPacked[a]=e[o],this.restDataPacked[a+1]=e[o+1],this.restDataPacked[a+2]=e[o+2],this.restDataPacked[a+3]=t.thickness[r],this.restDataPacked[a+4]=n[o],this.restDataPacked[a+5]=n[o+1],this.restDataPacked[a+6]=n[o+2],this.restDataPacked[a+7]=t.softness[r]}}syncRestSurface(t,e,n){this.destroyed||(this.packRest(t,e,n),this.device.queue.writeBuffer(this.restDataBuf,0,this.restDataPacked))}reset(t){if(!this.destroyed){for(let e=0;e<this.vertCount;e++){const n=e*3,s=e*4;this.posInitPacked[s]=t[n],this.posInitPacked[s+1]=t[n+1],this.posInitPacked[s+2]=t[n+2],this.posInitPacked[s+3]=0}this.device.queue.writeBuffer(this.posBuf,0,this.posInitPacked),this.device.queue.writeBuffer(this.posScratchBuf,0,this.posInitPacked),this.device.queue.writeBuffer(this.velBuf,0,new Float32Array(this.vertCount*4)),this.pendingImpulse=null}}queueImpulse(t,e,n){this.pendingImpulse=[t,e,n]}dispatchStep(t,e,n,s=[]){if(this.destroyed)return;let r=0,o=1/0,a=1/0,l=1/0,c=-1/0,u=-1/0,h=-1/0,d=.012;for(const v of s){const M=v.contactDepths(),b=v.positions(),E=v.radius*2.2;E>d&&(d=E);for(let x=0;x<M.length&&r<ch;x++){const S=M[x];if(S<=1e-5)continue;const w=b[x*3],T=b[x*3+1],A=b[x*3+2],P=r*4;this.ropePacked[P]=w,this.ropePacked[P+1]=T,this.ropePacked[P+2]=A,this.ropePacked[P+3]=S,w<o&&(o=w),T<a&&(a=T),A<l&&(l=A),w>c&&(c=w),T>u&&(u=T),A>h&&(h=A),r++}}r>0&&(o-=d,a-=d,l-=d,c+=d,u+=d,h+=d,this.device.queue.writeBuffer(this.ropeContactBuf,0,this.ropePacked.subarray(0,r*4))),this.uniformU32[0]=this.vertCount,this.uniformU32[1]=Math.max(1,e.substeps),this.uniformU32[2]=n.mode,this.uniformU32[3]=this.pendingImpulse?1:0,this.uniformU32[4]=r,this.uniformU32[5]=this.vertCount+1,this.uniformU32[6]=0,this.uniformU32[7]=0,this.uniformF32[8]=t,this.uniformF32[9]=e.stiffness,this.uniformF32[10]=e.damping,this.uniformF32[11]=e.gravityScale,this.uniformF32[12]=e.bulgeStrength,this.uniformF32[13]=e.creepRate,this.uniformF32[14]=e.creepRecoverySec,this.uniformF32[15]=n.radius,this.uniformF32[16]=n.anchorX,this.uniformF32[17]=n.anchorY,this.uniformF32[18]=n.anchorZ,this.uniformF32[19]=n.strength,this.uniformF32[20]=n.targetX,this.uniformF32[21]=n.targetY,this.uniformF32[22]=n.targetZ,this.uniformF32[23]=d,this.pendingImpulse?(this.uniformF32[24]=this.pendingImpulse[0],this.uniformF32[25]=this.pendingImpulse[1],this.uniformF32[26]=this.pendingImpulse[2],this.uniformF32[27]=0,this.pendingImpulse=null):(this.uniformF32[24]=0,this.uniformF32[25]=0,this.uniformF32[26]=0,this.uniformF32[27]=0),this.uniformF32[28]=r>0?o:0,this.uniformF32[29]=r>0?a:0,this.uniformF32[30]=r>0?l:0,this.uniformF32[31]=0,this.uniformF32[32]=r>0?c:0,this.uniformF32[33]=r>0?u:0,this.uniformF32[34]=r>0?h:0,this.uniformF32[35]=0,this.device.queue.writeBuffer(this.uniformBuf,0,this.uniformData);const f=Math.ceil(this.vertCount/64),m=this.device.createCommandEncoder(),_=m.beginComputePass();_.setPipeline(this.integratePipeline),_.setBindGroup(0,this.bindGroup),_.dispatchWorkgroups(f),_.end();const g=m.beginComputePass();g.setPipeline(this.couplePipeline),g.setBindGroup(0,this.bindGroup),g.dispatchWorkgroups(f),g.end();const p=this.readSlots.find(v=>!v.busy),y=this.vertCount*4*4;p&&(p.busy=!0,p.seq=++this.readSeq,m.copyBufferToBuffer(this.posBuf,0,p.posBuf,0,y),m.copyBufferToBuffer(this.metricsBuf,0,p.metBuf,0,y)),this.device.queue.submit([m.finish()]),p&&Promise.all([p.posBuf.mapAsync(wp),p.metBuf.mapAsync(wp)]).then(()=>{if(!this.destroyed){if(p.seq>this.latestSeq){const v=new Float32Array(p.posBuf.getMappedRange()),M=new Float32Array(p.metBuf.getMappedRange());this.latestPosVec4||(this.latestPosVec4=new Float32Array(v.length)),this.latestMetricsVec4||(this.latestMetricsVec4=new Float32Array(M.length)),this.latestPosVec4.set(v),this.latestMetricsVec4.set(M),this.latestSeq=p.seq,this.hasFreshData=!0}p.posBuf.unmap(),p.metBuf.unmap(),p.busy=!1}}).catch(v=>{this.failed=!0,this.failReason=v instanceof Error?v.message:String(v),console.error("[SoftTissueGpuAccelerator] Readback failed, falling back to CPU:",this.failReason),p.busy=!1})}consumeLatest(t,e,n,s){if(!this.hasFreshData||!this.latestPosVec4||!this.latestMetricsVec4)return!1;this.hasFreshData=!1;const r=this.latestPosVec4,o=this.latestMetricsVec4,a=this.vertCount,l=r[1],c=r[Math.floor(a/2)*4+1];if(!Number.isFinite(l)||!Number.isFinite(c)||Math.abs(l)<1e-4&&Math.abs(c)<1e-4)return!1;for(let u=0;u<a;u++){const h=u*3,d=u*4;t[h]=r[d],t[h+1]=r[d+1],t[h+2]=r[d+2],e[u]=o[d],n[u]=o[d+1],s[u]=o[d+2]}return!0}dispose(){this.destroyed=!0,this.uniformBuf.destroy(),this.restDataBuf.destroy(),this.posBuf.destroy(),this.velBuf.destroy(),this.posScratchBuf.destroy(),this.metricsBuf.destroy(),this.ropeContactBuf.destroy(),this.nbrDataBuf.destroy();for(const t of this.readSlots)t.posBuf.destroy(),t.metBuf.destroy();this.device.destroy()}}function E1(i,t,e,n){for(const s of Object.keys(t)){const r=i[s]??0,o=t[s]-r,a=e*(n?.[s]??1);i[s]=Math.abs(o)<=a?t[s]:r+Math.sign(o)*a}}function A1(){const i=new Set,t=new Map,e=new Map,n=.0015,s=.05;return{scales(r){const o={};for(const a of Object.keys(r))o[a]=i.has(a)?s:1;return o},observe(r,o,a){for(const l of Object.keys(a)){const c=a[l],u=t.get(l);(u===void 0||Math.abs(c-u)>1e-4)&&(i.delete(l),e.set(l,0),t.set(l,c));const h=(o[l]??0)-(r[l]??0),d=c-(r[l]??0);if(Math.abs(h)>n&&(Math.abs(d)<1e-9||Math.sign(h)===-Math.sign(d)))i.add(l),e.set(l,0);else if(i.has(l))if(Math.abs(h)<=n){const m=(e.get(l)??0)+1;e.set(l,m),m>=3&&i.delete(l)}else e.set(l,0)}}}}const Tp=new F,Ep=new F,R1=new F;function Kl(i,t,e){return ra(i,Tp,Ep),e.copy(Tp).lerp(Ep,t)}function Jl(i,t){const e=i.find(n=>n.name===t);if(!e)throw new Error(`unknown body part "${t}"`);return e}function xg(i,t){const e=Kl(Jl(i,t.partA),t.atA,R1),n=Kl(Jl(i,t.partB),t.atB,new F);return e.distanceTo(n)}function P1(i,t){return xg(i,t)-t.maxDistance}function tr(i,t,e,n,s,r,o=1){const a={id:t,partA:e,atA:n,partB:s,atB:r,maxDistance:0};return a.maxDistance=xg(i,a)*o,a}const rs={id:"double-column-wrists",partA:"forearmL",atA:.85,partB:"forearmR",atB:.85},os={id:"double-column-ankles",partA:"shinL",atA:.85,partB:"shinR",atB:.85};function C1(i,t=1){return[rs,os,{id:"hogtie-connector-l",partA:"forearmL",atA:.85,partB:"shinL",atB:.9},{id:"hogtie-connector-r",partA:"forearmR",atA:.85,partB:"shinR",atB:.9}].map(n=>tr(i,n.id,n.partA,n.atA,n.partB,n.atB,t))}function L1(i,t=1){return[rs,{id:"tk-chest-l",partA:"forearmL",atA:.5,partB:"torso",atB:.8},{id:"tk-chest-r",partA:"forearmR",atA:.5,partB:"torso",atB:.8}].map(n=>tr(i,n.id,n.partA,n.atA,n.partB,n.atB,t))}function I1(i,t=1){return[os,{id:"ebi-connector-l",partA:"shinL",atA:.9,partB:"torso",atB:.75},{id:"ebi-connector-r",partA:"shinR",atA:.9,partB:"torso",atB:.75}].map(n=>tr(i,n.id,n.partA,n.atA,n.partB,n.atB,t))}function D1(i){return{id:`futomomo-${i}`,partA:`shin${i}`,atA:.9,partB:`thigh${i}`,atB:.1}}const Ap=new F,Rp=new F,Pp=new F,Cp=new F,N1=new F,F1=new F,Lp=new F,Ip=new F,hh=[0,0];function Nl(i,t){const e=[],n=i.parts;if(t.ties)for(const s of t.ties)Kl(Jl(n,s.partA),s.atA,Lp),Kl(Jl(n,s.partB),s.atB,Ip),e.push({key:`tie:${s.id}`,value:Lp.distanceTo(Ip)-s.maxDistance});if(t.selfCollision!==!1){const s=t.selfCollision??{},r=s.radiusScale??.92,o=s.touchAllowance??.02,a=s.collideAllowance??.006;for(let l=0;l<n.length;l++)for(let c=l+1;c<n.length;c++){const u=n[l],h=n[c],d=dg(u.name,h.name);if(d==="ignore")continue;ra(u,Ap,Rp),ra(h,Pp,Cp);const f=Math.sqrt(fg(Ap,Rp,Pp,Cp,N1,F1,hh)),m=De(u,hh[0])*r,_=De(h,hh[1])*r,g=d==="touch"?o:a;e.push({key:`sc:${u.name}|${h.name}`,value:m+_-f-g})}}return e}function U1(i,t={}){let e={value:0,key:null};for(const n of Nl(i,t))n.value>e.value&&(e={value:n.value,key:n.key});return e}function Dp(i,t,e={}){const n=e.iterations??10,s=e.gain??.8,r=e.tolerance??.0015,o=e.fdStep??.01,a=e.maxStepPerKey??.1,l=Object.keys(t),c=()=>{i.setPose(t),i.updatePartsOnly()};c();let u=Nl(i,e),h=Math.max(0,...u.map(_=>_.value)),d=null,f=Number.POSITIVE_INFINITY,m=0;for(;h>r&&m<n;){m++;const _=u.filter(p=>p.value>r);if(_.length===0)break;if(!d||h>.7*f){d=new Map;for(const p of l){const y=t[p];t[p]=y+o,c();const v=Nl(i,e);t[p]=y;for(const M of _){const b=v.find(x=>x.key===M.key);if(!b)continue;let E=d.get(M.key);E||(E=new Float64Array(l.length),d.set(M.key,E)),E[l.indexOf(p)]=(b.value-M.value)/o}}c()}f=h;const g=new Float64Array(l.length);for(const p of _){const y=d.get(p.key);if(!y)continue;let v=0;for(let b=0;b<l.length;b++)v+=y[b]*y[b];if(v<1e-9)continue;const M=-s*p.value/(v+1e-6);for(let b=0;b<l.length;b++)g[b]+=y[b]*M}for(let p=0;p<l.length;p++){const y=Fe.clamp(g[p],-a,a);t[l[p]]+=y;const v=e.limits?.[l[p]];v&&(t[l[p]]=Fe.clamp(t[l[p]],v.min,v.max))}c(),u=Nl(i,e),h=Math.max(0,...u.map(p=>p.value))}return{maxViolation:h,iterationsUsed:m,converged:h<=r}}const B1=[{id:"light",maxPa:1960},{id:"comfort",maxPa:3920},{id:"above-comfort",maxPa:5880},{id:"discomfort",maxPa:9800},{id:"high",maxPa:Number.POSITIVE_INFINITY}];function Np(i){for(const t of B1)if(i<=t.maxPa)return t.id;return"high"}function O1(i,t,e=45){if(t<=0||i<=0)return 1;const n=2*t*Math.tan(e*Math.PI/180);return i/(i+n)}const Fp={ok:0,note:1,warn:2};function k1(i){const t=[],e=(r,o,a={})=>t.push({code:r,severity:o,values:a});if(i.ropes.length===0)return e("no-ropes","note"),{findings:t,overall:"note"};const n=i.garment?O1(i.garment.ropeDiameterMm/1e3,i.garment.thicknessMm/1e3):1;for(const r of i.ropes){const o=r.peakPressurePa*n,a=Np(o);e("pressure",a==="light"||a==="comfort"?"ok":a==="above-comfort"?"note":"warn",{peakKpa:Math.round(r.peakPressurePa/100)/10,band:a,...i.garment?{garment:i.garment.label,skinPeakKpa:Math.round(o/100)/10,attenuationPct:Math.round((1-n)*100)}:{}}),r.knot?r.knot.state==="locked"?e("knot-locked","ok",{kind:r.knot.kind,latched:r.knot.latchedLocking,locking:r.knot.lockingPairs}):r.knot.state==="friction-held"?e("knot-friction","note",{kind:r.knot.kind,maxSlipMm:r.knot.maxSlipMm}):e("knot-slipping","warn",{kind:r.knot.kind,maxSlipMm:r.knot.maxSlipMm}):e("knot-none","note");const c=r.maxDepthMm<=4.5?"ok":r.maxDepthMm<=8?"note":"warn";e("penetration",c,{maxMm:Math.round(r.maxDepthMm*10)/10})}if(i.pressureZone&&i.pressureZone.peakPa>0){const r=i.pressureZone.peakPa*n,o=Np(r);e("pressure-zone",o==="light"||o==="comfort"?"ok":o==="above-comfort"?"note":"warn",{part:i.pressureZone.part,peakKpa:Math.round(i.pressureZone.peakPa/100)/10,doseKpaS:Math.round(i.pressureZone.dosePaS/100)/10,...i.garment?{garment:i.garment.label,skinPeakKpa:Math.round(r/100)/10,skinDoseKpaS:Math.round(i.pressureZone.dosePaS*n/100)/10,attenuationPct:Math.round((1-n)*100)}:{}})}if(i.ties.length>0){const r=i.ties.reduce((a,l)=>l.violationMm>a.violationMm?l:a),o=r.violationMm<=2?"ok":r.violationMm<=10?"note":"warn";e("tie",o,{id:r.id,worstMm:Math.round(r.violationMm*10)/10,count:i.ties.length})}if(i.selfCollision){const r=i.selfCollision.depthMm<=4?"ok":"warn";e("self-collision",r,{a:i.selfCollision.a,b:i.selfCollision.b,depthMm:Math.round(i.selfCollision.depthMm*10)/10})}const s=t.reduce((r,o)=>Fp[o.severity]>Fp[r]?o.severity:r,"ok");return{findings:t,overall:s}}const Xo=16,Cs=24,Nr=Xo*Cs,z1=Xo,V1=Cs;class H1{grids=new Map;record(t,e,n,s,r){if(!(s>0)||!(r>0))return;let o=this.grids.get(t);o||(o={peak:new Float32Array(Nr),dose:new Float32Array(Nr)},this.grids.set(t,o));const a=Math.min(Xo-1,Math.max(0,Math.floor(e*Xo))),l=(n/(Math.PI*2)%1+1)%1,c=Math.floor(l*Cs)%Cs,u=a*Cs+c;s>o.peak[u]&&(o.peak[u]=s),o.dose[u]+=s*r}zoneAt(t,e,n){const s=Math.floor(e/Cs),r=e%Cs;return{part:t,t:(s+.5)/Xo,thetaDeg:(r+.5)/Cs*360,peakPa:n.peak[e],dosePaS:n.dose[e]}}worst(){let t=null;for(const[e,n]of this.grids)for(let s=0;s<Nr;s++)n.peak[s]>0&&(t===null||n.peak[s]>t.peakPa)&&(t=this.zoneAt(e,s,n));return t}topZones(t=5){const e=[];for(const[n,s]of this.grids)for(let r=0;r<Nr;r++)s.peak[r]>0&&e.push(this.zoneAt(n,r,s));return e.sort((n,s)=>s.peakPa-n.peakPa||s.dosePaS-n.dosePaS),e.slice(0,t)}partPeak(t){const e=this.grids.get(t);if(!e)return 0;let n=0;for(let s=0;s<Nr;s++)e.peak[s]>n&&(n=e.peak[s]);return n}reset(){this.grids.clear()}gridFor(t){return this.grids.get(t)??null}maxDose(){let t=0;for(const e of this.grids.values())for(let n=0;n<Nr;n++)e.dose[n]>t&&(t=e.dose[n]);return t}}const G1=9800,W1=.0045,ko=z1,xi=V1;function X1(i){const t=Math.min(1,Math.max(0,i));if(t<.5){const n=t*2;return[.2*(1-n)+.3*n,.5*(1-n)+.95*n,1*(1-n)+.25*n]}const e=(t-.5)*2;return[.3*(1-e)+1*e,.95*(1-e)+.2*e,.25*(1-e)+.1*e]}function q1(i,t,e,n){const s=t==="peak"?G1:Math.max(1,e);for(let r=0;r<ko*xi;r++){const o=i?t==="peak"?i.peak[r]:i.dose[r]:0,a=r*4;if(!(o>0)){n[a]=0,n[a+1]=0,n[a+2]=0,n[a+3]=0;continue}const l=Math.min(1,o/s),[c,u,h]=X1(l);n[a]=c,n[a+1]=u,n[a+2]=h,n[a+3]=.25+.65*l}}class $1{object=new ai;material=new Kn({vertexColors:!0,transparent:!0,depthWrite:!1});overlays=new Map;constructor(){this.object.frustumCulled=!1,this.object.visible=!1}syncParts(t){const e=new Set(t.map(n=>n.name));for(const[n,s]of this.overlays)e.has(n)||(this.object.remove(s.mesh),s.mesh.geometry.dispose(),this.overlays.delete(n));for(const n of t){const s=this.overlays.get(n.name);if(s&&s.part===n)continue;s&&(this.object.remove(s.mesh),s.mesh.geometry.dispose(),this.overlays.delete(n.name));const r=ko*xi,o=new Float32Array(r*3),a=new Float32Array(r*4);for(let h=0;h<ko;h++){const d=(h+.5)/ko,f=De(n,d)+W1;for(let m=0;m<xi;m++){const _=(m+.5)/xi*Math.PI*2,g=(h*xi+m)*3;o[g]=f*Math.cos(_),o[g+1]=d*n.length,o[g+2]=f*Math.sin(_)}}const l=[];for(let h=0;h<ko-1;h++)for(let d=0;d<xi;d++){const f=(d+1)%xi,m=h*xi+d,_=h*xi+f,g=(h+1)*xi+d,p=(h+1)*xi+f;l.push(m,g,p,m,p,_)}const c=new ze;c.setAttribute("position",new he(o,3)),c.setAttribute("color",new he(a,4).setUsage(ci)),c.setIndex(l);const u=new Ue(c,this.material);u.matrixAutoUpdate=!1,u.frustumCulled=!1,u.renderOrder=5,this.object.add(u),this.overlays.set(n.name,{part:n,mesh:u,colors:a})}}update(t,e){const n=t.maxDose();for(const s of this.overlays.values()){q1(t.gridFor(s.part.name),e,n,s.colors);const r=s.mesh.geometry.getAttribute("color");r.needsUpdate=!0}}updateMatrices(){for(const t of this.overlays.values())t.mesh.matrix.copy(t.part.matrix),t.mesh.matrixWorldNeedsUpdate=!0}setVisible(t){this.object.visible=t}dispose(){for(const t of this.overlays.values())t.mesh.geometry.dispose();this.overlays.clear(),this.material.dispose()}}function Y1(i,t,e={}){const n=e.stepDeg??2,s=e.maxDeg??90,r=e.tolerance??.002,o=n*Math.PI/180,a=Math.max(1,Math.round(s/n)),l={...t},c={},u=(h,d)=>{for(let f=1;f<=a;f++){const m={...l,[h]:l[h]+d*o*f};i.setPose(m),i.updatePartsOnly();const _=U1(i,e);if(_.value>r)return{degrees:(f-1)*n,blocker:_.key,capped:!1}}return{degrees:a*n,blocker:null,capped:!0}};for(const h of Object.keys(l))c[h]={plus:u(h,1),minus:u(h,-1)};return i.setPose(l),i.updatePartsOnly(),c}const Fr={shoulderL:-.05,shoulderR:-.05},K1={shoulderL:0,shoulderR:0,shoulderL_fwd:-.65,shoulderR_fwd:-.65,shoulderL_rot:.3,shoulderR_rot:.3,elbowL:2.4,elbowR:2.4},yg={crisscross:{},helix:{},figure8_wrists:{fixedPart:"forearmL",pose:{shoulderL:-.2,shoulderR:-.2,shoulderL_fwd:.5,shoulderR_fwd:.5,shoulderL_rot:.5,shoulderR_rot:.5,elbowL:2,elbowR:2},turns:3,from:.65,to:.92},figure8_thighs:{fixedPart:"thighL",pose:{hipL:-.12,hipR:-.12},turns:3,from:.25,to:.75},figure8_shins:{fixedPart:"shinL",pose:{hipL:-.3,hipR:-.3,kneeL:2.2,kneeR:2.2},turns:3,from:.6,to:.92},torso_harness:{fixedPart:"torso",pose:{...Fr},turns:3,from:.15,to:.85},arms_torso:{fixedPart:"torso",pose:{...Fr},turns:3,from:.2,to:.8},futomomo:{allowedParts:["thighL","thighR"],poseFor:i=>{const t=i.endsWith("R")?"R":"L";return{[`hip${t}`]:-.15,[`knee${t}`]:2.6}},turns:3,from:.45,to:.75},shinju:{fixedPart:"torso",pose:{...Fr},turns:2,from:.15,to:.85},takatekote:{fixedPart:"torso",pose:{...K1},turns:2,from:.45,to:.95},hishi:{fixedPart:"torso",pose:{...Fr},turns:3,from:.1,to:.9},mermaid:{fixedPart:"thighL",pose:{...Fr},turns:4,from:.1,to:.9},ebi:{fixedPart:"torso",pose:{...Fr,hipL:-2.05,hipR:-2.05,kneeL:1.7,kneeR:1.7,spine:.8},turns:2,from:.15,to:.85}};function vg(i,t){return i.poseFor?i.poseFor(t):i.pose??{}}class J1{caches;constructor(t){this.caches=t.map(e=>{const n={part:e,invMatrix:new Vt,prevMatrix:new Vt().copy(e.matrix),m00:1,m01:0,m02:0,m10:0,m11:1,m12:0,m20:0,m21:0,m22:1,i00:1,i01:0,i02:0,i03:0,i10:0,i11:1,i12:0,i13:0,i20:0,i21:0,i22:1,i23:0,p00:1,p01:0,p02:0,p03:0,p10:0,p11:1,p12:0,p13:0,p20:0,p21:0,p22:1,p23:0};return this.syncCache(n,e.matrix),this.syncPrevCache(n,e.matrix),n})}beginStep(){for(const t of this.caches)this.syncCache(t,t.part.matrix)}endStep(){for(const t of this.caches)t.prevMatrix.copy(t.part.matrix),this.syncPrevCache(t,t.prevMatrix)}query(t,e,n,s,r,o){let a=r,l=null,c=0,u=0,h=0,d=0,f=0,m=0;for(let x=0;x<this.caches.length;x++){const S=this.caches[x],w=S.i00*t+S.i01*e+S.i02*n+S.i03,T=S.i10*t+S.i11*e+S.i12*n+S.i13,A=S.i20*t+S.i21*e+S.i22*n+S.i23,P=S.part.length,L=T<0?0:T>P?P:T,C=P>1e-6?L/P:0,R=De(S.part,C),D=w,N=T-L,O=A,B=Math.hypot(D,N,O),V=B-(R+s);if(V<a)if(a=V,l=S,c=w,u=T,h=A,B>1e-8){const G=1/B;d=D*G,f=N*G,m=O*G}else d=1,f=0,m=0}if(l===null)return!1;const _=l,g=_.m00*d+_.m01*f+_.m02*m,p=_.m10*d+_.m11*f+_.m12*m,y=_.m20*d+_.m21*f+_.m22*m,v=Math.hypot(g,p,y)||1;o.distance=a,o.nx=g/v,o.ny=p/v,o.nz=y/v;const M=_.p00*c+_.p01*u+_.p02*h+_.p03,b=_.p10*c+_.p11*u+_.p12*h+_.p13,E=_.p20*c+_.p21*u+_.p22*h+_.p23;return o.vx=t-M,o.vy=e-b,o.vz=n-E,!0}syncCache(t,e){const n=e.elements;t.m00=n[0],t.m01=n[4],t.m02=n[8],t.m10=n[1],t.m11=n[5],t.m12=n[9],t.m20=n[2],t.m21=n[6],t.m22=n[10],t.invMatrix.copy(e).invert();const s=t.invMatrix.elements;t.i00=s[0],t.i01=s[4],t.i02=s[8],t.i03=s[12],t.i10=s[1],t.i11=s[5],t.i12=s[9],t.i13=s[13],t.i20=s[2],t.i21=s[6],t.i22=s[10],t.i23=s[14]}syncPrevCache(t,e){const n=e.elements;t.p00=n[0],t.p01=n[4],t.p02=n[8],t.p03=n[12],t.p10=n[1],t.p11=n[5],t.p12=n[9],t.p13=n[13],t.p20=n[2],t.p21=n[6],t.p22=n[10],t.p23=n[14]}}const is=(i,t,e)=>new F(i*Math.cos(e),t,i*Math.sin(e));function Mg(i,t,e,n,s,r,o){const a=n,l=r[r.length-1],c=Math.atan2(l.z,l.x),u=l.y,h=(t.to-t.from)*i.length/Math.max(1,t.turns),d=S=>De(i,Fe.clamp(S/i.length,0,1))+a,f=S=>d(S)-t.interference,m=[],_=[],g=[],p=S=>(m.push(S),m.length-1);if(e==="lark"){const S=m.length,w=s/Math.max(.01,d(u));let T=c,A=u;const P=Math.floor(Math.PI*2*.92/w);for(let B=0;B<=P;B++)T=c+B*w,A=u+h*.3*(B/P),p(is(f(A),A,T));const L=S+Math.floor(P/2);let C=-1;const R=6;for(let B=1;B<=R;B++){const V=B/R;T+=w*.8;const G=A-h*.22*V,X=f(G)+(d(G)+.2*a-f(G))*Math.sin(V*Math.PI/2),j=p(is(X,G,T));B===Math.floor(R/2)&&(C=j),A=G}const D=7;let N=-1;for(let B=1;B<=D;B++){const V=B/D;T+=w*.8;const G=A+h*.1*V,X=d(G)+.2*a+(f(G)+.3*a-d(G)-.2*a)*V,j=p(is(X,G,T));B===Math.floor(D/2)&&(N=j),A=G}const O=m[S+1].clone();_.push({coreLocal:C,otherPos:O,otherIsBase:!1,phi:Math.PI,locking:!0,sign:1}),_.push({coreLocal:C+2,otherPos:l.clone(),otherIsBase:!0,phi:Math.PI/2,locking:!0,sign:1}),_.push({coreLocal:N,otherPos:m[L].clone(),otherIsBase:!1,phi:Math.PI/2,locking:!1,sign:1})}else{const S=e==="hitch"?1:2;let w=c,T=u;for(let A=0;A<S;A++){const P=e==="square"&&A===1?-1:1;g.push(P);const L=w+.18*P,C=u-h+(L-c)*(h/(Math.PI*2)),R=f(C),D=2*a*.92,N=3,O=A===0?l.clone():m[m.length-1].clone();for(let j=1;j<=N;j++){const H=j/N,K=w+(L-w)*H,ot=Fe.lerp(Math.hypot(O.x,O.z),R,H),vt=Fe.lerp(O.y,C+D,H);p(is(ot,vt,K))}const B=.55;let V=-1,G=-1;for(let j=B;j<Math.PI*2-1e-6;j+=B){const H=R+D*Math.sin(P*j),K=C+D*Math.cos(P*j),ot=p(is(H,K,L));Math.abs(j-Math.PI*1.5)<B/2+.01&&(V=ot),Math.abs(j-Math.PI)<B/2+.01&&(G=ot)}p(is(R,C+D,L));const X=is(R,C,L);V>=0&&_.push({coreLocal:V,otherPos:X,otherIsBase:!0,phi:Math.PI,locking:!0,sign:P}),G>=0&&_.push({coreLocal:G,otherPos:X,otherIsBase:!0,phi:Math.PI/2,locking:!0,sign:P}),w=L+.37*P,T=C+D}for(let A=1;A<=4;A++)w+=.06,T+=s*.8,p(is(f(T)+.4*a,T,w))}const y=m.map(S=>{const w=Math.hypot(S.x,S.z),T=d(S.y),A=T+(w-T)*1.2+a*.3,P=Math.atan2(S.z,S.x);return is(A,u+(S.y-u)*1.06,P)}),v=r.length,M=[...r,...m],b=(S,w,T)=>{let A=-1,P=1/0;for(let L=w;L<=T;L++){const C=M[L].distanceToSquared(S);C<P&&(P=C,A=L)}return A},E=[];for(const S of _){const w=v+S.coreLocal,T=S.otherIsBase?b(S.otherPos,Math.max(0,v-90),v-1):b(S.otherPos,v,v+m.length-1);T>=0&&T!==w&&E.push({a:w,b:T,phi:S.phi,locking:S.locking,sign:S.sign})}const x=E.filter(S=>S.locking).reduce((S,w)=>S+w.phi,0);return{tight:M,rest:[...o,...y],meta:{kind:e,pairs:E,coreStart:v,coreEnd:v+m.length-1,lockingPhi:x,halfChirality:g}}}function Up(i,t,e){if(e<=i[0])return t[0];for(let n=1;n<i.length;n++)if(e<=i[n]){const s=i[n]-i[n-1],r=s>1e-9?(e-i[n-1])/s:0;return t[n-1]+(t[n]-t[n-1])*r}return t[t.length-1]}function Bp(i,t,e,n,s=-t.interference){const r=t.turns*Math.PI*2,o=[],a=Math.round(t.turns),l=_=>_!==void 0&&Math.abs(t.turns-a)<1e-6&&a>=1&&_.length===a,c=l(t.turnPos),u=s<0&&l(t.turnTight),h=[0];for(let _=0;_<a;_++)h.push(_+.5);h.push(t.turns);const d=c?[t.from,...t.turnPos,t.to]:null,f=u?[t.turnTight[0],...t.turnTight,t.turnTight[a-1]]:null;let m=0;for(;m<=r;){const _=m/(Math.PI*2),g=d?Up(h,d,_):t.from+(t.to-t.from)*(m/r),p=De(i,g)+e,y=f?s*Fe.clamp(Up(h,f,_),0,3):s,v=p+y;o.push(v*Math.cos(m),g*i.length,v*Math.sin(m)),m+=n/Math.max(.005,p-t.interference)}return new Float32Array(o)}function vl(i,t){const e=new Float32Array(t.length),n=new F;for(let s=0;s<t.length;s+=3)n.set(t[s],t[s+1],t[s+2]).applyMatrix4(i.matrix),e[s]=n.x,e[s+1]=n.y,e[s+2]=n.z;return e}function jn(i,t,e){if(i.length<2)return new Float32Array(0);const n=new Float64Array(i.length);for(let c=1;c<i.length;c++)n[c]=n[c-1]+i[c].distanceTo(i[c-1]);const s=n[i.length-1],r=e??Math.max(2,Math.round(s/t)),o=new Float32Array((r+1)*3);let a=0;const l=new F;for(let c=0;c<=r;c++){const u=c/r*s;for(;a+1<i.length-1&&n[a+1]<u;)a++;const h=n[a+1]-n[a],d=h>1e-9?(u-n[a])/h:0;l.lerpVectors(i[a],i[a+1],d),o[c*3]=l.x,o[c*3+1]=l.y,o[c*3+2]=l.z}return o}function Z1(i,t,e,n,s){const r=Math.max(1,t.turns),o=r*Math.PI*2,a=[],l=[],c=t.crossFlip?-1:1,u=(f,m)=>{const _=Math.max(24,Math.round(r*.28/n));for(let g=0;g<=_;g++){if(!f&&g===0)continue;const p=g/_,y=f?t.from+(t.to-t.from)*p:t.to+(t.from-t.to)*p,v=c*(f?p*o:o*(1+p)),M=De(i,y)+e+m,b=M+s,E=Math.max(.005,M-t.interference),x=y*i.length,S=Math.cos(v),w=Math.sin(v);a.push(new F(b*S,x,b*w).applyMatrix4(i.matrix)),l.push(new F(E*S,x,E*w).applyMatrix4(i.matrix))}};u(!0,0),u(!1,e*.4);const h=jn(a,n),d=h.length/3-1;return{restingWorld:h,tightWorld:jn(l,n,d),startPart:i,endPart:i,parts:[i]}}function uh(i,t,e,n,s,r){const o=Math.max(1,e.turns),a=e.from,l=e.to;new F(0,a*i.length,0).applyMatrix4(i.matrix),new F(0,a*t.length,0).applyMatrix4(t.matrix);const c=new F().setFromMatrixColumn(i.matrix,1).normalize(),u=new F().setFromMatrixColumn(t.matrix,1).normalize(),h=c.clone().add(u).normalize();h.lengthSq()<1e-6&&h.copy(c);const d=[],f=[],_=o*48;for(let y=0;y<=_;y++){const v=y/_,M=v*o%1,b=a+(l-a)*v,E=new F(0,b*i.length,0).applyMatrix4(i.matrix),x=new F(0,b*t.length,0).applyMatrix4(t.matrix),S=x.clone().sub(E),w=S.length();w>1e-6?S.divideScalar(w):S.set(1,0,0);const T=new F().crossVectors(S,h).normalize(),A=De(i,b)+n,P=De(t,b)+n,L=Math.max(.005,A-e.interference),C=Math.max(.005,P-e.interference),R=new F,D=new F;if(M<.35){const N=Math.PI*.5+M/.35*Math.PI,O=Math.cos(N),B=Math.sin(N);R.copy(E).addScaledVector(S,(A+r)*O).addScaledVector(T,(A+r)*B),D.copy(E).addScaledVector(S,L*O).addScaledVector(T,L*B)}else if(M<.5){const N=(M-.35)/.15,O=E.clone().addScaledVector(T,-(A+r)),B=x.clone().addScaledVector(T,P+r);R.lerpVectors(O,B,N);const V=E.clone().addScaledVector(T,-L),G=x.clone().addScaledVector(T,C);D.lerpVectors(V,G,N)}else if(M<.85){const N=Math.PI*.5-(M-.5)/.35*Math.PI,O=Math.cos(N),B=Math.sin(N);R.copy(x).addScaledVector(S,(P+r)*O).addScaledVector(T,(P+r)*B),D.copy(x).addScaledVector(S,C*O).addScaledVector(T,C*B)}else{const N=(M-.85)/.15,O=x.clone().addScaledVector(T,-(P+r)),B=E.clone().addScaledVector(T,A+r);R.lerpVectors(O,B,N);const V=x.clone().addScaledVector(T,-C),G=E.clone().addScaledVector(T,L);D.lerpVectors(V,G,N)}d.push(R),f.push(D)}const g=jn(d,s),p=g.length/3-1;return{restingWorld:g,tightWorld:jn(f,s,p),startPart:i,endPart:t,parts:[i,t]}}function j1(i,t,e,n,s){const r=Math.max(2,t.turns),o=[],a=[],l=(h,d)=>{const f=Math.max(48,Math.round(r*.7/n));for(let m=0;m<=f;m++){if(!h&&m===0)continue;const _=m/f,g=h?t.from+(t.to-t.from)*_:t.to+(t.from-t.to)*_,p=(h?_:1+_)*r*Math.PI*2,y=De(i,g)+e+d,v=y*1.32,M=y*.92,b=g*i.length,E=Math.cos(p),x=Math.sin(p);o.push(new F((v+s)*E,b,(M+s)*x).applyMatrix4(i.matrix)),a.push(new F(Math.max(.01,v-t.interference)*E,b,Math.max(.01,M-t.interference)*x).applyMatrix4(i.matrix))}};l(!0,0),l(!1,e*.4);const c=jn(o,n),u=c.length/3-1;return{restingWorld:c,tightWorld:jn(a,n,u),startPart:i,endPart:i,parts:[i]}}function Q1(i,t,e,n,s,r,o){const a=Math.max(2,n.turns),l=[],c=[],u=i.matrix.clone().invert(),h=new F(0,t.length*.5,0).applyMatrix4(t.matrix).applyMatrix4(u),d=new F(0,e.length*.5,0).applyMatrix4(e.matrix).applyMatrix4(u),f=Math.max(.16,.5*Math.abs(h.x-d.x)+t.radiusA+s),m=.5*(h.z+d.z)*.4,_=(y,v)=>{const M=Math.max(64,Math.round(a*.95/r));for(let b=0;b<=M;b++){if(!y&&b===0)continue;const E=b/M,x=y?n.from+(n.to-n.from)*E:n.to+(n.from-n.to)*E,S=(y?E:1+E)*a*Math.PI*2,w=f+v,T=De(i,x)*.95+s+v,A=x*i.length,P=Math.cos(S),L=Math.sin(S);l.push(new F((w+o)*P,A,m+(T+o)*L).applyMatrix4(i.matrix)),c.push(new F(Math.max(.02,w-n.interference)*P,A,m+Math.max(.02,T-n.interference)*L).applyMatrix4(i.matrix))}};_(!0,0),_(!1,s*.4);const g=jn(l,r),p=g.length/3-1;return{restingWorld:g,tightWorld:jn(c,r,p),startPart:i,endPart:i,parts:[i,t,e]}}function gu(i,t,e,n,s,r,o,a,l,c){const u=i.matrix.clone().invert(),h=new F(0,0,0).applyMatrix4(t.matrix).applyMatrix4(u),d=new F(0,t.length,0).applyMatrix4(t.matrix).applyMatrix4(u),f=Math.max(.25,s)*Math.PI*2,m=[],_=[],g=Math.max(32,Math.round(Math.max(.25,s)*.5/o));for(let p=0;p<=g;p++){const y=p/g,v=e+(n-e)*y,M=y*f,b=v*i.length,E=Fe.clamp((b-h.y)/(d.y-h.y||1e-6),0,1),x=h.x+(d.x-h.x)*E,S=h.z+(d.z-h.z)*E,w=Math.hypot(x,S),T=w>1e-6?x/w:1,A=w>1e-6?S/w:0,P=x/2,L=S/2,C=Math.max(De(i,v),De(t,E)),R=M/(Math.PI*2)%1,D=O=>{const B=Math.max(.01,O),V=2*w+2*Math.PI*B;let G=R*V,X=0,j=0;if(G<w)X=-w/2+G,j=B;else if(G<w+Math.PI*B){const H=Math.PI/2-(G-w)/B;X=w/2+B*Math.cos(H),j=B*Math.sin(H)}else if(G<2*w+Math.PI*B)G-=w+Math.PI*B,X=w/2-G,j=-B;else{G-=2*w+Math.PI*B;const H=-Math.PI/2-G/B;X=-w/2+B*Math.cos(H),j=B*Math.sin(H)}return new F(P+T*X-A*j,b,L+A*X+T*j).applyMatrix4(i.matrix)},N=C+r+c;m.push(D(N+a)),_.push(D(N-l))}return{resting:m,tight:_}}function od(i,t,e,n,s,r){const o=jn(i,e),a=o.length/3-1;return{restingWorld:o,tightWorld:jn(t,e,a),startPart:n,endPart:s,parts:r}}function tT(i,t,e,n,s,r){const o=gu(i,t,e.from,e.to,e.turns,n,s,r,e.interference,0);return od(o.resting,o.tight,s,i,i,[i,t])}function eT(i,t,e,n,s){const r=h=>i.find(d=>d.name===h),o=Math.max(1,t.turns),a=gu(r("thighL"),r("thighR"),.12,.92,o/2,e,n,s,t.interference,0),l=gu(r("shinL"),r("shinR"),.08,.92,o/2,e,n,s,t.interference,e*.4),c=[...a.resting,...l.resting.slice(1)],u=[...a.tight,...l.tight.slice(1)];return od(c,u,n,r("thighL"),r("shinL"),[r("thighL"),r("thighR"),r("shinL"),r("shinR")])}function dh(i,t,e,n,s,r=1,o=.6,a=.4){const l=Math.max(1,t.turns),c=t.to-t.from,u=[t.from+c*o,t.to],h=[t.from,t.from+c*a],d=[],f=[],m=(v,M)=>{const b=De(i,v)+e+M;return{rx:b*1.32,rz:b*.92}},_=(v,M)=>{const b=Math.max(32,Math.round(l*.7/n));for(let E=0;E<=b;E++){if(E===0&&d.length>0)continue;const x=E/b,S=v[1]+(v[0]-v[1])*x,w=r*Math.PI/2+x*l*Math.PI*2,{rx:T,rz:A}=m(S,M),P=S*i.length,L=Math.cos(w),C=Math.sin(w);d.push(new F((T+s)*L,P,(A+s)*C).applyMatrix4(i.matrix)),f.push(new F(Math.max(.01,T-t.interference)*L,P,Math.max(.01,A-t.interference)*C).applyMatrix4(i.matrix))}},g=(v,M,b)=>{const E=Math.max(6,Math.round(Math.abs(M-v)*i.length/n));for(let x=1;x<=E;x++){const S=v+(M-v)*(x/E),{rz:w}=m(S,b),T=S*i.length;d.push(new F(0,T,r*(w+s)).applyMatrix4(i.matrix)),f.push(new F(0,T,r*Math.max(.01,w-t.interference)).applyMatrix4(i.matrix))}};_(u,0),g(u[0],h[1],e*.4),_(h,e*.4),g(h[0],u[0],e*.8);const p=jn(d,n),y=p.length/3-1;return{restingWorld:p,tightWorld:jn(f,n,y),startPart:i,endPart:i,parts:[i]}}function nT(i,t,e,n,s){const r=Math.max(1,t.turns),o=r*Math.PI*2,a=[],l=[],c=t.crossFlip?-1:1,u=(h,d)=>{const f=Math.max(48,Math.round(r*.7/n));for(let m=0;m<=f;m++){if(!h&&m===0)continue;const _=m/f,g=h?t.from+(t.to-t.from)*_:t.to+(t.from-t.to)*_,p=c*(h?_*o:o*(1-_)),y=De(i,g)+e+d,v=y*1.32,M=y*.92,b=g*i.length,E=Math.cos(p),x=Math.sin(p);a.push(new F((v+s)*E,b,(M+s)*x).applyMatrix4(i.matrix)),l.push(new F(Math.max(.01,v-t.interference)*E,b,Math.max(.01,M-t.interference)*x).applyMatrix4(i.matrix))}};return u(!0,0),u(!1,e*.4),od(a,l,n,i,i,[i])}function Sg(i,t,e,n,s=2e-4){const r=u=>{const h=i.find(d=>d.name===u);if(!h)throw new Error(`unknown body part "${u}"`);return h},o=t.pattern??"helix";if(o==="figure8_wrists")return uh(r("forearmL"),r("forearmR"),t,e,n,s);if(o==="figure8_thighs")return uh(r("thighL"),r("thighR"),t,e,n,s);if(o==="figure8_shins")return uh(r("shinL"),r("shinR"),t,e,n,s);if(o==="futomomo"){const u=r(t.part),h=t.part.endsWith("R")?"R":"L";return tT(u,r(`shin${h}`),t,e,n,s)}if(o==="shinju")return dh(r("torso"),t,e,n,s);if(o==="takatekote")return dh(r("torso"),t,e,n,s,-1,.5,.42);if(o==="ebi")return dh(r("torso"),t,e,n,s);if(o==="hishi")return nT(r("torso"),t,e,n,s);if(o==="mermaid")return eT(i,t,e,n,s);if(o==="torso_harness")return j1(r("torso"),t,e,n,s);if(o==="arms_torso")return Q1(r("torso"),r("upperArmL"),r("upperArmR"),t,e,n,s);const a=r(t.part);if(o==="crisscross")return Z1(a,t,e,n,s);const l=Bp(a,t,e,n,s),c=Bp(a,t,e,n,-t.interference);if(t.knot&&t.knot!=="none"){const u=f=>{const m=[];for(let _=0;_<f.length;_+=3)m.push(new F(f[_],f[_+1],f[_+2]));return m},h=f=>{const m=new Float32Array(f.length*3);return f.forEach((_,g)=>{m[g*3]=_.x,m[g*3+1]=_.y,m[g*3+2]=_.z}),m},d=Mg(a,t,t.knot,e,n,u(c),u(l));return{restingWorld:vl(a,h(d.rest)),tightWorld:vl(a,h(d.tight)),startPart:a,endPart:a,parts:[a],knot:d.meta}}return{restingWorld:vl(a,l),tightWorld:vl(a,c),startPart:a,endPart:a,parts:[a]}}const In={radius:.005,segmentLength:.01,friction:.5,stretchCompliance:1e-6,bendCompliance:.005,skinCompliance:0,maxIndent:.004,tightness:.92,cinchDuration:.6,particleMass:.002,substeps:10,iterations:4,damping:.92,gravity:-9.81,pinEnds:!0,bindCompliance:2e-6,bindDeadzone:.003},Op=2e-4;class bg{radius;particleCount;collider;options;pos;prevPos;vel;forces;invMass;restLen;bendRestLen;baseRestLen;baseBendRestLen;lambdaStretch;lambdaBend;depths;tensions;sortOrder;cActive;cPx;cPy;cPz;cNx;cNy;cNz;cVx;cVy;cVz;cSoft;cMaxInd;aActive;aPx;aPy;aPz;lambdaStep;lambdaPrev;lambdaSub;contactForce;pressures;edgePress;cinchElapsed=0;targetTightness;currentTightness=1;pinned=[];bindParts;bPart;bLocal;bTarget;hasBind=!1;knotMeta;kA;kB;kLock;kLatched;kAnchor;kStick;kLambda;kSlip;knotSlipEvents=0;kPart=null;kLocal;kGuide;kGuideActive=!1;guideElapsed=0;knotSettle=0;hit={distance:0,nx:0,ny:0,nz:0,vx:0,vy:0,vz:0};constructor(t,e,n,s=In){this.collider=Array.isArray(t)?new J1(t):t;const r=Array.isArray(e)?e:Array.isArray(t)?t:[e];this.radius=s.radius,this.options={radius:s.radius,segmentLength:s.segmentLength,friction:s.friction,stretchCompliance:s.stretchCompliance??In.stretchCompliance,bendCompliance:s.bendCompliance??In.bendCompliance,skinCompliance:s.skinCompliance??In.skinCompliance,maxIndent:s.maxIndent??In.maxIndent,tightness:s.tightness??In.tightness,cinchDuration:s.cinchDuration??In.cinchDuration,particleMass:s.particleMass,substeps:s.substeps??In.substeps,iterations:s.iterations??In.iterations,damping:s.damping??In.damping,gravity:s.gravity??In.gravity,pinEnds:s.pinEnds??In.pinEnds,bindAnchors:s.bindAnchors??!1,bindCompliance:s.bindCompliance??In.bindCompliance,bindDeadzone:s.bindDeadzone??In.bindDeadzone,knotFriction:s.knotFriction??(s.friction??In.friction)*1.25,preGenerated:s.preGenerated};const o=s.preGenerated??Sg(r,n,s.radius,s.segmentLength,Op),a=o.restingWorld.length/3;this.particleCount=a,this.pos=new Float32Array(a*3),this.prevPos=new Float32Array(a*3),this.vel=new Float32Array(a*3),this.forces=new Float32Array(a*3),this.invMass=new Float32Array(a),this.restLen=new Float32Array(Math.max(0,a-1)),this.bendRestLen=new Float32Array(Math.max(0,a-2)),this.baseRestLen=new Float32Array(Math.max(0,a-1)),this.baseBendRestLen=new Float32Array(Math.max(0,a-2)),this.lambdaStretch=new Float32Array(Math.max(0,a-1)),this.lambdaBend=new Float32Array(Math.max(0,a-2)),this.depths=new Float32Array(a),this.tensions=new Float32Array(Math.max(0,a-1)),this.sortOrder=new Int32Array(a);for(let m=0;m<a;m++)this.sortOrder[m]=m;this.cActive=new Uint8Array(a),this.cPx=new Float32Array(a),this.cPy=new Float32Array(a),this.cPz=new Float32Array(a),this.cNx=new Float32Array(a),this.cNy=new Float32Array(a),this.cNz=new Float32Array(a),this.cVx=new Float32Array(a),this.cVy=new Float32Array(a),this.cVz=new Float32Array(a),this.cSoft=new Float32Array(a),this.cMaxInd=new Float32Array(a),this.aActive=new Uint8Array(a),this.aPx=new Float32Array(a),this.aPy=new Float32Array(a),this.aPz=new Float32Array(a),this.lambdaStep=new Float32Array(a),this.lambdaPrev=new Float32Array(a),this.lambdaSub=new Float32Array(a),this.contactForce=new Float32Array(a),this.pressures=new Float32Array(a),this.edgePress=new Float32Array(Math.max(0,a-1)),this.bindParts=o.parts.length>0?o.parts:r,this.bPart=new Int32Array(a).fill(-1),this.bLocal=new Float32Array(a*3),this.bTarget=new Float32Array(a*3),this.knotMeta=o.knot;const l=o.knot?.pairs.length??0;this.kA=new Int32Array(l),this.kB=new Int32Array(l),this.kLock=new Uint8Array(l),this.kLatched=new Uint8Array(l),this.kAnchor=new Float32Array(l*3),this.kStick=new Int32Array(l),this.kLambda=new Float32Array(l),this.kSlip=new Float32Array(l),this.kLocal=new Float32Array(a*3),this.kGuide=new Float32Array(a*3),o.knot&&o.knot.pairs.forEach((m,_)=>{this.kA[_]=m.a,this.kB[_]=m.b,this.kLock[_]=m.locking?1:0}),this.targetTightness=this.options.tightness;const c=1/this.options.particleMass;this.invMass.fill(c),this.options.pinEnds&&(a>0&&(this.invMass[0]=0),a>1&&(this.invMass[a-1]=0)),this.collider.beginStep();const u={distance:0,nx:0,ny:0,nz:0,vx:0,vy:0,vz:0},h=new Float32Array(a*3);for(let m=0;m<a;m++){let _=o.restingWorld[m*3],g=o.restingWorld[m*3+1],p=o.restingWorld[m*3+2];if(s.preGenerated||o.knot&&m>=o.knot.coreStart&&m<=o.knot.coreEnd){h[m*3]=o.tightWorld[m*3],h[m*3+1]=o.tightWorld[m*3+1],h[m*3+2]=o.tightWorld[m*3+2],this.pos[m*3]=_,this.pos[m*3+1]=g,this.pos[m*3+2]=p,this.prevPos[m*3]=_,this.prevPos[m*3+1]=g,this.prevPos[m*3+2]=p;continue}const v=n.pattern==="helix"||n.pattern==="crisscross"||n.pattern==="torso_harness"?.06:.015;if(this.collider.query(_,g,p,s.radius,v,u)){const M=Op-u.distance;_+=u.nx*M,g+=u.ny*M,p+=u.nz*M;const b=-n.interference-u.distance;h[m*3]=_+u.nx*(b-M),h[m*3+1]=g+u.ny*(b-M),h[m*3+2]=p+u.nz*(b-M)}else h[m*3]=o.tightWorld[m*3],h[m*3+1]=o.tightWorld[m*3+1],h[m*3+2]=o.tightWorld[m*3+2];this.pos[m*3]=_,this.pos[m*3+1]=g,this.pos[m*3+2]=p,this.prevPos[m*3]=_,this.prevPos[m*3+1]=g,this.prevPos[m*3+2]=p}for(let m=0;m+1<a;m++){const _=Math.hypot(h[(m+1)*3]-h[m*3],h[(m+1)*3+1]-h[m*3+1],h[(m+1)*3+2]-h[m*3+2]);this.baseRestLen[m]=_,this.restLen[m]=_}for(let m=0;m+2<a;m++){const _=Math.hypot(h[(m+2)*3]-h[m*3],h[(m+2)*3+1]-h[m*3+1],h[(m+2)*3+2]-h[m*3+2]);this.baseBendRestLen[m]=_,this.bendRestLen[m]=_}const d=o.startPart.matrix.clone().invert(),f=o.endPart.matrix.clone().invert();if(this.options.pinEnds&&a>0){const m=new F(this.pos[0],this.pos[1],this.pos[2]);this.pinned.push({index:0,part:o.startPart,local:m.clone().applyMatrix4(d),prevWorld:m.clone(),targetWorld:m.clone()})}if(this.options.pinEnds&&a>1){const m=(a-1)*3,_=new F(this.pos[m],this.pos[m+1],this.pos[m+2]);this.pinned.push({index:a-1,part:o.endPart,local:_.clone().applyMatrix4(f),prevWorld:_.clone(),targetWorld:_.clone()})}if(this.options.bindAnchors){const m=new F,_=new Vt;for(let g=0;g<a;g++){m.set(h[g*3],h[g*3+1],h[g*3+2]);let p=.02,y=-1,v=0;for(let b=0;b<this.bindParts.length;b++){const E=this.bindParts[b],x=E.matrix.elements;let S=x[4],w=x[5],T=x[6];const A=Math.hypot(S,w,T)||1;S/=A,w/=A,T/=A;const P=m.x-x[12],L=m.y-x[13],C=m.z-x[14];let R=(P*S+L*w+C*T)/E.length;R=Math.max(0,Math.min(1,R));const D=x[12]+S*R*E.length,N=x[13]+w*R*E.length,O=x[14]+T*R*E.length,V=Math.hypot(m.x-D,m.y-N,m.z-O)-De(E,R),G=Math.abs(V);G<p&&(p=G,y=b,v=V)}const M=o.knot&&g>=o.knot.coreStart&&g<=o.knot.coreEnd;if(y>=0&&!(M&&v<-.5*this.options.radius)){_.copy(this.bindParts[y].matrix).invert();const b=m.clone().applyMatrix4(_);this.bPart[g]=y,this.bLocal[g*3]=b.x,this.bLocal[g*3+1]=b.y,this.bLocal[g*3+2]=b.z,this.hasBind=!0}}}if(o.knot){this.kPart=o.endPart;const m=new Vt().copy(o.endPart.matrix).invert(),_=new F;for(let g=o.knot.coreStart;g<=o.knot.coreEnd;g++)_.set(h[g*3],h[g*3+1],h[g*3+2]).applyMatrix4(m),this.kLocal[g*3]=_.x,this.kLocal[g*3+1]=_.y,this.kLocal[g*3+2]=_.z}}step(t=1/60){const e=this.particleCount;if(e===0)return;const{substeps:n,iterations:s,gravity:r,stretchCompliance:o,bendCompliance:a,skinCompliance:l,maxIndent:c,cinchDuration:u,friction:h,damping:d,radius:f,bindCompliance:m,bindDeadzone:_}=this.options;if(u>0&&this.cinchElapsed<u){this.cinchElapsed=Math.min(u,this.cinchElapsed+t);const x=this.cinchElapsed/u,S=x*x*(3-2*x),w=1+(this.targetTightness-1)*S;this.applyTightnessScale(w)}else this.currentTightness!==this.targetTightness&&this.applyTightnessScale(this.targetTightness);this.lambdaStep.fill(0),this.knotSlipEvents=0;const g=t/n,p=g*g,y=o/p,v=a/p,M=Math.pow(d,1/n),b=f*2,E=b*b;this.collider.beginStep();for(const x of this.pinned){const S=x.index*3;x.prevWorld.set(this.pos[S],this.pos[S+1],this.pos[S+2]),x.targetWorld.copy(x.local).applyMatrix4(x.part.matrix)}if(this.kGuideActive=!1,this.kPart&&this.knotMeta){const x=Math.max(this.options.cinchDuration,.3),S=this.guideElapsed<x;this.guideElapsed=Math.min(x,this.guideElapsed+t),this.kGuideActive=this.guideElapsed<x,S&&!this.kGuideActive&&(this.knotSettle=20)}if(this.knotSettle>0&&this.knotSettle--,this.kGuideActive&&this.kPart&&this.knotMeta){const x=new F;for(let S=this.knotMeta.coreStart;S<=this.knotMeta.coreEnd;S++)x.set(this.kLocal[S*3],this.kLocal[S*3+1],this.kLocal[S*3+2]).applyMatrix4(this.kPart.matrix),this.kGuide[S*3]=x.x,this.kGuide[S*3+1]=x.y,this.kGuide[S*3+2]=x.z}if(this.hasBind)for(let x=0;x<e;x++){const S=this.bPart[x];if(S<0)continue;const w=this.bindParts[S].matrix.elements,T=this.bLocal[x*3],A=this.bLocal[x*3+1],P=this.bLocal[x*3+2];this.bTarget[x*3]=w[0]*T+w[4]*A+w[8]*P+w[12],this.bTarget[x*3+1]=w[1]*T+w[5]*A+w[9]*P+w[13],this.bTarget[x*3+2]=w[2]*T+w[6]*A+w[10]*P+w[14]}for(let x=0;x<n;x++){const S=(x+1)/n;if(this.knotSettle>0&&this.knotMeta&&this.hasBind)for(let R=this.knotMeta.coreStart;R<=this.knotMeta.coreEnd;R++){const D=R*3;this.kGuide[D]=this.pos[D],this.kGuide[D+1]=this.pos[D+1],this.kGuide[D+2]=this.pos[D+2]}for(const R of this.pinned){const D=R.index*3;this.prevPos[D]=this.pos[D],this.prevPos[D+1]=this.pos[D+1],this.prevPos[D+2]=this.pos[D+2],this.pos[D]=R.prevWorld.x+(R.targetWorld.x-R.prevWorld.x)*S,this.pos[D+1]=R.prevWorld.y+(R.targetWorld.y-R.prevWorld.y)*S,this.pos[D+2]=R.prevWorld.z+(R.targetWorld.z-R.prevWorld.z)*S}for(let R=0;R<e;R++){if(this.invMass[R]===0)continue;const D=R*3;this.prevPos[D]=this.pos[D],this.prevPos[D+1]=this.pos[D+1],this.prevPos[D+2]=this.pos[D+2],this.vel[D+1]+=r*g;const N=this.invMass[R];this.vel[D]+=this.forces[D]*N*g,this.vel[D+1]+=this.forces[D+1]*N*g,this.vel[D+2]+=this.forces[D+2]*N*g,this.pos[D]+=this.vel[D]*g,this.pos[D+1]+=this.vel[D+1]*g,this.pos[D+2]+=this.vel[D+2]*g}this.lambdaStretch.fill(0),this.lambdaBend.fill(0),this.lambdaSub.fill(0);const w=e-1,T=e-2;for(let R=0;R<s;R++){const D=(x+R&1)===0;for(let N=0;N<w;N++){const O=D?N:w-1-N;this.solveDistance(O,O+1,this.restLen[O],y,this.lambdaStretch,O)}for(let N=0;N<T;N++){const O=D?N:T-1-N;this.solveDistance(O,O+2,this.bendRestLen[O],v,this.lambdaBend,O)}}const A=h*.8,P=this.sortOrder;for(let R=1;R<e;R++){const D=P[R],N=this.pos[D*3];let O=R-1;for(;O>=0&&this.pos[P[O]*3]>N;)P[O+1]=P[O],O--;P[O+1]=D}for(let R=0;R<e;R++){const D=P[R],N=D*3,O=this.invMass[D],B=this.pos[N];for(let V=R+1;V<e;V++){const G=P[V],X=G*3,j=this.pos[X]-B;if(j>=b)break;if(Math.abs(D-G)<3)continue;const H=this.invMass[G],K=O+H;if(K===0)continue;const ot=this.pos[X+1]-this.pos[N+1],vt=this.pos[X+2]-this.pos[N+2],dt=j*j+ot*ot+vt*vt;if(dt>=E||dt<1e-12)continue;const ut=Math.sqrt(dt),Dt=b-ut,Pt=1/ut,Gt=j*Pt,Yt=ot*Pt,Ot=vt*Pt,Kt=Dt/K;if(O>0&&(this.pos[N]-=Gt*Kt*O,this.pos[N+1]-=Yt*Kt*O,this.pos[N+2]-=Ot*Kt*O),H>0&&(this.pos[X]+=Gt*Kt*H,this.pos[X+1]+=Yt*Kt*H,this.pos[X+2]+=Ot*Kt*H),A>0){const it=this.pos[X]-this.prevPos[X]-(this.pos[N]-this.prevPos[N]),at=this.pos[X+1]-this.prevPos[X+1]-(this.pos[N+1]-this.prevPos[N+1]),pt=this.pos[X+2]-this.prevPos[X+2]-(this.pos[N+2]-this.prevPos[N+2]),xt=it*Gt+at*Yt+pt*Ot,Mt=it-xt*Gt,$=at-xt*Yt,mt=pt-xt*Ot,_t=Math.hypot(Mt,$,mt);if(_t>1e-9){const z=A*Dt,Et=(_t<=z?1:z/_t)/K;O>0&&(this.pos[N]+=Mt*Et*O,this.pos[N+1]+=$*Et*O,this.pos[N+2]+=mt*Et*O),H>0&&(this.pos[X]-=Mt*Et*H,this.pos[X+1]-=$*Et*H,this.pos[X+2]-=mt*Et*H)}}}}const L=x===0||x===Math.floor(n/2);if(L)for(let R=0;R+1<e;R++){const D=this.invMass[R],N=this.invMass[R+1],O=D+N;if(O===0)continue;const B=R*3,V=(R+1)*3,G=.5*(this.pos[B]+this.pos[V]),X=.5*(this.pos[B+1]+this.pos[V+1]),j=.5*(this.pos[B+2]+this.pos[V+2]);if(!this.collider.query(G,X,j,f,0,this.hit))continue;const H=-this.hit.distance,K=this.hit.maxIndent??c,ot=l*(this.hit.softness??1),vt=Math.max(0,H-K),dt=.5*O,ut=ot>0?H/(1+ot/(dt*p)):H,Dt=Math.max(vt,ut);this.lambdaStep[R]+=Dt/O,this.lambdaStep[R+1]+=Dt/O,this.lambdaSub[R]+=Dt/O,this.lambdaSub[R+1]+=Dt/O;const Pt=D/O,Gt=N/O;D>0&&(this.pos[B]+=this.hit.nx*Dt*Pt,this.pos[B+1]+=this.hit.ny*Dt*Pt,this.pos[B+2]+=this.hit.nz*Dt*Pt),N>0&&(this.pos[V]+=this.hit.nx*Dt*Gt,this.pos[V+1]+=this.hit.ny*Dt*Gt,this.pos[V+2]+=this.hit.nz*Dt*Gt)}this.depths.fill(0);for(let R=0;R<e;R++){const D=this.invMass[R];if(D===0)continue;const N=R*3,O=this.pos[N],B=this.pos[N+1],V=this.pos[N+2];let G,X,j,H,K,ot,vt,dt,ut;if(L)if(this.collider.query(O,B,V,f,.008,this.hit)){if(this.cActive[R]=1,this.cPx[R]=O-this.hit.nx*this.hit.distance,this.cPy[R]=B-this.hit.ny*this.hit.distance,this.cPz[R]=V-this.hit.nz*this.hit.distance,this.cNx[R]=this.hit.nx,this.cNy[R]=this.hit.ny,this.cNz[R]=this.hit.nz,this.cVx[R]=this.hit.vx,this.cVy[R]=this.hit.vy,this.cVz[R]=this.hit.vz,this.cSoft[R]=this.hit.softness??1,this.cMaxInd[R]=this.hit.maxIndent??c,!this.aActive[R])this.aActive[R]=1,this.aPx[R]=this.cPx[R],this.aPy[R]=this.cPy[R],this.aPz[R]=this.cPz[R];else{x===0&&(this.aPx[R]+=this.hit.vx,this.aPy[R]+=this.hit.vy,this.aPz[R]+=this.hit.vz);const Mt=(this.aPx[R]-this.cPx[R])*this.hit.nx+(this.aPy[R]-this.cPy[R])*this.hit.ny+(this.aPz[R]-this.cPz[R])*this.hit.nz;this.aPx[R]-=this.hit.nx*Mt,this.aPy[R]-=this.hit.ny*Mt,this.aPz[R]-=this.hit.nz*Mt}if(this.hasBind&&this.hit.distance<-2*f&&this.ejectDeep(R,O,B,V)){this.cActive[R]=0,this.aActive[R]=0;continue}G=this.hit.distance,X=this.hit.nx,j=this.hit.ny,H=this.hit.nz,K=this.hit.vx,ot=this.hit.vy,vt=this.hit.vz,dt=this.cSoft[R],ut=this.cMaxInd[R]}else{this.cActive[R]=0,this.aActive[R]=0;continue}else{if(!this.cActive[R])continue;X=this.cNx[R],j=this.cNy[R],H=this.cNz[R],G=(O-this.cPx[R])*X+(B-this.cPy[R])*j+(V-this.cPz[R])*H,K=this.cVx[R],ot=this.cVy[R],vt=this.cVz[R],dt=this.cSoft[R],ut=this.cMaxInd[R]}if(G>=0)continue;const Dt=-G,Pt=l*dt,Gt=Math.max(0,Dt-ut),Yt=Pt>0?Dt/(1+Pt/(D*p)):Dt,Ot=Math.max(Gt,Yt);this.lambdaStep[R]+=Ot/D,this.lambdaSub[R]+=Ot/D;const Kt=O+X*Ot,it=B+j*Ot,at=V+H*Ot,pt=Math.max(0,Dt-Ot);this.depths[R]=pt;const xt=Pt>0?pt*D*p/Pt:0;if(this.aActive[R]){const Mt=Kt-this.aPx[R],$=it-this.aPy[R],mt=at-this.aPz[R],_t=Mt*X+$*j+mt*H,z=Mt-_t*X,Nt=$-_t*j,Et=mt-_t*H,zt=Math.hypot(z,Nt,Et),ft=h*(this.lambdaSub[R]+this.lambdaPrev[R]/n)*D;if(zt>1e-9&&ft>0&&zt<=ft)this.pos[N]=Kt-z,this.pos[N+1]=it-Nt,this.pos[N+2]=at-Et;else if(ft>0){const Qt=K/n,Tt=ot/n,Lt=vt/n,k=Kt-this.prevPos[N]-Qt,I=it-this.prevPos[N+1]-Tt,Y=at-this.prevPos[N+2]-Lt,ht=k*X+I*j+Y*H,lt=k-ht*X,bt=I-ht*j,wt=Y-ht*H,et=Math.hypot(lt,bt,wt);let nt=Kt,St=it,W=at;if(et>1e-9){const st=Math.min(1,ft/et);nt-=lt*st,St-=bt*st,W-=wt*st}this.pos[N]=nt,this.pos[N+1]=St,this.pos[N+2]=W;const ct=(nt-this.cPx[R])*X+(St-this.cPy[R])*j+(W-this.cPz[R])*H;this.aPx[R]=nt-X*ct,this.aPy[R]=St-j*ct,this.aPz[R]=W-H*ct}else this.pos[N]=Kt,this.pos[N+1]=it,this.pos[N+2]=at}else{const Mt=Math.max(Ot,xt),$=K/n,mt=ot/n,_t=vt/n,z=Kt-this.prevPos[N]-$,Nt=it-this.prevPos[N+1]-mt,Et=at-this.prevPos[N+2]-_t,zt=z*X+Nt*j+Et*H,ft=z-zt*X,Qt=Nt-zt*j,Tt=Et-zt*H,Lt=Math.hypot(ft,Qt,Tt),k=h*Mt;if(Lt>1e-9&&k>0){const I=Lt<=k?1:k/Lt;this.pos[N]=Kt-ft*I,this.pos[N+1]=it-Qt*I,this.pos[N+2]=at-Tt*I}else this.pos[N]=Kt,this.pos[N+1]=it,this.pos[N+2]=at}}if(this.hasBind){const R=m/p;for(let D=0;D<e;D++){if(this.bPart[D]<0)continue;const N=this.invMass[D];if(N===0)continue;const O=D*3,B=this.pos[O]-this.bTarget[O],V=this.pos[O+1]-this.bTarget[O+1],G=this.pos[O+2]-this.bTarget[O+2],X=Math.hypot(B,V,G);if(X<=_)continue;const j=(X-_)/X*(N/(N+R));this.pos[O]-=B*j,this.pos[O+1]-=V*j,this.pos[O+2]-=G*j}}if(this.kGuideActive&&this.knotMeta){const R=1e-6/p;for(let D=this.knotMeta.coreStart;D<=this.knotMeta.coreEnd;D++){const N=this.invMass[D];if(N===0)continue;const O=D*3,B=N/(N+R);this.pos[O]-=(this.pos[O]-this.kGuide[O])*B,this.pos[O+1]-=(this.pos[O+1]-this.kGuide[O+1])*B,this.pos[O+2]-=(this.pos[O+2]-this.kGuide[O+2])*B}}if(this.knotMeta&&this.solveKnotPairs(),this.knotSettle>0&&this.knotMeta&&this.hasBind)for(let D=this.knotMeta.coreStart;D<=this.knotMeta.coreEnd;D++){if(this.invMass[D]===0)continue;const N=D*3,O=this.pos[N]-this.kGuide[N],B=this.pos[N+1]-this.kGuide[N+1],V=this.pos[N+2]-this.kGuide[N+2],G=Math.hypot(O,B,V);if(G>3e-4){const X=3e-4/G;this.pos[N]=this.kGuide[N]+O*X,this.pos[N+1]=this.kGuide[N+1]+B*X,this.pos[N+2]=this.kGuide[N+2]+V*X}}const C=1/g;for(let R=0;R<e;R++){if(this.invMass[R]===0)continue;const D=R*3;this.vel[D]=(this.pos[D]-this.prevPos[D])*C*M,this.vel[D+1]=(this.pos[D+1]-this.prevPos[D+1])*C*M,this.vel[D+2]=(this.pos[D+2]-this.prevPos[D+2])*C*M}}for(let x=0;x+1<e;x++){const S=x*3,w=(x+1)*3,T=Math.hypot(this.pos[w]-this.pos[S],this.pos[w+1]-this.pos[S+1],this.pos[w+2]-this.pos[S+2]),A=this.restLen[x];this.tensions[x]=A>1e-9?Math.max(0,(T-A)/A):0}this.lambdaPrev.set(this.lambdaStep);{const x=n/(t*t),S=2*this.options.radius,w=this.particleCount;for(let T=0;T<w;T++){const A=this.lambdaPrev[T]*x;this.contactForce[T]=A;const P=T>0?this.restLen[T-1]:0,L=T<w-1?this.restLen[T]:0,R=(P>0&&L>0?.5*(P+L):P+L)*S;this.pressures[T]=R>1e-12?A/R:0}for(let T=0;T+1<w;T++)this.edgePress[T]=.5*(this.pressures[T]+this.pressures[T+1])}this.collider.endStep()}ejectDeep(t,e,n,s){let r=0,o=0,a=0,l=0,c=!1;for(const h of this.bindParts){const d=h.matrix.elements;let f=d[4],m=d[5],_=d[6];const g=Math.hypot(f,m,_)||1;f/=g,m/=g,_/=g;const p=e-d[12],y=n-d[13],v=s-d[14];let M=(p*f+y*m+v*_)/h.length;M=Math.max(0,Math.min(1,M));const b=d[12]+f*M*h.length,E=d[13]+m*M*h.length,x=d[14]+_*M*h.length,S=e-b,w=n-E,T=s-x,A=Math.hypot(S,w,T);if(A<1e-6)continue;const P=De(h,M),L=P-A;if(L>r){r=L;const C=(P+this.radius)/A;o=b+S*C,a=E+w*C,l=x+T*C,c=!0}}if(!c)return!1;const u=t*3;return this.pos[u]=o,this.pos[u+1]=a,this.pos[u+2]=l,!0}update(t=1/60){this.step(t)}positions(){return this.pos}invMasses(){return this.invMass}contactDepths(){return this.depths}edgeTensions(){return this.tensions}contactForces(){return this.contactForce}contactPressures(){return this.pressures}pressureSamples(){const t=[],e=new Vt,n=new F;for(let s=0;s<this.particleCount;s++){const r=this.pressures[s];if(!(r>0))continue;const o=this.bPart[s];if(o<0)continue;const a=this.bindParts[o];n.set(this.pos[s*3],this.pos[s*3+1],this.pos[s*3+2]).applyMatrix4(e.copy(a.matrix).invert()),t.push({part:a.name,t:Fe.clamp(n.y/a.length,0,1),theta:Math.atan2(n.z,n.x),pressurePa:r})}return t}edgePressures(){return this.edgePress}peakPressure(){let t=0;for(let e=0;e<this.pressures.length;e++)this.pressures[e]>t&&(t=this.pressures[e]);return t}maxStretch(){let t=0;for(let e=0;e<this.tensions.length;e++)this.tensions[e]>t&&(t=this.tensions[e]);return t}restLength(t){return this.restLen[t]}isPinned(t){return this.invMass[t]===0}solveKnotPairs(){const{pos:t,prevPos:e,invMass:n,radius:s}=this,r=this.knotMeta,o=this.options.knotFriction,a=o*Math.min(6,Math.exp(o*r.lockingPhi)),l=s*2,c=this.kA.length;for(let u=0;u<c;u++){const h=this.kA[u],d=this.kB[u],f=n[h],m=n[d],_=f+m;if(_===0)continue;const g=h*3,p=d*3;let y=t[p]-t[g],v=t[p+1]-t[g+1],M=t[p+2]-t[g+2],b=Math.hypot(y,v,M);if(b<1e-9)continue;let E=0;if(b>l+.02){this.kLatched[u]===1&&(this.kLatched[u]=0,this.knotSlipEvents++),this.kStick[u]=0;continue}if(b!==l){E=b<l?l-b:.002;const X=(b-l)/b*(b<l?.9:.5);if(t[g]+=y*X*(f/_),t[g+1]+=v*X*(f/_),t[g+2]+=M*X*(f/_),t[p]-=y*X*(m/_),t[p+1]-=v*X*(m/_),t[p+2]-=M*X*(m/_),this.kLambda[u]=Math.max(this.kLambda[u]*.95,E),y=t[p]-t[g],v=t[p+1]-t[g+1],M=t[p+2]-t[g+2],b=Math.hypot(y,v,M),b<1e-9)continue}const x=y/b,S=v/b,w=M/b,T=y*x+v*S+M*w,A=y-T*x,P=v-T*S,L=M-T*w;if(this.kLatched[u]===1){const X=A-this.kAnchor[u*3],j=P-this.kAnchor[u*3+1],H=L-this.kAnchor[u*3+2],K=Math.hypot(X,j,H),vt=.002+(this.kLock[u]===1?a:o)*this.kLambda[u];K<=vt?(t[g]+=X*(f/_),t[g+1]+=j*(f/_),t[g+2]+=H*(f/_),t[p]-=X*(m/_),t[p+1]-=j*(m/_),t[p+2]-=H*(m/_)):(this.kLatched[u]=0,this.kStick[u]=0,this.kSlip[u]+=Math.min(.05,K-vt),this.knotSlipEvents++);continue}const C=t[p]-e[p]-(t[g]-e[g]),R=t[p+1]-e[p+1]-(t[g+1]-e[g+1]),D=t[p+2]-e[p+2]-(t[g+2]-e[g+2]),N=C*x+R*S+D*w,O=C-N*x,B=R-N*S,V=D-N*w,G=Math.hypot(O,B,V);if(G>1e-9&&E>0){const X=o*E,j=G<=X?1:X/G,H=j/_;t[g]+=O*H*f,t[g+1]+=B*H*f,t[g+2]+=V*H*f,t[p]-=O*H*m,t[p+1]-=B*H*m,t[p+2]-=V*H*m,j>=1?(this.kStick[u]++,this.kStick[u]>=24&&(this.kLatched[u]=1,this.kAnchor[u*3]=A,this.kAnchor[u*3+1]=P,this.kAnchor[u*3+2]=L)):(this.kStick[u]=0,this.kSlip[u]+=G-X)}else this.kStick[u]=0}}knotReport(){const t=this.knotMeta;if(!t)return null;let e=0,n=0,s=0;for(let o=0;o<this.kA.length;o++)this.kLock[o]===1&&(e++,this.kLatched[o]===1&&n++),this.kSlip[o]>s&&(s=this.kSlip[o]);const r=this.knotSlipEvents>0?"slipping":e>0&&n===e?"locked":"friction-held";return{kind:t.kind,pairs:this.kA.length,lockingPairs:e,latchedLocking:n,maxSlipMm:Math.round(s*1e4)/10,coreStart:t.coreStart,coreEnd:t.coreEnd,state:r,topology:t.halfChirality.length===2?t.halfChirality[0]===t.halfChirality[1]?"granny":"square":null}}setParticleForce(t,e,n,s){const r=t*3;this.forces[r]=e,this.forces[r+1]=n,this.forces[r+2]=s}clearParticleForces(){this.forces.fill(0)}setFriction(t){this.options.friction=t}setSkinCompliance(t){this.options.skinCompliance=t}setTightness(t){this.targetTightness=t,this.cinchElapsed>=this.options.cinchDuration&&this.applyTightnessScale(t)}applyTightnessScale(t){this.currentTightness=t;for(let e=0;e<this.restLen.length;e++)this.restLen[e]=this.baseRestLen[e]*t;for(let e=0;e<this.bendRestLen.length;e++)this.bendRestLen[e]=this.baseBendRestLen[e]*t}dispose(){}solveDistance(t,e,n,s,r,o){const a=this.invMass[t],l=this.invMass[e],c=a+l;if(c===0)return;const u=t*3,h=e*3,d=this.pos[h]-this.pos[u],f=this.pos[h+1]-this.pos[u+1],m=this.pos[h+2]-this.pos[u+2],_=Math.hypot(d,f,m);if(_<1e-9)return;const p=(-(_-n)-s*r[o])/(c+s);r[o]+=p;const y=p/_;a>0&&(this.pos[u]-=d*y*a,this.pos[u+1]-=f*y*a,this.pos[u+2]-=m*y*a),l>0&&(this.pos[h]+=d*y*l,this.pos[h+1]+=f*y*l,this.pos[h+2]+=m*y*l)}}class zi{constructor(t,e,n,s,r="div"){this.parent=t,this.object=e,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(r),this.domElement.classList.add("lil-controller"),this.domElement.classList.add(s),this.$name=document.createElement("div"),this.$name.classList.add("lil-name"),zi.nextNameID=zi.nextNameID||0,this.$name.id=`lil-gui-name-${++zi.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("lil-widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",o=>o.stopPropagation()),this.domElement.addEventListener("keyup",o=>o.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(t){return this._name=t,this.$name.textContent=t,this}onChange(t){return this._onChange=t,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(t){return this._onFinishChange=t,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(t=!0){return this.disable(!t)}disable(t=!0){return t===this._disabled?this:(this._disabled=t,this.domElement.classList.toggle("lil-disabled",t),this.$disable.toggleAttribute("disabled",t),this)}show(t=!0){return this._hidden=!t,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(t){const e=this.parent.add(this.object,this.property,t);return e.name(this._name),this.destroy(),e}min(t){return this}max(t){return this}step(t){return this}decimals(t){return this}listen(t=!0){return this._listening=t,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const t=this.save();t!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=t}getValue(){return this.object[this.property]}setValue(t){return this.getValue()!==t&&(this.object[this.property]=t,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(t){return this.setValue(t),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class iT extends zi{constructor(t,e,n){super(t,e,n,"lil-boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function _u(i){let t,e;return(t=i.match(/(#|0x)?([a-f0-9]{6})/i))?e=t[2]:(t=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?e=parseInt(t[1]).toString(16).padStart(2,0)+parseInt(t[2]).toString(16).padStart(2,0)+parseInt(t[3]).toString(16).padStart(2,0):(t=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(e=t[1]+t[1]+t[2]+t[2]+t[3]+t[3]),e?"#"+e:!1}const sT={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:_u,toHexString:_u},oa={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},rT={isPrimitive:!1,match:i=>Array.isArray(i)||ArrayBuffer.isView(i),fromHexString(i,t,e=1){const n=oa.fromHexString(i);t[0]=(n>>16&255)/255*e,t[1]=(n>>8&255)/255*e,t[2]=(n&255)/255*e},toHexString([i,t,e],n=1){n=255/n;const s=i*n<<16^t*n<<8^e*n<<0;return oa.toHexString(s)}},oT={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,t,e=1){const n=oa.fromHexString(i);t.r=(n>>16&255)/255*e,t.g=(n>>8&255)/255*e,t.b=(n&255)/255*e},toHexString({r:i,g:t,b:e},n=1){n=255/n;const s=i*n<<16^t*n<<8^e*n<<0;return oa.toHexString(s)}},aT=[sT,oa,rT,oT];function lT(i){return aT.find(t=>t.match(i))}class cT extends zi{constructor(t,e,n,s){super(t,e,n,"lil-color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=lT(this.initialValue),this._rgbScale=s,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const r=_u(this.$text.value);r&&this._setValueFromHexString(r)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(t){if(this._format.isPrimitive){const e=this._format.fromHexString(t);this.setValue(e)}else this._format.fromHexString(t,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(t){return this._setValueFromHexString(t),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class fh extends zi{constructor(t,e,n){super(t,e,n,"lil-function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",s=>{s.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class hT extends zi{constructor(t,e,n,s,r,o){super(t,e,n,"lil-number"),this._initInput(),this.min(s),this.max(r);const a=o!==void 0;this.step(a?o:this._getImplicitStep(),a),this.updateDisplay()}decimals(t){return this._decimals=t,this.updateDisplay(),this}min(t){return this._min=t,this._onUpdateMinMax(),this}max(t){return this._max=t,this._onUpdateMinMax(),this}step(t,e=!0){return this._step=t,this._stepExplicit=e,this}updateDisplay(){const t=this.getValue();if(this._hasSlider){let e=(t-this._min)/(this._max-this._min);e=Math.max(0,Math.min(e,1)),this.$fill.style.width=e*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?t:t.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const e=()=>{let y=parseFloat(this.$input.value);isNaN(y)||(this._stepExplicit&&(y=this._snap(y)),this.setValue(this._clamp(y)))},n=y=>{const v=parseFloat(this.$input.value);isNaN(v)||(this._snapClampSetValue(v+y),this.$input.value=this.getValue())},s=y=>{y.key==="Enter"&&this.$input.blur(),y.code==="ArrowUp"&&(y.preventDefault(),n(this._step*this._arrowKeyMultiplier(y))),y.code==="ArrowDown"&&(y.preventDefault(),n(this._step*this._arrowKeyMultiplier(y)*-1))},r=y=>{this._inputFocused&&(y.preventDefault(),n(this._step*this._normalizeMouseWheel(y)))};let o=!1,a,l,c,u,h;const d=5,f=y=>{a=y.clientX,l=c=y.clientY,o=!0,u=this.getValue(),h=0,window.addEventListener("mousemove",m),window.addEventListener("mouseup",_)},m=y=>{if(o){const v=y.clientX-a,M=y.clientY-l;Math.abs(M)>d?(y.preventDefault(),this.$input.blur(),o=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(v)>d&&_()}if(!o){const v=y.clientY-c;h-=v*this._step*this._arrowKeyMultiplier(y),u+h>this._max?h=this._max-u:u+h<this._min&&(h=this._min-u),this._snapClampSetValue(u+h)}c=y.clientY},_=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",m),window.removeEventListener("mouseup",_)},g=()=>{this._inputFocused=!0},p=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",e),this.$input.addEventListener("keydown",s),this.$input.addEventListener("wheel",r,{passive:!1}),this.$input.addEventListener("mousedown",f),this.$input.addEventListener("focus",g),this.$input.addEventListener("blur",p)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("lil-slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("lil-fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("lil-has-slider");const t=(p,y,v,M,b)=>(p-y)/(v-y)*(b-M)+M,e=p=>{const y=this.$slider.getBoundingClientRect();let v=t(p,y.left,y.right,this._min,this._max);this._snapClampSetValue(v)},n=p=>{this._setDraggingStyle(!0),e(p.clientX),window.addEventListener("mousemove",s),window.addEventListener("mouseup",r)},s=p=>{e(p.clientX)},r=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",s),window.removeEventListener("mouseup",r)};let o=!1,a,l;const c=p=>{p.preventDefault(),this._setDraggingStyle(!0),e(p.touches[0].clientX),o=!1},u=p=>{p.touches.length>1||(this._hasScrollBar?(a=p.touches[0].clientX,l=p.touches[0].clientY,o=!0):c(p),window.addEventListener("touchmove",h,{passive:!1}),window.addEventListener("touchend",d))},h=p=>{if(o){const y=p.touches[0].clientX-a,v=p.touches[0].clientY-l;Math.abs(y)>Math.abs(v)?c(p):(window.removeEventListener("touchmove",h),window.removeEventListener("touchend",d))}else p.preventDefault(),e(p.touches[0].clientX)},d=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",h),window.removeEventListener("touchend",d)},f=this._callOnFinishChange.bind(this),m=400;let _;const g=p=>{if(Math.abs(p.deltaX)<Math.abs(p.deltaY)&&this._hasScrollBar)return;p.preventDefault();const v=this._normalizeMouseWheel(p)*this._step;this._snapClampSetValue(this.getValue()+v),this.$input.value=this.getValue(),clearTimeout(_),_=setTimeout(f,m)};this.$slider.addEventListener("mousedown",n),this.$slider.addEventListener("touchstart",u,{passive:!1}),this.$slider.addEventListener("wheel",g,{passive:!1})}_setDraggingStyle(t,e="horizontal"){this.$slider&&this.$slider.classList.toggle("lil-active",t),document.body.classList.toggle("lil-dragging",t),document.body.classList.toggle(`lil-${e}`,t)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(t){let{deltaX:e,deltaY:n}=t;return Math.floor(t.deltaY)!==t.deltaY&&t.wheelDelta&&(e=0,n=-t.wheelDelta/120,n*=this._stepExplicit?1:10),e+-n}_arrowKeyMultiplier(t){let e=this._stepExplicit?1:10;return t.shiftKey?e*=10:t.altKey&&(e/=10),e}_snap(t){let e=0;return this._hasMin?e=this._min:this._hasMax&&(e=this._max),t-=e,t=Math.round(t/this._step)*this._step,t+=e,t=parseFloat(t.toPrecision(15)),t}_clamp(t){return t<this._min&&(t=this._min),t>this._max&&(t=this._max),t}_snapClampSetValue(t){this.setValue(this._clamp(this._snap(t)))}get _hasScrollBar(){const t=this.parent.root.$children;return t.scrollHeight>t.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class uT extends zi{constructor(t,e,n,s){super(t,e,n,"lil-option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("lil-display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("lil-focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("lil-focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(s)}options(t){return this._values=Array.isArray(t)?t:Object.values(t),this._names=Array.isArray(t)?t:Object.keys(t),this.$select.replaceChildren(),this._names.forEach(e=>{const n=document.createElement("option");n.textContent=e,this.$select.appendChild(n)}),this.updateDisplay(),this}updateDisplay(){const t=this.getValue(),e=this._values.indexOf(t);return this.$select.selectedIndex=e,this.$display.textContent=e===-1?t:this._names[e],this}}class dT extends zi{constructor(t,e,n){super(t,e,n,"lil-string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",s=>{s.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var fT=`.lil-gui {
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
}`;function pT(i){const t=document.createElement("style");t.innerHTML=i;const e=document.querySelector("head link[rel=stylesheet], head style");e?document.head.insertBefore(t,e):document.head.appendChild(t)}let kp=!1;class ad{constructor({parent:t,autoPlace:e=t===void 0,container:n,width:s,title:r="Controls",closeFolders:o=!1,injectStyles:a=!0,touchStyles:l=!0}={}){if(this.parent=t,this.root=t?t.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("lil-title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("lil-children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(r),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("lil-root"),l&&this.domElement.classList.add("lil-allow-touch-styles"),!kp&&a&&(pT(fT),kp=!0),n?n.appendChild(this.domElement):e&&(this.domElement.classList.add("lil-auto-place","autoPlace"),document.body.appendChild(this.domElement)),s&&this.domElement.style.setProperty("--width",s+"px"),this._closeFolders=o}add(t,e,n,s,r){if(Object(n)===n)return new uT(this,t,e,n);const o=t[e];switch(typeof o){case"number":return new hT(this,t,e,n,s,r);case"boolean":return new iT(this,t,e);case"string":return new dT(this,t,e);case"function":return new fh(this,t,e)}console.error(`gui.add failed
	property:`,e,`
	object:`,t,`
	value:`,o)}addColor(t,e,n=1){return new cT(this,t,e,n)}addFolder(t){const e=new ad({parent:this,title:t});return this.root._closeFolders&&e.close(),e}load(t,e=!0){return t.controllers&&this.controllers.forEach(n=>{n instanceof fh||n._name in t.controllers&&n.load(t.controllers[n._name])}),e&&t.folders&&this.folders.forEach(n=>{n._title in t.folders&&n.load(t.folders[n._title])}),this}save(t=!0){const e={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof fh)){if(n._name in e.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);e.controllers[n._name]=n.save()}}),t&&this.folders.forEach(n=>{if(n._title in e.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);e.folders[n._title]=n.save()}),e}open(t=!0){return this._setClosed(!t),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("lil-closed",this._closed),this}close(){return this.open(!1)}_setClosed(t){this._closed!==t&&(this._closed=t,this._callOnOpenClose(this))}show(t=!0){return this._hidden=!t,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(t=!0){return this._setClosed(!t),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const e=this.$children.clientHeight;this.$children.style.height=e+"px",this.domElement.classList.add("lil-transition");const n=r=>{r.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("lil-transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);const s=t?this.$children.scrollHeight:0;this.domElement.classList.toggle("lil-closed",!t),requestAnimationFrame(()=>{this.$children.style.height=s+"px"})}),this}title(t){return this._title=t,this.$title.textContent=t,this}reset(t=!0){return(t?this.controllersRecursive():this.controllers).forEach(n=>n.reset()),this}onChange(t){return this._onChange=t,this}_callOnChange(t){this.parent&&this.parent._callOnChange(t),this._onChange!==void 0&&this._onChange.call(this,{object:t.object,property:t.property,value:t.getValue(),controller:t})}onFinishChange(t){return this._onFinishChange=t,this}_callOnFinishChange(t){this.parent&&this.parent._callOnFinishChange(t),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:t.object,property:t.property,value:t.getValue(),controller:t})}onOpenClose(t){return this._onOpenClose=t,this}_callOnOpenClose(t){this.parent&&this.parent._callOnOpenClose(t),this._onOpenClose!==void 0&&this._onOpenClose.call(this,t)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(t=>t.destroy())}controllersRecursive(){let t=Array.from(this.controllers);return this.folders.forEach(e=>{t=t.concat(e.controllersRecursive())}),t}foldersRecursive(){let t=Array.from(this.folders);return this.folders.forEach(e=>{t=t.concat(e.foldersRecursive())}),t}}const wg="3d-tie-sim-lang",Ae={zh:{htmlLang:"zh-CN",pageTitle:"3D 绳索物理仿真器",appTitle:"3D 绳索物理仿真",appSubtitle:"XPBD 软体皮肤接触与张力模拟",quickDemosTitle:"快速展示预设",presets:{forearmCrisscross:"左前臂交叉绑",wristsFigure8:"双腕 8 字绑",thighsFigure8:"双腿 8 字绑",torsoHelix:"躯干螺旋绑",futomomoPreset:"太股缚",shinjuPreset:"真珠缚",takatekotePreset:"高手小手缚",hishiPreset:"龟甲缚",mermaidPreset:"人鱼缚",ebiPreset:"海老缚",hogtiePreset:"驷马缚（组合）"},resetCamera:"重置视角",controlsHint:"拖拽关节调姿势 · 空白处左键旋转 · 右键平移 · 滚轮缩放",tensionLegendTitle:"绳索张力热力图（应变）",tensionLow:"0% 松弛",tensionMid:"4% 中等",tensionHigh:"8%+ 高张力",pressureLegendTitle:"绳索压力热力图（接触压力）",pressureLow:"0 kPa 低压",pressureMid:"≈4.9 kPa 中等",pressureHigh:"9.8 kPa+ 高压",collisionWarningTitle:"肢体穿透警告",knotTitle:"绳结状态",knotStates:{locked:"已锁定","friction-held":"摩擦保持",slipping:"正在滑脱"},romTitle:"剩余活动范围",reportTitle:"验证报告",report:{overallOk:"总体：通过",overallNote:"总体：有注意事项",overallWarn:"总体：有警告",pressure:"峰值压力 {peak} kPa（{band}）",pressureGarment:"峰值压力 {peak} kPa → 皮肤 {skin} kPa（{garment} 衰减 {pct}%，{band}）",pressureZone:"历史压力峰值区 {part}：{peak} kPa（累积剂量 {dose} kPa·s）",pressureZoneGarment:"历史压力峰值区 {part}：{peak} → 皮肤 {skin} kPa（{garment} 衰减 {pct}%，皮肤剂量 {skinDose} kPa·s）",knotLocked:"绳结 {kind}：已锁定（{latched}/{locking}）",knotFriction:"绳结 {kind}：仅摩擦保持，最大滑移 {slip} mm",knotSlipping:"绳结 {kind}：正在滑脱，最大滑移 {slip} mm",knotNone:"无收尾绳结：仅靠摩擦与绑附保持",penetration:"最大压入深度 {mm} mm",tie:"连接约束：最差残余 {mm} mm（共 {count} 条）",selfCollision:"自碰撞：{a} ↔ {b} · {mm} mm",noRopes:"当前没有绳索",pressureBands:{light:"轻压带",comfort:"舒适带","above-comfort":"超出舒适带",discomfort:"不适带",high:"过高"}},romNone:"当前无约束限制（90° 内）",guiTitle:"仿真参数控制",folders:{wrap:"缠绕设置（需重建绳索）",cloth:"布料模拟（Cloth）",physics:"物理参数（实时生效）",pose:"人体姿态调整",softTissue:"软组织实验体（代码生成躯干）",perTurn:"逐圈调节（仅单部位螺旋）",pathEdit:"路径编辑（自定义绑法）",nodeInspector:"当前节点",spanInspector:"当前段（跨部位）"},labels:{pattern:"缠绕模式",knot:"收尾绳结",part:"目标部位",turns:"缠绕圈数",from:"起始位置",to:"结束位置",interference:"预紧过盈量",crossFlip:"交叉方向翻转",turnPos:"第 %d 圈位置",turnTight:"第 %d 圈松紧",enablePerTurn:"启用逐圈调节",resetPerTurn:"重置为等距等紧",disablePerTurn:"关闭逐圈调节",ropeRadius:"绳索半径",rebuild:"重建绳索",addRope:"追加一条绳索 (多部位叠加)",clearRopes:"清空所有绳索",tightness:"收紧倍率",friction:"摩擦系数",skinSoftness:"皮肤柔软度",showTension:"显示张力热力图",showPressure:"显示压力热力图",pressureMapMode:"历史压力图（上身）",clothPreset:"布料服装",clothDenier:"丝袜丹尼尔 (D)",clothSheen:"应变光泽/变薄",demoCorset:"演示：束腰布带 + 绳索耦合",measureRom:"测量剩余活动范围",validateReport:"生成验证报告",raiseArm:"预设：抬起左臂",wristsFront:"预设：双手前伸",resetPose:"重置默认姿态",showJointHandles:"显示关节拖拽控件",bodyMode:"躯体来源",tissueTool:"鼠标交互工具",tissueView:"表面可视化",tissueRadius:"作用半径 (m)",tissueStiffness:"软组织弹性刚度",tissueDamping:"阻尼（越低越晃）",tissueBulge:"挤压溢出隆起",tissueCreep:"粘弹性残余勒痕",torsoBust:"体型：胸部丰满度",torsoWaist:"体型：腰围倍率",torsoHips:"体型：臀围倍率",torsoThigh:"体型：大腿围倍率",jiggleImpulse:"一键晃动测试（施加脉冲）",resetTissue:"重置软组织与残痕",gpuCompute:"启用 GPU 加速（WebGPU 计算）",gpuStatus:"当前 GPU 后端",renderCap:"渲染帧率上限（物理固定 60Hz）",fpsReadout:"实时帧率",perfReadout:"帧耗时分解",diagRecord:"诊断日志记录",diagMark:"标记当前时刻",pathEditorOn:"路径编辑模式",pathAddMode:"加点模式",newPath:"新建路径",customPath:"自定义绑法库",buildCustom:"添加到场景",decomposeCopy:"当前预设转编辑副本",deleteCustom:"删除所选绑法",exportPath:"导出所选 (.json)",importPath:"导入绑法 (.json)",pathName:"保存名称",saveToLibrary:"保存编辑结果到库",nodePart:"部位",nodeT:"轴向位置 t",nodeTheta:"环绕角 θ (°)",nodeLift:"抬升 lift",nodeTight:"收紧倍率",deleteNode:"删除节点",insertMidpoint:"段中点插点",addTurn:"本段加一圈",reverseSegment:"反转本段绕向",spanSlack:"跨越段松弛",spanTie:"注册连接带",spanCinch:"连接带收紧",pathUndo:"撤销",pathRedo:"重做"},tooltips:{pattern:"选择绳索的缠绕几何路径",knot:"在绳尾拼接模板绳结（仅单部位螺旋缠绕）：云雀结较弱、双半结最牢",part:"单部位缠绕模式下绑定的身体部位",turns:"沿目标部位缠绕的圈数",from:"沿骨骼轴向的起始比例 (0~0.9)",to:"沿骨骼轴向的结束比例 (0.1~1.0)",interference:"绳索初始半径缩减量（米），越大勒得越紧",crossFlip:"镜像交叉缚/龟甲缚的对角走向，翻转交叉处谁在上（仅交叉缚与龟甲缚）",perTurn:"逐圈设置螺旋每圈的轴向位置与松紧倍率（1=全局过盈量）；改圈数/起止后点重置。需重建绳索",ropeRadius:"绳索横截面半径（米）",tightness:"实时缩放绳索静止长度（<1 更紧，>1 更松）",friction:"绳索与皮肤表面的静/动摩擦系数",skinSoftness:"皮肤法向柔顺度，越大勒痕越深",showTension:"按每段绳索应变率显示蓝-绿-红张力热力图",showPressure:"按每段绳索对身体的接触压力显示蓝-绿-红压力热力图（红色 = 9.8 kPa 以上）",showJointHandles:"在 3D 人物关节上显示可拖拽控件，用鼠标直接拖动调整姿势",pathEditor:"手动编辑绳索路径：拖动橙色节点改走向，加点模式下点击身体落点；编辑中的绳暂停模拟",decomposeCopy:"把当前预设（螺旋/交叉/龟甲/真珠等单部位绑法）反解为可编辑的路径副本并存入库"},pathEditor:{hint:`正在编辑：{name}（已暂停模拟）
拖动橙色节点改路径；加点模式下点击身体落点；长按节点后滚轮微调 t，Alt+滚轮调 θ`,newPathName:"自定义路径",copySuffix:"副本"},patterns:{crisscross:"交叉缠绕 (Crisscross)",helix:"螺旋缠绕 (Helix)",figure8_wrists:"双腕 8 字绑 (Figure-8 Wrists)",figure8_thighs:"双腿 8 字绑 (Figure-8 Thighs)",figure8_shins:"双踝 8 字绑 (Figure-8 Ankles)",torso_harness:"躯干交叉束缚 (Torso Harness)",arms_torso:"双臂+躯干连绑 (Arms & Torso)",futomomo:"太股缚 (Futomomo)",shinju:"真珠缚 (Shinju)",takatekote:"高手小手缚 (TK)",hishi:"龟甲缚 (Hishi)",mermaid:"人鱼缚 (Mermaid)",ebi:"海老缚（虾缚）"},knots:{none:"无结（仅重叠收尾）",lark:"云雀结 (Lark’s Head)",hitch:"半结锁 (Half Hitch)",hitch2:"双半结锁 (Two Half Hitches)",square:"方结式收尾（反向双半结）",granny:"奶奶结式收尾（同向双半结）"},parts:{torso:"躯干",upperArmL:"左上臂",forearmL:"左前臂",upperArmR:"右上臂",forearmR:"右前臂",thighL:"左大腿",shinL:"左小腿",thighR:"右大腿",shinR:"右小腿"},clothPresets:{none:"无布料（纯白模）",corset_band:"束腰/裹胸布带 (Corset)",skirt_wrap:"裹身短裙 (Skirt Wrap)",stockings:"丝袜（紧身）"},pressureMapModes:{off:"关",peak:"峰值",dose:"剂量"},bodyModes:{vrm_soft:"VRM 1:1 细分软组织版（推荐）",vrm:"VRM 原版白模",procedural:"代码生成参数化人台（可调体型）"},tissueTools:{drag:"拖拽皮肤（拉扯+回弹）",poke:"按压皮肤（凹陷+溢出+残痕）",off:"关闭（仅旋转视角）"},tissueViews:{clay:"白模 + 勒痕着暗/微红",softness:"皮下软度/厚度热图",crease:"压痕(红) / 溢出隆起(青)"},renderCapModes:{off:"不限（跟随显示器）",60:"60 FPS（省电）",120:"120 FPS"},poseKeys:{shoulderL:"左肩外展",shoulderL_fwd:"左肩前屈",elbowL:"左肘弯曲",shoulderL_rot:"左肩旋转（+内旋）",elbowL_rot:"左前臂旋转（+旋前）",shoulderR:"右肩外展",shoulderR_fwd:"右肩前屈",elbowR:"右肘弯曲",shoulderR_rot:"右肩旋转（+内旋）",elbowR_rot:"右前臂旋转（+旋前）",hipL:"左髋屈曲",hipL_abd:"左髋外展（+）/内收",kneeL:"左膝弯曲",hipL_rot:"左髋旋转（+内旋）",hipR:"右髋屈曲",hipR_abd:"右髋外展（+）/内收",kneeR:"右膝弯曲",hipR_rot:"右髋旋转（+内旋）",spine:"脊柱前倾"},jointHandles:{spine:"胸部 · 拖动调整脊柱前倾",shoulderL:"左肘 · 只调左肩外展（蓝点）",shoulderL_fwd:"左肩前屈 · 只调前屈/后伸（蓝点，肘旁）",elbowL:"左腕 · 拖动弯曲左肘",shoulderR:"右肘 · 只调右肩外展（蓝点）",shoulderR_fwd:"右肩前屈 · 只调前屈/后伸（蓝点，肘旁）",elbowR:"右腕 · 拖动弯曲右肘",hipL:"左膝 · 只调左髋屈曲（蓝点）",hipL_abd:"左髋外展 · 只调外展/内收（蓝点，膝旁）",kneeL:"左踝 · 拖动弯曲左膝",hipR:"右膝 · 只调右髋屈曲（蓝点）",hipR_abd:"右髋外展 · 只调外展/内收（蓝点，膝旁）",kneeR:"右踝 · 拖动弯曲右膝",shoulderL_rot:"左肩旋转 · 绕上臂轴拖动（紫点）",shoulderR_rot:"右肩旋转 · 绕上臂轴拖动（紫点）",elbowL_rot:"左前臂旋转 · 绕前臂轴拖动（紫点）",elbowR_rot:"右前臂旋转 · 绕前臂轴拖动（紫点）",hipL_rot:"左髋旋转 · 绕大腿轴拖动（紫点）",hipR_rot:"右髋旋转 · 绕大腿轴拖动（紫点）"}},en:{htmlLang:"en",pageTitle:"3D Tie Simulator",appTitle:"3D Tie Physics Simulator",appSubtitle:"XPBD Soft-Skin Contact & Tension",quickDemosTitle:"Showcase Presets",presets:{forearmCrisscross:"Forearm Crisscross",wristsFigure8:"Figure-8 Wrists",thighsFigure8:"Figure-8 Thighs",torsoHelix:"Torso Helix",futomomoPreset:"Futomomo",shinjuPreset:"Shinju",takatekotePreset:"Takatekote (TK)",hishiPreset:"Hishi",mermaidPreset:"Mermaid Tie",ebiPreset:"Ebi (Shrimp)",hogtiePreset:"Hogtie (Combo)"},resetCamera:"Reset View",controlsHint:"Drag joints to pose · Orbit: Left-drag · Pan: Right-drag · Zoom: Scroll",tensionLegendTitle:"Rope Tension Heatmap (Strain)",tensionLow:"0% Slack",tensionMid:"4% Medium",tensionHigh:"8%+ High",pressureLegendTitle:"Rope Pressure Heatmap (Contact Pressure)",pressureLow:"0 kPa Low",pressureMid:"≈4.9 kPa Medium",pressureHigh:"9.8 kPa+ High",collisionWarningTitle:"Limb Penetration Warning",knotTitle:"Knot Status",knotStates:{locked:"Locked","friction-held":"Friction-held",slipping:"Slipping"},romTitle:"Remaining Range of Motion",reportTitle:"Validation Report",report:{overallOk:"Overall: Pass",overallNote:"Overall: Notes",overallWarn:"Overall: Warnings",pressure:"Peak pressure {peak} kPa ({band})",pressureGarment:"Peak pressure {peak} kPa → skin {skin} kPa ({garment} attenuates {pct}%, {band})",pressureZone:"Historical peak zone {part}: {peak} kPa (dose {dose} kPa·s)",pressureZoneGarment:"Historical peak zone {part}: {peak} → skin {skin} kPa ({garment} attenuates {pct}%, skin dose {skinDose} kPa·s)",knotLocked:"Knot {kind}: locked ({latched}/{locking})",knotFriction:"Knot {kind}: friction-held only, max slip {slip} mm",knotSlipping:"Knot {kind}: slipping, max slip {slip} mm",knotNone:"No finishing knot: held by friction and binding only",penetration:"Max indentation {mm} mm",tie:"Connector ties: worst residual {mm} mm ({count} ties)",selfCollision:"Self-collision: {a} ↔ {b} · {mm} mm",noRopes:"No ropes in the scene",pressureBands:{light:"light",comfort:"comfort band","above-comfort":"above comfort",discomfort:"discomfort band",high:"high"}},romNone:"No constraint limits movement (within 90°)",guiTitle:"XPBD Tie Simulator",folders:{wrap:"Wrap (requires rebuild)",cloth:"Cloth Simulation",physics:"Physics (live)",pose:"Pose",softTissue:"Soft Tissue Lab (Procedural Torso)",perTurn:"Per-turn tuning (single-part helix only)",pathEdit:"Path Editor (Custom Bindings)",nodeInspector:"Selected Node",spanInspector:"Selected Span (cross-part)"},labels:{pattern:"Pattern",knot:"Finishing Knot",part:"Body Part",turns:"Turns",from:"Start (from)",to:"End (to)",interference:"Interference (m)",crossFlip:"Flip crossing direction",turnPos:"Turn %d position",turnTight:"Turn %d tightness",enablePerTurn:"Enable per-turn tuning",resetPerTurn:"Reset to even spacing",disablePerTurn:"Disable per-turn tuning",ropeRadius:"Rope Radius (m)",rebuild:"Rebuild Rope",addRope:"Add Rope (Multi-Part)",clearRopes:"Clear All Ropes",tightness:"Tightness Scale",friction:"Friction",skinSoftness:"Skin Softness",showTension:"Tension Heatmap",showPressure:"Pressure Heatmap",pressureMapMode:"Pressure Map (on body)",clothPreset:"Garment",clothDenier:"Stocking Denier (D)",clothSheen:"Strain Sheen/Thinning",demoCorset:"Demo: Cinched Corset + Rope",measureRom:"Measure Remaining ROM",validateReport:"Build Validation Report",raiseArm:"Demo: Raise Left Arm",wristsFront:"Demo: Wrists Front",resetPose:"Reset Pose",showJointHandles:"Show Joint Handles",bodyMode:"Body Source",tissueTool:"Surface Tool",tissueView:"Surface Shading",tissueRadius:"Tool Radius (m)",tissueStiffness:"Tissue Stiffness",tissueDamping:"Tissue Damping",tissueBulge:"Volume Bulge",tissueCreep:"Viscoelastic Creep",torsoBust:"Shape: Bust",torsoWaist:"Shape: Waist",torsoHips:"Shape: Hips",torsoThigh:"Shape: Thighs",jiggleImpulse:"Jiggle Test Impulse",resetTissue:"Reset Tissue & Creases",gpuCompute:"GPU Compute (WebGPU)",gpuStatus:"Active GPU Backend",renderCap:"Render FPS Cap (physics fixed 60Hz)",fpsReadout:"Live FPS",perfReadout:"Frame breakdown",diagRecord:"Diagnostic log",diagMark:"Mark this moment",pathEditorOn:"Path Edit Mode",pathAddMode:"Add-Point Mode",newPath:"New Path",customPath:"Custom Binding Library",buildCustom:"Add to Scene",decomposeCopy:"Edit a Copy of Current Preset",deleteCustom:"Delete Selected Binding",exportPath:"Export Selected (.json)",importPath:"Import Binding (.json)",pathName:"Save Name",saveToLibrary:"Save Edited Path to Library",nodePart:"Part",nodeT:"Axial position t",nodeTheta:"Wrap angle θ (°)",nodeLift:"Lift",nodeTight:"Tightness ×",deleteNode:"Delete Node",insertMidpoint:"Insert Midpoint",addTurn:"Add a Turn Here",reverseSegment:"Reverse Segment Winding",spanSlack:"Span slack",spanTie:"Register Tie",spanCinch:"Tie cinch",pathUndo:"Undo",pathRedo:"Redo"},tooltips:{pattern:"Geometric wrapping pattern around the body",knot:"Template knot spliced onto the rope tail (single-part helix only): lark’s head is weaker, two half hitches lock hardest",part:"Target body segment for single-part patterns",turns:"Number of turns along the segment",from:"Normalized start position along segment (0–0.9)",to:"Normalized end position along segment (0.1–1.0)",interference:"Radial pre-tension offset in meters",crossFlip:"Mirror the diagonals of crisscross / hishi, flipping which strand crosses on top (those two patterns only)",perTurn:"Per-turn axial position and tightness multiplier for the helix (1 = global interference). Reset after changing turns or span. Requires rebuild",ropeRadius:"Cross-sectional rope radius in meters",tightness:"Live rest-length multiplier (<1 tighter, >1 looser)",friction:"Surface friction between rope and skin",skinSoftness:"Skin compliance; higher values produce deeper indentation",showTension:"Color rope segments by strain (blue → green → red)",showPressure:"Color rope segments by contact pressure on the body (red = 9.8 kPa and above)",showJointHandles:"Show draggable 3D joint handles on the character for direct posing",pathEditor:"Edit a rope path by hand: drag the orange nodes, or click the body in add-point mode. The rope being edited is paused",decomposeCopy:"Decompose the current preset (single-part patterns: helix, crisscross, hishi, shinju…) into an editable path copy and save it to the library"},pathEditor:{hint:`Editing: {name} (simulation paused)
Drag the orange nodes to reshape; in add-point mode, click the body to drop a point; long-press a node, then wheel = t, Alt+wheel = θ`,newPathName:"Custom path",copySuffix:"copy"},patterns:{crisscross:"Crisscross",helix:"Helix",figure8_wrists:"Figure-8 Wrists",figure8_thighs:"Figure-8 Thighs",figure8_shins:"Figure-8 Ankles",torso_harness:"Torso Harness",arms_torso:"Arms & Torso",futomomo:"Futomomo",shinju:"Shinju",takatekote:"Takatekote (TK)",hishi:"Hishi (Tortoiseshell)",mermaid:"Mermaid Tie",ebi:"Ebi (Shrimp Tie)"},knots:{none:"None (overlap only)",lark:"Lark’s Head",hitch:"Half Hitch",hitch2:"Two Half Hitches",square:"Square-style finish (reversed halves)",granny:"Granny-style finish (same-direction halves)"},parts:{torso:"Torso",upperArmL:"Left Upper Arm",forearmL:"Left Forearm",upperArmR:"Right Upper Arm",forearmR:"Right Forearm",thighL:"Left Thigh",shinL:"Left Shin",thighR:"Right Thigh",shinR:"Right Shin"},clothPresets:{none:"None (Base Mesh Only)",corset_band:"Corset Band",skirt_wrap:"Skirt Wrap",stockings:"Stockings (tight)"},pressureMapModes:{off:"Off",peak:"Peak",dose:"Dose"},bodyModes:{vrm_soft:"VRM 1:1 Subdivided Soft-Tissue (Recommended)",vrm:"VRM Original Base Mesh",procedural:"Procedural Parametric Mannequin"},tissueTools:{drag:"Drag Skin (Shear + Bounce)",poke:"Poke Skin (Indent + Bulge + Creep)",off:"Off (Orbit Only)"},tissueViews:{clay:"Clay + Crease AO / Tint",softness:"Subcutaneous Softness Map",crease:"Compression (Red) / Bulge (Cyan)"},renderCapModes:{off:"Unlimited (display rate)",60:"60 FPS (power saving)",120:"120 FPS"},poseKeys:{shoulderL:"L Shoulder Abduct",shoulderL_fwd:"L Shoulder Forward",elbowL:"L Elbow Bend",shoulderL_rot:"L Shoulder Rotation (+internal)",elbowL_rot:"L Forearm Rotation (+pronation)",shoulderR:"R Shoulder Abduct",shoulderR_fwd:"R Shoulder Forward",elbowR:"R Elbow Bend",shoulderR_rot:"R Shoulder Rotation (+internal)",elbowR_rot:"R Forearm Rotation (+pronation)",hipL:"L Hip Flex",hipL_abd:"L Hip Abduct (+)/Adduct",kneeL:"L Knee Bend",hipL_rot:"L Hip Rotation (+internal)",hipR:"R Hip Flex",hipR_abd:"R Hip Abduct (+)/Adduct",kneeR:"R Knee Bend",hipR_rot:"R Hip Rotation (+internal)",spine:"Spine Bend"},jointHandles:{spine:"Chest · Drag to bend spine",shoulderL:"L Elbow · L shoulder abduction only (blue)",shoulderL_fwd:"L Shoulder Flexion only (blue, beside elbow)",elbowL:"L Wrist · Drag to bend L elbow",shoulderR:"R Elbow · R shoulder abduction only (blue)",shoulderR_fwd:"R Shoulder Flexion only (blue, beside elbow)",elbowR:"R Wrist · Drag to bend R elbow",hipL:"L Knee · L hip flexion only (blue)",hipL_abd:"L Hip Abduction only (blue, beside knee)",kneeL:"L Ankle · Drag to bend L knee",hipR:"R Knee · R hip flexion only (blue)",hipR_abd:"R Hip Abduction only (blue, beside knee)",kneeR:"R Ankle · Drag to bend R knee",shoulderL_rot:"L Shoulder Rotation · Drag around the upper arm (violet)",shoulderR_rot:"R Shoulder Rotation · Drag around the upper arm (violet)",elbowL_rot:"L Forearm Rotation · Drag around the forearm (violet)",elbowR_rot:"R Forearm Rotation · Drag around the forearm (violet)",hipL_rot:"L Hip Rotation · Drag around the thigh (violet)",hipR_rot:"R Hip Rotation · Drag around the thigh (violet)"}}};function mT(){try{const i=window.localStorage.getItem(wg);if(i==="zh"||i==="en")return i}catch{}return"zh"}function gT(i){try{window.localStorage.setItem(wg,i)}catch{}}const _T={slack:1.05,tie:!1,cinch:1},zp=1200;function hc(i,t){return i.spans?.[t]??_T}function xu(i,t,e,n,s,r){const o=Math.max(.005,De(i,t)+n+s),a=t*i.length;return i.name==="torso"?r.set(o*1.32*Math.cos(e),a,o*.92*Math.sin(e)):r.set(o*Math.cos(e),a,o*Math.sin(e)),r}function yu(i,t,e){const n=Fe.clamp(t.y/i.length,0,1);let s,r;if(i.name==="torso"){const a=t.x/1.32,l=t.z/.92;s=Math.atan2(l,a),r=Math.hypot(a,l)}else s=Math.atan2(t.z,t.x),r=Math.hypot(t.x,t.z);const o=Math.max(0,(r-De(i,n)-e)/e);return{t:n,theta:s,lift:o}}function qo(i,t){const e=i.find(n=>n.name===t);if(!e)throw new Error(`unknown body part "${t}"`);return e}function js(i,t,e,n,s,r,o){const a=qo(i,t.part),l=t.lift*e+(s?-n*(t.tight??1):r);return xu(a,t.t,t.theta,e,l,o),o.applyMatrix4(a.matrix)}function vu(i,t,e,n,s){const r=[],o=[];let a=[],l=[],c=null;const u=(h,d,f)=>{f&&r.length>0||(r.push(h),o.push(d))};for(let h=0;h<t.nodes.length-1;h++){const d=t.nodes[h],f=t.nodes[h+1],m=h===0;if(d.part===f.part){const _=qo(i,d.part),g=[],p=[];let y=0,v=0;for(;;){const M=d.t+(f.t-d.t)*y,b=d.theta+(f.theta-d.theta)*y,E=d.lift+(f.lift-d.lift)*y,x=(d.tight??1)+((f.tight??1)-(d.tight??1))*y,S=s+E*e,w=E*e-t.interference*x;if(g.push(xu(_,M,b,e,S,new F)),p.push(xu(_,M,b,e,w,new F)),y>=1)break;const T=De(_,M)+e,A=(f.t-d.t)*_.length,P=(f.theta-d.theta)*T*(_.name==="torso"?1.1:1),L=Math.hypot(A,P),C=L>1e-9?n/L:1;if(y=Math.min(1,y+Math.max(.002,C)),++v>4e3)break}for(let M=0;M<g.length;M++)u(g[M].clone().applyMatrix4(_.matrix),p[M].clone().applyMatrix4(_.matrix),!m&&M===0);l=g,a=p,c=_}else{const _=hc(t,h),g=js(i,d,e,t.interference,!1,s,new F),p=js(i,f,e,t.interference,!1,s,new F),y=js(i,d,e,t.interference,!0,s,new F),v=js(i,f,e,t.interference,!0,s,new F),M=Vp(g,p,_.slack,n),b=Vp(y,v,1+(_.slack-1)*.35,n),E=Math.floor(Math.min(M.length,b.length)/3);for(let x=0;x<E;x++){const S=new F().fromArray(M,x*3),w=new F().fromArray(b,x*3);u(S,w,!m&&x===0)}l=[],a=[],c=null}}return{resting:r,tight:o,tailLocalTight:a,tailLocalRest:l,tailPart:c}}function Vp(i,t,e,n){const s=i.distanceTo(t);if(s<1e-6)return new Float32Array([i.x,i.y,i.z,t.x,t.y,t.z]);const r=s*Math.max(1,e);let o=(r-s)*.6;const a=[],l=c=>{const u=i.clone().add(t).multiplyScalar(.5);u.y-=c;const h=[],d=40;for(let f=0;f<=d;f++){const m=f/d,_=new F().copy(i).multiplyScalar((1-m)*(1-m)).addScaledVector(u,2*(1-m)*m).addScaledVector(t,m*m);h.push(_)}return h};for(let c=0;c<5;c++){a.length=0,a.push(...l(o));let u=0;for(let h=1;h<a.length;h++)u+=a[h].distanceTo(a[h-1]);if(Math.abs(u-r)<.002||u<1e-9)break;o*=r/u}return jn(a,n)}function xT(i,t,e,n,s=2e-4){if(t.nodes.length<2)throw new Error("RopePath needs at least 2 nodes");let r=vu(i,t,e,n,s);if(r.resting.length>zp){const f=n*(r.resting.length/zp);r=vu(i,t,e,f,s)}{const f=[];for(let m=0;m<r.tight.length;m++)(m===0||m===r.tight.length-1||r.tight[m].distanceTo(r.tight[f[f.length-1]])>1e-6)&&f.push(m);f.length<r.tight.length&&(r={...r,resting:f.map(m=>r.resting[m]),tight:f.map(m=>r.tight[m])})}const o=f=>{const m=new Float32Array(f.length*3);return f.forEach((_,g)=>{m[g*3]=_.x,m[g*3+1]=_.y,m[g*3+2]=_.z}),m},a=[];for(const f of t.nodes){const m=qo(i,f.part);a.includes(m)||a.push(m)}const l=qo(i,t.nodes[0].part),c=qo(i,t.nodes[t.nodes.length-1].part);let u,h=r.resting,d=r.tight;if(t.knot&&t.knot!=="none"&&r.tailPart&&r.tailLocalTight.length>4){const f=r.tailPart.matrix.clone().invert(),m=d.map(E=>E.clone().applyMatrix4(f)),_=h.map(E=>E.clone().applyMatrix4(f)),g=t.nodes[t.nodes.length-1],p=t.nodes[t.nodes.length-2],y=Math.abs(g.theta-p.theta);Math.abs(g.t-p.t)*r.tailPart.length;const v={from:Math.min(p.t,g.t),to:Math.max(p.t,g.t),turns:Math.max(1,y/(Math.PI*2)),interference:t.interference},M=Mg(r.tailPart,v,t.knot,e,n,m,_),b=r.tailPart.matrix;d=M.tight.map(E=>E.clone().applyMatrix4(b)),h=M.rest.map(E=>E.clone().applyMatrix4(b)),u=M.meta}return{restingWorld:o(h),tightWorld:o(d),startPart:l,endPart:c,parts:a,knot:u}}function yT(i,t,e,n=.01){const s=vu(i,t,e,n,2e-4),r=new Float32Array(s.tight.length*3);return s.tight.forEach((o,a)=>{r[a*3]=o.x,r[a*3+1]=o.y,r[a*3+2]=o.z}),r}function Hp(i,t){const e=[];return i.version!==1&&e.push(`unsupported version ${i.version}`),(!Array.isArray(i.nodes)||i.nodes.length<2)&&e.push("needs at least 2 nodes"),i.nodes?.forEach((n,s)=>{n.part||e.push(`node ${s}: missing part`),n.t>=0&&n.t<=1||e.push(`node ${s}: t ${n.t} outside [0,1]`),n.lift>=0||e.push(`node ${s}: negative lift`),Number.isFinite(n.theta)||e.push(`node ${s}: theta not finite`)}),i.interference>=0||e.push("negative interference"),e}function vT(i){for(const t of i.nodes)t.t=Fe.clamp(t.t,0,1),t.lift=Math.max(0,t.lift)}function Ns(i){return JSON.parse(JSON.stringify(i))}function MT(i,t,e,n){const s=t.pattern??"helix";if(s==="futomomo"||s==="mermaid"||s.startsWith("figure8"))throw new Error(`pattern "${s}" cannot be decomposed into a single-chain path`);const r=Sg(i,t,e,n),o=r.startPart,a=o.matrix.clone().invert(),l=2e-4,c=[];for(let _=0;_<r.restingWorld.length;_+=3)c.push(new F(r.restingWorld[_],r.restingWorld[_+1],r.restingWorld[_+2]).applyMatrix4(a));const u=[];let h=0,d=0;c.forEach((_,g)=>{const p=yu(o,_,e);if(g===0)d=p.theta;else{let v=p.theta-h;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;d+=v}h=p.theta;const y=Math.max(0,p.lift-l/e);u.push({part:o.name,t:p.t,theta:d,lift:y,tight:1})});let f=.0015,m=u;for(let _=0;_<8&&(m=ST(u,c,f),!(m.length<=40));_++)f*=1.6;return{version:1,name:"",nodes:m,knot:t.knot&&t.knot!=="none"?t.knot:"none",interference:t.interference}}function ST(i,t,e){if(t.length<=2)return i;const n=new Uint8Array(t.length);n[0]=1,n[t.length-1]=1;const s=[[0,t.length-1]],r=new F,o=new F;for(;s.length>0;){const[l,c]=s.pop();r.subVectors(t[c],t[l]);const u=r.length();let h=0,d=-1;for(let f=l+1;f<c;f++){o.subVectors(t[f],t[l]);const m=u>1e-9?o.cross(r).length()/u:o.length();o.subVectors(t[f],t[l]),m>h&&(h=m,d=f)}d>=0&&h>e&&(n[d]=1,s.push([l,d],[d,c]))}const a=[];for(let l=0;l<i.length;l++)n[l]&&a.push(i[l]);return a}const Gp=["crisscross","helix","figure8_wrists","figure8_thighs","figure8_shins","torso_harness","arms_torso","futomomo","shinju","takatekote","hishi","mermaid","ebi"],Wp=["none","corset_band","skirt_wrap","stockings"],bT=[20,40,80,120],Xp=["off","peak","dose"],qp=["none","lark","hitch","hitch2","square","granny"],$p=["vrm_soft","vrm","procedural"],Yp=["drag","poke","off"],Kp=["clay","softness","crease"],Jp=["off","60","120"];function ss(i,t,e){const n={};for(const s of t)n[e[s]??s]=s;i.options(n)}function wT(i,t,e,n="zh"){const s=new ad({title:Ae[n].guiTitle}),r=[],o=s.addFolder(Ae[n].folders.softTissue),a=o.add(i,"bodyMode",$p).onChange(e.onBodyModeChange),l=o.add(i,"gpuCompute").onChange(e.onTissueParamChange),c=o.add(i,"renderCap",Jp),u=o.add(i,"gpuStatus").disable(),h=o.add(i,"fpsReadout").disable(),d=o.add(i,"perfReadout").disable(),f=o.add(i,"diagRecord").onChange(kt=>e.onDiagToggle(kt)),m=o.add({diagMark:e.onDiagMark},"diagMark"),_=o.add(i,"tissueTool",Yp).onChange(e.onTissueParamChange),g=o.add(i,"tissueView",Kp).onChange(e.onTissueParamChange),p=o.add(i,"tissueRadius",.025,.14,.005).onChange(e.onTissueParamChange),y=o.add(i,"tissueStiffness",.25,2,.05).onChange(e.onTissueParamChange),v=o.add(i,"tissueDamping",.05,.8,.02).onChange(e.onTissueParamChange),M=o.add(i,"tissueBulge",0,1.5,.05).onChange(e.onTissueParamChange),b=o.add(i,"tissueCreep",0,2,.05).onChange(e.onTissueParamChange),E=o.add(i,"torsoBust",.5,1.6,.05).onChange(e.onTorsoShapeChange),x=o.add(i,"torsoWaist",.75,1.35,.05).onChange(e.onTorsoShapeChange),S=o.add(i,"torsoHips",.75,1.35,.05).onChange(e.onTorsoShapeChange),w=o.add(i,"torsoThigh",.75,1.35,.05).onChange(e.onTorsoShapeChange),T=o.add({jiggleImpulse:e.onJiggleImpulse},"jiggleImpulse"),A=o.add({resetTissue:e.onResetTissue},"resetTissue"),P=s.addFolder(Ae[n].folders.wrap),L=P.add(i,"pattern",Gp);L.onChange(()=>e.onPatternChange());const C=P.add(i,"knot",qp);C.onChange(()=>e.onRebuild());const R=P.add(i,"part",t),D=P.add(i,"turns",1,8,1);D.onChange(()=>H());const N=P.add(i,"from",0,.9,.01),O=P.add(i,"to",.1,1,.01),B=P.add(i,"interference",0,.006,5e-4),V=P.add(i,"crossFlip").onChange(()=>e.onRebuild()),G=P.addFolder(Ae[n].folders.perTurn),X=[],j=kt=>{const Q=Math.max(1,Math.round(i.turns)),Me=i.turnTight;i.turnPos=Array.from({length:Q},(Xe,Mn)=>i.from+(i.to-i.from)*((Mn+.5)/Q)),i.turnTight=Array.from({length:Q},(Xe,Mn)=>kt&&Me[Mn]!==void 0?Me[Mn]:1)};function H(){for(const Mn of X)Mn.destroy();X.length=0;const kt=Ae[ks],Q=Math.round(i.turns);if(i.turnPos.length!==Q||i.turnTight.length!==Q||Q<1)return;const Me=i.turnPos,Xe=i.turnTight;for(let Mn=0;Mn<Q;Mn++)X.push(G.add(Me,String(Mn),.02,.98,.005).name(kt.labels.turnPos.replace("%d",String(Mn+1))),G.add(Xe,String(Mn),0,2,.05).name(kt.labels.turnTight.replace("%d",String(Mn+1))))}const K=G.add({enablePerTurn(){j(!1),H(),e.onRebuild()}},"enablePerTurn"),ot=G.add({resetPerTurn(){j(!0),H(),e.onRebuild()}},"resetPerTurn"),vt=G.add({disablePerTurn(){i.turnPos=[],i.turnTight=[],H(),e.onRebuild()}},"disablePerTurn"),dt=P.add(i,"ropeRadius",.002,.012,.001),ut=P.add({rebuild:e.onRebuild},"rebuild"),Dt=P.add({addRope:e.onAddRope},"addRope"),Pt=P.add({clearRopes:e.onClearRopes},"clearRopes"),Gt=P.add({measureRom:e.onMeasureRom},"measureRom"),Yt=P.add({validateReport:e.onValidate},"validateReport"),Ot=s.addFolder(Ae[n].folders.cloth),Kt=Ot.add(i,"clothPreset",Wp).onChange(e.onClothChange),it=Ot.add(i,"clothDenier",bT).onChange(e.onClothChange),at=Ot.add(i,"clothSheen",0,1,.05).onChange(e.onDisplayChange),pt=Ot.add({demoCorset:e.onDemoCorset},"demoCorset"),xt=s.addFolder(Ae[n].folders.physics),Mt=xt.add(i,"tightness",.7,1.05,.005).onChange(e.onSimParamChange),$=xt.add(i,"friction",0,1.2,.05).onChange(e.onSimParamChange),mt=xt.add(i,"skinSoftness",0,3,.1).onChange(e.onSimParamChange),_t=xt.add(i,"showTension").onChange(e.onDisplayChange),z=xt.add(i,"showPressure").onChange(e.onDisplayChange),Nt=xt.add(i,"pressureMapMode",Xp).onChange(e.onDisplayChange),Et=s.addFolder(Ae[n].folders.pose),zt=Et.add(i,"showJointHandles").onChange(e.onDisplayChange);r.push(zt);const ft=[];for(const kt of Object.keys(i.pose)){const Q=Qr[kt]??{min:-1.6,max:1.6},Me=Et.add(i.pose,kt,Q.min,Q.max,.01);ft.push({key:kt,ctrl:Me}),r.push(Me)}const Qt=Et.add({raiseArm(){i.pose.shoulderL=.6,i.pose.shoulderL_fwd=.5,i.pose.elbowL=1;for(const kt of ft)kt.ctrl.updateDisplay()}},"raiseArm"),Tt=Et.add({wristsFront(){for(const kt of Object.keys(i.pose))i.pose[kt]=0;i.pose.shoulderL=.05,i.pose.shoulderL_fwd=.75,i.pose.elbowL=1.15,i.pose.shoulderR=.05,i.pose.shoulderR_fwd=.75,i.pose.elbowR=1.15;for(const kt of ft)kt.ctrl.updateDisplay()}},"wristsFront"),Lt=Et.add({reset(){for(const kt of Object.keys(i.pose))i.pose[kt]=0;i.pose.shoulderL=.15,i.pose.shoulderL_fwd=.25,i.pose.elbowL=.45;for(const kt of ft)kt.ctrl.updateDisplay()}},"reset"),k="silkcord.customPaths.v1";let I=(()=>{try{const kt=localStorage.getItem(k);if(!kt)return[];const Q=JSON.parse(kt);return Array.isArray(Q)?Q.filter(Me=>Hp(Me).length===0):[]}catch{return[]}})();const Y=()=>{try{localStorage.setItem(k,JSON.stringify(I))}catch{}},ht=s.addFolder(Ae[n].folders.pathEdit),lt=ht.add(i,"pathEditorOn").onChange(kt=>e.onTogglePathEditor(kt)),bt=ht.add(i,"pathAddMode").onChange(kt=>e.onPathAddMode(kt)),wt=ht.add({newPath:e.onNewCustomPath},"newPath"),et=ht.add({decomposeCopy:e.onDecomposeCopy},"decomposeCopy");let nt;const St=()=>{const kt=I.map(Me=>Me.name);kt.includes(i.customPathName)||(i.customPathName=kt[0]??"");const Q={};for(const Me of kt)Q[Me]=Me;nt.options(kt.length>0?Q:{"":""}),nt.updateDisplay()};nt=ht.add(i,"customPathName",[""]);const W=()=>I.find(kt=>kt.name===i.customPathName),ct=ht.add({buildCustom(){const kt=W();kt&&e.onBuildCustomPath(Ns(kt))}},"buildCustom"),st=ht.add({deleteCustom(){I=I.filter(kt=>kt.name!==i.customPathName),Y(),St()}},"deleteCustom"),Rt=ht.add({exportPath(){const kt=W();if(!kt)return;const Q=URL.createObjectURL(new Blob([JSON.stringify(kt,null,1)],{type:"application/json"})),Me=document.createElement("a");Me.href=Q,Me.download=`${kt.name}.ropepath.json`,Me.click(),URL.revokeObjectURL(Q)}},"exportPath"),yt=document.createElement("input");yt.type="file",yt.accept=".json,application/json",yt.style.display="none",document.body.appendChild(yt);const gt=kt=>{const Q=Ns(kt),Me=I.findIndex(Xe=>Xe.name===Q.name);Me>=0?I[Me]=Q:I.push(Q),i.customPathName=Q.name,Y(),St()};yt.addEventListener("change",async()=>{const kt=yt.files?.[0];if(yt.value="",!!kt)try{const Q=JSON.parse(await kt.text());Hp(Q).length===0&&gt(Q)}catch{}});const qt=ht.add({importPath(){yt.click()}},"importPath"),ie=ht.add(i,"pathNameField"),At=ht.add({saveToLibrary:e.onPathSaveRequest},"saveToLibrary"),Jt=ht.add({pathUndo:e.onPathUndo},"pathUndo"),se=ht.add({pathRedo:e.onPathRedo},"pathRedo");St();const Ct=ht.addFolder(Ae[n].folders.nodeInspector),pe=Ct.add(i,"nodePartLabel").disable(),Ce=Ct.add(i,"nodeT",0,1,.005).onChange(()=>e.onPathNodeEdit({t:i.nodeT})),Pn=Ct.add(i,"nodeThetaDeg",-2880,2880,1).onChange(()=>e.onPathNodeEdit({theta:i.nodeThetaDeg*Math.PI/180})),$i=Ct.add(i,"nodeLift",0,3,.05).onChange(()=>e.onPathNodeEdit({lift:i.nodeLift})),Yi=Ct.add(i,"nodeTight",0,2,.05).onChange(()=>e.onPathNodeEdit({tight:i.nodeTight})),fc=Ct.add({deleteNode:e.onPathDeleteNode},"deleteNode"),fa=Ct.add({insertMidpoint:e.onPathInsertMidpoint},"insertMidpoint"),pa=Ct.add({addTurn:e.onPathAddTurn},"addTurn"),Ki=Ct.add({reverseSegment:e.onPathReverseSegment},"reverseSegment"),_s=ht.addFolder(Ae[n].folders.spanInspector),co=_s.add(i,"spanSlack",1,1.3,.01).onChange(()=>e.onPathSpanEdit({slack:i.spanSlack})),ho=_s.add(i,"spanTie").onChange(()=>e.onPathSpanEdit({tie:i.spanTie})),Os=_s.add(i,"spanCinch",.7,1,.01).onChange(()=>e.onPathSpanEdit({cinch:i.spanCinch})),uo=[lt,bt,nt,ie,pe,Ce,Pn,$i,Yi,co,ho,Os];r.push(...uo),r.push(L,C,R,D,N,O,B,V,K,ot,vt,dt,Kt,it,at,Mt,$,mt,_t,z,Nt,a,l,c,u,h,d,f,m,_,g,p,y,v,M,b,E,x,S,w);let ks=n,xs=null,ma=!1;const ar=kt=>{ks=kt;const Q=Ae[kt];s.title(Q.guiTitle),P.title(Q.folders.wrap),Ot.title(Q.folders.cloth),xt.title(Q.folders.physics),Et.title(Q.folders.pose),o.title(Q.folders.softTissue),a.name(Q.labels.bodyMode),l.name(Q.labels.gpuCompute),c.name(Q.labels.renderCap),u.name(Q.labels.gpuStatus),h.name(Q.labels.fpsReadout),d.name(Q.labels.perfReadout),f.name(Q.labels.diagRecord),m.name(Q.labels.diagMark),_.name(Q.labels.tissueTool),g.name(Q.labels.tissueView),p.name(Q.labels.tissueRadius),y.name(Q.labels.tissueStiffness),v.name(Q.labels.tissueDamping),M.name(Q.labels.tissueBulge),b.name(Q.labels.tissueCreep),E.name(Q.labels.torsoBust),x.name(Q.labels.torsoWaist),S.name(Q.labels.torsoHips),w.name(Q.labels.torsoThigh),T.name(Q.labels.jiggleImpulse),A.name(Q.labels.resetTissue),L.name(Q.labels.pattern),C.name(Q.labels.knot),R.name(Q.labels.part),D.name(Q.labels.turns),N.name(Q.labels.from),O.name(Q.labels.to),B.name(Q.labels.interference),V.name(Q.labels.crossFlip),G.title(Q.folders.perTurn),K.name(Q.labels.enablePerTurn),ot.name(Q.labels.resetPerTurn),vt.name(Q.labels.disablePerTurn),dt.name(Q.labels.ropeRadius),ut.name(Q.labels.rebuild),Dt.name(Q.labels.addRope),Pt.name(Q.labels.clearRopes),Gt.name(Q.labels.measureRom),Yt.name(Q.labels.validateReport),Kt.name(Q.labels.clothPreset),it.name(Q.labels.clothDenier),at.name(Q.labels.clothSheen),pt.name(Q.labels.demoCorset),Mt.name(Q.labels.tightness),$.name(Q.labels.friction),mt.name(Q.labels.skinSoftness),_t.name(Q.labels.showTension),z.name(Q.labels.showPressure),Nt.name(Q.labels.pressureMapMode),ss(Nt,Xp,Q.pressureMapModes),Qt.name(Q.labels.raiseArm),Tt.name(Q.labels.wristsFront),Lt.name(Q.labels.resetPose),zt.name(Q.labels.showJointHandles),ht.title(Q.folders.pathEdit),Ct.title(Q.folders.nodeInspector),_s.title(Q.folders.spanInspector),lt.name(Q.labels.pathEditorOn),bt.name(Q.labels.pathAddMode),wt.name(Q.labels.newPath),et.name(Q.labels.decomposeCopy),nt.name(Q.labels.customPath),ct.name(Q.labels.buildCustom),st.name(Q.labels.deleteCustom),Rt.name(Q.labels.exportPath),qt.name(Q.labels.importPath),ie.name(Q.labels.pathName),At.name(Q.labels.saveToLibrary),Jt.name(Q.labels.pathUndo),se.name(Q.labels.pathRedo),pe.name(Q.labels.nodePart),Ce.name(Q.labels.nodeT),Pn.name(Q.labels.nodeTheta),$i.name(Q.labels.nodeLift),Yi.name(Q.labels.nodeTight),fc.name(Q.labels.deleteNode),fa.name(Q.labels.insertMidpoint),pa.name(Q.labels.addTurn),Ki.name(Q.labels.reverseSegment),co.name(Q.labels.spanSlack),ho.name(Q.labels.spanTie),Os.name(Q.labels.spanCinch),lt.domElement.title=Q.tooltips.pathEditor,et.domElement.title=Q.tooltips.decomposeCopy,ss(L,Gp,Q.patterns),ss(C,qp,Q.knots),ss(R,[...xs??t],Q.parts),ma?R.disable():R.enable(),ss(Kt,Wp,Q.clothPresets),ss(a,$p,Q.bodyModes),ss(_,Yp,Q.tissueTools),ss(g,Kp,Q.tissueViews),ss(c,Jp,Q.renderCapModes);for(const Me of ft)Me.ctrl.name(Q.poseKeys[Me.key]??Me.key);L.domElement.title=Q.tooltips.pattern,C.domElement.title=Q.tooltips.knot,R.domElement.title=Q.tooltips.part,D.domElement.title=Q.tooltips.turns,N.domElement.title=Q.tooltips.from,O.domElement.title=Q.tooltips.to,B.domElement.title=Q.tooltips.interference,V.domElement.title=Q.tooltips.crossFlip,G.domElement.title=Q.tooltips.perTurn,dt.domElement.title=Q.tooltips.ropeRadius,Mt.domElement.title=Q.tooltips.tightness,$.domElement.title=Q.tooltips.friction,mt.domElement.title=Q.tooltips.skinSoftness,_t.domElement.title=Q.tooltips.showTension,z.domElement.title=Q.tooltips.showPressure,zt.domElement.title=Q.tooltips.showJointHandles,H()};return ar(n),{gui:s,setLang:ar,updateDisplay:()=>{for(const kt of r)kt.updateDisplay();for(const kt of X)kt.updateDisplay()},updateGpuStatusDisplay:()=>{u.updateDisplay(),h.updateDisplay(),d.updateDisplay()},setPartConstraints:(kt,Q)=>{xs=kt,ma=Q,ar(ks)},setTorsoShapeEnabled:kt=>{for(const Q of[E,x,S,w])kt?Q.enable():Q.disable()},addCustomPath:kt=>{gt(kt)},setEditorSelection:(kt,Q)=>{const Me=Ae[ks];if(Q&&kt.nodeIndex>=0&&kt.nodeIndex<Q.nodes.length){const Xe=Q.nodes[kt.nodeIndex];i.nodePartLabel=Me.parts[Xe.part]??Xe.part,i.nodeT=Xe.t,i.nodeThetaDeg=Xe.theta*180/Math.PI,i.nodeLift=Xe.lift,i.nodeTight=Xe.tight??1}if(Q&&kt.segmentIndex>=0&&kt.segmentIndex<Q.nodes.length-1){const Xe=hc(Q,kt.segmentIndex);i.spanSlack=Xe.slack,i.spanTie=Xe.tie,i.spanCinch=Xe.cinch}!i.pathNameField&&Q&&(i.pathNameField=Q.name);for(const Xe of uo)Xe.updateDisplay()}}}const TT={futomomoPreset:"futomomo",shinjuPreset:"shinju",takatekotePreset:"takatekote",hishiPreset:"hishi",mermaidPreset:"mermaid",ebiPreset:"ebi"},Zp=["forearmCrisscross","wristsFigure8","thighsFigure8","torsoHelix","futomomoPreset","shinjuPreset","takatekotePreset","hishiPreset","mermaidPreset","ebiPreset","hogtiePreset"];function ET(i,t){for(const n of Object.keys(i.pose))i.pose[n]=0;const e=TT[t];if(e){const n=yg[e];i.pattern=e,i.part=n.fixedPart??n.allowedParts?.[0]??i.part,n.turns!==void 0&&(i.turns=n.turns),n.from!==void 0&&(i.from=n.from),n.to!==void 0&&(i.to=n.to),Object.assign(i.pose,vg(n,i.part));return}switch(t){case"hogtiePreset":i.pose.shoulderL=-.05,i.pose.shoulderR=-.05,i.pose.shoulderL_fwd=-.5,i.pose.shoulderR_fwd=-.5,i.pose.shoulderL_rot=.3,i.pose.shoulderR_rot=.3,i.pose.elbowL=2,i.pose.elbowR=2,i.pose.hipL=.25,i.pose.hipR=.25,i.pose.kneeL=2,i.pose.kneeR=2,i.pattern="figure8_wrists",i.part="forearmL",i.turns=3,i.from=.65,i.to=.92;break;case"forearmCrisscross":i.pose.shoulderL=.15,i.pose.shoulderL_fwd=.25,i.pose.elbowL=.45,i.pattern="crisscross",i.part="forearmL",i.turns=3,i.from=.2,i.to=.8;break;case"wristsFigure8":i.pose.shoulderL=-.2,i.pose.shoulderL_fwd=.5,i.pose.shoulderL_rot=.5,i.pose.elbowL=2,i.pose.shoulderR=-.2,i.pose.shoulderR_fwd=.5,i.pose.shoulderR_rot=.5,i.pose.elbowR=2,i.pattern="figure8_wrists",i.part="forearmL",i.turns=3,i.from=.65,i.to=.92;break;case"thighsFigure8":i.pose.hipL=-.12,i.pose.hipR=-.12,i.pattern="figure8_thighs",i.part="thighL",i.turns=3,i.from=.25,i.to=.75;break;case"torsoHelix":i.pose.shoulderL=.45,i.pose.shoulderR=.45,i.pattern="helix",i.part="torso",i.turns=4,i.from=.15,i.to=.85;break}}function AT(i,t,e){let n=i,s="forearmCrisscross",r=t?"tension":null,o=null;const a=document.createElement("div");a.className="hud-top-left";const l=document.createElement("div");l.className="hud-card";const c=document.createElement("div");c.className="hud-header";const u=document.createElement("div"),h=document.createElement("h1");h.className="hud-title";const d=document.createElement("p");d.className="hud-subtitle",u.append(h,d);const f=document.createElement("div");f.className="lang-switch";const m=document.createElement("button");m.type="button",m.className="lang-btn",m.textContent="中文",m.addEventListener("click",()=>e.onLangChange("zh"));const _=document.createElement("button");_.type="button",_.className="lang-btn",_.textContent="EN",_.addEventListener("click",()=>e.onLangChange("en")),f.append(m,_),c.append(u,f);const g=document.createElement("p");g.className="hud-section-label",g.style.marginTop="10px";const p=document.createElement("div");p.className="preset-grid";const y=new Map;for(const ut of Zp){const Dt=document.createElement("button");Dt.type="button",Dt.className="preset-btn",Dt.addEventListener("click",()=>e.onSelectPreset(ut)),p.appendChild(Dt),y.set(ut,Dt)}l.append(c,g,p),a.appendChild(l);const v=document.createElement("div");v.className="hud-bottom-left";const M=document.createElement("div");M.className="tension-legend";const b=document.createElement("div");b.className="hud-section-label",b.style.marginBottom="2px";const E=document.createElement("div");E.className="tension-bar";const x=document.createElement("div");x.className="tension-ticks";const S=document.createElement("span"),w=document.createElement("span"),T=document.createElement("span");x.append(S,w,T),M.append(b,E,x);const A=document.createElement("div");A.className="hud-toolbar";const P=document.createElement("span");P.className="hud-controls-hint";const L=document.createElement("button");L.type="button",L.className="hud-action-btn",L.addEventListener("click",e.onResetCamera),A.append(P,L);const C=document.createElement("div");C.className="hidden",C.style.cssText="background:rgba(160,30,30,0.88);color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:300px;";let R=null;const D=document.createElement("div");D.className="hidden",D.style.cssText="color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:300px;";let N=null;const O=document.createElement("div");O.className="hidden",O.style.cssText="background:rgba(20,24,32,0.88);color:#e8ecf2;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;";let B=null;const V=document.createElement("div");V.className="hidden",V.style.cssText="background:rgba(20,24,32,0.88);color:#e8ecf2;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;";let G=null;const X=document.createElement("div");X.className="hidden",X.style.cssText="background:rgba(146,64,14,0.92);color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;",v.append(C,D,O,V,X,M,A),document.body.append(a,v);function j(){G?(X.classList.remove("hidden"),X.textContent=G):(X.classList.add("hidden"),X.textContent="")}function H(){B&&B.length>0?(V.classList.remove("hidden"),V.textContent=`${Ae[n].reportTitle}
${B.join(`
`)}`):V.classList.add("hidden")}function K(){N&&N.length>0?(O.classList.remove("hidden"),O.textContent=`${Ae[n].romTitle}
${N.join(`
`)}`):O.classList.add("hidden")}function ot(){const ut=Ae[n];if(R){D.classList.remove("hidden");const Dt=R.state==="locked"?"rgba(24,110,52,0.88)":R.state==="slipping"?"rgba(160,30,30,0.88)":"rgba(150,105,20,0.88)";D.style.background=Dt;const Pt=ut.knots[R.kind]??R.kind,Gt=ut.knotStates[R.state]??R.state;D.textContent=`🪢 ${ut.knotTitle}: ${Pt} · ${Gt} (${R.latchedLocking}/${R.lockingPairs})`+(R.maxSlipMm>.05?` · max slip ${R.maxSlipMm.toFixed(1)} mm`:"")}else D.classList.add("hidden")}function vt(){const ut=Ae[n];if(o){C.classList.remove("hidden");const Dt=Pt=>ut.parts[Pt]??Pt;C.textContent=`⚠ ${ut.collisionWarningTitle}: ${Dt(o.a)} ↔ ${Dt(o.b)} · ${o.depthMm.toFixed(0)} mm`}else C.classList.add("hidden")}function dt(){const ut=Ae[n];document.documentElement.lang=ut.htmlLang,document.title=ut.pageTitle,h.textContent=ut.appTitle,d.textContent=ut.appSubtitle,m.classList.toggle("active",n==="zh"),_.classList.toggle("active",n==="en"),g.textContent=ut.quickDemosTitle;for(const Dt of Zp){const Pt=y.get(Dt);Pt.textContent=ut.presets[Dt],Pt.classList.toggle("active",s===Dt)}M.classList.toggle("hidden",r===null),r==="pressure"?(b.textContent=ut.pressureLegendTitle,S.textContent=ut.pressureLow,w.textContent=ut.pressureMid,T.textContent=ut.pressureHigh):(b.textContent=ut.tensionLegendTitle,S.textContent=ut.tensionLow,w.textContent=ut.tensionMid,T.textContent=ut.tensionHigh),P.textContent=ut.controlsHint,L.textContent=ut.resetCamera,vt(),ot(),K(),H()}return dt(),{setLang(ut){ut!==n&&(n=ut,dt())},setActivePreset(ut){s=ut,dt()},setTensionVisible(ut){r=ut?"tension":r==="tension"?null:r,dt()},setPressureVisible(ut){r=ut?"pressure":r==="pressure"?null:r,dt()},setCollisionWarning(ut){o=ut,vt()},setKnotStatus(ut){R=ut,ot()},setRomReport(ut){N=ut,K()},setValidationReport(ut){B=ut,H()},setEditorHint(ut){G=ut,j()},destroy(){a.remove(),v.remove()}}}const RT=[{id:"spine",controlBone:"J_Bip_C_Spine",endBone:"J_Bip_C_UpperChest"},{id:"shoulderL",controlBone:"J_Bip_L_UpperArm",endBone:"J_Bip_L_LowerArm"},{id:"shoulderL_fwd",controlBone:"J_Bip_L_UpperArm",endBone:"J_Bip_L_LowerArm",baseBone:"J_Bip_L_LowerArm",offset:[0,0,.095]},{id:"elbowL",controlBone:"J_Bip_L_LowerArm",endBone:"J_Bip_L_Hand"},{id:"shoulderR",controlBone:"J_Bip_R_UpperArm",endBone:"J_Bip_R_LowerArm"},{id:"shoulderR_fwd",controlBone:"J_Bip_R_UpperArm",endBone:"J_Bip_R_LowerArm",baseBone:"J_Bip_R_LowerArm",offset:[0,0,.095]},{id:"elbowR",controlBone:"J_Bip_R_LowerArm",endBone:"J_Bip_R_Hand"},{id:"hipL",controlBone:"J_Bip_L_UpperLeg",endBone:"J_Bip_L_LowerLeg"},{id:"hipL_abd",controlBone:"J_Bip_L_UpperLeg",endBone:"J_Bip_L_LowerLeg",baseBone:"J_Bip_L_LowerLeg",offset:[.095,0,0]},{id:"kneeL",controlBone:"J_Bip_L_LowerLeg",endBone:"J_Bip_L_Foot"},{id:"hipR",controlBone:"J_Bip_R_UpperLeg",endBone:"J_Bip_R_LowerLeg"},{id:"hipR_abd",controlBone:"J_Bip_R_UpperLeg",endBone:"J_Bip_R_LowerLeg",baseBone:"J_Bip_R_LowerLeg",offset:[.095,0,0]},{id:"kneeR",controlBone:"J_Bip_R_LowerLeg",endBone:"J_Bip_R_Foot"}],PT=3718648,CT=10980346,LT=16498468,IT=16347926,DT=[{id:"shoulderL_rot",boneName:"J_Bip_L_UpperArm",baseBone:"J_Bip_L_LowerArm",partName:"upperArmL",offset:[0,.075,0]},{id:"shoulderR_rot",boneName:"J_Bip_R_UpperArm",baseBone:"J_Bip_R_LowerArm",partName:"upperArmR",offset:[0,.075,0]},{id:"elbowL_rot",boneName:"J_Bip_L_LowerArm",baseBone:"J_Bip_L_Hand",partName:"forearmL",offset:[0,0,.095]},{id:"elbowR_rot",boneName:"J_Bip_R_LowerArm",baseBone:"J_Bip_R_Hand",partName:"forearmR",offset:[0,0,.095]},{id:"hipL_rot",boneName:"J_Bip_L_UpperLeg",baseBone:"J_Bip_L_LowerLeg",partName:"thighL",offset:[0,0,.105]},{id:"hipR_rot",boneName:"J_Bip_R_UpperLeg",baseBone:"J_Bip_R_LowerLeg",partName:"thighR",offset:[0,0,.105]}];function NT(i){const{scene:t,camera:e,domElement:n,orbitControls:s,body:r,pose:o,onPoseChange:a}=i;let l=i.initialLang,c=!0,u=null,h=null,d=null,f=null,m=0,_=0,g=!1;const p=450,y=new ai;y.name="JointControlHandles",t.add(y);const v=new nr(.042,12,12),M=new nr(.017,16,16),b=new Gu(.022,.028,24),E=new Kn({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),x=[],S=[],w=new Map,T=[...RT.map(it=>({spec:it,baseColor:PT})),...DT.map(it=>({spec:{id:it.id,controlBone:it.boneName,endBone:it.baseBone},twist:it,baseColor:CT}))];for(const{spec:it,twist:at,baseColor:pt}of T){const xt=new ai,Mt=new Kn({color:pt,transparent:!0,opacity:.78,depthTest:!1,depthWrite:!1}),$=new Kn({color:16777215,transparent:!0,opacity:.65,side:$n,depthTest:!1,depthWrite:!1}),mt=new Ue(v,E);mt.renderOrder=997;const _t=new Ue(M,Mt);_t.renderOrder=999;const z=new Ue(b,$);z.renderOrder=998,xt.add(mt,z,_t),y.add(xt);const Nt={spec:it,twist:at,baseColor:pt,group:xt,hitMesh:mt,dotMesh:_t,ringMesh:z,dotMat:Mt,ringMat:$};x.push(Nt),S.push(mt),w.set(mt,Nt)}const A=document.createElement("div");A.className="joint-tooltip",A.style.display="none",document.body.appendChild(A);const P=new Ku,L=new jt,C=new qn,R=new F,D=new F,N=new F,O=new te,B=new F;let V=null;const G=it=>((it+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;function X(it,at){return B.copy(at).sub(it.axisOrigin),Math.atan2(B.dot(it.v),B.dot(it.u))}function j(it){const at=it.twist,pt=Yw(at.id),xt=r.parts.find(ft=>ft.name===at.partName);if(!pt||!xt)return;const Mt=r.getBoneWorldPosition(at.boneName,new F),$=new F(0,1,0).transformDirection(xt.matrix).normalize(),mt=it.group.position,_t=mt.clone().sub(Mt);_t.addScaledVector($,-_t.dot($)),_t.lengthSq()<1e-8&&_t.set(1,0,0),_t.normalize();const z=new F().crossVectors($,_t).normalize(),Nt={x:new F(1,0,0),y:new F(0,1,0),z:new F(0,0,1)}[pt.axis];r.getBoneWorldQuaternion(at.boneName,O);const Et=Nt.clone().applyQuaternion(O),zt=Math.sign(Et.dot($))||1;V={axisOrigin:Mt,axisDir:$,u:_t,v:z,startAngle:0,startValue:o[at.id]??0,signFactor:zt/pt.sign},V.startAngle=X(V,mt),C.setFromNormalAndCoplanarPoint($,Mt)}function H(it,at){const pt=n.getBoundingClientRect();L.x=(it-pt.left)/pt.width*2-1,L.y=-((at-pt.top)/pt.height)*2+1}function K(it,at,pt){const xt=Ae[l].jointHandles;A.textContent=xt[it.spec.id]??it.spec.id,A.style.left=`${at+14}px`,A.style.top=`${pt+14}px`,A.style.display="block"}function ot(){A.style.display="none"}const vt=new F;function dt(it){const at=Ae[l].jointHandles,pt=(o[it.spec.id]??0)*180/Math.PI;A.textContent=`${at[it.spec.id]??it.spec.id} · ${pt.toFixed(0)}°`,vt.copy(it.group.position).project(e);const xt=n.getBoundingClientRect();A.style.left=`${xt.left+(vt.x+1)/2*xt.width+14}px`,A.style.top=`${xt.top+(1-vt.y)/2*xt.height+14}px`,A.style.display="block"}function ut(){for(const it of x)it===h||it===d?(it.dotMat.color.setHex(IT),it.dotMat.opacity=1,it.ringMat.opacity=.95,it.group.scale.setScalar(1.32)):it===u?(it.dotMat.color.setHex(LT),it.dotMat.opacity=.95,it.ringMat.opacity=.9,it.group.scale.setScalar(1.25)):(it.dotMat.color.setHex(it.baseColor),it.dotMat.opacity=.78,it.ringMat.opacity=.65,it.group.scale.setScalar(1))}function Dt(it,at){if(!c)return null;H(it,at),P.setFromCamera(L,e);const pt=P.intersectObjects(S,!1);if(pt.length===0)return null;for(const xt of pt){const Mt=w.get(xt.object);if(Mt&&!Mt.twist)return Mt}return w.get(pt[0].object)??null}const Pt=it=>{if(it.button!==0||!c)return;const at=Dt(it.clientX,it.clientY);if(!at){d&&(d=null,ut(),ot());return}it.stopImmediatePropagation(),d&&d!==at&&(d=null),h=at,u=at,s.enabled=!1,n.style.cursor="grabbing",m=it.clientX,_=it.clientY,g=!1,f&&clearTimeout(f),f=setTimeout(()=>{h===at&&!g&&(d=at,ut(),dt(at))},p),at.twist?j(at):(V=null,e.getWorldDirection(D),C.setFromNormalAndCoplanarPoint(D,at.group.position)),ut(),K(at,it.clientX,it.clientY)},Gt=it=>{if(h){if(Math.hypot(it.clientX-m,it.clientY-_)>5&&(g=!0),H(it.clientX,it.clientY),P.setFromCamera(L,e),P.ray.intersectPlane(C,R))if(h.twist&&V){const pt=G(X(V,R)-V.startAngle),xt=Qr[h.twist.id]??{min:-1.6,max:1.6};o[h.twist.id]=Fe.clamp(V.startValue+pt*V.signFactor,xt.min,xt.max),a()}else r.getBoneWorldPosition(h.spec.endBone,N),B.copy(R).sub(h.group.position).add(N),r.solveKeyPoint(h.spec.id,h.spec.controlBone,h.spec.endBone,B,o),a();K(h,it.clientX,it.clientY);return}if(!c||it.target!==n){u&&(u=null,n.style.cursor="",ot(),ut());return}const at=Dt(it.clientX,it.clientY);at!==u&&(u=at,ut()),at?(n.style.cursor="grab",K(at,it.clientX,it.clientY)):(n.style.cursor="",ot())},Yt=()=>{f&&(clearTimeout(f),f=null),h&&(h=null,V=null,s.enabled=!0,n.style.cursor=u?"grab":"",d?dt(d):u||ot(),ut())},Ot=it=>{const at=h??d;if(!at||!c)return;it.preventDefault(),it.stopImmediatePropagation();const pt=at.spec.id,xt=Qr[pt]??{min:-1.6,max:1.6},Mt=(it.deltaY>0?-1:1)*(it.shiftKey?.004:.02);o[pt]=Fe.clamp((o[pt]??0)+Mt,xt.min,xt.max),a(),dt(at)},Kt=it=>{it.key==="Escape"&&d&&(d=null,ut(),ot())};return n.addEventListener("pointerdown",Pt,!0),n.addEventListener("wheel",Ot,{capture:!0,passive:!1}),window.addEventListener("pointermove",Gt),window.addEventListener("pointerup",Yt),window.addEventListener("pointercancel",Yt),window.addEventListener("keydown",Kt),{setVisible(it){c=it,y.visible=it,it||(h&&Yt(),d=null,u=null,n.style.cursor="",ot(),ut())},setLang(it){l=it},update(){if(c)for(const it of x)it.twist?(r.getBoneWorldPosition(it.twist.baseBone,N),r.getBoneWorldQuaternion(it.twist.boneName,O),B.set(...it.twist.offset).applyQuaternion(O),it.group.position.copy(N).add(B)):it.spec.offset&&it.spec.baseBone?(r.getBoneWorldPosition(it.spec.baseBone,N),r.getBoneWorldQuaternion(it.spec.controlBone,O),B.set(...it.spec.offset).applyQuaternion(O),it.group.position.copy(N).add(B)):(r.getBoneWorldPosition(it.spec.endBone,N),it.group.position.copy(N)),it.ringMesh.quaternion.copy(e.quaternion)},dispose(){f&&clearTimeout(f),n.removeEventListener("pointerdown",Pt,!0),n.removeEventListener("wheel",Ot,{capture:!0}),window.removeEventListener("pointermove",Gt),window.removeEventListener("pointerup",Yt),window.removeEventListener("pointercancel",Yt),window.removeEventListener("keydown",Kt),t.remove(y),A.remove(),v.dispose(),M.dispose(),b.dispose(),E.dispose();for(const it of x)it.dotMat.dispose(),it.ringMat.dispose()}}}const jp=16096779,FT=16498468,UT=15680580,BT=450,OT=50;function kT(i){const{scene:t,camera:e,domElement:n,orbitControls:s}=i;let r=null,o=!1,a=!1,l=-1,c=-1,u=[],h=[];const d=new ai;d.name="PathEditorHandles",d.visible=!1,t.add(d);const f=new nr(.04,10,10),m=new nr(.014,14,14),_=new Kn({transparent:!0,opacity:0,depthWrite:!1,depthTest:!1});let g=[];const p=new Map,y=new ze,v=new Hu({color:16096779,transparent:!0,opacity:.95,depthTest:!1}),M=new ic(y,v);M.renderOrder=990,M.frustumCulled=!1,d.add(M);const b=new Ku,E=new jt,x=new F,S=new F,w=new Vt,T=$=>(($+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;function A(){i.onSelectionChange({nodeIndex:l,segmentIndex:c})}function P(){return JSON.stringify(r)}function L(){r&&(u.push(P()),u.length>OT&&u.shift(),h=[])}function C(){r&&(vT(r),R(),i.onCommit(Ns(r)))}function R(){for(const $ of g)d.remove($.group),$.dotMat.dispose();g=[],p.clear(),r&&(r.nodes.forEach(($,mt)=>{const _t=new ai,z=new Kn({color:jp,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1}),Nt=new Ue(f,_);Nt.renderOrder=996;const Et=new Ue(m,z);Et.renderOrder=998,_t.add(Nt,Et),d.add(_t),g.push({group:_t,hitMesh:Nt,dotMat:z}),p.set(Nt,mt)}),D())}function D(){g.forEach(($,mt)=>{mt===l||mt===V?($.dotMat.color.setHex(UT),$.group.scale.setScalar(1.35)):mt===B?($.dotMat.color.setHex(FT),$.group.scale.setScalar(1.2)):($.dotMat.color.setHex(jp),$.group.scale.setScalar(1))})}function N(){if(!r||r.nodes.length<2){y.setAttribute("position",new he(new Float32Array(0),3));return}const $=yT(i.getParts(),r,i.getRopeRadius());y.setAttribute("position",new he($,3))}function O(){if(!r)return;const $=i.getParts(),mt=i.getRopeRadius();r.nodes.forEach((_t,z)=>{const Nt=g[z];Nt&&(js($,_t,mt,r.interference,!0,2e-4,x),Nt.group.position.copy(x))})}let B=-1,V=-1,G=-1,X=null,j=0,H=0,K=!1,ot=0,vt=!1,dt=null;function ut($){const mt=n.getBoundingClientRect();E.x=($.clientX-mt.left)/mt.width*2-1,E.y=-(($.clientY-mt.top)/mt.height)*2+1,b.setFromCamera(E,e)}function Dt($){ut($);const mt=b.intersectObjects(g.map(_t=>_t.hitMesh),!1);return mt.length===0?-1:p.get(mt[0].object)??-1}function Pt($,mt){const _t=x.set(0,0,0).applyMatrix4($.matrix),z=S.set(0,1,0).transformDirection($.matrix).normalize(),Nt=b.ray.origin,Et=b.ray.direction,zt=new F().subVectors(Nt,_t),ft=Et.dot(z),Qt=z.dot(zt),Tt=Et.clone().addScaledVector(z,-ft),Lt=zt.clone().addScaledVector(z,-Qt),k=Tt.dot(Tt),I=2*Lt.dot(Tt),Y=Lt.dot(Lt)-mt*mt;let ht;const lt=I*I-4*k*Y;if(k<1e-10)return null;if(lt>=0){const nt=Math.sqrt(lt),St=(-I-nt)/(2*k),W=(-I+nt)/(2*k);if(ht=St>0?St:W,ht<=0)return null}else if(ht=-I/(2*k),ht<=0)return null;const bt=Nt.clone().addScaledVector(Et,ht),wt=bt.clone().sub(_t),et=wt.dot(z);return wt.addScaledVector(z,-et),wt.lengthSq()>1e-12&&(wt.normalize().multiplyScalar(mt),bt.copy(_t).addScaledVector(z,et).add(wt)),w.copy($.matrix).invert(),bt.applyMatrix4(w)}function Gt($){if(!r||V<0)return;const mt=r.nodes[V],_t=i.getParts(),z=_t.find(Qt=>Qt.name===mt.part);if(!z)return;ut($),js(_t,mt,i.getRopeRadius(),r.interference,!0,2e-4,x),w.copy(z.matrix).invert();const Nt=x.clone().applyMatrix4(w),Et=Math.hypot(Nt.x,Nt.z),zt=Pt(z,Math.max(.01,Et));if(!zt)return;const ft=yu(z,zt,i.getRopeRadius());mt.t=ft.t,mt.theta+=T(ft.theta-ot),ot=ft.theta,vt=!0,N(),O()}function Yt($){if(!r)return;ut($);const mt=i.getRaycastTargets(),_t=b.intersectObjects(mt,!0);if(_t.length===0)return;const z=_t[0].point,Nt=i.getParts();let Et=null,zt=null,ft=1/0;for(const I of Nt){w.copy(I.matrix).invert();const Y=z.clone().applyMatrix4(w),ht=yu(I,Y,i.getRopeRadius()),lt=ht.lift*i.getRopeRadius();lt<ft&&(ft=lt,Et=I,zt=ht)}if(!Et||!zt)return;L();const Qt=c>=0?c+1:r.nodes.length,Tt=r.nodes[Qt-1];let Lt=zt.theta;Tt&&(Lt=Tt.theta+T(Lt-Tt.theta));const k={part:Et.name,t:zt.t,theta:Lt,lift:0,tight:1};r.nodes.splice(Qt,0,k),l=Qt,c=Qt-1,A(),C()}const Ot=$=>{if($.button!==0||!o||!r)return;const mt=Dt($);if(mt>=0){$.stopImmediatePropagation(),G>=0&&G!==mt&&(G=-1),l=mt,c=mt-1>=0?mt-1:0,A(),V=mt,s.enabled=!1,n.style.cursor="grabbing",j=$.clientX,H=$.clientY,K=!1,vt=!1,L();const _t=r.nodes[mt],z=i.getParts().find(Nt=>Nt.name===_t.part);if(z){w.copy(z.matrix).invert(),js(i.getParts(),_t,i.getRopeRadius(),r.interference,!0,2e-4,x);const Nt=x.clone().applyMatrix4(w);ot=Math.atan2(Nt.z,Nt.x),z.name==="torso"&&(ot=Math.atan2(Nt.z/.92,Nt.x/1.32))}X&&clearTimeout(X),X=setTimeout(()=>{V===mt&&!K&&(G=mt)},BT),D();return}if(a){Yt($);return}(l>=0||G>=0)&&(l=-1,c=-1,G=-1,A(),D())},Kt=$=>{if(!o||!r)return;if(V>=0){Math.hypot($.clientX-j,$.clientY-H)>5&&(K=!0),Gt($);return}if($.target!==n){B>=0&&(B=-1,n.style.cursor="",D());return}const mt=Dt($);mt!==B&&(B=mt,n.style.cursor=mt>=0?"grab":"",D())},it=()=>{X&&(clearTimeout(X),X=null),!(V<0)&&(V=-1,s.enabled=!0,n.style.cursor="",vt?C():u.pop(),vt=!1,D())},at=()=>{dt&&clearTimeout(dt),dt=setTimeout(()=>{dt=null,C()},250)},pt=$=>{const mt=V>=0?V:G;if(!o||!r||mt<0)return;$.preventDefault(),$.stopImmediatePropagation(),dt===null&&L();const _t=r.nodes[mt],z=$.deltaY>0?-1:1;$.altKey?_t.theta+=z*($.shiftKey?.002:.017):_t.t=Fe.clamp(_t.t+z*($.shiftKey?.001:.005),0,1),N(),O(),at()},xt=$=>{if(!o||!r)return;const mt=$.ctrlKey||$.metaKey;mt&&$.key.toLowerCase()==="z"?($.preventDefault(),$.shiftKey?Mt.redo():Mt.undo()):mt&&$.key.toLowerCase()==="y"?($.preventDefault(),Mt.redo()):$.key==="Delete"||$.key==="Backspace"?l>=0&&($.preventDefault(),Mt.deleteSelectedNode()):$.key==="Escape"&&(G=-1,l=-1,c=-1,A(),D())};n.addEventListener("pointerdown",Ot,!0),n.addEventListener("wheel",pt,{capture:!0,passive:!1}),window.addEventListener("pointermove",Kt),window.addEventListener("pointerup",it),window.addEventListener("pointercancel",it),window.addEventListener("keydown",xt);const Mt={setPath($){r=$?Ns($):null,l=-1,c=-1,u=[],h=[],G=-1,V=-1,R(),N(),O(),A()},getPath:()=>r?Ns(r):null,setVisible($){o=$,d.visible=$,!$&&V>=0&&it()},setAddMode($){a=$},update(){!o||!r||(O(),N())},undo(){!r||u.length===0||(h.push(P()),r=JSON.parse(u.pop()),l=Math.min(l,r.nodes.length-1),C(),A())},redo(){!r||h.length===0||(u.push(P()),r=JSON.parse(h.pop()),l=Math.min(l,r.nodes.length-1),C(),A())},deleteSelectedNode(){!r||l<0||r.nodes.length<=2||(L(),r.nodes.splice(l,1),r.spans={},l=Math.min(l,r.nodes.length-1),c=Math.max(0,l-1),C(),A())},insertMidpoint(){if(!r||c<0||c>=r.nodes.length-1)return;const $=r.nodes[c],mt=r.nodes[c+1];L(),r.nodes.splice(c+1,0,{part:($.part===mt.part,$.part),t:($.t+mt.t)/2,theta:($.theta+mt.theta)/2,lift:($.lift+mt.lift)/2,tight:(($.tight??1)+(mt.tight??1))/2}),l=c+1,C(),A()},addTurn(){if(!r||c<0||c>=r.nodes.length-1)return;const $=r.nodes[c],mt=r.nodes[c+1];if($.part!==mt.part)return;L();const _t=mt.theta-$.theta,z=_t!==0?Math.sign(_t):1,Nt={part:$.part,t:($.t+mt.t)/2,theta:$.theta+_t/2+Math.PI*2*z,lift:($.lift+mt.lift)/2,tight:(($.tight??1)+(mt.tight??1))/2};r.nodes.splice(c+1,0,Nt);for(let Et=c+2;Et<r.nodes.length;Et++)r.nodes[Et].theta+=Math.PI*2*z;l=c+1,C(),A()},reverseSegment(){if(!r||c<0||c>=r.nodes.length-1)return;const $=r.nodes[c],mt=r.nodes[c+1];if($.part!==mt.part)return;L();const _t=mt.theta-$.theta;mt.theta=$.theta-_t;for(let z=c+2;z<r.nodes.length;z++)r.nodes[z].theta-=2*_t;C()},setSelectedNode($){!r||l<0||(L(),Object.assign(r.nodes[l],$),C())},setSelectedSpan($){!r||c<0||(L(),r.spans=r.spans??{},r.spans[c]={...hc(r,c),...$},C())},getSelection:()=>({nodeIndex:l,segmentIndex:c}),dispose(){X&&clearTimeout(X),dt&&clearTimeout(dt),n.removeEventListener("pointerdown",Ot,!0),n.removeEventListener("wheel",pt,{capture:!0}),window.removeEventListener("pointermove",Kt),window.removeEventListener("pointerup",it),window.removeEventListener("pointercancel",it),window.removeEventListener("keydown",xt),t.remove(d),f.dispose(),m.dispose(),_.dispose(),y.dispose(),v.dispose();for(const $ of g)$.dotMat.dispose()}};return Mt}function zT(i){const{scene:t,camera:e,domElement:n,orbitControls:s,sim:r}=i;let o=r,a="drag",l=!1,c=.068,u=!1;const h=new F,d=new F,f=new F(0,0,1),m=new qn,_=new Ku,g=new jt,p=new F,y=new Ue(new nr(.012,16,12),new Kn({color:16743252,transparent:!0,opacity:.75,depthTest:!1}));y.visible=!1,y.renderOrder=10,t.add(y);const v=x=>{const S=n.getBoundingClientRect();g.x=(x.clientX-S.left)/S.width*2-1,g.y=-((x.clientY-S.top)/S.height)*2+1,_.setFromCamera(g,e)},M=x=>{if(!l||a==="off"||x.button!==0||!s.enabled)return;v(x);const S=o.raycast(_.ray);S&&(u=!0,s.enabled=!1,h.copy(S.point),d.copy(S.point),f.copy(S.normal),e.getWorldDirection(p),m.setFromNormalAndCoplanarPoint(p.negate(),S.point),y.position.copy(S.point),y.material.color.setHex(a==="drag"?5558783:16739156),y.visible=!0,n.setPointerCapture(x.pointerId))},b=x=>{if(u){if(v(x),a==="drag")_.ray.intersectPlane(m,d),y.position.copy(d);else if(a==="poke"){const S=o.raycast(_.ray);S&&(h.copy(S.point),f.copy(S.normal),y.position.copy(S.point))}}},E=x=>{u&&(u=!1,s.enabled=!0,y.visible=!1,x&&n.hasPointerCapture(x.pointerId)&&n.releasePointerCapture(x.pointerId))};return n.addEventListener("pointerdown",M),n.addEventListener("pointermove",b),n.addEventListener("pointerup",E),n.addEventListener("pointercancel",E),{setMode(x){a=x,a==="off"&&E()},setRadius(x){c=x},setEnabled(x){l=x,l||E()},setSim(x){o=x,E()},applyActiveForce(){!u||!l||(a==="drag"?o.applyDrag(h.x,h.y,h.z,d.x,d.y,d.z,c,480):a==="poke"&&o.applyPoke(h.x,h.y,h.z,f.x,f.y,f.z,c*.72,18))},getGpuToolState(){return!u||!l||a==="off"?{mode:0,anchorX:0,anchorY:0,anchorZ:0,targetX:0,targetY:0,targetZ:0,radius:c,strength:0}:a==="drag"?{mode:1,anchorX:h.x,anchorY:h.y,anchorZ:h.z,targetX:d.x,targetY:d.y,targetZ:d.z,radius:c,strength:480}:{mode:2,anchorX:h.x,anchorY:h.y,anchorZ:h.z,targetX:f.x,targetY:f.y,targetZ:f.z,radius:c*.72,strength:18}},dispose(){E(),n.removeEventListener("pointerdown",M),n.removeEventListener("pointermove",b),n.removeEventListener("pointerup",E),n.removeEventListener("pointercancel",E),t.remove(y),y.geometry.dispose(),y.material.dispose()}}}const VT=1/60,HT=2,_e=await sd.load("/silkcord/public/models/fem_vroid.vrm"),Wi=u1();document.body.appendChild(Wi.domElement);const to=await d1(Wi),Ke=new q0;Ke.background=new ne(2106411);const ps=new Vn(45,window.innerWidth/window.innerHeight,.05,50);ps.position.set(.9,1.2,2.2);const Us=new JS(ps,Wi.domElement);Us.target.set(0,.95,0);Us.update();Ke.add(new N_(16185599,3883084,1.05));const gs=new qu(16775149,2.05);gs.position.set(2.2,4,3);gs.castShadow=!0;gs.shadow.mapSize.set(2048,2048);gs.shadow.camera.left=-2;gs.shadow.camera.right=2;gs.shadow.camera.top=2.5;gs.shadow.camera.bottom=-.5;gs.shadow.bias=-4e-4;Ke.add(gs);const Tg=new qu(12375807,.85);Tg.position.set(-2.4,2.2,-2.5);Ke.add(Tg);const ld=new Ue(new ca(12,12),new Gi({color:2896186,roughness:.95}));ld.rotation.x=-Math.PI/2;ld.receiveShadow=!0;Ke.add(ld);const Zl=new c1(_e.mesh,new Gi({color:15131099,roughness:.55,metalness:.02}));Ke.add(_e.root);Ke.add(Zl.mesh);const Hn=i1(_e.skinMesh),sn=new Float32Array(Hn.data.restPositions.length),Un=new Float32Array(Hn.data.restNormals.length);Hn.skinToWorld(sn,Un);const Qn=new _g(Hn.data,sn,Un),hi=await cc.create(Hn.data,sn,Un),uc=new gg(Qn,Hn.data);Ke.add(uc.mesh);const Re=new e1,ms=new _g(Re.data,Re.posedPositions,Re.posedNormals),eo=await cc.create(Re.data,Re.posedPositions,Re.posedNormals),ua=new gg(ms,Re.data);ua.mesh.visible=!1;Ke.add(ua.mesh);const no=zT({scene:Ke,camera:ps,domElement:Wi.domElement,orbitControls:Us,sim:Qn});function Mu(){return J.bodyMode==="procedural"?ms:Qn}function Fl(){return J.bodyMode==="procedural"?eo:hi}function jl(){return J.bodyMode==="vrm_soft"?Qn:J.bodyMode==="procedural"?ms:_e.collider}function sr(){return J.bodyMode==="procedural"?Re.parts:_e.parts}const cd=new Gi({color:11569754,roughness:.85,vertexColors:!0}),ii=new Gi({color:7111324,roughness:.88,metalness:.02,side:$n}),Eg={value:.7};ii.onBeforeCompile=i=>{i.uniforms.uClothSheen=Eg,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
      roughnessFactor = mix(roughnessFactor, 0.22, clamp(vStrain / 0.25, 0.0, 1.0) * uClothSheen);`)};ii.customProgramCacheKey=()=>"cloth-sheen-v1";const J={pose:{shoulderL:.15,shoulderL_fwd:.25,elbowL:.45,shoulderL_rot:0,elbowL_rot:0,shoulderR:0,shoulderR_fwd:0,elbowR:0,shoulderR_rot:0,elbowR_rot:0,hipL:0,hipL_abd:0,kneeL:0,hipL_rot:0,hipR:0,hipR_abd:0,kneeR:0,hipR_rot:0,spine:0},pattern:"crisscross",knot:"none",part:"forearmL",turns:3,from:.2,to:.8,interference:.002,turnPos:[],turnTight:[],crossFlip:!1,ropeRadius:.005,clothPreset:"none",clothDenier:40,clothSheen:.7,tightness:.9,friction:.75,skinSoftness:.7,showTension:!1,showPressure:!1,pressureMapMode:"off",showJointHandles:!0,bodyMode:"vrm_soft",tissueTool:"drag",tissueView:"clay",tissueRadius:.068,tissueStiffness:1,tissueDamping:.22,tissueBulge:.75,tissueCreep:1,torsoBust:1.05,torsoWaist:1,torsoHips:1.05,torsoThigh:1,gpuCompute:hi!==null,gpuStatus:hi?`WebGPU Compute · ${hi.adapterName}`:`${to.webgl2?"WebGL2":"WebGL"} GPU Shader · ${to.webglRenderer}`,renderCap:"off",fpsReadout:"-- fps",perfReadout:"--",diagRecord:!1,pathEditorOn:!1,pathAddMode:!1,customPathName:"",pathNameField:"",nodePartLabel:"",nodeT:0,nodeThetaDeg:0,nodeLift:0,nodeTight:1,spanSlack:1.05,spanTie:!1,spanCinch:1},Qe=[],Ql=new H1,io=new $1;Ke.add(io.object);io.syncParts(_e.parts);let je=[],gn=null,dc=!1,Qp=0,zn=null,Zs=null,$o=0,En=null;const Nn=new m1;function Su(){if(Nn.event("cloth-rebuild",{preset:J.clothPreset,denier:J.clothDenier}),Zs&&(Ke.remove(Zs.mesh),Zs.dispose(),Zs=null),zn=null,J.clothPreset==="none")return;let i;if(J.clothPreset==="stockings"){const t=jl().renderMesh;t&&(i=new v1(t.positions,t.normals,t.indices))}zn=new x1(jl(),sr(),{preset:J.clothPreset,denier:J.clothDenier,renderSurface:i}),J.clothPreset==="stockings"?(ii.color.setHex(2038295),ii.roughness=.55,ii.transparent=!0,ii.opacity=Fe.clamp(.35+J.clothDenier*.0045,0,.95)):(ii.color.setHex(7111324),ii.roughness=.88,ii.transparent=!1,ii.opacity=1),ii.needsUpdate=!0,Zs=new h1(zn,ii),Ke.add(Zs.mesh)}function Ag(){for(const t of[Qn,ms])t.config.stiffness=J.tissueStiffness,t.config.damping=J.tissueDamping,t.config.bulgeStrength=J.tissueBulge,t.config.creepRate=J.tissueCreep;no.setMode(J.tissueTool),no.setRadius(J.tissueRadius),uc.setMode(J.tissueView),ua.setMode(J.tissueView);const i=Fl();J.gpuCompute&&(En=null),En&&i?.errorReason.startsWith("WGSL compile")&&(En=i.errorReason),J.gpuCompute&&!i&&(J.gpuCompute=!1,En="WebGPU unavailable for this body mode"),J.gpuStatus=En?`CPU Fallback (${En})`:J.gpuCompute&&i?`WebGPU Compute · ${i.adapterName}`:`${to.webgl2?"WebGL2":"WebGL"} GPU Shader · ${to.webglRenderer}`,Rn.updateDisplay()}function bu(){const i=J.bodyMode;Nn.event("body-mode",{mode:i});const t=i==="vrm_soft",e=i==="vrm",n=i==="procedural";_e.root.visible=!n,Zl.mesh.visible=e,uc.mesh.visible=t,ua.mesh.visible=n;const s=t||n;no.setSim(Mu()),no.setEnabled(s),rr.setVisible(!n&&J.showJointHandles&&!dc),io.syncParts(sr()),t?(Hn.skinToWorld(sn,Un),Qn.setRestSurface(sn,Un),Qn.reset(),hi?.syncRestSurface(Hn.data,sn,Un),hi?.reset(sn)):n&&(ms.reset(),eo?.reset(Re.posedPositions)),$o=0,Ag(),Rn.setTorsoShapeEnabled(n),Su(),zr()}function GT(){for(const{rope:i}of Qe)i.setTightness(J.tightness),i.setFriction(J.friction),i.setSkinCompliance(J.skinSoftness*1e-4)}function WT(){cd.color.setHex(J.showTension||J.showPressure?16777215:11569754),He.setTensionVisible(J.showTension),He.setPressureVisible(J.showPressure||J.pressureMapMode!=="off"),io.setVisible(J.pressureMapMode!=="off"),Eg.value=J.clothSheen,rr.setVisible(J.bodyMode==="vrm"&&J.showJointHandles&&!dc)}function Rg(){for(const{rope:i,tube:t}of Qe)i.dispose(),t.dispose(),Ke.remove(t.mesh);Qe.length=0,je=[],Ql.reset(),gn&&(gn=null,Ul(!1))}function hd(){if(J.bodyMode!=="procedural"&&tc(!1),J.turnPos.length>0||J.turnTight.length>0){const r=Math.max(1,Math.round(J.turns));if(J.turnPos.length!==r&&(J.turnPos=Array.from({length:r},(o,a)=>J.from+(J.to-J.from)*((a+.5)/r))),J.turnTight.length!==r){const o=J.turnTight;J.turnTight=Array.from({length:r},(a,l)=>o[l]??1)}}const i=J.pattern==="torso_harness"||J.pattern==="arms_torso",t=new bg(jl(),sr(),J,{radius:J.ropeRadius,segmentLength:i?.015:.01,friction:J.friction,skinCompliance:J.skinSoftness*1e-4,tightness:J.tightness,cinchDuration:.6,particleMass:.002,bindAnchors:!0}),e=new mg(t.particleCount,t.radius,cd);if(Ke.add(e.mesh),Qe.push({rope:t,tube:e}),J.pattern==="figure8_wrists"&&!je.some(r=>r.id===rs.id)&&je.push(tr(_e.parts,rs.id,rs.partA,rs.atA,rs.partB,rs.atB,1)),J.pattern==="futomomo"){const r=D1(J.part.endsWith("R")?"R":"L");je.some(o=>o.id===r.id)||je.push(tr(_e.parts,r.id,r.partA,r.atA,r.partB,r.atB,.9))}J.pattern==="figure8_shins"&&!je.some(r=>r.id===os.id)&&je.push(tr(_e.parts,os.id,os.partA,os.atA,os.partB,os.atB,1));const n=r=>{for(const o of r)je.some(a=>a.id===o.id)||je.push(o)};J.pattern==="takatekote"&&n(L1(_e.parts,1)),J.pattern==="ebi"&&n(I1(_e.parts,.7));const s=r=>je.some(o=>o.id===r);if(s(rs.id)&&s(os.id)&&!s("hogtie-connector-l"))for(const r of C1(_e.parts,.9))s(r.id)||je.push(r)}function zr(){Rg(),hd()}function Yo(i,t){if(t&&(t.rope.dispose(),t.tube.dispose(),Ke.remove(t.tube.mesh),t.tieIds)){const l=t.tieIds;je=je.filter(c=>!l.includes(c.id))}const e=xT(sr(),i,J.ropeRadius,.01),n=new bg(jl(),sr(),{part:i.nodes[0].part,pattern:"helix",turns:1,from:0,to:1,interference:i.interference,knot:i.knot??"none"},{radius:J.ropeRadius,segmentLength:.01,friction:J.friction,skinCompliance:J.skinSoftness*1e-4,tightness:J.tightness,cinchDuration:.6,particleMass:.002,bindAnchors:!0,preGenerated:e}),s=new mg(n.particleCount,n.radius,cd);Ke.add(s.mesh);const r=t?t.tieIds?.[0]?.split(":")[1]??String(++Qp):String(++Qp),o=[];for(let l=0;l<i.nodes.length-1;l++){const c=i.nodes[l],u=i.nodes[l+1];if(c.part===u.part)continue;const h=hc(i,l);if(!h.tie)continue;const d=`pathspan:${r}:${l}`;je.push(tr(_e.parts,d,c.part,c.t,u.part,u.t,h.cinch)),o.push(d)}if(t)return t.rope=n,t.tube=s,t.path=Ns(i),t.tieIds=o,t.peakEma=void 0,s.mesh.visible=!t.editing,t;const a={rope:n,tube:s,path:Ns(i),tieIds:o};return Qe.push(a),a}function Pg(){const i=J.part;return{version:1,name:Ae[Qs].pathEditor.newPathName,interference:J.interference??.002,knot:"none",nodes:[{part:i,t:J.from,theta:0,lift:0,tight:1},{part:i,t:(J.from+J.to)/2,theta:Math.PI*2,lift:0,tight:1},{part:i,t:J.to,theta:Math.PI*4,lift:0,tight:1}]}}function Cg(i){return Ae[Qs].pathEditor.hint.replace("{name}",i)}function Ul(i){dc=i,J.pathEditorOn=i,i?(gn=[...Qe].reverse().find(t=>t.path)??null,gn||(gn=Yo(Pg())),gn.editing=!0,gn.tube.mesh.visible=!1,_n.setPath(gn.path),_n.setAddMode(J.pathAddMode),_n.setVisible(!0),rr.setVisible(!1),He.setEditorHint(Cg(gn.path.name))):(gn&&(gn.editing=!1,gn.tube.mesh.visible=!0),gn=null,_n.setVisible(!1),_n.setPath(null),rr.setVisible(J.bodyMode==="vrm"&&J.showJointHandles),He.setEditorHint(null)),Rn.updateDisplay()}const da=mT();let Qs=da;function tc(i){const t=yg[J.pattern];if(t.fixedPart?J.part=t.fixedPart:t.allowedParts&&!t.allowedParts.includes(J.part)&&(J.part=t.allowedParts[0]),Rn.setPartConstraints(t.fixedPart?[t.fixedPart]:t.allowedParts??null,!!t.fixedPart),i&&(t.turns!==void 0&&(J.turns=t.turns),t.from!==void 0&&(J.from=t.from),t.to!==void 0&&(J.to=t.to),t.pose||t.poseFor)){for(const e of Object.keys(J.pose))J.pose[e]=0;Object.assign(J.pose,vg(t,J.part)),Object.assign(ri,J.pose),_e.setPose(ri),_e.update(),J.bodyMode==="vrm_soft"&&(Hn.skinToWorld(sn,Un),Qn.setRestSurface(sn,Un),Qn.reset(),hi?.syncRestSurface(Hn.data,sn,Un),hi?.reset(sn))}Rn.updateDisplay()}const Rn=wT(J,_e.parts.map(i=>i.name),{onPatternChange:()=>{He.setActivePreset(null),tc(!0),zr()},onRebuild:()=>{He.setActivePreset(null),zr()},onAddRope:()=>{He.setActivePreset(null),hd()},onNewCustomPath:()=>{He.setActivePreset(null),Yo(Pg()),Ul(!0)},onBuildCustomPath:i=>{He.setActivePreset(null),Yo(Ns(i))},onDecomposeCopy:()=>{He.setActivePreset(null);try{const i=MT(sr(),J,J.ropeRadius,.01);i.name=`${Ae[Qs].patterns[J.pattern]??J.pattern} ${Ae[Qs].pathEditor.copySuffix}`,Rn.addCustomPath(i),Yo(i),Ul(!0)}catch{}},onTogglePathEditor:i=>Ul(i),onPathAddMode:i=>_n.setAddMode(i),onPathUndo:()=>_n.undo(),onPathRedo:()=>_n.redo(),onPathDeleteNode:()=>_n.deleteSelectedNode(),onPathInsertMidpoint:()=>_n.insertMidpoint(),onPathAddTurn:()=>_n.addTurn(),onPathReverseSegment:()=>_n.reverseSegment(),onPathNodeEdit:i=>_n.setSelectedNode(i),onPathSpanEdit:i=>_n.setSelectedSpan(i),onPathSaveRequest:()=>{const i=_n.getPath();i&&(J.pathNameField.trim()&&(i.name=J.pathNameField.trim()),Rn.addCustomPath(i))},onClearRopes:()=>{He.setActivePreset(null),Rg()},onClothChange:()=>{He.setActivePreset(null),Su()},onMeasureRom:()=>{const i=Y1(_e,ri,{ties:je}),t=n=>n.capped?"≥90°":`${n.degrees}°${n.blocker?` ⛔ ${n.blocker.replace(/^tie:/,"")}`:""}`,e=[];for(const[n,s]of Object.entries(i))s.plus.capped&&s.minus.capped||e.push(`${n}: +${t(s.plus)} / −${t(s.minus)}`);He.setRomReport(e.length>0?e.slice(0,10):[Ae[Qs].romNone])},onValidate:()=>{const i=Ae[Qs],t=pg(_e.parts),e=k1({ropes:Qe.map(o=>{const a=o.rope.contactDepths();let l=0;for(let c=0;c<a.length;c++)l=Math.max(l,a[c]);return{peakPressurePa:o.peakEma??0,maxDepthMm:l*1e3,knot:o.rope.knotReport()}}),ties:je.map(o=>({id:o.id,violationMm:P1(_e.parts,o)*1e3})),selfCollision:t.length>0?{a:t[0].a,b:t[0].b,depthMm:t[0].depth*1e3}:null,pressureZone:Ql.worst(),garment:zn?{label:J.clothPreset==="stockings"?`${i.clothPresets.stockings} ${J.clothDenier}D`:i.clothPresets[J.clothPreset]??J.clothPreset,thicknessMm:zn.thickness*1e3,ropeDiameterMm:J.ropeRadius*2e3}:null}),n=(o,a)=>Object.entries(a).reduce((l,[c,u])=>l.replace(`{${c}}`,String(u)),o),s=o=>{const a=o.severity==="ok"?"✓":o.severity==="note"?"•":"⚠",l=o.values;switch(o.code){case"pressure":return l.garment?`${a} ${n(i.report.pressureGarment,{peak:l.peakKpa,skin:l.skinPeakKpa,garment:l.garment,pct:l.attenuationPct,band:i.report.pressureBands[String(l.band)]??String(l.band)})}`:`${a} ${n(i.report.pressure,{peak:l.peakKpa,band:i.report.pressureBands[String(l.band)]??String(l.band)})}`;case"pressure-zone":return l.garment?`${a} ${n(i.report.pressureZoneGarment,{part:i.parts[String(l.part)]??String(l.part),peak:l.peakKpa,skin:l.skinPeakKpa,garment:l.garment,pct:l.attenuationPct,skinDose:l.skinDoseKpaS})}`:`${a} ${n(i.report.pressureZone,{part:i.parts[String(l.part)]??String(l.part),peak:l.peakKpa,dose:l.doseKpaS})}`;case"knot-locked":return`${a} ${n(i.report.knotLocked,{kind:i.knots[String(l.kind)]??String(l.kind),latched:l.latched,locking:l.locking})}`;case"knot-friction":return`${a} ${n(i.report.knotFriction,{kind:i.knots[String(l.kind)]??String(l.kind),slip:l.maxSlipMm})}`;case"knot-slipping":return`${a} ${n(i.report.knotSlipping,{kind:i.knots[String(l.kind)]??String(l.kind),slip:l.maxSlipMm})}`;case"knot-none":return`${a} ${i.report.knotNone}`;case"penetration":return`${a} ${n(i.report.penetration,{mm:l.maxMm})}`;case"tie":return`${a} ${n(i.report.tie,{mm:l.worstMm,count:l.count})}`;case"self-collision":return`${a} ${n(i.report.selfCollision,{a:i.parts[String(l.a)]??String(l.a),b:i.parts[String(l.b)]??String(l.b),mm:l.depthMm})}`;case"no-ropes":return`${a} ${i.report.noRopes}`;default:return a}},r=e.overall==="ok"?i.report.overallOk:e.overall==="note"?i.report.overallNote:i.report.overallWarn;He.setValidationReport([r,...e.findings.map(s)])},onDemoCorset:()=>{He.setActivePreset(null),J.clothPreset="corset_band",J.pattern="torso_harness",J.part="torso",J.turns=3,J.from=.15,J.to=.58,J.tightness=.9,Su(),zr(),Rn.updateDisplay()},onSimParamChange:GT,onDisplayChange:WT,onBodyModeChange:bu,onTissueParamChange:Ag,onTorsoShapeChange:()=>{Re.rebuild({bust:J.torsoBust,waist:J.torsoWaist,hips:J.torsoHips,thigh:J.torsoThigh}),ms.setRestSurface(Re.posedPositions,Re.posedNormals),ms.reset(),eo?.syncRestSurface(Re.data,Re.posedPositions,Re.posedNormals),eo?.reset(Re.posedPositions),J.bodyMode==="procedural"&&zr()},onJiggleImpulse:()=>{J.bodyMode==="vrm"&&(J.bodyMode="vrm_soft",bu());const i=Fl();J.gpuCompute&&i&&i.isHealthy?i.queueImpulse(.45,-.32,.38):Mu().applyImpulse(.45,-.32,.38)},onResetTissue:()=>{Mu().reset();const i=J.bodyMode==="procedural"?Re.posedPositions:sn;Fl()?.reset(i)},onDiagToggle:i=>{if(i){const t=performance.getEntriesByType("resource").map(e=>e.name).find(e=>/index-[\w-]+\.js/.test(e));Nn.start({userAgent:navigator.userAgent,webglRenderer:to.webglRenderer,webgpuAdapter:to.webgpuAdapter,accelAdapter:Fl()?.adapterName??null,devicePixelRatio:window.devicePixelRatio,canvas:[Wi.domElement.width,Wi.domElement.height],bundle:t?t.split("/").pop():null,settings:{bodyMode:J.bodyMode,renderCap:J.renderCap,gpuCompute:J.gpuCompute,clothPreset:J.clothPreset,clothDenier:J.clothDenier,tissueStiffness:J.tissueStiffness,tissueDamping:J.tissueDamping,tissueBulge:J.tissueBulge,tissueCreep:J.tissueCreep}})}else Nn.recording&&Nn.stopAndDownload()},onDiagMark:()=>Nn.mark()},da),He=AT(da,J.showTension,{onLangChange:i=>{Qs=i,gT(i),He.setLang(i),Rn.setLang(i),rr.setLang(i),dc&&gn?.path&&He.setEditorHint(Cg(gn.path.name))},onSelectPreset:i=>{ET(J,i),tc(!1),Object.assign(ri,J.pose),_e.setPose(ri),_e.update(),J.bodyMode==="vrm_soft"&&(Hn.skinToWorld(sn,Un),Qn.setRestSurface(sn,Un),Qn.reset(),hi?.syncRestSurface(Hn.data,sn,Un),hi?.reset(sn)),zr(),i==="hogtiePreset"&&(J.pattern="figure8_shins",J.part="shinL",hd(),J.pattern="figure8_wrists",J.part="forearmL",tc(!1)),Rn.updateDisplay(),He.setActivePreset(i)},onResetCamera:()=>{ps.position.set(.9,1.2,2.2),Us.target.set(0,.95,0),Us.update()}}),rr=NT({scene:Ke,camera:ps,domElement:Wi.domElement,orbitControls:Us,body:_e,pose:J.pose,initialLang:da,onPoseChange:()=>{He.setActivePreset(null),Rn.updateDisplay()}}),_n=kT({scene:Ke,camera:ps,domElement:Wi.domElement,orbitControls:Us,getParts:()=>sr(),getRaycastTargets:()=>[_e.root],getRopeRadius:()=>J.ropeRadius,onCommit:i=>{gn&&Yo(i,gn)},onSelectionChange:i=>{Rn.setEditorSelection(i,_n.getPath())},initialLang:da});_e.setPose(J.pose);_e.update();bu();rr.setVisible(J.bodyMode!=="procedural"&&J.showJointHandles);window.addEventListener("resize",()=>{ps.aspect=window.innerWidth/window.innerHeight,ps.updateProjectionMatrix(),Wi.setSize(window.innerWidth,window.innerHeight)});const XT=new Z_,ri={...J.pose},tm=A1();let Do={...J.pose},em="",nm=-1e3,Ml=0,qT=0,im=-1,sm=-1,Sl=0,rm=-1,bl=0,ph=performance.now();const mn={pose:0,tissue:0,clothRope:0,render:0};let mh=16;const No=[8,6,5,4];let ni=0,gh=0,wl=0,om=0,Lg=0,Ig=0,Ur=0,wu=0,ec=0;try{new PerformanceObserver(i=>{for(const t of i.getEntries())wu++,ec=Math.max(ec,t.duration)}).observe({entryTypes:["longtask"]})}catch{}window.addEventListener("error",i=>{Nn.event("window-error",{message:String(i.message).slice(0,300)})});window.addEventListener("unhandledrejection",i=>{Nn.event("unhandled-rejection",{message:String(i.reason).slice(0,300)})});const $T=console.error.bind(console);console.error=(...i)=>{Nn.event("console-error",{message:i.map(t=>String(t)).join(" ").slice(0,300)}),$T(...i)};function am(i,t,e){if(i.config.substeps=3,J.gpuCompute&&t&&t.isHealthy)if(Sl++,Lg++,t.dispatchStep(e,i.config,no.getGpuToolState(),Qe.map(n=>n.rope)),t.consumeLatest(i.renderMesh.positions,i.compression,i.bulge,i.creep)){$o=0,Ig++;const n=J.bodyMode==="procedural"?Re.surfaceVersion:_e.poseVersion,s=n!==rm;rm=n;const r=zn?s||Sl%2===0:Qe.length>0?Sl%2===0:Sl%6===0;i.commitExternalUpdate(r)}else++$o>120&&(En="GPU readback stalled",Nn.event("gpu-fallback",{reason:En}),J.gpuCompute=!1,J.gpuStatus=`CPU Fallback (${En})`,$o=0,Rn.updateDisplay());else J.gpuCompute&&t&&!t.isHealthy?(En=t.errorReason||"WebGPU error",Nn.event("gpu-fallback",{reason:En}),J.gpuCompute=!1,J.gpuStatus=`CPU Fallback (${En})`,Rn.updateDisplay()):En&&t?.errorReason.startsWith("WGSL compile")&&En!==t.errorReason&&(En=t.errorReason,J.gpuStatus=`CPU Fallback (${En})`,Rn.updateDisplay()),no.applyActiveForce(),i.applyRopeContacts(Qe.map(n=>n.rope)),i.step(e)}function Dg(){const i=performance.now(),t=VT,e=4,n=mh>40?1:mh>25?Math.min(2,e):e;Ml+=Math.min(XT.getDelta(),.05);let s=0,r=0,o=0;for(;Ml>=t&&s<n;){const h=je.map(m=>m.id).join(",")+"|"+Object.values(J.pose).map(m=>m.toFixed(4)).join(",");h!==em&&performance.now()-nm>80&&(Do={...J.pose},Dp(_e,Do,{ties:je,iterations:30,tolerance:8e-4,limits:Qr}),em=h,nm=performance.now()),E1(ri,Do,HT*t,tm.scales(Do));const d={...ri};if(Dp(_e,ri,{ties:je,iterations:5,limits:Qr}),tm.observe(d,ri,Do),J.bodyMode==="procedural"){Re.setPose(ri),Re.update();const m=Re.surfaceVersion;m!==im&&(ms.setRestSurface(Re.posedPositions,Re.posedNormals),eo?.syncRestSurface(Re.data,Re.posedPositions,Re.posedNormals),im=m);const _=performance.now();am(ms,eo,t),r+=performance.now()-_}else if(J.bodyMode==="vrm_soft"){_e.setPose(ri),_e.updatePartsOnly();const m=_e.poseVersion;m!==sm&&(Hn.skinToWorld(sn,Un),Qn.setRestSurface(sn,Un),hi?.syncRestSurface(Hn.data,sn,Un),sm=m);const _=performance.now();am(Qn,hi,t),r+=performance.now()-_}else _e.setPose(ri),_e.update();const f=performance.now();for(const m of Qe)m.editing||m.rope.step(t);zn&&(zn.step(t),Qe.length>0&&M1(Qe.map(m=>m.rope),zn,2)),o+=performance.now()-f,Ml-=t,s++}s===n&&(Ml=0),Ur+=s;const a=performance.now();mn.tissue+=r,mn.clothRope+=o,mn.pose+=Math.max(0,a-i-r-o);const l=performance.now(),c=J.renderCap==="60"?1e3/60:J.renderCap==="120"?1e3/120:0,u=c===0||l-om>=c-1;if(u&&(om=l,bl++),l-ph>=500){const h=Math.round(bl*1e3/(l-ph)),d=1/Math.max(1,bl);if(J.fpsReadout=`${h} fps · 物理60Hz`+(zn?` · 布料子步${No[ni]}`:""),J.perfReadout=`姿态${(mn.pose*d).toFixed(1)} 组织${(mn.tissue*d).toFixed(1)} 布绳${(mn.clothRope*d).toFixed(1)} 渲染${(mn.render*d).toFixed(1)} ms`,Nn.recording){const _={};for(const[p,y]of Object.entries(J.pose))Math.abs(y)>.001&&(_[p]=Math.round(y*1e3)/1e3);const g=performance.memory;Nn.sample({fps:h,renderCap:J.renderCap,clothSubsteps:zn?No[ni]:null,stepsPerFrame:Math.round(Ur*d*100)/100,poseMs:Math.round(mn.pose*d*10)/10,tissueMs:Math.round(mn.tissue*d*10)/10,clothRopeMs:Math.round(mn.clothRope*d*10)/10,renderMs:Math.round(mn.render*d*10)/10,bodyMode:J.bodyMode,gpuCompute:J.gpuCompute,gpuStatus:J.gpuStatus,gpuDispatched:Lg,gpuDelivered:Ig,gpuStaleSteps:$o,clothPreset:J.clothPreset,clothDenier:J.clothDenier,ropeCount:Qe.length,pattern:J.pattern,longTasks:wu,longTaskMaxMs:Math.round(ec),...g?{heapMB:Math.round(g.usedJSHeapSize/1048576)}:{},pose:_})}const f=Ur>0?mn.clothRope/Ur:0,m=Ur;if(Ur=0,wu=0,ec=0,mn.pose=mn.tissue=mn.clothRope=mn.render=0,zn&&m>0&&l-gh>1e3){const _=f;_>11&&ni<No.length-1?(ni++,zn.setQuality(ni),gh=l,wl=0,Nn.event("cloth-quality",{tier:ni,substeps:No[ni],clothPerStep:_})):_<6&&ni>0?++wl>=3&&(ni--,zn.setQuality(ni),gh=l,wl=0,Nn.event("cloth-quality",{tier:ni,substeps:No[ni],clothPerStep:_})):wl=0}Rn.updateGpuStatusDisplay(),bl=0,ph=l}if(u){if(J.bodyMode==="procedural"?ua.update():J.bodyMode==="vrm_soft"?uc.update():(Zl.applyIndentation(Qe.map(h=>h.rope)),Zl.update()),++qT%6===0){const d=pg(_e.parts).filter(f=>f.depth>.004)[0];He.setCollisionWarning(d?{a:d.a,b:d.b,depthMm:d.depth*1e3}:null),He.setKnotStatus(Qe.map(f=>f.rope.knotReport()).find(f=>f)??null);for(const f of Qe){const m=Array.from(f.rope.contactPressures()).sort((p,y)=>y-p),_=m.slice(0,Math.min(3,m.length)),g=_.length>0?_.reduce((p,y)=>p+y,0)/_.length:0;f.peakEma=f.peakEma===void 0?g:Math.max(f.peakEma*.9,g)}for(const f of Qe){if(f.editing)continue;const m=Math.max(500,2*(f.peakEma??0));for(const _ of f.rope.pressureSamples())Ql.record(_.part,_.t,_.theta,Math.min(_.pressurePa,m),.1)}J.pressureMapMode!=="off"&&io.update(Ql,J.pressureMapMode)}Zs?.update();for(const{rope:h,tube:d}of Qe)J.showPressure?d.update(h.positions(),h.edgePressures(),9800):J.showTension?d.update(h.positions(),h.edgeTensions()):d.update(h.positions(),null);Us.update(),rr.update(),_n.update(),io.updateMatrices(),Wi.render(Ke,ps),mn.render+=performance.now()-a}mh=performance.now()-i,requestAnimationFrame(Dg)}Dg();
